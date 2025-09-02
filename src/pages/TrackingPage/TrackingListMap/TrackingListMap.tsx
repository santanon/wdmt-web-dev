/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { ChevronLeft, ChevronRight } from "@mui/icons-material";
import { Stack, Skeleton, Box, IconButton } from "@mui/material";
import CarCard from "components/components/carcard/CarCard";
import { useEffect, useRef, useState } from "react";
import { ITrackingVehicleDetail } from "../tracking";
import Label from "components/components/label/Label";

import { getAllVehicleList } from "services/tracking/tracking-service";

import React from "react";
import TrackingListMapMonitor from "./TrackingListMapMonitor";
import { useTranslation } from "react-i18next";
import { AlertWarning } from "shared/services/alertService";
import axios from "axios";

type TrackingListMapProp = {
    fleetId: string | number;
    status: string | number;
    customerId: string | number;
    veh: any[];
    onVehicleListChange: (val: any) => void;
    autoRefresh: number;
};

const CarCardMemo = React.memo(CarCard);
const LabelMemo = React.memo(Label);

const TrackingListMap = ({
    fleetId,
    status,
    veh,
    customerId,
    onVehicleListChange,
    autoRefresh
}: TrackingListMapProp) => {
    const { i18n } = useTranslation();
    // local state
    const [rennderIndex, setRenderIndex] = useState(0);
    const [isFetchData, setIsFetchData] = useState<boolean>(false);
    const [vehicles, setVehicles] = useState<any[]>();
    const [detailObj, setDetailObj] = useState<any>();
    const intervalIdRef = useRef<NodeJS.Timeout | null>(null);

    // local constant

    const getVehicleList = async (
        fleet: string | number,
        vehId: any[],
        status: string | number,
        customer: string | number,
        cancelToken?: any
    ) => {
        try {
            setIsFetchData(true);
            const res: any = await getAllVehicleList(
                fleet === 0 ? "" : fleet,
                vehId,
                status,
                customer === 0 ? "" : customer,
                cancelToken
            );

            if (rennderIndex <= res?.list?.length) {
                setRenderIndex(0);
            }

            setVehicles(res?.list);
            setIsFetchData(false);
            onVehicleListChange(res?.list);
        } catch (e: any) {
            if (e?.response?.status === 504 || e?.code === "ERR_NETWORK") {
                AlertWarning(
                    "แจ้งเตือน!!!",
                    "เนื่องจากเงื่อนไขที่เลือกมีปริมาณข้อมูลจำนวนมาก กรุณาระบุช่วงเวลาให้น้อยลง"
                );
            }
            setIsFetchData(false);
            setVehicles([]);
            onVehicleListChange([]);
        }
    };

    useEffect(() => {
        const CancelToken = axios.CancelToken;
        const source = CancelToken.source();

        // Clear existing interval
        if (intervalIdRef.current) {
            clearInterval(intervalIdRef.current);
        }

        const times = autoRefresh ? Number(autoRefresh) : 60;

        // Set new interval
        intervalIdRef.current = setInterval(() => {
            getVehicleList(fleetId, veh, status, customerId, source.token);
        }, times * 1000);

        return () => {
            // Cleanup interval and cancel token
            if (intervalIdRef.current) {
                clearInterval(intervalIdRef.current);
            }
            source.cancel("Operation canceled due to new request.");
        };
    }, [autoRefresh, fleetId, status, veh, customerId, i18n.language]);

    useEffect(() => {
        const CancelToken = axios.CancelToken;
        const source = CancelToken.source();

        getVehicleList(fleetId, veh, status, customerId, source.token);

        return () => {
            source.cancel("Operation canceled due to new request.");
        };
    }, [fleetId, status, veh, customerId, i18n.language]);

    const calHeight = "calc(100vh - 190px)";

    return (
        <>
            <div className="flex flex-row">
                {isFetchData ? (
                    <Stack
                        className="mr-4"
                        direction={"row"}
                        spacing={1}
                        style={{ marginTop: -window.screen.height * 0.1 }}
                    >
                        <Skeleton width={360} height={calHeight} />
                    </Stack>
                ) : vehicles?.length ? (
                    <div className={`w-1/4 mr-4`}>
                        <Box className="flex flex-row justify-between">
                            <IconButton
                                onClick={(e) => {
                                    e.preventDefault();
                                    const newIndex = rennderIndex - 1;
                                    setRenderIndex(newIndex);
                                }}
                                disabled={
                                    vehicles?.length === 1 || rennderIndex === 0
                                }
                            >
                                <ChevronLeft />
                            </IconButton>
                            <Box sx={{ mt: 1 }}>
                                <LabelMemo
                                    type="title"
                                    text={
                                        vehicles?.length
                                            ? vehicles[rennderIndex]?.text
                                            : ""
                                    }
                                ></LabelMemo>
                            </Box>
                            <IconButton
                                disabled={
                                    vehicles?.length === 1 ||
                                    rennderIndex === vehicles?.length
                                }
                                onClick={(e) => {
                                    e.preventDefault();

                                    const newIndex = rennderIndex + 1;
                                    if (newIndex === vehicles?.length) {
                                        setRenderIndex(0);
                                    } else {
                                        setRenderIndex(newIndex);
                                    }
                                }}
                            >
                                <ChevronRight />
                            </IconButton>
                        </Box>
                        <Stack
                            direction="column"
                            spacing={1}
                            sx={{
                                height: "calc(100vh - 220px)",
                                overflow: "hidden",
                                overflowY: "scroll",
                                paddingRight: 1
                            }}
                        >
                            {vehicles?.length ? (
                                vehicles[rennderIndex]?.details.map(
                                    (c: ITrackingVehicleDetail, j: number) => (
                                        <CarCardMemo
                                            className="cursor-pointer"
                                            onClick={() => {
                                                // setIsDetail(true);
                                            }}
                                            onLabelClick={() => {
                                                setTimeout(
                                                    () => setDetailObj(c),
                                                    100
                                                );
                                            }}
                                            key={`${j}`}
                                            detail={c}
                                        ></CarCardMemo>
                                    )
                                )
                            ) : (
                                <></>
                            )}
                        </Stack>
                    </div>
                ) : (
                    <div className="w-1/4 mr-4"></div>
                )}
                <TrackingListMapMonitor
                    autoRefresh={autoRefresh}
                    fleetId={fleetId}
                    status={status}
                    customerId={customerId}
                    veh={veh}
                    detailObj={detailObj}
                    vehicleList={
                        vehicles?.length ? vehicles[rennderIndex]?.details : []
                    }
                />
            </div>
        </>
    );
};

export default TrackingListMap;

