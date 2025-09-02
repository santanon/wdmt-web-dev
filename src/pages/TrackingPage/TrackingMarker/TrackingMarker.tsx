/* eslint-disable @typescript-eslint/no-explicit-any */
// import React from 'react'

// type Props = {}

// const TrackingMarker = (props: Props) => {
//   return (
//     <div>TrackingMarker</div>
//   )
// }

import { Close } from "@mui/icons-material";
import { Box, IconButton, Tab, Tabs } from "@mui/material";
import Label from "components/components/label/Label";
import { useState } from "react";
import TrackingMarkerCreate from "./TrackingMarkerCreate";
import TrackingMarkerList from "./TrackingMarkerList";

type TrackingRouteProps = {
    fleetId: string | number;
    drawingPosition: number;
    onClose: () => void;
    onRefreshMarker: () => void;
    onEditList: (val: any) => void;
    onListClicked: (val: any) => void;

    map: any;
};

const TrackingMarker = ({
    fleetId,
    drawingPosition,
    onClose,
    onRefreshMarker,
    onEditList,
    onListClicked,
    map
}: TrackingRouteProps) => {
    const [value, setValue] = useState(0);
    // const [forceClose, setForceClose] = useState(0);
    const [forceClear, setForceClear] = useState(0);

    const handleTabChange = (
        _event: React.SyntheticEvent | null,
        newValue: any
    ) => {
        setForceClear((preVal) => preVal + 1);
        setTimeout(() => setValue(newValue), 100);
    };

    // const closeRoute = (e: any) => {
    //   e?.preventDefault();
    //   setForceClose((preVal) => preVal + 1);
    //   setTimeout(() => onClose(), 100);
    // };

    const gotoMakerList = () => {
        handleTabChange(null, 1);
    };

    return (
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
                        <Label text={"สถานที่"} type="header" />
                    </Box>
                    <Box>
                        <IconButton onClick={onClose}>
                            <Close />
                        </IconButton>
                    </Box>
                </Box>
                <Box>
                    <Box className="w-full flex flex-row justify-center">
                        <Tabs
                            onChange={handleTabChange}
                            value={value}
                            aria-label="Tabs where selection follows focus"
                            selectionFollowsFocus
                            className="w-full mt-2"
                        >
                            <Tab label="สร้างสถานที่" value={0} />
                            <Tab label="รายการสถานที่" value={1} />
                        </Tabs>
                    </Box>
                </Box>
                <Box className="mt-2">
                    {value === 0 ? (
                        <TrackingMarkerCreate
                            fleetId={fleetId}
                            forceClear={forceClear}
                            drawingPosition={drawingPosition}
                            onRefreshMarker={onRefreshMarker}
                            onClose={onClose}
                            onOpenMarker={gotoMakerList}
                            map={map}
                        />
                    ) : (
                        <TrackingMarkerList
                            fleetId={fleetId}
                            forceClear={forceClear}
                            drawingPosition={drawingPosition}
                            onListClicked={onListClicked}
                            onEditList={onEditList}
                            onRefreshMarker={onRefreshMarker}
                            map={map}
                        />
                    )}
                </Box>
            </Box>
        </div>
    );
};

export default TrackingMarker;

