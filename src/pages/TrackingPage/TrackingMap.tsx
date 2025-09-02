/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
import {
    GoogleMap,
    Marker,
    Polyline,
    useLoadScript
} from "@react-google-maps/api";
import { useCallback, useEffect, useRef, useState } from "react";

import axios from "axios";
import { getLang, getUserInfoKey } from "shared/util/localstorageUtil";
// import { AlertError } from "shared/services/alertService";
import MarkerRotate from "components/components/custom-marker/marker-rotate";
import {
    getAllVehicleList,
    getCarColor
} from "services/tracking/tracking-service";
import TrackingZone from "./TrackingZone/TrackingZone";
import MapLoading from "./MapComponent/MapLoading";
import ToggleTraffic from "./MapComponent/ToggleTraffic";
import TrackingRoute from "./TrackingRoute/TrackingRoute";
import MapShape from "./MapComponent/MapShape";
import TrackingMarker from "./TrackingMarker/TrackingMarker";
import CarDetail from "components/components/carcard/CarDetail";
import { axiosBaseInstance } from "shared/services/axiosService";
import FixMarker from "./FixMarker";

type TrackingMapProp = {
    fleetId: string | number;
    status: string | number;
    customerId: string | number;
    vehId: any[];
    onClickZoneCnt?: number;
    drawingPosition: number;
    onVehicleListChange: (val: any) => void;
    onDrawingPositionChange: () => void;
    autoRefresh: number;
};

const libraries: any = ["drawing", "places"];

const TrackingMap = ({
    fleetId,
    vehId,
    status,
    customerId,
    drawingPosition,
    onVehicleListChange,
    onDrawingPositionChange,
    autoRefresh
}: // onClickZoneCnt,
TrackingMapProp) => {
    const [zoom, setZoom] = useState(6);
    const [center] = useState({ lat: 13.736717, lng: 100.523186 });
    const [markers, setMarkers] = useState<any[]>([]);
    const [polylines] = useState<any[]>([]);

    const [openDetail, setOpenDetail] = useState(false);
    const [detail, setDetail] = useState<any>();
    const [map, setMap] = useState<any>(null);

    const [isLoading, setIsLoading] = useState(false);
    const [isFirstLoad, setIsFirstLoad] = useState(true);

    const [openZone, setOpenZone] = useState(false);
    const [openRoute, setOpenRoute] = useState(false);
    const [openMarker, setOpenMarker] = useState(false);
    const [isFetchMarker, setIsFetchMarker] = useState(false);
    const [isShowShape, setIsShowShape] = useState(true);
    const [vehicleList, setVehicleList] = useState<any[]>([]);

    const [cntZone, setCntZone] = useState(0);
    const [cntRoute, setCntRoute] = useState(0);
    const [cntMarker, setCntMarker] = useState(0);

    const intervalIdRef = useRef<NodeJS.Timeout | null>(null);

    const { isLoaded } = useLoadScript({
        id: "google-map-script",
        googleMapsApiKey: import.meta.env.VITE_GOOGLEMAP_API,
        libraries
    });

    const blueMarkerIcon = {
        path: "M-10,0a10,10 0 1,0 20,0a10,10 0 1,0 -20,0",
        fillColor: "#003E51",
        fillOpacity: 1,
        strokeColor: "black",
        strokeWeight: 2,
        scale: 1.5
    };

    // Define the debounce timer type
    let debounceTimer: ReturnType<typeof setTimeout> | null = null;

    // Debounce function with TypeScript annotations
    const debounce = (callback: () => void, time: number) => {
        if (debounceTimer !== null) clearTimeout(debounceTimer);
        debounceTimer = setTimeout(callback, time);
    };

    const getVehicleCurrent = async (
        fleet?: string | number,
        veh?: any[],
        sta?: string | number,
        customer?: string | number,
        cancelToken?: any
    ) => {
        setMarkers([]);
        setIsFetchMarker(true);
        if (!isLoading && isFirstLoad) setIsLoading(true);

        try {
            const profileId = getUserInfoKey("profileId");
            let vehIdList =
                veh && veh?.length ? veh?.map((o) => Number(o?.id)) : [];
            if (fleet === "0") fleet = "";
            if (sta !== 9999) {
                vehIdList = vehicleList;
            }
            const payload = {
                fleetId: fleet,
                level: zoom,
                lat: 13.7161693572998,
                lon: 100.796600341797,
                veh: vehIdList
            };
            const res = await axiosBaseInstance.post(
                `${
                    import.meta.env.VITE_BASE_URL
                }/api/v1/tracking/vehicle-current-map/${profileId}?lan=${getLang()}&status=${
                    sta ?? ""
                }&customerId=${customer ?? ""}`,
                payload,
                { cancelToken }
            );

            const { data, status } = res;

            if (status === 200 && Array.isArray(data?.result)) {
                const list = data?.result?.map((o: any) => {
                    return {
                        ...o,
                        position: {
                            lat: o?.lat,
                            lng: o?.lon
                        },
                        url: getCarColor(o?.vehColor, o?.vehicleType),
                        urlSelect: getCarColor(
                            o?.vehColor,
                            o?.vehicleType,
                            true
                        ),
                        rotationAngle: o?.course || 0
                    };
                });

                setMarkers(list);
                // setCenter(list[0].position);
            } else {
                setMarkers([]);
            }

            if (isFirstLoad) {
                setTimeout(() => {
                    setIsLoading(false);
                }, 500);
                setIsFirstLoad(false);
            }
            setTimeout(() => setIsFetchMarker(false), 200);
        } catch (e: any) {
            setIsFirstLoad(false);
            setIsLoading(false);
            setTimeout(() => setIsFetchMarker(false), 200);
            // AlertError("Error !!", e.toString());
        }
    };

    const getVehicleList = async (
        fleet: string | number,
        vehId: any[],
        status: string | number,
        customer: string | number,
        cancelToken?: any
    ) => {
        setIsFetchMarker(true);
        try {
            const res: any = await getAllVehicleList(
                fleet === 0 ? "" : fleet,
                vehId,
                status,
                customer === 0 ? "" : customer,
                cancelToken
            );
            let rawVeh: any[] = [];
            if (status !== 9999) {
                res?.list?.forEach(({ details }: any) => {
                    const rawVehList = details?.map(({ vehId }: any) => vehId);
                    rawVeh = [...rawVeh, ...rawVehList];
                });
            }
            setVehicleList(rawVeh);
            onVehicleListChange(res?.list);
            getVehicleCurrent(fleetId, rawVeh, status, customerId, cancelToken);
        } catch (e: any) {
            setVehicleList([]);
            onVehicleListChange([]);
            getVehicleCurrent(fleetId, [], status, customerId, cancelToken);
        }
    };

    const resetInterval = useCallback(() => {
        if (intervalIdRef.current) {
            clearInterval(intervalIdRef.current); // Clear existing interval
        }

        const intervalTime = autoRefresh ? Number(autoRefresh) : 60;
        intervalIdRef.current = setInterval(() => {
            getVehicleList(fleetId, vehId, status, customerId);
        }, intervalTime * 1000);
    }, [autoRefresh, fleetId, vehId, status, customerId]);

    useEffect(() => {
        const cancelTokenSrc = axios.CancelToken.source();

        // Initial fetch
        getVehicleList(
            fleetId,
            vehId,
            status,
            customerId,
            cancelTokenSrc.token
        );

        // Reset the interval
        resetInterval();

        return () => {
            if (intervalIdRef.current) {
                clearInterval(intervalIdRef.current); // Cleanup interval
            }
            cancelTokenSrc.cancel("Request canceled due to cleanup."); // Cleanup axios request
        };
    }, [resetInterval]);

    // useEffect
    useEffect(() => {
        const cancelTokenSrc = axios.CancelToken.source();
        let intervalId: any;
        debounce(() => {
            getVehicleList(
                fleetId,
                vehId,
                status,
                customerId,
                cancelTokenSrc.token
            );
            const intervalTime = autoRefresh;
            const times = intervalTime ? Number(intervalTime) : 60;
            intervalId = setInterval(() => {
                getVehicleList(
                    fleetId,
                    vehId,
                    status,
                    customerId,
                    cancelTokenSrc.token
                );
            }, times * 1000);
        }, 300);

        return () => {
            if (intervalId) clearInterval(intervalId);
        };
    }, [zoom, fleetId, vehId, status, customerId]);

    const onLoad = useCallback(function callback(map: any) {
        setMap(map);
    }, []);

    const onUnmount = useCallback(function callback(_map: any) {
        setMap(null);
    }, []);

    const hideSettingRight = () => {
        setOpenZone(false);
        setOpenRoute(false);
        setOpenMarker(false);
    };

    useEffect(() => {
        switch (drawingPosition) {
            case 0:
                setOpenZone(true);
                setOpenRoute(false);
                setOpenMarker(false);
                setOpenDetail(false);
                break;
            case 1:
                setOpenZone(false);
                setOpenRoute(true);
                setOpenMarker(false);
                setOpenDetail(false);
                break;
            case 2:
                setOpenZone(false);
                setOpenRoute(false);
                setOpenMarker(true);
                setOpenDetail(false);
                break;
            default:
                hideSettingRight();
                break;
        }
    }, [drawingPosition]);

    // Listen for zoom changes
    if (map) {
        map.addListener("zoom_changed", () => {
            debounce(() => setZoom(map.getZoom()), 300);
        });
    }

    return (
        <>
            {isLoaded ? (
                <div
                    className="mt-4"
                    style={{
                        width: "100%",
                        minHeight: "-webkit-fill-available"
                    }}
                >
                    <GoogleMap
                        center={center}
                        zoom={zoom}
                        mapContainerStyle={{
                            width: "100%",
                            height: "calc(100vh - 200px)"
                        }}
                        onLoad={onLoad}
                        onUnmount={onUnmount}
                        options={{
                            mapTypeControl: true,
                            fullscreenControl: true,
                            zoomControl: true,
                            streetViewControl: true
                        }}
                    >
                        <Polyline
                            key={"pl1"}
                            path={
                                polylines && polylines?.length ? polylines : []
                            }
                            options={{
                                strokeColor: "#FF0000",
                                strokeOpacity: 0.6,
                                strokeWeight: 6
                            }}
                        />

                        <ToggleTraffic top={55} right={10} width={"170px"} />
                        {zoom >= 12 && <FixMarker />}

                        {isFetchMarker ? <MapLoading /> : <></>}
                        {markers?.map((marker, index) => {
                            return marker?.areaCode ? (
                                <Marker
                                    key={index}
                                    position={marker.position}
                                    icon={blueMarkerIcon}
                                    title={marker?.total?.toString() ?? ""}
                                    label={{
                                        text: `${marker?.total}`,
                                        color: "white"
                                    }}
                                />
                            ) : (
                                <MarkerRotate
                                    key={index}
                                    position={marker.position}
                                    url={marker.url}
                                    urlSelect={marker.urlSelect}
                                    rotation={
                                        marker?.course || marker?.rotateAngle
                                    }
                                    onClick={() => {
                                        if (
                                            detail &&
                                            marker?.vehId !== detail?.vehId
                                        ) {
                                            setDetail(marker);
                                        } else if (
                                            detail &&
                                            marker?.vehId == detail?.vehId
                                        ) {
                                            setDetail("");
                                            setOpenDetail(false);
                                        } else {
                                            const rawDetail = !openDetail;
                                            setDetail(marker);
                                            setOpenDetail(rawDetail);
                                            if (rawDetail) {
                                                onDrawingPositionChange();
                                                hideSettingRight();
                                            }
                                        }
                                    }}
                                    label={marker?.registration ?? ""}
                                    isActive={marker?.vehId === detail?.vehId}
                                />
                            );
                        })}

                        {openZone ? (
                            <TrackingZone
                                map={map}
                                fleetId={fleetId}
                                drawingPosition={drawingPosition}
                                onRefreshZone={() =>
                                    setCntZone((preVal) => preVal + 1)
                                }
                                onClose={() => {
                                    onDrawingPositionChange();
                                    setOpenZone(false);
                                }}
                                onEditList={(e: any) => {
                                    if (e) {
                                        setIsShowShape(false);
                                        if (e?.clockwise) {
                                            // circle
                                            const rawCenter = {
                                                lat: e.lat,
                                                lng: e.lon
                                            };
                                            if (map) {
                                                setZoom(15);
                                                map.panTo(rawCenter);
                                            }
                                        } else {
                                            // polygon
                                            const firstPoint = e?.details[0];
                                            const rawCenter = {
                                                lat: firstPoint.lat,
                                                lng: firstPoint.lon
                                            };
                                            if (map) {
                                                setZoom(15);
                                                map.panTo(rawCenter);
                                            }
                                        }
                                    } else {
                                        setIsShowShape(true);
                                    }
                                }}
                                onDrawShapeClick={(val: any) => {
                                    console.log("val ", val);
                                    if (val?.clockwise) {
                                        // circle
                                        const rawCenter = {
                                            lat: val.lat,
                                            lng: val.lon
                                        };
                                        if (map) {
                                            setZoom(15);
                                            map.panTo(rawCenter);
                                        }
                                    } else {
                                        // polygon
                                        const firstPoint = val?.details[0];
                                        const rawCenter = {
                                            lat: firstPoint.lat,
                                            lng: firstPoint.lon
                                        };
                                        if (map) {
                                            setZoom(15);
                                            map.panTo(rawCenter);
                                        }
                                    }
                                }}
                            />
                        ) : null}

                        {openRoute ? (
                            <TrackingRoute
                                fleetId={fleetId}
                                drawingPosition={drawingPosition}
                                onRefreshRoute={() =>
                                    setCntRoute((preVal) => preVal + 1)
                                }
                                onClose={() => {
                                    onDrawingPositionChange();
                                    setOpenRoute(false);
                                }}
                                onEditList={(e: any) => {
                                    setZoom(14);
                                    if (e) {
                                        const rawList = e?.details;
                                        const indexCenter = Math.ceil(
                                            rawList?.length / 2
                                        );
                                        const firstPoint =
                                            e?.details[indexCenter];
                                        const rawCenter = {
                                            lat: firstPoint.lat,
                                            lng: firstPoint.lon
                                        };
                                        if (map) {
                                            setTimeout(
                                                () => map.panTo(rawCenter),
                                                200
                                            );
                                        }
                                        setIsShowShape(false);
                                    } else {
                                        setIsShowShape(true);
                                    }
                                }}
                                onListClicked={(e: any) => {
                                    setZoom(14);
                                    const rawList = e?.details;
                                    const indexCenter = Math.ceil(
                                        rawList?.length / 2
                                    );
                                    const firstPoint = e?.details[indexCenter];
                                    const rawCenter = {
                                        lat: firstPoint.lat,
                                        lng: firstPoint.lon
                                    };
                                    if (map) {
                                        setTimeout(
                                            () => map.panTo(rawCenter),
                                            200
                                        );
                                    }
                                }}
                            />
                        ) : null}

                        {openMarker ? (
                            <TrackingMarker
                                drawingPosition={drawingPosition}
                                fleetId={fleetId}
                                map={map}
                                onRefreshMarker={() =>
                                    setCntMarker((preVal) => preVal + 1)
                                }
                                onClose={() => {
                                    onDrawingPositionChange();
                                    setOpenMarker(false);
                                }}
                                onListClicked={(e: any) => {
                                    console.log(e);
                                    if (zoom < 10 && zoom !== 15) {
                                        setZoom(15);
                                    }

                                    const rawCenter = {
                                        lat: e?.position?.lat,
                                        lng: e?.position?.lng
                                    };
                                    if (map) {
                                        setTimeout(
                                            () => map.panTo(rawCenter),
                                            200
                                        );
                                    }
                                }}
                                onEditList={(e: any) => {
                                    console.log(e);
                                    if (e) {
                                        setIsShowShape(false);
                                        const rawCenter = {
                                            lat: e?.lat,
                                            lng: e?.lon
                                        };
                                        if (map) {
                                            setZoom(15);
                                            map.panTo(rawCenter);
                                        }
                                    } else {
                                        setIsShowShape(true);
                                    }
                                }}
                            />
                        ) : null}

                        {detail ? (
                            <CarDetail
                                onClose={() => {
                                    setDetail("");
                                    setOpenDetail(false);
                                }}
                                openDetail={openDetail}
                                detail={detail}
                                width="calc(95vw - 100px)"
                            ></CarDetail>
                        ) : null}

                        {isShowShape ? (
                            <MapShape
                                fleetId={fleetId}
                                onShapeChange={(e: any) => {
                                    if (e.polygon.length) {
                                        // setCenter(e.polygon[0].paths[0]);
                                        // setZoom(15);
                                    } else if (e.circle.length) {
                                        // setCenter({ lat: e.circle[0].lat, lng: e.circle[0].lon });
                                        // setZoom(15);
                                    }
                                }}
                                cntZone={cntZone}
                                cntRoute={cntRoute}
                                cntMarker={cntMarker}
                            />
                        ) : null}
                    </GoogleMap>
                </div>
            ) : (
                <div>Loading...</div>
            )}
        </>
    );
};

export default TrackingMap;

