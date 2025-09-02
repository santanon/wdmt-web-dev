/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box } from "@mui/material";
import { GoogleMap, Marker, useLoadScript } from "@react-google-maps/api";
import CarDetail from "components/components/carcard/CarDetail";
import MarkerRotate from "components/components/custom-marker/marker-rotate";
import MapLoading from "../MapComponent/MapLoading";
import ToggleTraffic from "../MapComponent/ToggleTraffic";
import { useCallback, useEffect, useRef, useState } from "react";
import { getVehicleCurrentMap } from "services/tracking/tracking-service";
// import { getDistance } from "shared/util/mapUtil";
import { debounce } from "shared/util/format";
import { AlertWarning } from "shared/services/alertService";
import axios, { CancelToken } from "axios";

type TrackingListMapMonitorProps = {
    fleetId: string | number;
    status: string | number;
    customerId: string | number;
    veh: any[];
    detailObj: any;
    vehicleList: any;
    widthDetail?: any;
    autoRefresh: number;
};

const TrackingListMapMonitor = ({
    fleetId,
    status,
    veh,
    customerId,
    detailObj,
    vehicleList,
    widthDetail,
    autoRefresh
}: TrackingListMapMonitorProps) => {
    // hook
    const [map, setMap] = useState<google.maps.Map | any | null>(null);
    const [center, setCenter] = useState({ lat: 13.736717, lng: 100.523186 });
    const [zoom, setZoom] = useState<number | undefined>(8);
    const [isFetchMarker, setIsFetchMarker] = useState<boolean>(false);
    const [markers, setMarkers] = useState<any[]>([]);
    const [detail, setDetail] = useState<any>();
    const [openDetail, setOpenDetail] = useState<boolean>(false);
    const [isDetail, setIsDetail] = useState(false);
    const [vehList, setVehList] = useState<any[]>([]);
    const intervalIdRef = useRef<NodeJS.Timeout | null>(null);

    const { isLoaded } = useLoadScript({
        googleMapsApiKey: import.meta.env.VITE_GOOGLEMAP_API
    });

    const blueMarkerIcon = {
        path: "M-10,0a10,10 0 1,0 20,0a10,10 0 1,0 -20,0",
        fillColor: "#003E51",
        fillOpacity: 1,
        strokeColor: "black",
        strokeWeight: 2,
        scale: 1.5
    };

    const onLoad = useCallback((mapInstance: google.maps.Map) => {
        setMap(mapInstance);
    }, []);

    const getMapMarker = async (
        fleet?: any,
        vehs?: any[],
        customerId?: any,
        sta?: any,
        vehList?: number[],
        cancelToken?: CancelToken
    ) => {
        try {
            const currentCenter = map?.getCenter();
            // setMarkers([]);
            setIsFetchMarker(true);
            let fleetId = fleet;
            if (fleet.toString() === "0") fleetId = "";

            const v = vehs?.length
                ? vehs?.map((obj) => obj?.id || obj)
                : vehList?.length
                ? vehList
                : fleet !== "0" && sta !== 9999
                ? [-1]
                : [];
            const payload = {
                fleetId: fleetId,
                level: zoom ?? 8,
                lat: currentCenter?.lat() ?? 13.736717,
                lon: currentCenter?.lng() ?? 100.523186,
                veh: v
            };

            const res: any = await getVehicleCurrentMap(
                payload,
                customerId,
                sta,
                cancelToken
            );

            const { status, list } = res;

            if (status === 200) {
                const newList = list ?? [];

                setMarkers(newList);
            } else {
                setMarkers([]);
            }
            setTimeout(() => {
                setIsFetchMarker(false);
            }, 200);
        } catch (e: any) {
            if (e?.response?.status === 504 || e?.code === "ERR_NETWORK") {
                AlertWarning(
                    "แจ้งเตือน!!!",
                    "เนื่องจากเงื่อนไขที่เลือกมีปริมาณข้อมูลจำนวนมาก กรุณาระบุช่วงเวลาให้น้อยลง"
                );
            }
            setMarkers([]);
            setTimeout(() => setIsFetchMarker(false), 200);
        }
    };

    const onDetailClick = async (detail: any, customerId: any, sta: any) => {
        const currentCenter = map?.getCenter();
        const zoomRaw = zoom && zoom < 15 ? 15 : zoom;
        const zoomResult = zoomRaw ?? 15;
        try {
            const payload = {
                fleetId: detail?.fleetId,
                level: zoomResult,
                lat: currentCenter?.lat() ?? 13.736717,
                lon: currentCenter?.lng() ?? 100.523186,
                veh: [detail.vehId]
            };
            const res: any = await getVehicleCurrentMap(
                payload,
                customerId,
                sta
            );

            const { status, list } = res;
            if (status === 200) {
                setZoom(zoomResult);
                const newDetail = {
                    ...detail,
                    lat: list[0]?.position?.lat,
                    lon: list[0]?.position?.lng
                };
                setMarkers(list);
                setDetail(newDetail);
                if (map) {
                    map.panTo({
                        lat: list[0]?.position?.lat,
                        lng: list[0]?.position?.lng
                    });
                } else {
                    setCenter(list[0].position);
                }
                setOpenDetail(true);
            } else {
                setDetail("");
                setMarkers([]);
                setOpenDetail(false);
            }

            // setIsFetchData(false);
            setTimeout(() => setIsDetail(false), 500);
        } catch (error: any) {
            if (
                error?.response?.status === 504 ||
                error?.code === "ERR_NETWORK"
            ) {
                AlertWarning(
                    "แจ้งเตือน!!!",
                    "เนื่องจากเงื่อนไขที่เลือกมีปริมาณข้อมูลจำนวนมาก กรุณาระบุช่วงเวลาให้น้อยลง"
                );
            }
            console.error(error);
            setDetail("");
            setMarkers([]);
            setOpenDetail(false);
            // setIsFetchData(false);
        }
    };

    const fetchMapMarkers = (
        fleetId: any,
        status: any,
        veh: any,
        customerId: any,
        vehsList: any[],
        cancelToken?: CancelToken
    ) => {
        getMapMarker(fleetId, veh, customerId, status, vehsList, cancelToken);
    };

    useEffect(() => {
        const cancelTokenSrc = axios.CancelToken.source();
        const intervalTime = autoRefresh;
        const times = intervalTime ? Number(intervalTime) : 60;

        fetchMapMarkers(
            fleetId,
            status,
            veh,
            customerId,
            vehList,
            cancelTokenSrc.token
        );

        const intervalId = setInterval(() => {
            fetchMapMarkers(
                fleetId,
                status,
                veh,
                customerId,
                vehList,
                cancelTokenSrc.token
            );
        }, times * 1000);
        return () => {
            clearInterval(intervalId);
        };
    }, [
        zoom,
        fleetId,
        status,
        veh,
        customerId,
        isDetail,
        vehList,
        vehicleList
    ]);

    useEffect(() => {
        if (detailObj) {
            onDetailClick(detailObj, customerId, status);
        }

        return () => {
            setDetail(undefined);
        };
    }, [detailObj]);

    const fetchInitialMarkers = () => {
        fetchMapMarkers(fleetId, status, veh, customerId, vehList);
    };

    const resetInterval = useCallback(() => {
        if (intervalIdRef.current) {
            clearInterval(intervalIdRef.current);
        }

        const intervalTime = autoRefresh ? Number(autoRefresh) : 60;
        intervalIdRef.current = setInterval(() => {
            fetchMapMarkers(fleetId, status, veh, customerId, vehList);
        }, intervalTime * 1000);
    }, [autoRefresh, fleetId, status, veh, customerId, vehList]);

    useEffect(() => {
        fetchInitialMarkers();
    }, [fleetId, status, veh, customerId]);

    useEffect(() => {
        resetInterval();
        return () => {
            if (intervalIdRef.current) {
                clearInterval(intervalIdRef.current);
            }
        };
    }, [resetInterval]);

    const debouncedZoomChanged = useCallback(
        debounce(() => {
            const currentZoom = map.getZoom();
            setZoom(currentZoom);
        }, 300),
        [map]
    );

    useEffect(() => {
        let zoomChangedListener: any;
        if (map) {
            zoomChangedListener = map.addListener(
                "zoom_changed",
                debouncedZoomChanged
            );
        }

        return () => {
            google.maps.event.removeListener(zoomChangedListener);
        };
    }, [map, debouncedZoomChanged]);

    useEffect(() => {
        const newVeh = vehicleList?.map(({ vehId }: any) => vehId);
        setVehList(newVeh);
    }, [vehicleList]);

    useEffect(() => {
        fetchMapMarkers(fleetId, status, veh, customerId, vehList);
    }, []);

    return (
        <>
            {isLoaded ? (
                <div className="w-full">
                    <Box
                        sx={{
                            display: "flex",
                            position: "relative",
                            flexDirection: "column",
                            alignItems: "center"
                        }}
                    >
                        <div
                            className="mt-4"
                            style={{
                                width: "100%",
                                height: "calc(100vh - 190px)"
                            }}
                        >
                            <GoogleMap
                                center={center}
                                zoom={zoom}
                                mapContainerStyle={{
                                    width: "100%",
                                    height: "calc(100vh - 190px)"
                                }}
                                onLoad={onLoad}
                                options={{
                                    mapTypeControl: true,
                                    fullscreenControl: true,
                                    zoomControl: true,
                                    streetViewControl: true
                                }}
                            >
                                {isFetchMarker ? <MapLoading /> : <></>}

                                <ToggleTraffic
                                    top={55}
                                    right={10}
                                    width={"170px"}
                                />

                                {isLoaded && map && markers?.length ? (
                                    markers?.map((marker, index) => {
                                        return marker?.areaCode ? (
                                            <Marker
                                                key={index}
                                                position={marker.position}
                                                icon={blueMarkerIcon}
                                                title={
                                                    marker?.label?.text?.toString() ??
                                                    ""
                                                }
                                                label={
                                                    marker?.label?.text?.toString()
                                                        ? {
                                                              text: `${marker?.label?.text}`,
                                                              color: "white"
                                                          }
                                                        : ""
                                                }
                                            />
                                        ) : (
                                            <MarkerRotate
                                                key={marker.vehId + "" + index}
                                                position={marker.position}
                                                url={marker.url}
                                                urlSelect={marker.urlSelect}
                                                rotation={
                                                    marker?.course ||
                                                    marker?.rotateAngle
                                                }
                                                onClick={(e: any) => {
                                                    e.preventDefault();
                                                    if (
                                                        detail?.vehId ===
                                                            marker?.vehId &&
                                                        openDetail
                                                    ) {
                                                        setDetail("");
                                                        setOpenDetail(false);
                                                    } else {
                                                        setDetail(marker);
                                                        setOpenDetail(true);
                                                    }
                                                }}
                                                label={
                                                    marker?.registration ?? ""
                                                }
                                                isActive={
                                                    detail?.vehId ===
                                                    marker?.vehId
                                                }
                                            />
                                        );
                                    })
                                ) : (
                                    <></>
                                )}

                                {detail ? (
                                    <CarDetail
                                        width={widthDetail}
                                        onClose={() => {
                                            setDetail("");
                                            setOpenDetail(false);
                                        }}
                                        openDetail={openDetail}
                                        detail={detail}
                                    ></CarDetail>
                                ) : null}
                            </GoogleMap>
                        </div>
                    </Box>
                </div>
            ) : null}
        </>
    );
};

export default TrackingListMapMonitor;

