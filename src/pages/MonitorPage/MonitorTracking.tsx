/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import {
    SxProps,
    Card,
    CardContent,
    Divider,
    Box,
    Typography
} from "@mui/material";
import { GoogleMap, useLoadScript } from "@react-google-maps/api";

import axios, { CancelToken } from "axios";
import { IDropdown } from "components/components/dropdown/DropDown";
import { useCallback, useEffect, useRef, useState } from "react";
import { getLang, getUserInfo } from "shared/util/localstorageUtil";
import Grid from "@mui/material/Unstable_Grid2";
import AutoCompleteSingle from "components/components/auto-complete/AutoCompleteSingle";
import { getCarColor } from "services/tracking/tracking-service";
import MarkerRotate from "components/components/custom-marker/marker-rotate";
import { useTranslation } from "react-i18next";
import { formatDateTime2 } from "shared/util/format";
import { AlertWarning } from "shared/services/alertService";
import { axiosBaseInstance } from "shared/services/axiosService";

type MonitorTrackingProp = {
    fleetId: string | number;
    customerId: string | number;
    onVehicleListChange: (list: any) => void;
};

const MonitorTracking = ({
    fleetId,
    customerId,
    onVehicleListChange
}: MonitorTrackingProp) => {
    const [vehicleList, setVehicleList] = useState<any[]>([]);

    const getVehicleList = async (
        fleet?: string | number,
        customer?: string | number
    ) => {
        try {
            const userInfo = getUserInfo();
            if (userInfo?.profileId) {
                if (fleet === 0) fleet = "";
                if (customer === 0) customer = "";
                const res = await axiosBaseInstance.get(
                    `${import.meta.env.VITE_BASE_URL}/api/v1/lookup/vehicle/${
                        userInfo?.profileId
                    }?fleetId=${fleet ?? ""}&customerId=${customer ?? ""}`
                );
                const { status, data } = res;

                if (status === 200) {
                    const list = data?.result;
                    setVehicleList(list ?? []);
                } else {
                    setVehicleList([]);
                }
            }
        } catch (e: any) {
            if (e?.response?.status === 504 || e?.code === "ERR_NETWORK") {
                AlertWarning(
                    "แจ้งเตือน!!!",
                    "เนื่องจากเงื่อนไขที่เลือกมีปริมาณข้อมูลจำนวนมาก กรุณาระบุช่วงเวลาให้น้อยลง"
                );
            }
            setVehicleList([]);
        }
    };

    useEffect(() => {
        getVehicleList(fleetId, customerId);
    }, [fleetId, customerId]);

    useEffect(() => {
        onVehicleListChange(vehicleList);
    }, [vehicleList]);
    return (
        <Grid
            container
            spacing={1}
            alignItems="stretch"
            style={{ height: "calc(100vh - 180px)" }}
        >
            <Grid
                xs={6}
                display="flex"
                justifyContent="center"
                alignItems="center"
            >
                <MapCardDetail vehicleList={vehicleList}></MapCardDetail>
            </Grid>
            <Grid
                xs={6}
                display="flex"
                justifyContent="center"
                alignItems="center"
            >
                <MapCardDetail vehicleList={vehicleList}></MapCardDetail>
            </Grid>
            <Grid
                xs={6}
                display="flex"
                justifyContent="center"
                alignItems="center"
            >
                <MapCardDetail vehicleList={vehicleList}></MapCardDetail>
            </Grid>
            <Grid
                xs={6}
                display="flex"
                justifyContent="center"
                alignItems="center"
            >
                <MapCardDetail vehicleList={vehicleList}></MapCardDetail>
            </Grid>
        </Grid>
    );
};

export default MonitorTracking;

type MapCardDetailProp = {
    vehicleList: IDropdown[];
};

interface IVehicleDetail {
    evtDesc: string;
    evtColor: string;
    lat: number;
    location: string;
    lon: number;
    maxSpeed: number;
    registration: string;
    speed: number;
    vehId: number;
    timestamp: string;
}

export interface IPosition {
    position: ILatLon;
}

interface ILatLon {
    lat: number;
    lng: number;
}

export const MapCardDetail = ({ vehicleList }: MapCardDetailProp) => {
    const { t } = useTranslation();
    const [list, setList] = useState<any[]>([]);
    const [vehicle, setVehicle] = useState<any>();
    const [vehicleDetail, setVehicleDetail] = useState<IVehicleDetail | null>();
    const [markers, setMarkers] = useState<any[]>([]);
    const [center, setCenter] = useState({ lat: 13.736717, lng: 100.523186 });
    const [zoom, setZoom] = useState(4.2);

    const width = "100%";

    const { isLoaded } = useLoadScript({
        googleMapsApiKey: import.meta.env.VITE_GOOGLEMAP_API
    });

    const handleVehicleChange = useCallback(
        async (val: any, cancelToken?: CancelToken) => {
            if (val) {
                setZoom(15);
                setVehicle(val);
                const res = await axiosBaseInstance.get(
                    `${import.meta.env.VITE_BASE_URL}/api/v1/monitor/vehicle/${
                        val?.id
                    }?lan=${getLang()}`,
                    {
                        cancelToken
                    }
                );
                const { status, data } = res;
                if (status === 200) {
                    const position = {
                        lat: data?.result?.lat,
                        lng: data?.result?.lon
                    };
                    setVehicleDetail(data?.result);

                    setMarkers([
                        {
                            ...data?.result,
                            position: position,
                            url: getCarColor(
                                data?.result?.vehColor,
                                data?.result?.vehicleType
                            ),
                            urlSelect: getCarColor(
                                data?.result?.vehColor,
                                data?.result?.vehicleType,
                                true
                            )
                        }
                    ]);
                    if (mapRef.current) {
                        mapRef.current.panTo(position);
                    } else {
                        setCenter(position);
                    }
                }
            }
        },
        []
    );

    useEffect(() => {
        const cancelTokenSrc = axios.CancelToken.source();

        const intervalId = setInterval(
            () => handleVehicleChange(vehicle, cancelTokenSrc.token),
            5000
        );
        return () => {
            clearInterval(intervalId);

            cancelTokenSrc.cancel("Cancel interval");
        };
    }, [handleVehicleChange, vehicle]);

    useEffect(() => {
        setList(vehicleList);
        setVehicle(null);
        setVehicleDetail(null);
        setMarkers([]);
        setZoom(4.2);

        return () => {
            setList([]);
        };
    }, [vehicleList]);

    const row1Sty = {
        borderBottom: `1px solid rgba(0, 62, 81, 0.1)`,
        paddingBottom: "4px !important",
        paddingTop: "4px !important"
    };

    const row2Sty = {
        paddingBottom: "5px !important"
    };

    const mapSty = {
        width,
        minHeight: 116,
        marginLeft: 0
    };

    const mapRef = useRef<google.maps.Map>();

    const onLoad = useCallback((map: google.maps.Map) => {
        mapRef.current = map;
    }, []);

    return (
        <Card className="w-full h-full flex flex-col justify-start mt-4">
            <div
                className="flex flex-auto"
                style={{
                    width: "100%",
                    padding: 0
                }}
            >
                {isLoaded ? (
                    <GoogleMap
                        center={center}
                        zoom={zoom}
                        mapContainerStyle={mapSty}
                        onLoad={onLoad}
                        options={{
                            mapTypeControl: true,
                            mapTypeControlOptions: {
                                style: window.google.maps.MapTypeControlStyle
                                    .DEFAULT,
                                position:
                                    window.google.maps.ControlPosition.TOP_RIGHT
                            },
                            fullscreenControl: true,
                            zoomControl: true,
                            streetViewControl: false
                        }}
                    >
                        {vehicleDetail?.timestamp ? (
                            <div
                                style={{
                                    position: "absolute",
                                    top: 10,
                                    right: 230,
                                    width: "22%",
                                    minWidth: "fit-content"
                                }}
                            >
                                <Box
                                    sx={{
                                        background: "white",
                                        opacity: 0.99,
                                        borderRadius: "5px",
                                        px: "10px",
                                        py: "5px",
                                        fontSize: "14px"
                                    }}
                                >
                                    {vehicleDetail?.timestamp
                                        ? formatDateTime2(
                                              vehicleDetail?.timestamp
                                          )
                                        : ""}
                                </Box>
                            </div>
                        ) : null}

                        <div
                            style={{
                                position: "absolute",
                                top: 5,
                                left: 5,
                                width: "30%",
                                minWidth: 180
                            }}
                        >
                            <Box
                                sx={{
                                    background: "white",
                                    opacity: 0.99,
                                    borderRadius: "10px"
                                }}
                            >
                                <div className="w-full">
                                    <AutoCompleteSingle
                                        option={list}
                                        value={vehicle}
                                        onChange={handleVehicleChange}
                                        placeholder={t("selectLicensePlate")}
                                    />
                                </div>
                            </Box>
                        </div>

                        {isLoaded &&
                            mapRef.current &&
                            markers?.length > 0 &&
                            markers?.map((marker: any, index: number) => (
                                <MarkerRotate
                                    key={index}
                                    position={marker.position}
                                    url={marker.url}
                                    urlSelect={marker.urlSelect}
                                    rotation={
                                        marker?.course || marker?.rotateAngle
                                    }
                                    onClick={() => {}}
                                    label={marker?.registration}
                                />
                            ))}
                    </GoogleMap>
                ) : null}
            </div>
            <CardContent sx={{ paddingBottom: "10px !important" }}>
                <Box sx={{ flexGrow: 1, width: "100%" }}>
                    <Grid
                        container
                        spacing={1}
                        sx={{
                            paddingTop: "0px !important",
                            paddingRight: "0px !important",
                            marginRight: "0px !important"
                        }}
                    >
                        <Grid xs={4} sx={row1Sty}>
                            <CardDesc
                                title={t("licensePlate")}
                                content={vehicleDetail?.registration ?? " - "}
                            />
                        </Grid>
                        <Divider orientation="vertical" flexItem />
                        <Grid xs={7.9} sx={row1Sty}>
                            <CardDesc
                                title={t("place")}
                                content={vehicleDetail?.location ?? " - "}
                            />
                        </Grid>
                        <Grid xs={4} sx={row2Sty}>
                            <CardDesc
                                title={t("speed")}
                                content={
                                    `${
                                        vehicleDetail?.speed === 0 ||
                                        vehicleDetail?.speed
                                            ? vehicleDetail?.speed +
                                              ` ${t("monitor-history-km-hr")}`
                                            : " - "
                                    }` || " - "
                                }
                            />
                        </Grid>
                        <Divider orientation="vertical" flexItem />
                        <Grid xs={7.9} sx={row2Sty}>
                            <CardDesc
                                title={t("event")}
                                content={vehicleDetail?.evtDesc ?? " - "}
                                contentColor={vehicleDetail?.evtColor}
                            />
                        </Grid>
                    </Grid>
                </Box>
            </CardContent>
        </Card>
    );
};

type CardDescProp = {
    title: string;
    content: string;
    contentColor?: string;
};

const CardDesc = ({ title, content, contentColor }: CardDescProp) => {
    const sty: SxProps = { boxShadow: "none", padding: 0 };

    return (
        <>
            <Box sx={sty} className="flex flex-row mt-2">
                <p className="text-sm font-semibold min-w-fit">{title} :</p>
                <Typography
                    className="ml-2 mt-0.5 text-xs font-light"
                    sx={{
                        color: contentColor ? `${contentColor} !important` : "",
                        fontWeight:
                            contentColor === "#ff0000" ? "600 !important" : 300
                    }}
                >
                    {content}
                </Typography>
            </Box>
        </>
    );
};

