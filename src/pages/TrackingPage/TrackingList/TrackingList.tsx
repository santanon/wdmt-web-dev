/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Stack } from "@mui/material";
import Label from "components/components/label/Label";
import { ITrackingVehicle } from "../tracking";
import { useEffect, useRef, useState } from "react";
import { getAllVehicleList } from "services/tracking/tracking-service";
import React from "react";
import "./TrackingList.css";
import { t } from "i18next";
import { useTranslation } from "react-i18next";
import axios from "axios";
import LoadingDialog from "components/components/loading-dialog/LoadingDialog";
import VirtualizedVehicleList from "components/components/carcard/VirtualizedVehicleList";
import VirtualizedVehicleGrid from "components/components/carcard/VirtualizedVehicleGrid";

type TrackingListProp = {
    fleetId: string | number;
    status: string | number;
    veh: any[];
    customerId: string | number;
    fleetList: any[];
    onVehicleListChange: (val: any) => void;
    autoRefresh: number;
};

const LabelMemo = React.memo(Label);

const TrackingList = ({
    fleetId,
    status,
    veh,
    customerId,
    fleetList,
    onVehicleListChange,
    autoRefresh
}: TrackingListProp) => {
    const { i18n } = useTranslation();
    const [vehicles, setVehicles] = useState<any[]>([]);
    const [isFetchData, setIsFetchData] = useState(false);
    const intervalIdRef = useRef<NodeJS.Timeout | null>(null);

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
            setVehicles(res?.list);
            onVehicleListChange(res?.list);
        } catch (e) {
            if (!axios.isCancel(e)) {
                // Only update state if the request was not cancelled
                setVehicles([]);
                onVehicleListChange([]);
            }
        } finally {
            setTimeout(() => setIsFetchData(false), 300);
        }
    };

    useEffect(() => {
        if (intervalIdRef.current) {
            clearInterval(intervalIdRef.current); // Clear existing interval
        }

        const times = autoRefresh ? Number(autoRefresh) : 60;

        if (fleetList.length) {
            intervalIdRef.current = setInterval(() => {
                const CancelToken = axios.CancelToken;
                const source = CancelToken.source();
                getVehicleList(fleetId, veh, status, customerId, source.token);
            }, times * 1000);
        }

        return () => {
            if (intervalIdRef.current) {
                clearInterval(intervalIdRef.current); // Clear interval on cleanup
            }
        };
    }, [autoRefresh]);

    // detect filter change
    useEffect(() => {
        const CancelToken = axios.CancelToken;
        const source = CancelToken.source();

        if (fleetList.length) {
            getVehicleList(fleetId, veh, status, customerId, source.token);
        }

        return () => {
            source.cancel("Operation canceled due to new request.");
        };
    }, [fleetId, status, veh, customerId, fleetList, i18n.language]);

    return (
        <>
            {/* <VirtualizedVehicleList items={exList} /> */}

            {isFetchData ? (
                <></>
            ) : (
                <div className="vehicles-container">
                    <Stack direction="row" spacing={1} className="w-full">
                        {vehicles.length > 1 ? (
                            vehicles.map((row: ITrackingVehicle, i: number) => (
                                <div className="vehicle-item" key={i}>
                                    <LabelMemo
                                        type="title"
                                        text={`${row.text} (${
                                            row.details.length
                                        } ${t("unit-car")})`}
                                    />
                                    <Stack
                                        direction="column"
                                        spacing={1}
                                        className="vehicle-stack"
                                    >
                                        <VirtualizedVehicleList
                                            items={row.details}
                                        />
                                    </Stack>
                                </div>
                            ))
                        ) : vehicles.length === 1 ? (
                            <div className="flex flex-col">
                                <LabelMemo
                                    type="title"
                                    text={`${
                                        (vehicles[0] as ITrackingVehicle).text
                                    } (${
                                        (vehicles[0] as ITrackingVehicle)
                                            .details.length
                                    } ${t("unit-car")})`}
                                />
                                <VirtualizedVehicleGrid
                                    items={
                                        (vehicles[0] as ITrackingVehicle)
                                            .details
                                    }
                                />
                            </div>
                        ) : null}
                    </Stack>
                </div>
            )}
            <LoadingDialog open={isFetchData} />
        </>
    );
};

export default TrackingList;

