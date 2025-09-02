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
    FormControl,
    FormControlLabel,
    FormLabel,
    Radio,
    RadioGroup,
    Typography,
    Stack,
    TextField
} from "@mui/material";
import { useCallback, useEffect, useState } from "react";
import { getUserInfoKey } from "shared/util/localstorageUtil";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
// import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import React from "react";
import {
    AlertConfirm,
    AlertError,
    AlertSuccess,
    AlertWarning
} from "shared/services/alertService";
import { useTranslation } from "react-i18next";
import Label from "components/components/label/Label";
import ColorPicker from "components/components/color-picker/ColorPicker";
import DropDown from "components/components/dropdown/DropDown";
import { formatSalary } from "shared/util/format";
import PlacesAutocomplete from "../MapComponent/PlaceAutoComplete";
import { ButtonShape } from "../TrackingZone/TrackingZoneCreate";
import { unitMap } from "../trackingConfig";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import {
    DirectionsRenderer,
    DrawingManagerF,
    MarkerF,
    PolylineF
} from "@react-google-maps/api";
import LoadingButton from "@mui/lab/LoadingButton";
import { axiosBaseInstance } from "shared/services/axiosService";

type TrackingRouteListProps = {
    fleetId: string | number;
    drawingPosition: number;
    forceClear: number;
    onListClicked: (val: any) => void;
    onEditList: (val: any) => void;
    onRefreshRoute: () => void;
};

const TrackingRouteList = ({
    fleetId,
    drawingPosition,
    forceClear,
    onEditList,
    onListClicked,
    onRefreshRoute
}: TrackingRouteListProps) => {
    const { t } = useTranslation();

    const defaultInput = {
        routeType: "normal",
        color: "#2196F3",
        routeDesc: "",
        start: "",
        end: "",
        unit: "km",
        distance: null
    };

    const [routeInput, setRouteInput] = useState<any>(defaultInput);

    const baseURL = import.meta.env.VITE_BASE_URL;
    const [routeList, setRouteList] = useState<any[]>([]);
    const [showNoData, setShowNoData] = useState(false);
    const [cntList, setCntList] = useState(0);

    const [editDetail, setEditDetail] = useState<any>();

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

    const [polyLineRef, setPolyLineRef] = useState<any>();

    const [cntUpdateList, setCntUpdateList] = useState(0);
    const [directionsResponse, setDirectionsResponse] =
        useState<google.maps.DirectionsResult | null>(null);

    const handleRouteNameChange = (e: any) =>
        setRouteInput((preVal: any) => ({
            ...preVal,
            routeDesc: e.target.value
        }));

    const onEditClick = (detail: any) => {
        onEditList(detail);
        setEditDetail(detail);

        if (detail?.routeType === "normal") {
            setRouteInput((preVal: any) => ({
                ...preVal,
                ...detail,
                distance:
                    detail?.distance * (detail?.meter === "km" ? 1000 : 1),
                start: {
                    lat: detail?.details[0]?.lat,
                    lng: detail?.details[0]?.lon
                },
                end: {
                    lat: detail?.details[1]?.lat,
                    lng: detail?.details[1]?.lon
                }
            }));
        } else {
            setRouteInput((preVal: any) => ({
                ...preVal,
                ...detail,
                distance: detail?.distance * (detail?.meter === "km" ? 1000 : 1)
            }));
            const coords = detail?.details?.map((o: any) => ({
                no: o?.no,
                lat: o?.lat,
                lng: o?.lon
            }));

            const txt = coords
                .map((obj: any) => `${obj.lat}, ${obj.lng}`)
                .join("\n");
            setPolylineCoords(coords);
            setDisplayText(txt);
        }
    };

    const handleRouteType = (_e: any, n: any) => {
        if (n === "custom") {
            setDirectionsResponse(null);
        } else {
            if (polylineMap) polylineMap.setMap(null);
            setPolylineCoords([]);
            setDisplayText("");
        }

        if (n === "normal" && editDetail?.routeType === "normal") {
            setRouteInput((preVal: any) => ({
                ...preVal,
                start: {
                    lat: editDetail?.details[0]?.lat,
                    lng: editDetail?.details[0]?.lon
                },
                end: {
                    lat: editDetail?.details[1]?.lat,
                    lng: editDetail?.details[1]?.lon
                }
            }));
        } else if (n === "custom" && editDetail?.routeType === "custom") {
            setRouteInput((preVal: any) => ({
                ...preVal,
                distance:
                    editDetail?.distance *
                    (editDetail?.meter === "km" ? 1000 : 1)
            }));
            const coords = editDetail?.details?.map((o: any) => ({
                no: o?.no,
                lat: o?.lat,
                lng: o?.lon
            }));

            const txt = coords
                .map((obj: any) => `${obj.lat}, ${obj.lng}`)
                .join("\n");
            setPolylineCoords(coords);
            setDisplayText(txt);
        }
        setIsDrawing(false);
        setMode(null);
        setRouteInput((preVal: any) => ({ ...preVal, routeType: n }));
    };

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

    const onStartPositionChange = (e: any) => {
        setRouteInput((preVal: any) => ({ ...preVal, start: e }));
    };
    const onEndPositionChange = (e: any) => {
        setRouteInput((preVal: any) => ({ ...preVal, end: e }));
    };
    const onUnitChange = (e: any) => {
        setRouteInput((preVal: any) => ({ ...preVal, unit: e }));
    };

    // const cancelClicked = (e: any) => {
    //   e?.preventDefault();
    //   onClearDrawing(-1, drawingManager, polylineMap);
    //   // onClose();
    // };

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

    const onDeleteClick = async (detail: any) => {
        const ans = await AlertConfirm(
            "question",
            "ลบเส้นทาง ?",
            `คุณต้องการลบ ${detail?.routeDesc} ใช่หรือไหม?`,
            "ยืนยัน"
        );
        if (ans) {
            try {
                const profileId = getUserInfoKey("profileId");
                const res = await axiosBaseInstance.post(
                    `${baseURL}/api/v1/tracking/route/delete/${profileId}`,
                    {
                        routeId: detail?.routeId
                    }
                );
                const { status } = res;
                if (status === 200) {
                    AlertSuccess("สำเร็จ", "ลบเส้นทางสำเร็จ");
                    setCntList((preVal) => preVal + 1);
                    onRefreshRoute();
                } else {
                    AlertSuccess("เกิดข้อผิดพลาด", "ลบเส้นทางไม่สำเร็จ");
                }
            } catch (error) {
                console.error(error);
                AlertSuccess("เกิดข้อผิดพลาด", "ลบเส้นทางไม่สำเร็จ");
            }
        }
    };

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
                rawDetails = polylineCoords?.map((p: any, index: number) => ({
                    no: index,
                    lat: p?.lat,
                    lon: p?.lng || p?.lon
                }));
            }

            const payload = {
                routeType: routeInput.routeType,
                profileId: profileId,
                fleetId: fleetId,
                routeId: editDetail?.routeId ?? 0,
                routeDesc: routeInput?.routeDesc ?? "Test",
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

                onRefreshRoute();

                setRouteInput(defaultInput);
                setDisplayText("");

                const ans = await AlertSuccess("สำเร็จ", "แก้ไขเส้นทางสำเร็จ");

                if (ans) {
                    if (startMarkerMap) {
                        startMarkerMap.setMap(null);
                        setStartMarkers(null);
                    }
                    if (endMarkerMap) {
                        endMarkerMap.setMap(null);
                        setEndMarkers(null);
                    }
                    setRouteInput(defaultInput);
                    setEditDetail(undefined);
                    onEditList(undefined);
                    setCntUpdateList((preVal) => preVal + 1);
                }
            } else {
                AlertError("เกิดข้อผิดพลาด", statusText);
            }
            setSubmitting(false);
        } catch (error: any) {
            console.log(error);
            if (
                error?.response?.status === 504 ||
                error?.code === "ERR_NETWORK"
            ) {
                AlertWarning(
                    "แจ้งเตือน!!!",
                    "เนื่องจากเงื่อนไขที่เลือกมีปริมาณข้อมูลจำนวนมาก กรุณาระบุช่วงเวลาให้น้อยลง"
                );
            } else {
                AlertError(
                    "เกิดข้อผิดพลาด",
                    error?.response?.data?.message ?? error.toString()
                );
            }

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

    useEffect(() => {
        let isMounted = true;

        const getRouteList = async () => {
            try {
                setShowNoData(false);
                const profileId = getUserInfoKey("profileId");
                const fleet = fleetId === 0 ? "" : fleetId;
                const response = await axiosBaseInstance.get(
                    `${
                        import.meta.env.VITE_BASE_URL
                    }/api/v1/tracking/route/${profileId}?fleetId=${fleet}`
                );

                if (isMounted) {
                    if (response.status === 200) {
                        const result: any[] = [...response.data.result];
                        setRouteList(result);
                    } else {
                        console.error(
                            "Failed to fetch customer list: Non-200 response"
                        );
                        setRouteList([]);
                    }
                }
            } catch (error: any) {
                console.error("Failed to fetch zone list:", error);
                if (isMounted) setRouteList([]);
                if (error?.response?.status) {
                    setShowNoData(true);
                }
            }
        };

        getRouteList();

        return () => {
            isMounted = false;
        };
    }, [fleetId, cntUpdateList, cntList]);

    useEffect(() => {
        onClearDrawing(drawingPosition, drawingManager, polylineMap);
    }, [drawingPosition, drawingManager, polylineMap]);

    useEffect(() => {
        return () => {
            console.log("forceClear ", forceClear);

            if (polylineMap) {
                polylineMap.setMap(null);
            }

            setIsDrawing(false);
            setMode(null);
        };
    }, [forceClear]);

    useEffect(() => {
        if (polyLineRef && routeInput.color) {
            polyLineRef.setOptions({
                fillColor: routeInput.color,
                strokeColor: routeInput.color
            });
        }
    }, [routeInput.color, polyLineRef]);

    return (
        <>
            {!editDetail && (
                <Box>
                    {routeList && (
                        <List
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
                                    className="mt-6 bg-gray-200"
                                >
                                    เส้นทาง
                                </ListSubheader>
                            }
                            className="divide-y divide-gray-400"
                        >
                            {routeList.map((o: any, index: number) => (
                                <React.Fragment key={`fragment-route-${index}`}>
                                    <ListItem key={index}>
                                        <ListItemText
                                            sx={{ cursor: " pointer" }}
                                            primary={o?.routeDesc ?? ""}
                                            onClick={(e: any) => {
                                                e.preventDefault();
                                                onListClicked(o);
                                            }}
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
                <>
                    <Box
                        sx={{ height: "calc(100vh - 330px)" }}
                        className="flex flex-col justify-between"
                    >
                        <Box>
                            <Box className="flex flex-row">
                                <Label
                                    text={`แก้ไขเส้นทาง:`}
                                    type="title"
                                    className="mr-2"
                                />
                                <Label
                                    text={editDetail?.routeDesc}
                                    type="title"
                                    sx={{ color: "#003E51" }}
                                />
                            </Box>
                            <FormControl className="flex flex-row">
                                <FormLabel className="mt-3 mr-4 text-xs">
                                    {t("format")}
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
                                    error={!routeInput.routeDesc}
                                    key={"txt1"}
                                    margin="normal"
                                    placeholder="ระบุชื่อเส้นทาง"
                                    fullWidth
                                    value={routeInput.routeDesc}
                                    InputProps={{ sx: { borderRadius: 2 } }}
                                    onChange={handleRouteNameChange}
                                    className="mt-[0]"
                                />
                            </Box>

                            {routeInput.routeType === "custom" ? (
                                <>
                                    <FormLabel
                                        key={"lb3"}
                                        className="mt-1 mr-4"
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
                                            value={displayText}
                                        />
                                    </Box>
                                    <Box>
                                        <ButtonShape
                                            mode={mode}
                                            onClick={(e: any) => {
                                                e.preventDefault();

                                                isDrawing
                                                    ? setIsDrawing(false)
                                                    : setIsDrawing(true);
                                                mode
                                                    ? setMode(null)
                                                    : setMode(
                                                          google.maps.drawing
                                                              .OverlayType
                                                              .POLYLINE
                                                      );

                                                if (polylineMap) {
                                                    polylineMap.setMap(null);
                                                }

                                                console.log("mode : ", mode);

                                                if (!mode) {
                                                    setDisplayText("");
                                                    setPolylineCoords([]);
                                                } else {
                                                    const coords =
                                                        editDetail?.details?.map(
                                                            (o: any) => ({
                                                                no: o?.no,
                                                                lat: o?.lat,
                                                                lng: o?.lon
                                                            })
                                                        );

                                                    const txt = coords
                                                        .map(
                                                            (obj: any) =>
                                                                `${obj.lat}, ${obj.lng}`
                                                        )
                                                        .join("\n");
                                                    setPolylineCoords(coords);
                                                    setDisplayText(txt);
                                                }
                                            }}
                                            text="วาดเส้นทางบนแผนที่"
                                        ></ButtonShape>
                                    </Box>
                                    <Box sx={{ mt: 1 }}>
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
                                                <FormLabel
                                                    key={"lb3"}
                                                    className="mt-2"
                                                >
                                                    ต้นทาง
                                                </FormLabel>
                                                <Box className="flex flex-row">
                                                    <Box sx={{ width: "80%" }}>
                                                        <PlacesAutocomplete
                                                            value={
                                                                routeInput.start
                                                            }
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
                                                                markerMode ===
                                                                    "start"
                                                                    ? "#003E51"
                                                                    : "white",
                                                            color:
                                                                mode &&
                                                                markerMode ===
                                                                    "start"
                                                                    ? "white"
                                                                    : "#003E51",
                                                            "& .MuiSvgIcon-root":
                                                                {
                                                                    fontSize:
                                                                        "2.5rem"
                                                                }
                                                        }}
                                                        onClick={(e) => {
                                                            e.preventDefault();
                                                            setMarkerMode(
                                                                "start"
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
                                                            value={
                                                                routeInput.end
                                                            }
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
                                                                markerMode ===
                                                                    "end"
                                                                    ? "#003E51"
                                                                    : "white",
                                                            color:
                                                                mode &&
                                                                markerMode ===
                                                                    "end"
                                                                    ? "white"
                                                                    : "#003E51",
                                                            "& .MuiSvgIcon-root":
                                                                {
                                                                    fontSize:
                                                                        "2.5rem"
                                                                }
                                                        }}
                                                        onClick={(e) => {
                                                            e.preventDefault();
                                                            setMarkerMode(
                                                                "end"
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
                                                    ระยะทางโดยประมาณ
                                                    (เฉพาะขาไป):
                                                </Typography>
                                                <Typography
                                                    className="text-sm"
                                                    sx={{
                                                        color: "#2196F3",
                                                        fontWeight: "bold"
                                                    }}
                                                >
                                                    {routeInput.distance /
                                                        (routeInput.unit ===
                                                        "km"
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
                                    onClick={(_e: any) => {
                                        _e.preventDefault();
                                        setRouteInput(defaultInput);
                                        setEditDetail(undefined);
                                        onEditList(undefined);

                                        if (startMarkerMap) {
                                            startMarkerMap.setMap(null);
                                        }

                                        if (endMarkerMap) {
                                            endMarkerMap.setMap(null);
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
                                                ? !routeInput.start ||
                                                  !routeInput.end
                                                : !displayText
                                        }
                                    >
                                        {t("save")}
                                    </Button>
                                )}
                            </Box>
                        </Box>
                    </Box>
                </>
            ) : null}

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

            {
                <PolylineF
                    key={`polyline-${editDetail?.color ?? routeInput.color}`}
                    path={polylineCoords}
                    editable={false}
                    onLoad={(polyline) => setPolyLineRef(polyline)}
                    options={{
                        strokeColor: editDetail?.color ?? routeInput.color,
                        strokeWeight: 2,
                        zIndex: 1
                    }}
                />
            }
        </>
    );
};

export default TrackingRouteList;

