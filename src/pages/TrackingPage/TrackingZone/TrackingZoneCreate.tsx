/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import {
    Box,
    Button,
    FormControl,
    FormControlLabel,
    FormLabel,
    IconButton,
    Radio,
    RadioGroup,
    Stack,
    TextField
} from "@mui/material";

import PentagonOutlinedIcon from "@mui/icons-material/PentagonOutlined";
import ModeEditOutlineOutlinedIcon from "@mui/icons-material/ModeEditOutlineOutlined";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";

import { useEffect, useState } from "react";
import ColorPicker from "components/components/color-picker/ColorPicker";
import Dropdown from "components/components/dropdown/DropDown";
import { DrawingManagerF, Marker } from "@react-google-maps/api";
import { getUserInfoKey } from "shared/util/localstorageUtil";
import { AlertError, Alerts } from "shared/services/alertService";
import { unitMap } from "../trackingConfig";
import LoadingButton from "@mui/lab/LoadingButton";
import { useTranslation } from "react-i18next";
import EditLocationOutlinedIcon from "@mui/icons-material/EditLocationOutlined";
import { forceDecimalPoints } from "shared/util/format";
import { axiosBaseInstance } from "shared/services/axiosService";
import { Search } from "@mui/icons-material";
import DialogPOI from "../MapComponent/DialogPOI";
import { t } from "i18next";

// eslint-disable-next-line react-refresh/only-export-components
export const initLaLng: { lat: number | null; lng: number | null } = {
    lat: null,
    lng: null
};

type TrackingCreateZoneProps = {
    fleetId: string | number;
    zoneId?: string | number;
    drawingPosition: number;
    forceClose: number;
    forceClear: number;
    map: any;

    onClose: () => void;
    onOpenZone: () => void;
    onRefreshZone: () => void;
};

const TrackingCreateZone = ({
    fleetId,
    zoneId,
    drawingPosition,
    forceClose,
    forceClear,
    map,
    onClose,
    onOpenZone,
    onRefreshZone
}: TrackingCreateZoneProps) => {
    const { t } = useTranslation();
    const defaultInput = {
        pattern: 0,
        color: "#2196F3",
        name: "",
        lat: "",
        lon: "",
        radius: 5,
        radiusMeter: 5000,
        radiusKilometer: 5,
        unit: "km",
        type: "none"
    };

    const radiusDecimalPoint = 3;

    const [zoneInput, setZoneInput] = useState<any>(defaultInput);

    const [polygonCoords, setPolygonCoords] = useState<any>();
    const [polygonMap, setPolygonMap] = useState<google.maps.Polygon>();
    const [displayPolygonCoords, setDisplayPolygonCoords] = useState<any>("");

    const [circleCoords, setCircleCoords] = useState<any>();
    const [circleMap, setCircleMap] = useState<google.maps.Circle>();

    // setDrawingManager
    const [drawingManager, setDrawingManager] = useState<any>();

    const [mode, setMode] = useState<any>();
    const [isDrawing, setIsDrawing] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [openPOI, setOpenPOI] = useState(false);

    const [zoneType, setZoneType] = useState<any>([]);

    const [markerSearch, setMarkerSearch] = useState(initLaLng);

    const unitCircle = unitMap;

    // Define the debounce timer type
    let debounceTimer: ReturnType<typeof setTimeout> | null = null;

    // Debounce function with TypeScript annotations
    const debounce = (callback: () => void, time: number) => {
        if (debounceTimer !== null) clearTimeout(debounceTimer);
        debounceTimer = setTimeout(callback, time);
    };

    const getZoneType = async () => {
        try {
            const res = await axiosBaseInstance.get(
                `${import.meta.env.VITE_BASE_URL}/api/v1/lookup/zone-type`
            );

            const { status, data } = res;
            if (status === 200) {
                setZoneType(
                    data?.result?.map((o: any) => ({
                        label: o?.text,
                        value: o?.id
                    })) || []
                );
            } else {
                setZoneType([]);
            }
        } catch (e) {
            setZoneType([]);
        }
    };

    const handlePattern = (_e: any, n: any) => {
        setIsDrawing(false);
        setMode(null);
        setZoneInput((preVal: any) => ({ ...preVal, pattern: Number(n) }));
    };

    const handleZoneNameChange = (e: any) =>
        setZoneInput((preVal: any) => ({ ...preVal, name: e.target.value }));
    const handleRadiusChange = (e: any) => {
        const newVal: number = e.target.value;
        const radiusInMeter = newVal * (zoneInput.unit === "km" ? 1000 : 1);
        const radiusInKilometer = newVal / (zoneInput.unit === "km" ? 1 : 1000);

        setZoneInput((preVal: any) => ({
            ...preVal,
            radius: newVal,
            radiusMeter: radiusInMeter,
            radiusKilometer: radiusInKilometer
        }));

        if (circleMap) {
            circleMap.setRadius(radiusInMeter);
        }
    };
    const handleLatChange = (e: any) => {
        setZoneInput((preVal: any) => ({
            ...preVal,
            lat: e.target.value
        }));
    };
    const handleLonChange = (e: any) => {
        setZoneInput((preVal: any) => ({ ...preVal, lon: e.target.value }));
    };

    const onUnitChange = (e: any) => {
        setZoneInput((preVal: any) => ({
            ...preVal,
            unit: e,
            radius: e === "km" ? preVal?.radiusKilometer : preVal?.radiusMeter
        }));
    };

    const onTypeChange = (e: any) => {
        setZoneInput((preVal: any) => ({
            ...preVal,
            type: e
        }));
    };

    const onSetPolygon = (polygon: google.maps.Polygon) => {
        const path = polygon.getPath();
        const coordinates = path.getArray().map((latlng, index) => ({
            no: index,
            lat: latlng.lat(),
            lon: latlng.lng()
        }));
        const lastPath = path.getArray()[0];
        coordinates.push({
            no: path.getArray().length,
            lat: lastPath.lat(),
            lon: lastPath.lng()
        });
        const displayText = coordinates
            .map((obj: any) => `${obj.lat}, ${obj.lon}`)
            .join("\n");
        setPolygonCoords(coordinates);
        setPolygonMap(polygon);
        setDisplayPolygonCoords(displayText);
    };

    const onSetCircle = (circle: google.maps.Circle) => {
        const center = circle.getCenter();

        if (center) {
            const radiusInKilometers = circle.getRadius() / 1000;
            const radiusInMeters =
                radiusInKilometers * (zoneInput.unit === "km" ? 1000 : 1);

            let finalVal = { radius: radiusInMeters, unit: "m" };
            if (zoneInput.unit === "km" && radiusInMeters < 1000) {
                finalVal = { radius: radiusInMeters, unit: "m" };
            } else if (zoneInput.unit === "m" && radiusInMeters > 1000) {
                finalVal = { radius: radiusInKilometers, unit: "km" };
            } else {
                finalVal = {
                    radius:
                        zoneInput.unit === "km"
                            ? radiusInKilometers
                            : radiusInMeters,
                    unit: zoneInput.unit
                };
            }

            setZoneInput((preVal: any) => ({
                ...preVal,
                lat: center.lat(),
                lon: center.lng(),
                radius: +forceDecimalPoints(
                    finalVal.radius,
                    radiusDecimalPoint
                ),
                radiusMeter: +forceDecimalPoints(
                    radiusInMeters,
                    radiusDecimalPoint
                ),
                radiusKilometer: +forceDecimalPoints(
                    radiusInKilometers,
                    radiusDecimalPoint
                ),
                unit: finalVal.unit
            }));

            const positionTenDegree = calculateCircumferencePositions(
                center.lat(),
                center.lng(),
                radiusInKilometers
            );
            setCircleCoords(positionTenDegree);
            setCircleMap(circle);

            circle.setRadius(
                +forceDecimalPoints(radiusInMeters, radiusDecimalPoint)
            );
        }
    };

    const calculateCircumferencePositions = (
        centerLat: number,
        centerLon: number,
        radiusInKm: number
    ) => {
        const positions = [];
        const angleCal = radiusInKm < 1 ? 20 : radiusInKm < 50 ? 10 : 5;

        for (let angle = 0; angle < 360; angle += angleCal) {
            const angleInRadians = angle * (Math.PI / 180);
            const latRadians = centerLat * (Math.PI / 180);
            const deltaLat = (radiusInKm / 111.32) * Math.sin(angleInRadians);
            const deltaLon =
                ((radiusInKm / 111.32) * Math.cos(angleInRadians)) /
                Math.cos(latRadians);

            const pointLat = centerLat + deltaLat;
            const pointLon = centerLon + deltaLon;

            positions.push({ lat: pointLat, lng: pointLon, angle });
        }

        return positions;
    };

    const handlePolygonComplete = (polygon: google.maps.Polygon) => {
        setMarkerSearch(initLaLng);
        onSetPolygon(polygon);

        google.maps.event.addListener(polygon.getPath(), "set_at", () => {
            debounce(() => onSetPolygon(polygon), 200);
        });

        google.maps.event.addListener(polygon.getPath(), "insert_at", () => {
            debounce(() => onSetPolygon(polygon), 200);
        });

        google.maps.event.addListener(polygon, "dragend", () => {
            debounce(() => onSetPolygon(polygon), 200);
        });

        isDrawing ? setIsDrawing(false) : setIsDrawing(true);
        mode ? setMode(null) : setMode(google.maps.drawing.OverlayType.POLYGON);
    };

    const handleCircleComplete = (circle: google.maps.Circle) => {
        setMarkerSearch(initLaLng);
        onSetCircle(circle);

        google.maps.event.addListener(circle, "center_changed", () => {
            debounce(() => onSetCircle(circle), 200);
        });

        google.maps.event.addListener(circle, "radius_changed", () => {
            const radiusInKilometers = circle.getRadius() / 1000;
            const radiusInMeters =
                radiusInKilometers * (zoneInput.unit === "km" ? 1000 : 1);

            let finalVal = { radius: radiusInMeters, unit: "m" };
            if (zoneInput.unit === "km" && radiusInMeters < 1000) {
                finalVal = { radius: radiusInMeters, unit: "m" };
            } else if (zoneInput.unit === "m" && radiusInMeters > 1000) {
                finalVal = { radius: radiusInKilometers, unit: "km" };
            } else {
                finalVal = {
                    radius:
                        zoneInput.unit === "km"
                            ? radiusInKilometers
                            : radiusInMeters,
                    unit: zoneInput.unit
                };
            }

            setZoneInput((preVal: any) => ({
                ...preVal,
                radius: +forceDecimalPoints(
                    finalVal.radius,
                    radiusDecimalPoint
                ),
                radiusMeter: +forceDecimalPoints(
                    radiusInMeters,
                    radiusDecimalPoint
                ),
                radiusKilometer: +forceDecimalPoints(
                    radiusInKilometers,
                    radiusDecimalPoint
                ),
                unit: finalVal.unit
            }));

            const center = circle.getCenter();

            if (center) {
                const lat = center?.lat();
                const lng = center?.lng();
                const positionTenDegree = calculateCircumferencePositions(
                    lat,
                    lng,
                    +forceDecimalPoints(radiusInKilometers, radiusDecimalPoint)
                );
                setCircleCoords(positionTenDegree);
                setCircleMap(circle);
            }
        });

        isDrawing ? setIsDrawing(false) : setIsDrawing(true);
        mode ? setMode(null) : setMode(google.maps.drawing.OverlayType.CIRCLE);
    };

    const submitPolygon = async (e: any) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const profileId = getUserInfoKey("profileId");

            const payload = {
                profileId: profileId,
                fleetId: fleetId,
                zoneId: zoneId ?? 0,
                zoneDesc: zoneInput.name,
                zoneType: zoneInput.type,
                clockwise: false,
                radian: 0,
                lat: 0.0,
                lon: 0.0,
                meter: zoneInput.unit,
                color: zoneInput.color,
                details: polygonCoords,
                vehList: []
            };

            const res = await axiosBaseInstance.post(
                `${
                    import.meta.env.VITE_BASE_URL
                }/api/v1/tracking/zone/${profileId}`,
                payload
            );
            const { status, statusText } = res;
            if (status === 200) {
                if (polygonMap) {
                    polygonMap.setMap(null);
                    setPolygonMap(undefined);
                    setDisplayPolygonCoords("");
                    setPolygonCoords(null);
                    setZoneInput({ ...defaultInput, pattern: 1 });
                }

                onRefreshZone();

                const ans = await Alerts(
                    "success",
                    t("สำเร็จ"),
                    t("zone-create-success"),
                    t("zone-list-go"),
                    t("ok"),
                    true
                );
                if (ans) {
                    onOpenZone();
                } else {
                    cancelClicked(null);
                }
            } else {
                AlertError(t("error-occur"), statusText);
            }
            setSubmitting(false);
        } catch (error: any) {
            console.log(error);
            AlertError(
                t("error-occur"),
                error?.response?.data?.message ?? error.toString()
            );
            setSubmitting(false);
        }
    };

    const submitCircle = async (e: any) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            if (circleMap) {
                const profileId = getUserInfoKey("profileId");
                const center = circleMap.getCenter();

                const payload = {
                    profileId: profileId,
                    fleetId: fleetId,
                    zoneId: zoneId ?? 0,
                    zoneDesc: zoneInput.name,
                    zoneType: zoneInput.type,
                    clockwise: true,
                    radian: zoneInput.radius,
                    meter: zoneInput.unit,
                    color: zoneInput.color,
                    lat: center?.lat() ?? 0.0,
                    lon: center?.lng() ?? 0.0,
                    details: circleCoords.map((position: any, i: number) => ({
                        no: i,
                        lat: position.lat,
                        lon: position.lng
                    })),

                    vehList: []
                };

                console.log(">>>>>>>>>>>>  payload ", payload);

                const res = await axiosBaseInstance.post(
                    `${
                        import.meta.env.VITE_BASE_URL
                    }/api/v1/tracking/zone/${profileId}`,
                    payload
                );
                const { status, statusText, data } = res;
                if (status === 200) {
                    console.log(data);
                    console.log(res);
                    if (circleMap) {
                        circleMap.setMap(null);
                        setZoneInput(defaultInput);
                    }
                    // AlertSuccess("สำเร็จ", "สร้างโซนสำเร็จ");

                    onRefreshZone();

                    const ans = await Alerts(
                        "success",
                        t("สำเร็จ"),
                        t("zone-create-success"),
                        t("zone-list-go"),
                        t("ok"),
                        true
                    );
                    if (ans) {
                        onOpenZone();
                    } else {
                        cancelClicked(null);
                    }
                } else {
                    AlertError(t("error-occur"), statusText);
                }
            }
            setSubmitting(false);
        } catch (error: any) {
            console.log(error);
            AlertError(
                t("error-occur"),
                error?.response?.data?.message ?? error.toString()
            );
            setSubmitting(false);
        }
    };

    const onClearDrawing = (
        drawingPosition: number,
        drawingManager: any,
        polygonMap: any,
        circleMap: any
    ) => {
        if (drawingPosition !== 0) {
            if (drawingManager) {
                drawingManager.setDrawingMode(null);
            }

            if (polygonMap) {
                polygonMap.setMap(null);
                setPolygonMap(undefined);
            }

            if (circleMap) {
                circleMap.setMap(null);
                setCircleMap(undefined);
            }

            setIsDrawing(false);
            setMode(null);
        }
    };

    const cancelClicked = (_e: any) => {
        // e?.preventDefault();
        onClearDrawing(-1, drawingManager, polygonMap, circleMap);
        setTimeout(() => onClose(), 200);
    };

    const searchCenter = () => {
        setOpenPOI(true);
    };

    useEffect(() => {
        getZoneType();
    }, []);

    useEffect(() => {
        if (forceClose > 0) {
            cancelClicked(null);
        }
    }, [forceClose]);

    useEffect(() => {
        if (circleMap && zoneInput.color) {
            circleMap.setOptions({
                fillColor: zoneInput.color,
                strokeColor: zoneInput.color
            });
        }
    }, [zoneInput.color, circleMap]);

    useEffect(() => {
        if (polygonMap) {
            polygonMap.setOptions({
                fillColor: zoneInput.color,
                strokeColor: zoneInput.color
            });
        }
    }, [zoneInput.color, polygonMap]);

    useEffect(() => {
        onClearDrawing(drawingPosition, drawingManager, polygonMap, circleMap);
    }, [drawingPosition, drawingManager, polygonMap, circleMap]);

    useEffect(() => {
        return () => {
            if (polygonMap) {
                polygonMap.setMap(null);
            }
            if (circleMap) {
                circleMap.setMap(null);
            }
            setIsDrawing(false);
            setMode(null);
        };
    }, [forceClear]);

    return (
        <>
            <Box>
                <Box
                    sx={{ height: "calc(100vh * 0.7)" }}
                    className="flex flex-col justify-between"
                >
                    <Box>
                        <FormControl className="flex flex-row">
                            <FormLabel
                                id="demo-controlled-radio-buttons-group"
                                className="mt-2 mr-4"
                            >
                                {t("format")}
                            </FormLabel>
                            <RadioGroup
                                key={"rg1"}
                                row
                                aria-labelledby="demo-controlled-radio-buttons-group"
                                name="controlled-radio-buttons-group"
                                value={zoneInput.pattern}
                                onChange={handlePattern}
                            >
                                <FormControlLabel
                                    key={"rgc1"}
                                    value={0}
                                    control={<Radio />}
                                    label={t("radius")}
                                />
                                <FormControlLabel
                                    key={"rgc2"}
                                    value={1}
                                    control={<Radio />}
                                    label={t("custom")}
                                />
                            </RadioGroup>
                        </FormControl>
                        <Box className="flex flex-row mt-2">
                            <FormLabel key={"lb1"} className="mt-2 mr-4">
                                {t("zone-color")}
                            </FormLabel>
                            <ColorPicker
                                defaultColor={zoneInput.color}
                                onChange={(e: any) => {
                                    setZoneInput((preVal: any) => ({
                                        ...preVal,
                                        color: e
                                    }));
                                }}
                            />
                        </Box>
                        <Box className="mt-5">
                            <Box className="flex flex-row justify-between">
                                <Box>
                                    <FormLabel
                                        key={"lb2"}
                                        className="mt-2 mr-2"
                                    >
                                        {t("report-export-header-zoneDesc")}
                                    </FormLabel>
                                    <TextField
                                        required={true}
                                        error={!zoneInput.name}
                                        key={"txt1"}
                                        margin="normal"
                                        placeholder={t(
                                            "report-export-header-zoneDesc"
                                        )}
                                        fullWidth
                                        value={zoneInput.name}
                                        InputProps={{ sx: { borderRadius: 2 } }}
                                        onChange={handleZoneNameChange}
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
                            <Stack direction={"row"} spacing={2} className="mb-4">
                                <ButtonDraw
                                    mode={
                                        isDrawing
                                            ? google.maps.drawing
                                                    .OverlayType.POLYGON
                                            : null
                                    }
                                    onClick={(_e: any, _d: any) => {
                                        if (polygonMap != null)
                                            polygonMap.setMap(null);
                                        if (circleMap != null)
                                            circleMap.setMap(null);

                                        isDrawing
                                            ? setIsDrawing(false)
                                            : setIsDrawing(true);
                                        mode
                                            ? setMode(null)
                                            : setMode(
                                                    google.maps.drawing
                                                        .OverlayType.POLYGON
                                                );
                                    }}
                                />
                                <ButtonClear
                                    disabled={!polygonMap}
                                    onClick={(_e: any) => {
                                        if (polygonMap) {
                                            polygonMap.setMap(null);
                                            setPolygonMap(undefined);
                                            setPolygonCoords([]);
                                            setDisplayPolygonCoords("");
                                        }
                                    }}
                                />
                            </Stack>
                        </Box>

                        {zoneInput.pattern === 1 ? (
                            <>
                                <FormLabel key={"lb3"} className="mt-2 mr-4">
                                    {t("saveable-position")}
                                </FormLabel>
                                <Box>
                                    <TextField
                                        multiline
                                        rows={4}
                                        variant="outlined"
                                        placeholder=""
                                        fullWidth
                                        InputProps={{
                                            sx: { borderRadius: 2 },
                                            readOnly: true
                                        }}
                                        value={displayPolygonCoords}
                                    />
                                </Box>

                                <Box className="mt-1">
                                    <FormLabel
                                        key={"lb6"}
                                        className="mt-2 mr-4"
                                    >
                                        {t("class")}
                                    </FormLabel>

                                    <Dropdown
                                        options={zoneType}
                                        value={zoneInput.type}
                                        change={onTypeChange}
                                    ></Dropdown>
                                </Box>
                               
                            </>
                        ) : (
                            <>
                                <Box>
                                    <Stack
                                        direction={"row"}
                                        spacing={0}
                                        className="mt-1"
                                    >
                                        <Box sx={{ mr: 1 }}>
                                            <FormLabel
                                                key={"lb3"}
                                                className="mt-2 mr-4"
                                            >
                                                {t("report-lat")}
                                            </FormLabel>
                                            <TextField
                                                disabled
                                                required={true}
                                                error={!zoneInput.lat}
                                                key={"txt2"}
                                                margin="normal"
                                                type="number"
                                                placeholder="ตำแหน่งละติจูด"
                                                fullWidth
                                                value={zoneInput.lat}
                                                InputProps={{
                                                    sx: { borderRadius: 2 }
                                                }}
                                                onChange={handleLatChange}
                                                className="mt-[0]"
                                            />
                                        </Box>
                                        <Box>
                                            <FormLabel
                                                key={"lb4"}
                                                className="mt-2 mr-4"
                                            >
                                                {t("report-lon")}
                                            </FormLabel>
                                            <TextField
                                                disabled
                                                required={true}
                                                error={!zoneInput.lon}
                                                key={"txt3"}
                                                margin="normal"
                                                type="number"
                                                placeholder="ตำแหน่งลองจิจูด"
                                                fullWidth
                                                value={zoneInput.lon}
                                                InputProps={{
                                                    sx: { borderRadius: 2 }
                                                }}
                                                onChange={handleLonChange}
                                                className="mt-[0]"
                                            />
                                        </Box>
                                        <Box className="flex align-middle mt-3">
                                            <IconButton
                                                sx={{
                                                    backgroundColor: mode
                                                        ? "#003E51"
                                                        : "white",
                                                    color: mode
                                                        ? "white"
                                                        : "#003E51"
                                                }}
                                                onClick={(_e: any) => {
                                                    _e.preventDefault();
                                                    if (polygonMap != null)
                                                        polygonMap.setMap(null);
                                                    if (circleMap != null)
                                                        circleMap.setMap(null);

                                                    isDrawing
                                                        ? setIsDrawing(false)
                                                        : setIsDrawing(true);
                                                    mode
                                                        ? setMode(null)
                                                        : setMode(
                                                              google.maps
                                                                  .drawing
                                                                  .OverlayType
                                                                  .CIRCLE
                                                          );
                                                }}
                                            >
                                                <EditLocationOutlinedIcon />
                                            </IconButton>
                                        </Box>
                                    </Stack>
                                    <Box className="mt-1">
                                        <FormLabel
                                            key={"lb5"}
                                            className="mt-2 mr-4"
                                        >
                                            {t("radius-size")}
                                        </FormLabel>
                                        <TextField
                                            required={true}
                                            error={
                                                !zoneInput.radius ||
                                                zoneInput.radius <= 0
                                            }
                                            key={"txt4"}
                                            margin="normal"
                                            type="number"
                                            placeholder={t("radius-size")}
                                            fullWidth
                                            value={zoneInput.radius}
                                            InputProps={{
                                                sx: { borderRadius: 2 }
                                            }}
                                            onChange={handleRadiusChange}
                                            className="mt-[0]"
                                        />
                                    </Box>
                                    <Box className="mt-1">
                                        <FormLabel
                                            key={"lb6"}
                                            className="mt-2 mr-4"
                                        >
                                            {t("unit-length")}
                                        </FormLabel>

                                        <Dropdown
                                            options={unitCircle}
                                            value={zoneInput.unit}
                                            change={onUnitChange}
                                        ></Dropdown>
                                    </Box>

                                    <Box className="mt-1">
                                        <FormLabel
                                            key={"lb6"}
                                            className="mt-2 mr-4"
                                        >
                                            {t("class")}
                                        </FormLabel>

                                        <Dropdown
                                            options={zoneType}
                                            value={zoneInput.type}
                                            change={onTypeChange}
                                        ></Dropdown>
                                    </Box>
                                </Box>
                            </>
                        )}
                    </Box>

                    {zoneInput.pattern === 0 && (
                        <Box>
                            <Box className="w-full ">
                                <Button
                                    className="w-full"
                                    variant="outlined"
                                    onClick={(e: any) => {
                                        e.preventDefault();
                                        setZoneInput(defaultInput);
                                        if (circleMap) {
                                            circleMap.setMap(null);
                                            setCircleMap(undefined);
                                        }
                                    }}
                                >
                                    {t("clear-all-data")}
                                </Button>
                            </Box>
                            <Box className="w-full mt-2">
                                <Button
                                    className="w-full"
                                    variant="outlined"
                                    onClick={cancelClicked}
                                >
                                    {t("cancel")}
                                </Button>
                            </Box>
                            <Box className="w-full mt-2 mb-5">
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
                                        onClick={submitCircle}
                                        disabled={
                                            !zoneInput.name ||
                                            !zoneInput.lat ||
                                            !zoneInput.lon ||
                                            !circleMap ||
                                            !circleCoords ||
                                            zoneInput.radius <= 0
                                        }
                                    >
                                        {t("save")}
                                    </Button>
                                )}
                            </Box>
                        </Box>
                    )}

                    {zoneInput.pattern === 1 && (
                        <Box>
                            <Box className="w-full">
                                <Button
                                    className="w-full"
                                    variant="outlined"
                                    onClick={(e: any) => {
                                        e.preventDefault();
                                        setZoneInput({
                                            ...defaultInput,
                                            pattern: 1
                                        });
                                        if (polygonMap) {
                                            polygonMap.setMap(null);
                                            setPolygonMap(undefined);
                                            setPolygonCoords([]);
                                            setDisplayPolygonCoords("");
                                        }
                                    }}
                                >
                                    {t("clear-all-data")}
                                </Button>
                            </Box>
                            <Box className="w-full mt-2">
                                <Button
                                    className="w-full"
                                    variant="outlined"
                                    onClick={cancelClicked}
                                >
                                    {t("cancel")}
                                </Button>
                            </Box>

                            <Box className="w-full mt-2 mb-5">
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
                                        onClick={submitPolygon}
                                        disabled={
                                            !zoneInput.name || !polygonCoords
                                        }
                                    >
                                        {t("save")}
                                    </Button>
                                )}
                            </Box>
                        </Box>
                    )}
                </Box>

                <DrawingManagerF
                    onLoad={(drawingManager) =>
                        setDrawingManager(drawingManager)
                    }
                    onCircleComplete={handleCircleComplete}
                    onPolygonComplete={handlePolygonComplete}
                    drawingMode={mode}
                    options={{
                        drawingControl: false,
                        drawingMode: mode,
                        drawingControlOptions: {
                            position: google.maps.ControlPosition.TOP_CENTER,
                            drawingModes: [
                                google.maps.drawing.OverlayType.POLYGON,
                                google.maps.drawing.OverlayType.CIRCLE,
                                google.maps.drawing.OverlayType.POLYLINE
                            ]
                        },
                        polygonOptions: {
                            fillColor: zoneInput.color ?? "#2196F3",
                            fillOpacity: 0.1,
                            strokeColor: zoneInput.color ?? "#2196F3",
                            strokeOpacity: 1,
                            strokeWeight: 2,
                            clickable: true,
                            draggable: true,
                            editable: true,
                            geodesic: false,
                            zIndex: 1
                        },
                        circleOptions: {
                            fillColor: zoneInput.color ?? "#2196F3",
                            fillOpacity: 0.1,
                            strokeColor: zoneInput.color ?? "#2196F3",
                            strokeOpacity: 1,
                            strokeWeight: 2,
                            clickable: true,
                            draggable: true,
                            editable: true,
                            zIndex: 1
                        }
                    }}
                />
            </Box>

            <DialogPOI
                open={openPOI}
                handleClose={() => {
                    setOpenPOI(false);
                }}
                onSelectPOI={(name, lat, lng) => {
                    setMarkerSearch({ lat: Number(lat), lng: Number(lng) });

                    const oldZone = zoneInput;
                    const newValue = {
                        ...oldZone,
                        name: name ?? "",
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
                        setZoneInput(newValue);
                    } else {
                        console.error("Map or LatLng values are not valid");
                    }
                }}
            />

            {markerSearch?.lat && markerSearch.lng ? (
                <Marker
                    position={{ lat: markerSearch?.lat, lng: markerSearch.lng }}
                />
            ) : null}
        </>
    );
};

export default TrackingCreateZone;

type PropBtn = {
    mode?: string | null;
    onClick: (e: any, d: any) => void;
    disabled?: boolean;
    text?: string;
};

export const ButtonClear = ({ onClick, disabled }: PropBtn) => {
    return (
        <Box className="mt-4 w-full text-right">
            <Button
                className="w-full"
                variant={"outlined"}
                disabled={disabled}
                onClick={(e: any) => {
                    e.preventDefault();
                    onClick(e, "Clear");
                }}
            >
                <Stack direction={"column"} spacing={1}>
                    <Box className="mt-4">
                        <DeleteOutlinedIcon />
                    </Box>
                    <Box className="mb-4">{t("zone-delete-drawn")}</Box>
                </Stack>
            </Button>
        </Box>
    );
};

export const ButtonDraw = ({
    mode,
    onClick,
    disabled,
    text = t("create-coordinates-on-map")
}: PropBtn) => {
    return (
        <Box className="mt-4 w-full ">
            <Button
                className="w-full"
                variant={mode ? "contained" : "outlined"}
                disabled={disabled}
                onClick={(e: any) => {
                    e.preventDefault();
                    onClick(e, mode);
                }}
            >
                <Stack direction={"column"} spacing={1}>
                    <Box className="mt-4">
                        <ModeEditOutlineOutlinedIcon />
                    </Box>
                    <Box className="mb-4">{text}</Box>
                </Stack>
            </Button>
        </Box>
    );
};

export const ButtonShape = ({
    mode,
    onClick,
    disabled,
    text = t("draw-shapes-on-map")
}: PropBtn) => {
    return (
        <Box className="mt-4 w-full">
            <Button
                className="w-full"
                variant={mode ? "contained" : "outlined"}
                disabled={disabled}
                onClick={(e: any) => {
                    e.preventDefault();
                    onClick(e, mode);
                }}
            >
                <Stack direction={"column"} spacing={1}>
                    <Box className="mt-4">
                        <PentagonOutlinedIcon />
                    </Box>
                    <Box className="mb-4">{text}</Box>
                </Stack>
            </Button>
        </Box>
    );
};

