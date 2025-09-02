/* eslint-disable @typescript-eslint/no-explicit-any */
import { Close } from "@mui/icons-material";
import { Box, IconButton, Tab, Tabs } from "@mui/material";
import Label from "components/components/label/Label";
import React, { useState } from "react";

import TrackingCreateZone from "./TrackingZoneCreate";
import TrackingZoneList from "./TrackingZoneList";
import TrackingZoneVehicle from "./TrackingZoneVehicle";
import { useTranslation } from "react-i18next";

type TrackingZoneProps = {
    fleetId: string | number;
    drawingPosition: number;
    map: any;

    onClose: () => void;
    onDrawShapeClick: (val: any) => void;
    onEditList: (val: any) => void;
    onRefreshZone: () => void;
};

export default function TrackingZone({
    fleetId,
    drawingPosition,
    map,
    onClose,
    onDrawShapeClick,
    onEditList,
    onRefreshZone
}: TrackingZoneProps) {
    const { t } = useTranslation();
    const [value, setValue] = useState(0);
    const [forceClose, setForceClose] = useState(0);
    const [forceClear, setForceClear] = useState(0);

    const handleTabChange = (
        _event: React.SyntheticEvent | null,
        newValue: any
    ) => {
        setForceClear((preVal) => preVal + 1);
        setTimeout(() => setValue(newValue), 100);
    };

    const closeZone = (e: any) => {
        e?.preventDefault();
        setForceClose((preVal) => preVal + 1);
        setTimeout(() => onClose(), 100);
    };

    const gotoZoneList = () => {
        handleTabChange(null, 1);
    };

    return (
        <>
            <div
                style={{
                    position: "absolute",
                    top: 0,
                    right: 0,
                    bottom: 1,
                    width: "25rem",
                    height: "100%"
                }}
            >
                <Box
                    sx={{
                        height: "100%",
                        background: "white",
                        padding: "10px 15px 10px 15px",
                        opacity: 1,
                        borderBottomLeftRadius: "20px",
                        borderBottomRightRadius: "20px"
                    }}
                >
                    <Box className="flex flex-row justify-between">
                        <Box>
                            <Label text={t("zone")} type="header" />
                        </Box>
                        <Box>
                            <IconButton onClick={closeZone}>
                                <Close />
                            </IconButton>
                        </Box>
                    </Box>
                    <Box className="w-full flex flex-row justify-center">
                        <Tabs
                            onChange={handleTabChange}
                            value={value}
                            aria-label="Tabs where selection follows focus"
                            selectionFollowsFocus
                            className="w-full mt-2"
                        >
                            <Tab label={t("zone-create")} value={0} />
                            <Tab label={t("zone-list")} value={1} />
                            <Tab label={t("vehicle-allocation")} value={2} />
                        </Tabs>
                    </Box>

                    <Box className="mt-2">
                        {value === 1 ? (
                            <TrackingZoneList
                                map={map}
                                fleetId={fleetId}
                                drawingPosition={drawingPosition}
                                forceClear={forceClear}
                                onListClicked={(val) => {
                                    onDrawShapeClick(val);
                                }}
                                onEditList={onEditList}
                                onRefreshZone={onRefreshZone}
                            />
                        ) : value === 2 ? (
                            <TrackingZoneVehicle
                                fleetId={fleetId}
                                onClose={onClose}
                                onListSelected={(val) => {
                                    onDrawShapeClick(val);
                                }}
                            />
                        ) : (
                            <TrackingCreateZone
                                key={`zone-create-${value}`}
                                map={map}
                                fleetId={fleetId}
                                forceClose={forceClose}
                                drawingPosition={drawingPosition}
                                forceClear={forceClear}
                                onClose={onClose}
                                onOpenZone={gotoZoneList}
                                onRefreshZone={onRefreshZone}
                            />
                        )}
                    </Box>
                </Box>
            </div>
        </>
    );
}

