/* eslint-disable @typescript-eslint/no-explicit-any */
import {
    Box,
    FormControl,
    FormLabel,
    RadioGroup,
    FormControlLabel,
    Radio,
    TextField,
    Stack,
    Button,
    Typography,
    IconButton
} from "@mui/material";
import {
    DirectionsRenderer,
    DrawingManagerF,
    MarkerF
} from "@react-google-maps/api";
import ColorPicker from "components/components/color-picker/ColorPicker";
import DropDown from "components/components/dropdown/DropDown";
import { useCallback, useEffect, useState } from "react";
import { AlertError, Alerts } from "shared/services/alertService";
import { getUserInfoKey } from "shared/util/localstorageUtil";
import PlacesAutocomplete from "../MapComponent/PlaceAutoComplete";
import { unitMap } from "../trackingConfig";
import LoadingButton from "@mui/lab/LoadingButton";
import { ButtonDraw } from "../TrackingZone/TrackingZoneCreate";
import { formatSalary } from "shared/util/format";
import { useTranslation } from "react-i18next";

import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import { axiosBaseInstance } from "shared/services/axiosService";

type TrackingRouteCreateProps = {
    fleetId: string | number;
    routeId?: string | number;
    drawingPosition: number;
    forceClose: number;
    forceClear: number;

    onClose: () => void;
    onOpenRoute: () => void;
    onRefreshRoute: () => void;
};

const TrackingRouteCreate = ({
    fleetId,
    routeId,
    drawingPosition,
    forceClose,
    forceClear,

    onClose,
    onOpenRoute,
    onRefreshRoute
}: TrackingRouteCreateProps) => {
    const { t } = useTranslation();
    const defaultInput = {
        routeType: "normal",
        color: "#2196F3",
        name: "",
        start: "",
        end: "",
        unit: "km",
        distance: null
    };

    const [routeInput, setRouteInput] = useState<any>(defaultInput);

    const [displayText, setDisplayText] = useState<any>();
    const [mode, setMode] = useState<any>();
    const [isDrawing, setIsDrawing] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [polylineMap, setPolylineMap] = useState<any>();
    const [polylineCoords, setPolylineCoords] = useState<any>([]);
    const [drawingManager, setDrawingManager] = useState<any>();

    const [markerMode, setMarkerMode] = useState<any>("");
    const [startMarkerMap, setStartMarkerMap] = useState<any>();
    const [endMarkerMap, setEndMarkerMap] = useState<any>();
    const [startMarkers, setStartMarkers] = useState<any>();
    const [endMarkers, setEndMarkers] = useState<any>();

    const handleRouteType = (_e: any, n: any) => {
        setIsDrawing(false);
        setMode(null);
        setRouteInput((preVal: any) => ({ ...preVal, routeType: n }));
    };

    const [directionsResponse, setDirectionsResponse] =
        useState<google.maps.DirectionsResult | null>(null);

    const calculateRoute = async (startPosition: any, endPosition: any) => {
        if (!window.google) {
            return;
        }
        const directionsService = new window.google.maps.DirectionsService();
        const origin = startPosition;
        const destination = endPosition;

        const result = await directionsService.route({
            origin: origin,
            destination: destination,
            travelMode: google.maps.TravelMode.DRIVING
        });

        const distanceObj = result?.routes[0]?.legs[0]?.distance;

        if (distanceObj) {
            setRouteInput((preVal: any) => ({
                ...preVal,
                distance: distanceObj.value
            }));
        }

        setDirectionsResponse(result);

        if (startMarkerMap) {
            startMarkerMap.setMap(null);
            setStartMarkers(null);
        }
        if (endMarkerMap) {
            endMarkerMap.setMap(null);
            setEndMarkers(null);
        }
    };

    const handleRouteNameChange = (e: any) =>
        setRouteInput((preVal: any) => ({ ...preVal, name: e.target.value }));
    const onStartPositionChange = (e: any) => {
        setRouteInput((preVal: any) => ({ ...preVal, start: e }));
    };
    const onEndPositionChange = (e: any) => {
        setRouteInput((preVal: any) => ({ ...preVal, end: e }));
    };
    const onUnitChange = (e: any) => {
        setRouteInput((preVal: any) => ({ ...preVal, unit: e }));
    };

    const submitRoute = async (e: any) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const profileId = getUserInfoKey("profileId");

            let rawDetails: any[] = [];

            if (routeInput.routeType === "normal") {
                rawDetails = [
                    {
                        no: 0,
                        lat: routeInput.start?.lat,
                        lon: routeInput.start?.lng
                    },
                    {
                        no: 1,
                        lat: routeInput.end?.lat,
                        lon: routeInput.end?.lng
                    }
                ];
            } else {
                rawDetails = polylineCoords;
            }

            const payload = {
                routeType: routeInput.routeType,
                profileId: profileId,
                fleetId: fleetId,
                routeId: routeId ?? 0,
                routeDesc: routeInput.name,
                meter: routeInput.unit,
                color: routeInput.color,
                distance:
                    routeInput.distance / (routeInput.unit === "km" ? 1000 : 1),
                details: rawDetails,
                vehList: []
            };

            const res = await axiosBaseInstance.post(
                `${
                    import.meta.env.VITE_BASE_URL
                }/api/v1/tracking/route/${profileId}`,
                payload
            );
            const { status, statusText } = res;
            if (status === 200) {
                if (polylineMap) polylineMap.setMap(null);
                if (polylineCoords) setPolylineCoords([]);

                setRouteInput(defaultInput);
                setDisplayText("");

                onRefreshRoute();

                const ans = await Alerts(
                    "success",
                    "สำเร็จ",
                    "สร้างเส้นทางสำเร็จ",
                    "ไปที่รายการเส้นทาง",
                    "ตกลง",
                    true
                );
                if (ans) {
                    onOpenRoute();
                } else {
                    cancelClicked(null);
                }
            } else {
                AlertError("เกิดข้อผิดพลาด", statusText);
            }
            setSubmitting(false);
        } catch (error: any) {
            console.log(error);
            AlertError(
                "เกิดข้อผิดพลาด",
                error?.response?.data?.message ?? error.toString()
            );
            setSubmitting(false);
        }
    };

    useEffect(() => {
        if (
            routeInput.start?.lat &&
            routeInput.start?.lng &&
            routeInput.end?.lat &&
            routeInput.end?.lng
        ) {
            calculateRoute(routeInput.start, routeInput.end);
        }
    }, [routeInput.start, routeInput.end]);

    const onPolylineComplete = useCallback((polyline: google.maps.Polyline) => {
        const path = polyline
            .getPath()
            .getArray()
            .map((latlng, index) => ({
                no: index,
                lat: latlng.lat(),
                lon: latlng.lng()
            }));

        const txt = path.map((obj: any) => `${obj.lat}, ${obj.lon}`).join("\n");
        const distance = google.maps.geometry.spherical.computeLength(
            polyline.getPath()
        );

        setPolylineCoords(path);
        setPolylineMap(polyline);
        setDisplayText(txt);

        setRouteInput((preVal: any) => ({
            ...preVal,
            distance: distance
        }));

        setIsDrawing(false);
        setMode(null);
    }, []);

    const cancelClicked = (e: any) => {
        e?.preventDefault();
        onClearDrawing(-1, drawingManager, polylineMap);
        onClose();
    };

    const onClearDrawing = (
        drawingPosition: number,
        drawingManager: any,
        polylineMap: any
    ) => {
        if (drawingPosition !== 1) {
            if (drawingManager) {
                drawingManager.setDrawingMode(null);
            }

            if (polylineMap) {
                polylineMap.setMap(null);
                setPolylineMap(undefined);
            }

            setIsDrawing(false);
            setMode(null);
        }
    };

    const onMarkerComplete = (marker: google.maps.Marker) => {
        const position = marker.getPosition();
        if (position) {
            const latLng = { lat: position.lat(), lng: position.lng() };
            const newMarker = {
                position: latLng
            };

            // setMarkers([newMarker]);
            // setMarkerMap(marker);

            if (markerMode === "start") {
                onStartPositionChange(latLng);
                setStartMarkerMap(marker);
                setStartMarkers(newMarker);
            } else {
                onEndPositionChange(latLng);
                setEndMarkerMap(marker);
                setEndMarkers(newMarker);
            }

            setMode(null);
            setIsDrawing(false);
            marker.setMap(null);
            setMarkerMode("");
        }
    };

    useEffect(() => {
        onClearDrawing(drawingPosition, drawingManager, polylineMap);
    }, [drawingPosition, drawingManager, polylineMap]);

    useEffect(() => {
        if (forceClose > 0) {
            cancelClicked(null);
        }
    }, [forceClose]);

    useEffect(() => {
        return () => {
            if (polylineMap) {
                polylineMap.setMap(null);
            }

            setIsDrawing(false);
            setMode(null);
        };
    }, [forceClear]);

    return (
        <>
            <Box
                sx={{
                    height:
                        routeInput.routeType === "custom"
                            ? "calc(100vh - 325px)"
                            : "calc(100vh - 330px)"
                }}
                className="flex flex-col justify-between"
            >
                <Box>
                    <FormControl className="flex flex-row">
                        <FormLabel className="mt-3 mr-4 text-xs">
                            กำหนดรูปแบบ
                        </FormLabel>
                        <RadioGroup
                            key={"rg1"}
                            row
                            name="controlled-radio-buttons-group"
                            value={routeInput.routeType}
                            onChange={handleRouteType}
                        >
                            <FormControlLabel
                                key={"rgc1"}
                                value={"normal"}
                                control={<Radio />}
                                label={
                                    <Typography className="text-sm">
                                        ระบุต้นทาง-ปลายทาง
                                    </Typography>
                                }
                            />
                            <FormControlLabel
                                key={"rgc2"}
                                value={"custom"}
                                control={<Radio />}
                                label={
                                    <Typography className="text-sm">
                                        กำหนดเอง
                                    </Typography>
                                }
                            />
                        </RadioGroup>
                    </FormControl>
                    <Box className="flex flex-row mt-1">
                        <FormLabel key={"lb1"} className="mt-2 mr-4">
                            สีของเส้นทาง
                        </FormLabel>
                        <ColorPicker
                            defaultColor={routeInput.color}
                            onChange={(e: any) => {
                                setRouteInput((preVal: any) => ({
                                    ...preVal,
                                    color: e
                                }));
                            }}
                        />
                    </Box>
                    <Box className="mt-2">
                        <FormLabel key={"lb2"} className="mt-2 mr-4">
                            ชื่อเส้นทาง
                        </FormLabel>
                        <TextField
                            required={true}
                            error={!routeInput.name}
                            key={"txt1"}
                            margin="normal"
                            placeholder="ระบุชื่อเส้นทาง"
                            fullWidth
                            value={routeInput.name}
                            InputProps={{ sx: { borderRadius: 2 } }}
                            onChange={handleRouteNameChange}
                            className="mt-[0]"
                        />
                    </Box>

                    {routeInput.routeType === "custom" ? (
                        <>
                            <FormLabel key={"lb3"} className="mt-1 mr-4">
                                ตำแหน่งที่{t("save")}ได้
                            </FormLabel>
                            <Box>
                                <TextField
                                    multiline
                                    rows={4}
                                    variant="outlined"
                                    placeholder="Enter your text here"
                                    fullWidth
                                    InputProps={{
                                        sx: { borderRadius: 2 },
                                        readOnly: true
                                    }}
                                    value={displayText}
                                />
                            </Box>
                            <Box>
                                <ButtonDraw
                                    mode={mode}
                                    onClick={(e: any) => {
                                        e.preventDefault();
                                        if (polylineMap) {
                                            polylineMap.setMap(null);
                                        }
                                        isDrawing
                                            ? setIsDrawing(false)
                                            : setIsDrawing(true);
                                        mode
                                            ? setMode(null)
                                            : setMode(
                                                  google.maps.drawing
                                                      .OverlayType.POLYLINE
                                              );
                                    }}
                                    text="วาดเส้นทางบนแผนที่"
                                ></ButtonDraw>
                            </Box>
                            <Box sx={{ mt: 1 }}>
                                <FormLabel key={"lb4"} className="mt-2 mr-4">
                                    หน่วยวัดระยะทาง
                                </FormLabel>
                                <DropDown
                                    options={unitMap}
                                    value={routeInput.unit}
                                    change={onUnitChange}
                                ></DropDown>
                            </Box>
                            <Box className="flex flex-row justify-between mt-4">
                                <Typography className="text-sm">
                                    ระยะทางโดยประมาณ (เฉพาะขาไป):
                                </Typography>
                                <Typography
                                    className="text-sm"
                                    sx={{
                                        color: "#2196F3",
                                        fontWeight: "bold"
                                    }}
                                >
                                    {formatSalary(
                                        routeInput.distance /
                                            (routeInput.unit === "km"
                                                ? 1000
                                                : 1)
                                    )}
                                </Typography>
                                <Typography className="text-sm">
                                    {routeInput.unit === "km"
                                        ? "กิโลเมตร"
                                        : "เมตร"}
                                </Typography>
                            </Box>
                        </>
                    ) : (
                        <>
                            <Box>
                                <Stack
                                    direction={"column"}
                                    spacing={1}
                                    className="mt-1"
                                >
                                    <Box>
                                        <FormLabel key={"lb3"} className="mt-2">
                                            ต้นทาง
                                        </FormLabel>
                                        <Box className="flex flex-row">
                                            <Box sx={{ width: "80%" }}>
                                                <PlacesAutocomplete
                                                    value={routeInput.start}
                                                    placeholder="ค้นหาตำแหน่งต้นทาง"
                                                    onSelect={
                                                        onStartPositionChange
                                                    }
                                                />
                                            </Box>
                                            <IconButton
                                                sx={{
                                                    height: 55,
                                                    width: 55,
                                                    mt: 2,
                                                    ml: 2,
                                                    backgroundColor:
                                                        mode &&
                                                        markerMode === "start"
                                                            ? "#003E51"
                                                            : "white",
                                                    color:
                                                        mode &&
                                                        markerMode === "start"
                                                            ? "white"
                                                            : "#003E51",
                                                    "& .MuiSvgIcon-root": {
                                                        fontSize: "2.5rem"
                                                    }
                                                }}
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    setMarkerMode("start");
                                                    isDrawing
                                                        ? setIsDrawing(false)
                                                        : setIsDrawing(true);
                                                    mode
                                                        ? setMode(null)
                                                        : setMode(
                                                              google.maps
                                                                  .drawing
                                                                  .OverlayType
                                                                  .MARKER
                                                          );
                                                }}
                                            >
                                                <LocationOnOutlinedIcon />
                                            </IconButton>
                                        </Box>
                                    </Box>
                                    <Box>
                                        <FormLabel
                                            key={"lb4"}
                                            className="mt-2 mr-4"
                                        >
                                            ปลายทาง
                                        </FormLabel>

                                        <Box className="flex flex-row">
                                            <Box sx={{ width: "80%" }}>
                                                <PlacesAutocomplete
                                                    value={routeInput.end}
                                                    placeholder="ค้นหาตำแหน่งปลายทาง"
                                                    onSelect={
                                                        onEndPositionChange
                                                    }
                                                />
                                            </Box>
                                            <IconButton
                                                sx={{
                                                    height: 55,
                                                    width: 55,
                                                    mt: 2,
                                                    ml: 2,
                                                    backgroundColor:
                                                        mode &&
                                                        markerMode === "end"
                                                            ? "#003E51"
                                                            : "white",
                                                    color:
                                                        mode &&
                                                        markerMode === "end"
                                                            ? "white"
                                                            : "#003E51",
                                                    "& .MuiSvgIcon-root": {
                                                        fontSize: "2.5rem"
                                                    }
                                                }}
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    setMarkerMode("end");
                                                    isDrawing
                                                        ? setIsDrawing(false)
                                                        : setIsDrawing(true);
                                                    mode
                                                        ? setMode(null)
                                                        : setMode(
                                                              google.maps
                                                                  .drawing
                                                                  .OverlayType
                                                                  .MARKER
                                                          );
                                                }}
                                            >
                                                <LocationOnOutlinedIcon />
                                            </IconButton>
                                        </Box>
                                    </Box>
                                    <Box>
                                        <FormLabel
                                            key={"lb4"}
                                            className="mt-2 mr-4"
                                        >
                                            หน่วยวัดระยะทาง
                                        </FormLabel>
                                        <DropDown
                                            options={unitMap}
                                            value={routeInput.unit}
                                            change={onUnitChange}
                                        ></DropDown>
                                    </Box>
                                    <Box className="flex flex-row justify-between mt-4">
                                        <Typography className="text-sm">
                                            ระยะทางโดยประมาณ (เฉพาะขาไป):
                                        </Typography>
                                        <Typography
                                            className="text-sm"
                                            sx={{
                                                color: "#2196F3",
                                                fontWeight: "bold"
                                            }}
                                        >
                                            {routeInput.distance /
                                                (routeInput.unit === "km"
                                                    ? 1000
                                                    : 1)}
                                        </Typography>
                                        <Typography className="text-sm">
                                            {routeInput.unit === "km"
                                                ? "กิโลเมตร"
                                                : "เมตร"}
                                        </Typography>
                                    </Box>
                                </Stack>
                            </Box>
                        </>
                    )}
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
                        {submitting ? (
                            <LoadingButton
                                loading
                                variant="outlined"
                                className="w-full"
                            >
                                {t("save")}
                            </LoadingButton>
                        ) : (
                            <Button
                                className="w-full"
                                variant="contained"
                                onClick={submitRoute}
                                disabled={
                                    routeInput.routeType === "normal"
                                        ? !routeInput.name ||
                                          !routeInput.start ||
                                          !routeInput.end
                                        : !routeInput.name || !displayText
                                }
                            >
                                {t("save")}
                            </Button>
                        )}
                    </Box>
                </Box>
            </Box>
            {directionsResponse && (
                <DirectionsRenderer
                    key={`route-${routeInput.color}`}
                    directions={directionsResponse}
                    options={{
                        polylineOptions: {
                            strokeColor: routeInput.color ?? "#2196F3",
                            strokeOpacity: 0.8,
                            strokeWeight: 6
                        }
                    }}
                />
            )}

            <DrawingManagerF
                onLoad={(drawingManager) => setDrawingManager(drawingManager)}
                onPolylineComplete={onPolylineComplete}
                onMarkerComplete={onMarkerComplete}
                drawingMode={isDrawing ? mode : null}
                options={{
                    drawingControl: false,
                    drawingMode: isDrawing ? mode : null,
                    drawingControlOptions: {
                        position: google.maps.ControlPosition.TOP_CENTER,
                        drawingModes: [
                            google.maps.drawing.OverlayType.POLYLINE,
                            google.maps.drawing.OverlayType.MARKER
                        ]
                    },
                    polylineOptions: {
                        strokeColor: routeInput.color ?? "#2196F3",
                        strokeWeight: 2,
                        clickable: true,
                        editable: true,
                        zIndex: 1
                    }
                }}
            />

            {startMarkers && (
                <MarkerF
                    key={`marker-start`}
                    position={startMarkers.position}
                    draggable={true}
                    label={"A"}
                    onDragEnd={(e) => {
                        if (e.latLng) {
                            onStartPositionChange(e.latLng);
                        }
                    }}
                />
            )}
            {endMarkers && (
                <MarkerF
                    key={`marker-end`}
                    position={endMarkers.position}
                    draggable={true}
                    label={"B"}
                    onDragEnd={(e) => {
                        if (e.latLng) {
                            onEndPositionChange(e.latLng);
                        }
                    }}
                />
            )}
        </>
    );
};

export default TrackingRouteCreate;

