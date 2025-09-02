/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-refresh/only-export-components */
import {
    Box,
    FormLabel,
    TextField,
    Button,
    Avatar,
    Divider,
    FormControl,
    FormControlLabel,
    Radio,
    RadioGroup,
    Checkbox,
    CircularProgress,
    Typography,
    IconButton
} from "@mui/material";
import { DrawingManagerF, MarkerF } from "@react-google-maps/api";
import { ChangeEvent, useCallback, useEffect, useState } from "react";

import pinI from "assets/icons/location-marker/pin-place.png";
import place1 from "assets/icons/location-marker/place1.png";
import place2 from "assets/icons/location-marker/place2.png";
import place3 from "assets/icons/location-marker/place3.png";
import place4 from "assets/icons/location-marker/place4.png";
import place5 from "assets/icons/location-marker/place5.png";

import Label from "components/components/label/Label";
import React from "react";
import { getUserInfoKey } from "shared/util/localstorageUtil";
import { AlertError, Alerts } from "shared/services/alertService";
import { useTranslation } from "react-i18next";
import { axiosBaseInstance } from "shared/services/axiosService";
import { Search } from "@mui/icons-material";
import DialogPOI from "../MapComponent/DialogPOI";

export const markerTypeList = [
    { label: "โรงงาน", value: "Factory", icon: place1 },
    { label: "ปั้มน้ำมัน", value: "GasStation", icon: place2 },
    { label: "สำนักงาน", value: "Office", icon: place3 },
    { label: "เขตอันตราย", value: "DangerZone", icon: place5 },
    { label: "มาตรฐาน", value: "Standard", icon: place4 }
];
const baseURL = import.meta.env.VITE_BASE_URL;

type TrackingMarkerCreateProps = {
    fleetId: string | number;
    forceClear: number;
    drawingPosition: number;
    onClose: () => void;
    onRefreshMarker: () => void;
    onOpenMarker: () => void;

    map: any;
};

type MarkerInputType = {
    markerDesc: string;
    lat: any;
    lon: any;
    markerType: string;
    clockwise: boolean;
    visible: boolean;
    markerTypeObj: any;
    icon: any;
};

const TrackingMarkerCreate = ({
    fleetId,
    forceClear,
    drawingPosition,
    onClose,
    onRefreshMarker,
    onOpenMarker,

    map
}: TrackingMarkerCreateProps) => {
    const defaultValue: MarkerInputType = {
        markerDesc: "",
        lat: "",
        lon: "",
        markerType: "Factory",
        markerTypeObj: undefined,
        icon: place1,
        clockwise: true,
        visible: true
    };
    // const drawingMode = google.maps.drawing.OverlayType.MARKER;

    const [markerInput, setMarkerInput] = useState(defaultValue);
    const [markers, setMarkers] = useState<Array<any>>([]);
    const [mode, setMode] = useState<any>(null);
    const [drawingEnabled, setDrawingEnabled] = useState<boolean>(false);
    const [markerMap, setMarkerMap] = useState<google.maps.Marker>();

    const [submitting, setSubmitting] = useState<boolean>(false);

    const [drawingManager, setDrawingManager] = useState<any>();
    const [openPOI, setOpenPOI] = useState(false);

    const onNameChange = (e: any) => {
        setMarkerInput((preVal) => ({ ...preVal, markerDesc: e.target.value }));
    };

    const handleLatChange = (e: any) =>
        setMarkerInput((preVal: any) => ({ ...preVal, lat: e.target.value }));
    const handleLonChange = (e: any) =>
        setMarkerInput((preVal: any) => ({ ...preVal, lon: e.target.value }));

    const handlePattern = useCallback(
        (event: ChangeEvent<HTMLInputElement>, value: string) => {
            event.preventDefault();
            const obj = markerTypeList.find((o: any) => o.value === value);
            setMarkerInput((prevState) => ({
                ...prevState,
                markerType: value,
                markerTypeObj: obj,
                icon: obj?.icon && obj?.icon === place4 ? pinI : obj?.icon
            }));
        },
        []
    );

    const handleShowMarkerChange = (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        setMarkerInput((preVal: any) => ({
            ...preVal,
            visible: event.target.checked
        }));
    };

    const onMarkerComplete = (marker: google.maps.Marker) => {
        const position = marker.getPosition();
        if (position) {
            const latLng = { lat: position.lat(), lng: position.lng() };
            setMarkerInput((preVal: any) => ({
                ...preVal,
                lat: position.lat(),
                lon: position.lng()
            }));

            const newMarker = {
                position: latLng
            };

            setMarkers([newMarker]);
            setMarkerMap(marker);

            setMode(null);
            setDrawingEnabled(false);
            marker.setMap(null);
        }
    };

    const toggleDrawing = (e: any) => {
        e.preventDefault();

        setDrawingEnabled((preVal: boolean) => !preVal);
        if (!drawingEnabled) {
            setMode(google.maps.drawing.OverlayType.MARKER);
        } else {
            setMode(null); // Ensure mode is null when disabling drawing
        }
    };

    const onSubmit = async (e: any) => {
        e.preventDefault();
        setSubmitting(true);
        const profileId = getUserInfoKey("profileId");
        const payload = {
            profileId: profileId,
            fleetId: fleetId,
            markerId: 0,
            markerDesc: markerInput.markerDesc,
            markerType: markerInput.markerType,
            clockwise: markerInput.clockwise,
            visible: markerInput.visible,
            radian: 0,
            meter: "m",
            lat: markerInput.lat,
            lon: markerInput.lon,
            details: [{ no: "0", lat: markerInput.lat, lon: markerInput.lon }],
            vehList: []
        };

        try {
            const res: any = await axiosBaseInstance.post(
                `${baseURL}/api/v1/tracking/marker/${profileId}`,
                payload
            );

            const { status, statusText } = res;
            if (status === 200) {
                if (markerMap) {
                    markerMap.setMap(null);
                    setMarkers([]);
                }
                onRefreshMarker();

                setMarkerInput(defaultValue);
                // AlertSuccess("สำเร็จ", "สร้างสถานที่สำเร็จ");
                const ans = await Alerts(
                    "success",
                    "สำเร็จ",
                    "สร้างสถานที่สำเร็จ",
                    "ไปที่รายชื่อสถานที่",
                    "ตกลง",
                    true
                );
                if (ans) {
                    onOpenMarker();
                } else {
                    cancelClicked(null);
                }
            } else {
                AlertError("เกิดข้อผิดพลาด", statusText);
            }
            setSubmitting(false);
        } catch (error: any) {
            console.error(error);
            AlertError(
                "เกิดข้อผิดพลาด",
                error?.response?.data?.message ?? error.toString()
            );
            setSubmitting(false);
        }
    };

    const options = {
        drawingMode: drawingEnabled ? mode : null,
        drawingControl: false,
        drawingControlOptions: {
            position: google.maps.ControlPosition.TOP_CENTER,
            drawingModes: [google.maps.drawing.OverlayType.MARKER]
        }
    };
    const { t } = useTranslation();

    const onClearDrawing = (
        drawingPosition: number,
        drawingManager: any,
        markerMap: any
    ) => {
        if (drawingPosition !== 2) {
            if (drawingManager) {
                drawingManager.setDrawingMode(null);
            }

            if (markerMap) {
                markerMap.setMap(null);
            }

            setDrawingEnabled(false);
            setMode(null);
        }
    };

    const cancelClicked = (e: any) => {
        e?.preventDefault();
        // onClearDrawing(-1, drawingManager, polygonMap, circleMap);
        onClose();
    };

    const dragMarkerComplete = (e: any) => {
        if (e.latLng) {
            setMarkerInput((preVal: any) => ({
                ...preVal,
                lat: e.latLng?.lat(),
                lon: e.latLng?.lng()
            }));
        }
    };

    const searchCenter = () => {
        setOpenPOI(true);
    };

    useEffect(() => {
        onClearDrawing(drawingPosition, drawingManager, markerMap);
    }, [drawingPosition, drawingManager, markerMap]);

    useEffect(() => {
        return () => {
            if (markerMap) {
                markerMap.setMap(null);
            }
            setDrawingEnabled(false);
            setMode(null);
        };
    }, [forceClear]);

    return (
        <>
            <Box
                sx={{ height: "calc(100vh - 330px)" }}
                className="flex flex-col justify-between"
            >
                <Box>
                    <Box className="mt-2 flex flex-row justify-between">
                        <Box>
                            <FormLabel key={"lb2"} className="mt-2 mr-4">
                                ชื่อสถานที่
                            </FormLabel>
                            <TextField
                                required={true}
                                error={!markerInput.markerDesc}
                                key={"txt1"}
                                margin="normal"
                                placeholder="ระบุชื่อสถานที่"
                                fullWidth
                                value={markerInput.markerDesc}
                                InputProps={{ sx: { borderRadius: 2 } }}
                                onChange={onNameChange}
                                className="mt-[0]"
                            />
                        </Box>
                        <Box>
                            <IconButton
                                color="primary"
                                aria-label="add to shopping cart"
                                size="large"
                                sx={{
                                    marginTop: "1.5rem",
                                    borderColor: "gray"
                                }}
                                onClick={searchCenter}
                            >
                                <Search fontSize="inherit" />
                            </IconButton>
                        </Box>
                    </Box>
                    <Button
                        className="w-full"
                        onClick={toggleDrawing}
                        variant={drawingEnabled ? "contained" : "outlined"}
                    >
                        <Box className="flex flex-col gap-2 items-center mt-4 cursor-pointer">
                            <img
                                src={pinI}
                                style={{
                                    width: 64
                                }}
                            />
                            <Label text="ลากหมุดเพื่อปักลงแผนที่" />
                        </Box>
                    </Button>

                    <Box className="flex flex-row gap-2 mt-2">
                        <Box>
                            <FormLabel key={"lb3"} className="mt-2 mr-4">
                                ละติจูด
                            </FormLabel>
                            <TextField
                                disabled
                                key={"txt2"}
                                margin="normal"
                                type="number"
                                placeholder="ตำแหน่งละติจูด"
                                fullWidth
                                value={markerInput.lat}
                                InputProps={{ sx: { borderRadius: 2 } }}
                                onChange={handleLatChange}
                                className="mt-[0]"
                            />
                        </Box>
                        <Box>
                            <FormLabel key={"lb4"} className="mt-2 mr-4">
                                ลองจิจูด
                            </FormLabel>
                            <TextField
                                disabled
                                key={"txt3"}
                                margin="normal"
                                type="number"
                                placeholder="ตำแหน่งลองจิจูด"
                                fullWidth
                                value={markerInput.lon}
                                InputProps={{ sx: { borderRadius: 2 } }}
                                onChange={handleLonChange}
                                className="mt-[0]"
                            />
                        </Box>
                    </Box>

                    <FormControl>
                        <FormLabel id="demo-row-radio-buttons-group-label">
                            ประเภทของสถานที่
                        </FormLabel>
                        <RadioGroup
                            row
                            name="row-radio-buttons-group"
                            value={markerInput.markerType}
                            onChange={handlePattern}
                        >
                            {markerTypeList.map((o: any, index: number) => {
                                return (
                                    <FormControlLabel
                                        key={`radio-create-marker-${index}`}
                                        className="w-[48%]"
                                        value={o.value}
                                        control={<Radio />}
                                        label={
                                            <React.Fragment>
                                                <Box className="flex flex-row">
                                                    <img
                                                        src={o.icon}
                                                        style={{
                                                            marginRight: 8,
                                                            verticalAlign:
                                                                "middle",
                                                            width: 30,
                                                            height: 30
                                                        }}
                                                    />
                                                    <div className="mt-[0.45rem]">
                                                        {o.label}
                                                    </div>
                                                </Box>
                                            </React.Fragment>
                                        }
                                    />
                                );
                            })}
                        </RadioGroup>
                    </FormControl>

                    <Divider className="w-full my-2" />

                    <FormControlLabel
                        control={
                            <Checkbox
                                color="primary"
                                checked={markerInput.visible}
                                onChange={handleShowMarkerChange}
                            />
                        }
                        label={"แสดงสถานที่นี้บนแผนที่"}
                    />
                </Box>

                <Box>
                    <Box className="w-full">
                        <Button
                            className="w-full"
                            variant="outlined"
                            onClick={cancelClicked}
                        >
                            {t("cancel")}
                        </Button>
                    </Box>
                    <Box className="w-full mt-2">
                        <Button
                            className="w-full"
                            variant="contained"
                            onClick={onSubmit}
                            disabled={
                                !markerInput.markerDesc ||
                                !markerInput.lat ||
                                !markerInput.lon ||
                                submitting
                            }
                        >
                            {!submitting ? (
                                t("save")
                            ) : (
                                <React.Fragment>
                                    <CircularProgress
                                        size={20}
                                        color="inherit"
                                    />
                                    <Typography>
                                        Loading . . . . . . .
                                    </Typography>
                                </React.Fragment>
                            )}
                        </Button>
                    </Box>
                </Box>
            </Box>

            <DrawingManagerF
                onLoad={(drawingManager) => setDrawingManager(drawingManager)}
                onMarkerComplete={onMarkerComplete}
                drawingMode={drawingEnabled ? mode : null}
                options={options}
            />

            {markers.map((_marker, index) => (
                <MarkerF
                    key={`${index}-${markerInput.icon}`}
                    position={{
                        lat: Number(markerInput.lat),
                        lng: Number(markerInput.lon)
                    }}
                    draggable={true}
                    icon={{
                        url: markerInput.icon ?? place1,
                        scaledSize:
                            markerInput.icon === place4
                                ? new window.google.maps.Size(20, 80)
                                : new window.google.maps.Size(45, 45)
                    }}
                    onDragEnd={dragMarkerComplete}
                />
            ))}

            <DialogPOI
                open={openPOI}
                handleClose={() => {
                    setOpenPOI(false);
                }}
                onSelectPOI={(name, lat, lng) => {
                    console.log("name ", name);
                    console.log("lat ", lat);
                    console.log("lng ", lng);
                    console.log(map);
                    const oldMarker = markerInput;
                    const newValue = {
                        ...oldMarker,
                        markerDesc: name ?? "",
                        lat: Number(lat),
                        lon: Number(lng)
                    };

                    if (map && lat && lng) {
                        map?.panTo({
                            lat: Number(lat),
                            lng: Number(lng)
                        });
                        if (map?.zoom < 20) {
                            map?.setZoom(20);
                        }
                        setMarkerInput(newValue);

                        const newMarker = {
                            position: {
                                lat: Number(lat),
                                lng: Number(lng)
                            }
                        };

                        setMarkers([newMarker]);
                    } else {
                        console.error("Map or LatLng values are not valid");
                    }
                }}
            />
        </>
    );
};

export default TrackingMarkerCreate;

type ImageIconProps = {
    path: string;
};

export const ImageIcon = ({ path }: ImageIconProps) => {
    return (
        <Avatar
            src={path}
            sx={{
                width: 24, // Adjust size as needed
                height: 24 // Adjust size as needed
            }}
        />
    );
};

