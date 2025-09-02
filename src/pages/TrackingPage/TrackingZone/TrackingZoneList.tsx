/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import {
    List,
    ListSubheader,
    ListItemText,
    Divider,
    ListItemSecondaryAction,
    ListItem,
    IconButton,
    Box,
    Button,
    Stack,
    Skeleton,
    FormControl,
    FormControlLabel,
    FormLabel,
    Radio,
    RadioGroup,
    TextField
} from "@mui/material";
import { useEffect, useState } from "react";
import { getUserInfoKey } from "shared/util/localstorageUtil";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import {
    AlertConfirm,
    AlertError,
    AlertSuccess,
    AlertWarning
} from "shared/services/alertService";
import React from "react";
import Label from "components/components/label/Label";
import ColorPicker from "components/components/color-picker/ColorPicker";
import { unitMap } from "../trackingConfig";
import Dropdown from "components/components/dropdown/DropDown";
import { ButtonDraw, initLaLng } from "./TrackingZoneCreate";
import {
    CircleF,
    DrawingManagerF,
    Marker,
    PolygonF
} from "@react-google-maps/api";
import LoadingButton from "@mui/lab/LoadingButton";
import { useTranslation } from "react-i18next";
import EditLocationOutlinedIcon from "@mui/icons-material/EditLocationOutlined";
import { forceDecimalPoints } from "shared/util/format";
import { axiosBaseInstance } from "shared/services/axiosService";
import { Search } from "@mui/icons-material";
import DialogPOI from "../MapComponent/DialogPOI";

type TrackingZoneListProps = {
    fleetId: string | number;
    drawingPosition: number;
    forceClear: number;

    onListClicked: (val: any) => void;
    onEditList: (val: any) => void;
    onRefreshZone: () => any;

    map: any;
};

const TrackingZoneList = ({
    fleetId,
    drawingPosition,
    forceClear,
    onListClicked,
    onEditList,
    onRefreshZone,
    map
}: TrackingZoneListProps) => {
    const { t } = useTranslation();
    const baseURL = import.meta.env.VITE_BASE_URL;

    const [circleRef, setCircleRef] = useState<any>();
    const [polygonRef, setPolygonRef] = useState<any>();

    const [zoneList, setZoneList] = useState<any[]>([]);
    const [zoneType, setZoneType] = useState<any>([]);
    const [isFetchData, setIsFetchData] = useState(false);
    const [showNoData, setShowNoData] = useState(false);

    const [editDetail, setEditDetail] = useState<any>();
    const [submitting, setSubmitting] = useState(false);

    const defaultInput = {
        clockwise: true,
        pattern: 0,
        color: "#2196F3",
        zoneDesc: "",
        lat: "",
        lon: "",
        radius: 5,
        radiusMeter: 5000,
        radiusKilometer: 5,
        unit: "km"
    };

    const radiusDecimalPoint = 3;

    const [zoneInput, setZoneInput] = useState<any>(defaultInput);

    const [polygonCoords, setPolygonCoords] = useState<any>();
    const [polygonMap, setPolygonMap] = useState<google.maps.Polygon>();
    const [displayPolygonCoords, setDisplayPolygonCoords] = useState<any>("");

    const [circleCoords, setCircleCoords] = useState<any>();
    const [circleMap, setCircleMap] = useState<google.maps.Circle>();

    const [mode, setMode] = useState<any>();
    const [isDrawing, setIsDrawing] = useState(false);
    const [cntList, setCntList] = useState(0);

    const [cntUpdateList, setCntUpdateList] = useState(0);
    const [drawingManager, setDrawingManager] = useState<any>();
    const [openPOI, setOpenPOI] = useState(false);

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

    const handleZoneNameChange = (e: any) =>
        setZoneInput((preVal: any) => ({
            ...preVal,
            zoneDesc: e.target.value
        }));

    const handlePattern = (_e: any, n: any) => {
        setIsDrawing(false);
        setMode(null);
        if (Number(n) === 0 && polygonMap) {
            polygonMap?.setMap(null);
        } else if (Number(n) === 1 && circleMap) {
            circleMap.setMap(null);
        }

        if (editDetail?.clockwise) {
            const meter =
                editDetail?.radian * (editDetail?.meter === "km" ? 1000 : 1);
            const kilo = meter / 1000;
            setZoneInput((preVal: any) => ({
                ...preVal,
                radius: +forceDecimalPoints(
                    editDetail?.radian,
                    radiusDecimalPoint
                ),
                radiusMeter: +forceDecimalPoints(meter, radiusDecimalPoint),
                radiusKilometer: +forceDecimalPoints(kilo, radiusDecimalPoint),
                lat: editDetail?.lat,
                lon: editDetail?.lon,
                pattern: Number(n)
            }));
            circleMap?.setRadius(meter);
            const circleCoord = calculateCircumferencePositions(
                editDetail?.lat,
                editDetail?.lon,
                +forceDecimalPoints(kilo, radiusDecimalPoint)
            );

            setCircleCoords(circleCoord);
        } else {
            setZoneInput((preVal: any) => ({
                ...preVal,
                radius: 0,
                pattern: Number(n)
            }));
        }
    };

    const handleRadiusChange = (e: any) => {
        const newVal: number = e.target.value;
        const radiusInMeter = newVal * (zoneInput.unit === "km" ? 1000 : 1);
        const radiusInKilometer = newVal / (zoneInput.unit === "km" ? 1 : 1000);

        setZoneInput((preVal: any) => ({
            ...preVal,
            radius: +forceDecimalPoints(newVal, radiusDecimalPoint),
            radiusMeter: +forceDecimalPoints(radiusInMeter, radiusDecimalPoint),
            radiusKilometer: +forceDecimalPoints(
                radiusInKilometer,
                radiusDecimalPoint
            )
        }));

        if (circleMap) {
            circleMap.setRadius(radiusInMeter);
        }
    };
    const handleLatChange = (e: any) =>
        setZoneInput((preVal: any) => ({ ...preVal, lat: e.target.value }));
    const handleLonChange = (e: any) =>
        setZoneInput((preVal: any) => ({ ...preVal, lon: e.target.value }));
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

    const onEditClick = (detail: any) => {
        onEditList(detail);
        setEditDetail(detail);

        const radiusInMeter =
            detail?.radian * (detail?.meter === "m" ? 1 : 1000);
        const radiusInKilometer = radiusInMeter * 1000;

        setZoneInput((preVal: any) => ({
            ...preVal,
            ...detail,
            lat: detail?.lat,
            lon: detail?.lon,
            color: detail?.color,
            unit: detail?.meter,
            radius: +forceDecimalPoints(detail?.radian, radiusDecimalPoint),
            radiusMeter: +forceDecimalPoints(radiusInMeter, radiusDecimalPoint),
            radiusKilometer: +forceDecimalPoints(
                radiusInKilometer,
                radiusDecimalPoint
            ),
            pattern: detail?.clockwise ? 0 : 1,
            type: detail?.zoneType
        }));

        if (detail?.clockwise === 0) {
            setCircleCoords(detail?.details);
        } else {
            const displayText = detail?.details
                .map((obj: any) => `${obj.lat}, ${obj.lon}`)
                .join("\n");
            setPolygonCoords(
                detail?.details?.map((o: any) => ({ lat: o?.lat, lng: o?.lon }))
            );
            setDisplayPolygonCoords(displayText);
        }
    };

    const onDeleteClick = async (detail: any) => {
        const ans = await AlertConfirm(
            "question",
            "ลบโซน ?",
            `คุณต้องการลบโซน ${detail?.zoneDesc} ใช่หรือไหม?`,
            "ยืนยัน"
        );
        if (ans) {
            try {
                const profileId = getUserInfoKey("profileId");
                const res = await axiosBaseInstance.post(
                    `${baseURL}/api/v1/tracking/zone/delete/${profileId}`,
                    {
                        zoneId: detail?.zoneId
                    }
                );
                const { status } = res;
                if (status === 200) {
                    AlertSuccess("สำเร็จ", "ลบโซนสำเร็จ");
                    setCntList((preVal) => preVal + 1);
                    onRefreshZone();
                } else {
                    AlertSuccess("เกิดข้อผิดพลาด", "ลบโซนไม่สำเร็จ");
                }
            } catch (error) {
                console.error(error);
                AlertSuccess("เกิดข้อผิดพลาด", "ลบโซนไม่สำเร็จ");
            }
        }
    };

    const onSetPolygon = (polygon: google.maps.Polygon) => {
        const path = polygon.getPath();
        const coordinates = path.getArray().map((latlng, index) => ({
            no: index,
            lat: latlng.lat(),
            lng: latlng.lng()
        }));
        const lastPath = path.getArray()[0];
        coordinates.push({
            no: path.getArray().length,
            lat: lastPath.lat(),
            lng: lastPath.lng()
        });
        const displayText = coordinates
            .map((obj: any) => `${obj.lat}, ${obj.lng}`)
            .join("\n");
        setPolygonCoords(coordinates);
        setPolygonMap(polygon);
        setDisplayPolygonCoords(displayText);
    };

    const onSetCircle = (circle: google.maps.Circle) => {
        const center = circle.getCenter();

        if (center) {
            const lat = center.lat();
            const lng = center.lng();
            const radius =
                circle.getRadius() / (zoneInput.unit === "km" ? 1000 : 1);

            if (
                (zoneInput.lat !== lat && zoneInput.lon !== lng) ||
                (zoneInput.radius && zoneInput.radius !== radius)
            ) {
                const radiusInKilometers = circle.getRadius() / 1000;
                const radiusInMeters = radiusInKilometers * 1000;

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
                    lat: lat,
                    lon: lng,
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
                    lat,
                    lng,
                    radiusInKilometers
                );
                setCircleCoords(positionTenDegree);
                setCircleMap(circle);

                circle.setRadius(
                    +forceDecimalPoints(radiusInMeters, radiusDecimalPoint)
                );
            }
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

        // Listener for vertex changes
        google.maps.event.addListener(polygon.getPath(), "set_at", () => {
            debounce(() => onSetPolygon(polygon), 200);
        });

        google.maps.event.addListener(polygon.getPath(), "insert_at", () => {
            debounce(() => onSetPolygon(polygon), 200);
        });

        // Listener for drag end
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

        // Add this listener for radius changes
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
        });

        isDrawing ? setIsDrawing(false) : setIsDrawing(true);
        mode ? setMode(null) : setMode(google.maps.drawing.OverlayType.CIRCLE);
    };

    const submitCircle = async (e: any) => {
        e.preventDefault();
        setSubmitting(true);

        try {
            if (circleMap || circleRef) {
                const profileId = getUserInfoKey("profileId");
                const center = circleMap?.getCenter() || circleRef?.getCenter();

                const payload = {
                    profileId: profileId,
                    fleetId: fleetId,
                    zoneId: zoneInput.zoneId ?? 0,
                    zoneDesc: zoneInput?.zoneDesc ?? "Test Circle",
                    zoneType: zoneInput.type,
                    clockwise: true,
                    radian: zoneInput.radius,
                    meter: zoneInput.unit,
                    color: zoneInput.color,
                    lat: center?.lat() ?? 0.0,
                    lon: center?.lng() ?? 0.0,
                    details:
                        circleCoords?.map((position: any, i: number) => ({
                            no: i,
                            lat: position.lat,
                            lon: position.lng
                        })) || editDetail?.details,

                    vehList: zoneInput.vehList
                };

                const res = await axiosBaseInstance.post(
                    `${
                        import.meta.env.VITE_BASE_URL
                    }/api/v1/tracking/zone/${profileId}`,
                    payload
                );
                const { status, statusText } = res;
                if (status === 200) {
                    if (circleMap) {
                        circleMap.setMap(null);
                    }
                    if (circleRef) {
                        circleRef.setMap(null);
                    }

                    onRefreshZone();

                    setZoneInput(defaultInput);
                    setEditDetail(undefined);
                    onEditList(undefined);
                    setCntUpdateList((preVal) => preVal + 1);
                    AlertSuccess("สำเร็จ", "แก้ไขโซนสำเร็จ");
                } else {
                    AlertError("เกิดข้อผิดพลาด", statusText);
                }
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

    const submitPolygon = async (e: any) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            if (polygonMap || polygonRef) {
                const profileId = getUserInfoKey("profileId");

                const payload = {
                    profileId: profileId,
                    fleetId: fleetId,
                    zoneId: zoneInput.zoneId ?? 0,
                    zoneDesc: zoneInput?.zoneDesc ?? "Test Circle",
                    zoneType: zoneInput.type,
                    clockwise: false,
                    radian: zoneInput.radius,
                    meter: zoneInput.unit,
                    color: zoneInput.color,
                    lat: 0.0,
                    lon: 0.0,
                    details:
                        polygonCoords.map((position: any, i: number) => ({
                            no: i,
                            lat: position.lat,
                            lon: position.lng
                        })) || editDetail?.details,

                    vehList: zoneInput.vehList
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
                    }
                    if (polygonRef) {
                        polygonRef.setMap(null);
                    }
                    setZoneInput(defaultInput);
                    setEditDetail(undefined);
                    onEditList(undefined);
                    setCntUpdateList((preVal) => preVal + 1);
                    AlertSuccess("สำเร็จ", "แก้ไขโซนสำเร็จ");
                } else {
                    AlertError("เกิดข้อผิดพลาด", statusText);
                }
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

            onRefreshZone();

            setIsDrawing(false);
            setMode(null);
        }
    };

    const searchCenter = () => {
        setOpenPOI(true);
    };

    useEffect(() => {
        getZoneType();
    }, []);

    useEffect(() => {
        onClearDrawing(drawingPosition, drawingManager, polygonMap, circleMap);
    }, [drawingPosition, drawingManager, polygonMap, circleMap]);

    useEffect(() => {
        let isMounted = true;

        const getZoneList = async () => {
            try {
                setShowNoData(false);
                setIsFetchData(true);
                const profileId = getUserInfoKey("profileId");
                const fleet = fleetId === 0 ? "" : fleetId;
                const response = await axiosBaseInstance.get(
                    `${baseURL}/api/v1/tracking/zone/${profileId}?fleetId=${fleet}`
                );

                if (isMounted) {
                    if (response.status === 200) {
                        const result: any[] = [...response.data.result];
                        setZoneList(result);
                        console.log(result);
                    } else {
                        console.error(
                            "Failed to fetch customer list: Non-200 response"
                        );
                        setZoneList([]);
                    }
                    setIsFetchData(false);
                }
            } catch (error: any) {
                console.error("Failed to fetch zone list:", error);
                if (
                    error?.response?.status === 504 ||
                    error?.code === "ERR_NETWORK"
                ) {
                    AlertWarning(
                        "แจ้งเตือน!!!",
                        "เนื่องจากเงื่อนไขที่เลือกมีปริมาณข้อมูลจำนวนมาก กรุณาระบุช่วงเวลาให้น้อยลง"
                    );
                }
                if (isMounted) setZoneList([]);
                if (error?.response?.status) {
                    setShowNoData(true);
                }
                setIsFetchData(false);
            }
        };

        getZoneList();

        return () => {
            isMounted = false;
        };
    }, [fleetId, cntUpdateList, cntList]);

    useEffect(() => {
        if (circleMap && zoneInput.color) {
            circleMap.setOptions({
                fillColor: zoneInput.color,
                strokeColor: zoneInput.color
            });
        }
    }, [zoneInput.color, circleMap]);

    useEffect(() => {
        if (circleRef) {
            const listener = circleRef.addListener("center_changed", () => {
                debounce(() => onSetCircle(circleRef), 300);
            });
            const listener2 = circleRef.addListener("radius_changed", () => {
                debounce(() => onSetCircle(circleRef), 300);
            });

            return () => {
                google.maps.event.removeListener(listener);
                google.maps.event.removeListener(listener2);
            };
        }
    }, [circleRef, zoneInput]);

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
            <Box
                // sx={{ height: "calc(100vh * 0.7)" }}
                className="flex flex-col justify-between"
            >
                {!editDetail && (
                    <Box>
                        {zoneList && (
                            <List
                                key={"list-zone"}
                                sx={{
                                    width: "100%",
                                    maxHeight: "60vh",
                                    overflowY: "auto",
                                    bgcolor: "background.paper"
                                }}
                                component="nav"
                                aria-labelledby="nested-list-subheader"
                                subheader={
                                    <ListSubheader
                                        component="div"
                                        id="nested-list-subheader"
                                        className="mt-0 bg-gray-200"
                                    >
                                        {t("zone")}
                                    </ListSubheader>
                                }
                                className="divide-y divide-gray-400"
                            >
                                {isFetchData ? (
                                    <Stack direction={"column"} spacing={1}>
                                        {[...Array(6)].map((_, i) => (
                                            <Skeleton key={i} height={60} />
                                        ))}
                                    </Stack>
                                ) : null}

                                {!isFetchData &&
                                    zoneList.map((o: any, index: number) => (
                                        <React.Fragment
                                            key={`fragment-zone-${index}`}
                                        >
                                            <ListItem>
                                                <ListItemText
                                                    className="cursor-pointer"
                                                    onClick={(e: any) => {
                                                        e.preventDefault();
                                                        onListClicked(o);
                                                    }}
                                                    primary={o?.zoneDesc ?? ""}
                                                />

                                                <ListItemSecondaryAction>
                                                    <IconButton
                                                        edge="start"
                                                        onClick={(e: any) => {
                                                            e.preventDefault();
                                                            onDeleteClick(o);
                                                        }}
                                                    >
                                                        <DeleteOutlineOutlinedIcon />
                                                    </IconButton>
                                                    <IconButton
                                                        edge="end"
                                                        onClick={(e: any) => {
                                                            e.preventDefault();
                                                            onEditClick(o);
                                                        }}
                                                    >
                                                        <EditOutlinedIcon />
                                                    </IconButton>
                                                </ListItemSecondaryAction>
                                            </ListItem>
                                            <Divider />
                                        </React.Fragment>
                                    ))}
                            </List>
                        )}
                        {showNoData ? (
                            <div className="mt-3 ml-2">{t("not-found")}</div>
                        ) : null}
                    </Box>
                )}

                {editDetail ? (
                    <Box
                        className="flex flex-col justify-between"
                        sx={{ height: "calc(100vh - 320px)" }}
                    >
                        <Box>
                            <Box>
                                <Box className="flex flex-row">
                                    <Label
                                        text={`แก้ไขโซน:`}
                                        type="title"
                                        className="mr-2"
                                    />
                                    <Label
                                        text={editDetail?.zoneDesc}
                                        type="title"
                                        sx={{ color: "#003E51" }}
                                    />
                                </Box>
                                <Box>
                                    <FormControl className="flex flex-row">
                                        <FormLabel
                                            id="demo-controlled-radio-buttons-group"
                                            className="mt-2 mr-4"
                                        >
                                            {t("edit-format")}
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
                                        <FormLabel
                                            key={"lb1"}
                                            className="mt-2 mr-4"
                                        >
                                            ปรับปรุงสีของโซน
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
                                    <Box className="mt-5 flex flex-row justify-between">
                                        <Box>
                                            {" "}
                                            <FormLabel
                                                key={"lb2"}
                                                className="mt-2 mr-4"
                                            >
                                                {t(
                                                    "report-export-header-zoneDesc"
                                                )}
                                            </FormLabel>
                                            <TextField
                                                required={true}
                                                error={!zoneInput.zoneDesc}
                                                key={"txt1"}
                                                margin="normal"
                                                placeholder="ระบุชื่อโซน"
                                                fullWidth
                                                value={zoneInput.zoneDesc}
                                                InputProps={{
                                                    sx: { borderRadius: 2 }
                                                }}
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
                                </Box>

                                {zoneInput.pattern === 1 ? (
                                    <>
                                        <Box className="mt-4">
                                            <FormLabel
                                                key={"lb3"}
                                                className="mt-2 mr-4"
                                            >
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
                                                    value={displayPolygonCoords}
                                                />
                                            </Box>
                                        </Box>

                                        <Stack
                                            direction={"row"}
                                            spacing={2}
                                            className="w-1/2"
                                        >
                                            <ButtonDraw
                                                mode={
                                                    isDrawing
                                                        ? google.maps.drawing
                                                              .OverlayType
                                                              .POLYGON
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
                                                              google.maps
                                                                  .drawing
                                                                  .OverlayType
                                                                  .POLYGON
                                                          );
                                                }}
                                            />
                                        </Stack>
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
                                                spacing={1}
                                                className="mt-4"
                                            >
                                                <Box>
                                                    <FormLabel
                                                        key={"lb3"}
                                                        className="mt-2 mr-4"
                                                    >
                                                        {t("report-lat")}
                                                    </FormLabel>
                                                    <TextField
                                                        disabled
                                                        key={"txt2"}
                                                        margin="normal"
                                                        type="number"
                                                        placeholder="ตำแหน่งละติจูด"
                                                        fullWidth
                                                        value={zoneInput.lat}
                                                        InputProps={{
                                                            sx: {
                                                                borderRadius: 2
                                                            }
                                                        }}
                                                        onChange={
                                                            handleLatChange
                                                        }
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
                                                        key={"txt3"}
                                                        margin="normal"
                                                        type="number"
                                                        placeholder="ตำแหน่งลองจิจูด"
                                                        fullWidth
                                                        value={zoneInput.lon}
                                                        InputProps={{
                                                            sx: {
                                                                borderRadius: 2
                                                            }
                                                        }}
                                                        onChange={
                                                            handleLonChange
                                                        }
                                                        className="mt-[0]"
                                                    />
                                                </Box>
                                                <Box className="flex align-middle mt-3">
                                                    <IconButton
                                                        sx={{
                                                            backgroundColor:
                                                                mode
                                                                    ? "#003E51"
                                                                    : "white",
                                                            color: mode
                                                                ? "white"
                                                                : "#003E51"
                                                        }}
                                                        onClick={(_e: any) => {
                                                            _e.preventDefault();
                                                            if (
                                                                polygonMap !=
                                                                null
                                                            )
                                                                polygonMap.setMap(
                                                                    null
                                                                );
                                                            if (
                                                                circleMap !=
                                                                null
                                                            )
                                                                circleMap.setMap(
                                                                    null
                                                                );

                                                            isDrawing
                                                                ? setIsDrawing(
                                                                      false
                                                                  )
                                                                : setIsDrawing(
                                                                      true
                                                                  );
                                                            mode
                                                                ? setMode(null)
                                                                : setMode(
                                                                      google
                                                                          .maps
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
                                                    key={"txt4"}
                                                    margin="normal"
                                                    type="number"
                                                    placeholder={t(
                                                        "radius-size"
                                                    )}
                                                    fullWidth
                                                    value={zoneInput.radius}
                                                    error={
                                                        !zoneInput.radius ||
                                                        zoneInput.radius <= 0
                                                    }
                                                    InputProps={{
                                                        sx: { borderRadius: 2 }
                                                    }}
                                                    onChange={
                                                        handleRadiusChange
                                                    }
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
                            {zoneInput &&
                                zoneInput?.pattern === 0 &&
                                !isDrawing && (
                                    <CircleF
                                        visible={true}
                                        editable={true}
                                        radius={zoneInput.radiusMeter}
                                        center={{
                                            lat: zoneInput.lat,
                                            lng: zoneInput.lon
                                        }}
                                        options={{
                                            strokeColor: zoneInput.color,
                                            strokeOpacity: 0.1,
                                            strokeWeight: 2,
                                            fillColor: zoneInput.color,
                                            fillOpacity: 0.35,
                                            clickable: true,
                                            draggable: true,
                                            editable: true,
                                            visible: true,
                                            radius: zoneInput.radiusMeter,
                                            zIndex: 1
                                        }}
                                        onLoad={(circle) => {
                                            setCircleRef(circle);
                                        }}
                                        onUnmount={() => {
                                            setCircleRef(null);
                                        }}
                                    />
                                )}

                            {zoneInput &&
                                zoneInput?.pattern === 1 &&
                                !isDrawing && (
                                    <PolygonF
                                        paths={polygonCoords}
                                        options={{
                                            fillColor: zoneInput.color,
                                            fillOpacity: 0.1,
                                            strokeColor: zoneInput.color,
                                            strokeOpacity: 1,
                                            strokeWeight: 2,
                                            clickable: true,
                                            editable: true, // Make the polygon editable
                                            draggable: true // Make the polygon draggable
                                        }}
                                        onLoad={(polygon) =>
                                            setPolygonRef(polygon)
                                        }
                                        onMouseUp={(
                                            _p: google.maps.MapMouseEvent
                                        ) => {
                                            debounce(
                                                () => onSetPolygon(polygonRef),
                                                200
                                            );
                                        }}
                                        onDragEnd={(
                                            _p: google.maps.MapMouseEvent
                                        ) => {
                                            debounce(
                                                () => onSetPolygon(polygonRef),
                                                200
                                            );
                                        }}
                                    />
                                )}
                        </Box>

                        <Box>
                            <Box className="w-full">
                                <Button
                                    className="w-full"
                                    variant="outlined"
                                    onClick={(_e: any) => {
                                        _e.preventDefault();
                                        setZoneInput(defaultInput);
                                        setEditDetail(undefined);
                                        onEditList(undefined);

                                        if (polygonMap) {
                                            polygonMap.setMap(null);
                                        }
                                    }}
                                >
                                    {t("cancel")}
                                </Button>
                            </Box>
                            <Box className="w-full mt-2">
                                {submitting ? (
                                    <LoadingButton
                                        loading
                                        variant="outlined"
                                        className="w-1/12"
                                    >
                                        {t("save")}
                                    </LoadingButton>
                                ) : (
                                    <Button
                                        className="w-full"
                                        variant="contained"
                                        disabled={
                                            zoneInput?.pattern === 0
                                                ? !zoneInput.lat ||
                                                  !zoneInput.lon ||
                                                  zoneInput.radius <= 0
                                                : polygonMap === null
                                        }
                                        onClick={(_e: any) => {
                                            if (zoneInput.pattern === 0) {
                                                submitCircle(_e);
                                            } else if (
                                                zoneInput.pattern === 1
                                            ) {
                                                submitPolygon(_e);
                                            }
                                        }}
                                    >
                                        {t("save")}
                                    </Button>
                                )}
                            </Box>
                        </Box>
                    </Box>
                ) : null}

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
                                google.maps.drawing.OverlayType.CIRCLE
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

export default TrackingZoneList;

