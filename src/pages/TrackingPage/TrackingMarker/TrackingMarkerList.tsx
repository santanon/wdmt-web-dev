/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
import {
    Box,
    List,
    ListSubheader,
    Stack,
    Skeleton,
    ListItem,
    ListItemText,
    ListItemSecondaryAction,
    IconButton,
    Divider,
    FormLabel,
    TextField,
    FormControl,
    RadioGroup,
    FormControlLabel,
    Radio,
    Checkbox,
    Button,
    CircularProgress,
    Typography
} from "@mui/material";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";

import pinI from "assets/icons/location-marker/pin-place.png";
import place1 from "assets/icons/location-marker/place1.png";
import place4 from "assets/icons/location-marker/place4.png";

import React, { ChangeEvent, useCallback, useEffect, useState } from "react";
import { getUserInfoKey } from "shared/util/localstorageUtil";
import {
    AlertConfirm,
    AlertError,
    AlertSuccess,
    AlertWarning
} from "shared/services/alertService";
import { markerTypeList } from "./TrackingMarkerCreate";
import { DrawingManagerF, MarkerF } from "@react-google-maps/api";
import Label from "components/components/label/Label";
import { useTranslation } from "react-i18next";
import { axiosBaseInstance } from "shared/services/axiosService";
import dayjs from "dayjs";
import DialogPOI from "../MapComponent/DialogPOI";
import { Search } from "@mui/icons-material";
// import { MarkerF } from "@react-google-maps/api";

type TrackingMarkerListProps = {
    fleetId: string | number;
    forceClear: number;
    drawingPosition: number;
    onListClicked: (val: any) => void;
    onEditList: (val: any) => void;
    onRefreshMarker: () => void;
    map: any;
};

const TrackingMarkerList = ({
    fleetId,
    forceClear,
    drawingPosition,
    onListClicked,
    onEditList,
    onRefreshMarker,
    map
}: TrackingMarkerListProps) => {
    const { t } = useTranslation();

    const baseURL = import.meta.env.VITE_BASE_URL;

    const defaultValue: any = {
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

    const [markerList, setMarkerList] = useState<any[]>([]);
    const [isFetchData, setIsFetchData] = useState(false);
    const [showNoData, setShowNoData] = useState(false);
    const [editDetail, setEditDetail] = useState<any>();
    const [cntList, setCntList] = useState(0);

    const [markers, setMarkers] = useState<Array<any>>([]);
    const [mode, setMode] = useState<any>(null);
    const [drawingEnabled, setDrawingEnabled] = useState<boolean>(false);
    const [markerMap, setMarkerMap] = useState<google.maps.Marker>();

    const [submitting, setSubmitting] = useState<boolean>(false);

    const [drawingManager, setDrawingManager] = useState<any>();
    const [cntUpdateList, setCntUpdateList] = useState(0);
    const [openPOI, setOpenPOI] = useState(false);

    const options = {
        drawingMode: drawingEnabled ? mode : null,
        drawingControl: false,
        drawingControlOptions: {
            position: google.maps.ControlPosition.TOP_CENTER,
            drawingModes: [google.maps.drawing.OverlayType.MARKER]
        }
    };

    const onNameChange = (e: any) => {
        setMarkerInput((preVal: any) => ({
            ...preVal,
            markerDesc: e.target.value
        }));
    };

    const onEditClick = (detail: any) => {
        console.log("detail ", detail);
        setEditDetail(detail);
        onEditList(detail);
        setMarkerInput((preVal: any) => ({ ...preVal, ...detail }));

        const newMarker = {
            position: { lat: detail?.lat, lng: detail?.lon }
        };

        setMarkers([newMarker]);
    };

    const onDeleteClick = async (detail: any) => {
        const today = dayjs();
        const start = dayjs(detail?.startPlanDate);
        const end = dayjs(detail?.endPlanDate);

        const isPlanRunning = start.isBefore(today) && !today.isAfter(end);

        const ans = await AlertConfirm(
            "question",
            "ลบสถานที่ ?",
            isPlanRunning
                ? `${detail?.markerDesc}กำลังดำเนินการอยู่ คุณต้องการลบแผนการเดินรถนี้หรือไม่`
                : `คุณต้องการลบ ${detail?.markerDesc} ใช่หรือไหม?`,
            "ยืนยัน"
        );
        console.log(ans);
        if (ans) {
            try {
                const profileId = getUserInfoKey("profileId");
                const res = await axiosBaseInstance.post(
                    `${baseURL}/api/v1/tracking/marker/delete/${profileId}`,
                    {
                        markerId: detail?.markerId
                    }
                );
                const { status } = res;
                if (status === 200) {
                    AlertSuccess("สำเร็จ", "ลบเส้นทางสำเร็จ");
                    setCntList((preVal) => preVal + 1);
                    onRefreshMarker();
                } else {
                    AlertSuccess("เกิดข้อผิดพลาด", "ลบเส้นทางไม่สำเร็จ");
                }
            } catch (error) {
                console.error(error);
                AlertSuccess("เกิดข้อผิดพลาด", "ลบเส้นทางไม่สำเร็จ");
            }
        }
    };

    const handlePattern = useCallback(
        (event: ChangeEvent<HTMLInputElement>, value: string) => {
            event.preventDefault();
            const obj = markerTypeList.find((o: any) => o.value === value);
            setMarkerInput((prevState: any) => ({
                ...prevState,
                markerType: value,
                markerTypeObj: obj,
                icon: obj?.icon ?? obj?.icon === place4 ? pinI : obj?.icon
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
            markerId: editDetail?.markerId,
            markerDesc: markerInput.markerDesc,
            markerType: markerInput.markerType,
            clockwise: markerInput.clockwise,
            visible: markerInput.visible,
            radian: 0,
            meter: "m",
            lat: markerInput.lat,
            lon: markerInput.lon,
            details: [{ no: "0", lat: markerInput.lat, lon: markerInput.lon }],
            vehList: editDetail?.vehList ?? []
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

                setEditDetail(undefined);
                onEditList(undefined);
                setCntUpdateList((preVal) => preVal + 1);

                AlertSuccess("สำเร็จ", "แก้ไขสถานที่สำเร็จ");
            } else {
                AlertError("เกิดข้อผิดพลาด", statusText);
            }
            setSubmitting(false);
        } catch (error: any) {
            console.error(error);
            if (
                error?.response?.status === 504 ||
                error?.code === "ERR_NETWORK"
            ) {
                AlertWarning(
                    "แจ้งเตือน!!!",
                    "เนื่องจากเงื่อนไขที่เลือกมีปริมาณข้อมูลจำนวนมาก กรุณาระบุช่วงเวลาให้น้อยลง"
                );
            }
            AlertError(
                "เกิดข้อผิดพลาด",
                error?.response?.data?.message ?? error.toString()
            );
            setSubmitting(false);
        }
    };

    const searchCenter = () => {
        setOpenPOI(true);
    };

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

    useEffect(() => {
        let isMounted = true;

        const getMarkerList = async () => {
            try {
                setShowNoData(false);
                setIsFetchData(true);
                const profileId = getUserInfoKey("profileId");
                const fleet = fleetId === 0 ? "" : fleetId;
                const response = await axiosBaseInstance.get(
                    `${baseURL}/api/v1/tracking/marker/${profileId}?fleetId=${fleet}`
                );

                if (isMounted) {
                    const { status, data } = response;
                    if (status === 200) {
                        const rawMarker = data?.result?.map((o: any) => {
                            const objIcon = markerTypeList.find(
                                (e: any) => e?.value === o?.markerType
                            );
                            return {
                                ...o,
                                position: {
                                    lat: o?.lat,
                                    lng: o?.lon
                                },
                                icon: objIcon?.icon,
                                name: o?.markerDesc
                            };
                        });
                        setMarkerList(rawMarker);
                        console.log(rawMarker);
                    } else {
                        console.error(
                            "Failed to fetch customer list: Non-200 response"
                        );
                        setMarkerList([]);
                    }
                    setIsFetchData(false);
                }
            } catch (error: any) {
                console.error("Failed to fetch zone list:", error);
                if (isMounted) setMarkerList([]);
                if (error?.response?.status) {
                    setShowNoData(true);
                }
                setIsFetchData(false);
            }
        };

        getMarkerList();

        return () => {
            isMounted = false;
        };
    }, [fleetId, cntUpdateList, cntList]);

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
                sx={{ height: "calc(100vh * 0.7)" }}
                className="flex flex-col justify-between"
            >
                {!editDetail && (
                    <Box>
                        {markerList && (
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
                                        สถานที่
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
                                    markerList.map((o: any, index: number) => (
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
                                                    primary={
                                                        o?.markerDesc ?? ""
                                                    }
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
                        <Box>
                            <Box>
                                <Box className="flex flex-row">
                                    <Label
                                        text={`แก้ไขสถานที่:`}
                                        type="title"
                                        className="mr-2"
                                    />
                                    <Label
                                        text={editDetail?.markerDesc}
                                        type="title"
                                        sx={{ color: "#003E51" }}
                                    />
                                </Box>

                                <Box className="mt-2 flex flex-row justify-between">
                                    <Box>
                                        <FormLabel
                                            key={"lb2"}
                                            className="mt-2 mr-4"
                                        >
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
                                            InputProps={{
                                                sx: { borderRadius: 2 }
                                            }}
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
                                    variant={
                                        drawingEnabled
                                            ? "contained"
                                            : "outlined"
                                    }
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
                                <Divider className="w-full mt-4" />

                                <Box className="flex flex-row gap-2 mt-4">
                                    <Box>
                                        <FormLabel
                                            key={"lb3"}
                                            className="mt-2 mr-4"
                                        >
                                            ละติจูด
                                        </FormLabel>
                                        <TextField
                                            key={"txt2"}
                                            margin="normal"
                                            type="number"
                                            placeholder="ตำแหน่งละติจูด"
                                            fullWidth
                                            value={markerInput.lat}
                                            InputProps={{
                                                sx: { borderRadius: 2 }
                                            }}
                                            className="mt-[0]"
                                            disabled
                                        />
                                    </Box>
                                    <Box>
                                        <FormLabel
                                            key={"lb4"}
                                            className="mt-2 mr-4"
                                        >
                                            ลองจิจูด
                                        </FormLabel>
                                        <TextField
                                            key={"txt3"}
                                            margin="normal"
                                            type="number"
                                            placeholder="ตำแหน่งลองจิจูด"
                                            fullWidth
                                            value={markerInput.lon}
                                            InputProps={{
                                                sx: { borderRadius: 2 }
                                            }}
                                            className="mt-[0]"
                                            disabled
                                        />
                                    </Box>
                                </Box>

                                <Divider className="w-full my-4" />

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
                                        {markerTypeList.map(
                                            (o: any, index: number) => {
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
                                                                        src={
                                                                            o.icon
                                                                        }
                                                                        style={{
                                                                            marginRight: 8,
                                                                            verticalAlign:
                                                                                "middle",
                                                                            width: 30,
                                                                            height: 30
                                                                        }}
                                                                    />
                                                                    <div className="mt-[0.45rem]">
                                                                        {
                                                                            o.label
                                                                        }
                                                                    </div>
                                                                </Box>
                                                            </React.Fragment>
                                                        }
                                                    />
                                                );
                                            }
                                        )}
                                    </RadioGroup>
                                </FormControl>

                                <Divider className="w-full my-4" />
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
                                        onClick={(_e: any) => {
                                            _e.preventDefault();
                                            setMarkerInput(defaultValue);
                                            setEditDetail(undefined);
                                            onEditList(undefined);

                                            if (markerMap) {
                                                markerMap.setMap(null);
                                            }
                                        }}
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
                            onLoad={(drawingManager) =>
                                setDrawingManager(drawingManager)
                            }
                            onMarkerComplete={onMarkerComplete}
                            drawingMode={drawingEnabled ? mode : null}
                            options={options}
                        />

                        {markers.map((marker, index) => (
                            <MarkerF
                                key={`${index}-${markerInput.icon}`}
                                position={marker.position}
                                draggable={true}
                                icon={{
                                    url: markerInput.icon ?? place1,
                                    scaledSize:
                                        markerInput.icon === place4
                                            ? new window.google.maps.Size(
                                                  20,
                                                  80
                                              )
                                            : new window.google.maps.Size(
                                                  45,
                                                  45
                                              )
                                }}
                                onDragEnd={(e) => {
                                    if (e.latLng) {
                                        setMarkerInput((preVal: any) => ({
                                            ...preVal,
                                            lat: e.latLng?.lat(),
                                            lon: e.latLng?.lng()
                                        }));
                                    }
                                }}
                            />
                        ))}
                    </>
                ) : null}
            </Box>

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

export default TrackingMarkerList;

