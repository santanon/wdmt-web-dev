import { Close } from "@mui/icons-material";
import { Box, IconButton, Tab, Tabs } from "@mui/material";
import Label from "components/components/label/Label";
import React from "react";
import { useState } from "react";
import TrackingRouteCreate from "./TrackingRouteCreate";
import TrackingRouteList from "./TrackingRouteList";
import TrackingRouteVehicle from "./TrackingRouteVehicle";

type TrackingRouteProps = {
  drawingPosition: number;
  fleetId: string | number;

  onClose: () => void;
  onRefreshRoute: () => void;
  onEditList: (val: any) => void;
  onListClicked: (val: any) => void;
};

const TrackingRoute = ({
  fleetId,
  drawingPosition,
  onClose,
  onRefreshRoute,
  onEditList,
  onListClicked,
}: TrackingRouteProps) => {
  const [value, setValue] = useState(0);
  const [forceClose, setForceClose] = useState(0);
  const [forceClear, setForceClear] = useState(0);

  const handleTabChange = (
    _event: React.SyntheticEvent | null,
    newValue: any
  ) => {
    console.log("newValue ", newValue);
    setForceClear((preVal) => preVal + 1);
    setTimeout(() => setValue(newValue), 100);
  };

  const closeRoute = (e: any) => {
    e?.preventDefault();
    setForceClose((preVal) => preVal + 1);
    setTimeout(() => onClose(), 100);
  };

  const gotoRouteList = () => {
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
        height: "100%",
      }}
    >
      <Box
        sx={{
          height: "100%",
          background: "white",
          padding: "10px 15px 10px 15px",
          opacity: 1,
          borderBottomLeftRadius: "20px",
          borderBottomRightRadius: "20px",
        }}
      >
        <Box className="flex flex-row justify-between">
          <Box>
            <Label text={"เส้นทาง"} type="header" />
          </Box>
          <Box>
            <IconButton onClick={closeRoute}>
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
              <Tab label="สร้างเส้นทาง" value={0} />
              <Tab label="รายการเส้นทาง" value={1} />
              <Tab label="กำหนดยานยนต์" value={2} />
            </Tabs>
          </Box>
        </Box>
        <Box className="mt-2">
          {value === 0 ? (
            <TrackingRouteCreate
              fleetId={fleetId}
              drawingPosition={drawingPosition}
              forceClose={forceClose}
              forceClear={forceClear}
              onClose={onClose}
              onOpenRoute={gotoRouteList}
              onRefreshRoute={onRefreshRoute}
            />
          ) : value === 1 ? (
            <TrackingRouteList
              fleetId={fleetId}
              drawingPosition={drawingPosition}
              forceClear={forceClear}
              onEditList={onEditList}
              onListClicked={onListClicked}
              onRefreshRoute={onRefreshRoute}
            />
          ) : (
            <TrackingRouteVehicle
              fleetId={fleetId}
              onClose={onClose}
              onListSelected={(e: any) => {
                onListClicked(e);
              }}
            />
          )}
        </Box>
      </Box>
    </div>
  );
};

export default TrackingRoute;
