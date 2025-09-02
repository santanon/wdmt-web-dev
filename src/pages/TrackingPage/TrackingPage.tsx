/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unsafe-optional-chaining */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { PlaceOutlined } from "@mui/icons-material";
import HeaderSection from "components/components/header-section/HeaderSection";

import React, { Suspense, useEffect, useRef, useState } from "react";

import TrackingFilter from "./TrackingFilter";
import { IFilterValue } from "./tracking";
import { useTranslation } from "react-i18next";
import { Box } from "@mui/material";
import TrackingTableMap from "./TrackingTableMap/TrackingTableMap";
import { useAutoRefresh } from "shared/context/auto-refresh";

const TrackingListMap = React.lazy(
    () => import("./TrackingListMap/TrackingListMap")
);
const TrackingMap = React.lazy(() => import("./TrackingMap"));
const TrackingList = React.lazy(() => import("./TrackingList/TrackingList"));

const TrackingPage = () => {
    const { t } = useTranslation();
    const headerRef = useRef<HTMLDivElement>(null);
    const [contentHeight, setContentHeight] = useState(0);

    const [filterValue, setFilterValue] = useState<IFilterValue>();
    const [drawingPosition, setDrawingPosition] = useState(-1);

    const [detailList, setDetailList] = useState<any[]>([]);
    const [fleetList, setFleetLists] = useState<any[]>([]);
    const { autoRefresh, setAutoRefresh } = useAutoRefresh();

    const setVehicleList = (e: any) => {
        let rawDetail: any[] = [];
        e?.forEach((o: any) => {
            rawDetail = [...rawDetail, ...o?.details];
        });

        setDetailList(rawDetail);
    };

    const handleFilterChange = async (newFilterValue: IFilterValue) => {
        setFilterValue(newFilterValue);
    };

    const handleDrawingPositionChange = async (index: number) => {
        setDrawingPosition(index);
    };

    useEffect(() => {
        const handleStorageChange = (event: StorageEvent) => {
            if (event.key === "autoRefresh") {
                setAutoRefresh(Number(event.newValue));
            }
        };

        const handleCustomStorageEvent = () => {
            const updatedValue = localStorage.getItem("autoRefresh");
            setAutoRefresh(Number(updatedValue));
        };

        // Listen for both the storage event and the custom event
        window.addEventListener("storage", handleStorageChange);
        document.addEventListener(
            "customLocalStorageChange",
            handleCustomStorageEvent
        );

        return () => {
            window.removeEventListener("storage", handleStorageChange);
            document.removeEventListener(
                "customLocalStorageChange",
                handleCustomStorageEvent
            );
        };
    }, []);

    useEffect(() => {
        const val = localStorage.getItem("autoRefresh");
        const initialValue = val ? Number(val) : 60;
        setAutoRefresh(initialValue);
    }, []);

    useEffect(() => {
        const updateHeight = () => {
            if (headerRef.current) {
                const headerHeight = headerRef.current.clientHeight;
                const marginTop = headerRef.current?.clientHeight;
                const updateHeight = 
                    window.innerHeight - (headerHeight + marginTop + 2 * 2);

                setContentHeight(updateHeight);
            }
        };

        updateHeight(); // Set height on mount
        window.addEventListener("resize", updateHeight);

        return () => window.removeEventListener("resize", updateHeight);
    }, []);

    return (
        <>
            <div ref={headerRef} className="flex flex-row fixed z-50">
                <Box sx={{ mr: "10px" }}>
                    <HeaderSection
                        icon={<PlaceOutlined />}
                        title={t("tracking")}
                        mainTitle={t("tracking")}
                    />
                </Box>
                <TrackingFilter
                    onChange={handleFilterChange}
                    onDrawingPositionChange={handleDrawingPositionChange}
                    onFleetListChange={(val) => setFleetLists(val)}
                    detailList={detailList}
                    drawingIndex={drawingPosition}
                />
            </div>
            <div
                className="relative w-full overflow-auto"
                style={{
                    height: `${contentHeight}px`,
                    marginTop: `${(headerRef.current?.clientHeight || 0) - 8}px`
                }}
            >
                <Suspense fallback={<div>Loading...</div>}>
                    {filterValue?.display === "0" ? (
                        <TrackingList
                            autoRefresh={autoRefresh}
                            fleetId={filterValue?.fleet?.id}
                            status={filterValue?.status?.id}
                            veh={filterValue?.vehicle}
                            customerId={filterValue?.customer?.id}
                            fleetList={fleetList}
                            onVehicleListChange={(e) => {
                                setVehicleList(e);
                            }}
                        />
                    ) : null}
                    {filterValue?.display === "1" ? (
                        <TrackingListMap
                            autoRefresh={autoRefresh}
                            fleetId={filterValue?.fleet?.id}
                            status={filterValue?.status?.id}
                            veh={filterValue?.vehicle}
                            customerId={filterValue?.customer?.id}
                            onVehicleListChange={(e: any) => {
                                setVehicleList(e);
                            }}
                        />
                    ) : null}
                    {filterValue?.display === "2" ? (
                        <TrackingMap
                            autoRefresh={autoRefresh}
                            fleetId={filterValue?.fleet?.id}
                            status={filterValue?.status?.id}
                            vehId={filterValue?.vehicle}
                            customerId={filterValue?.customer?.id}
                            drawingPosition={drawingPosition}
                            onVehicleListChange={(e: any) => {
                                setVehicleList(e);
                            }}
                            onDrawingPositionChange={() => {
                                setDrawingPosition(-1);
                            }}
                        />
                    ) : null}
                    {filterValue?.display === "3" ? (
                        <TrackingTableMap
                            autoRefresh={autoRefresh}
                            fleetId={filterValue?.fleet?.id}
                            status={filterValue?.status?.id}
                            vehId={filterValue?.vehicle}
                            customerId={filterValue?.customer?.id}
                        />
                    ) : null}
                </Suspense>
            </div>
        </>
    );
};

export default TrackingPage;

