/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
import Divider from "@mui/material/Divider";
import Label from "components/components/label/Label";
import {
    DirectionsRenderer,
    GoogleMap,
    Marker,
    useLoadScript
} from "@react-google-maps/api";
import { useCallback, useEffect, useState } from "react";
import Grid2 from "@mui/material/Unstable_Grid2/Grid2";
import Button from "@mui/material/Button";
import { Box, Card, CardContent, Chip, IconButton, List } from "@mui/material";
import { Delete, Edit, FileCopy } from "@mui/icons-material";
import UploadDialog from "./UploadDialog";
import MapDialog from "./MapDialog";
import { useSelector } from "react-redux";
import {
    hideRightMenu,
    menuSelector,
    showRightMenu
} from "store/slices/menuSlice";
import { useAppDispatch } from "store/store";
import { axiosBaseInstance } from "shared/services/axiosService";
import { getLang, getUserInfoKey } from "shared/util/localstorageUtil";
import LoadingDialog from "components/components/loading-dialog/LoadingDialog";
import {
    AlertConfirm,
    AlertError,
    AlertSuccess,
    AlertWarning
} from "shared/services/alertService";
import dayjs from "dayjs";
import { Star } from "@mui/icons-material";
import DownloadTemplateDialog from "./DownloadTemplateDialog";

const ETASetting = () => {
    const initSelectList: any[] = [
        {
            color: "#FF0000",
            obj: null
        },
        {
            color: "#FFA500",
            obj: null
        },
        {
            color: "#008000",
            obj: null
        },
        {
            color: "#0000FF",
            obj: null
        },
        {
            color: "#FFC0CB",
            obj: null
        }
    ];

    const dispatch = useAppDispatch();
    const { filter, cnt, refreshCnt } = useSelector(menuSelector);

    const menuReducer = useSelector(menuSelector);

    const { isLoaded } = useLoadScript({
        id: "google-map-script",
        googleMapsApiKey: import.meta.env.VITE_GOOGLEMAP_API
    });
    const [zoom] = useState(16);
    const [center] = useState({ lat: 13.736717, lng: 100.523186 });
    const [map, setMap] = useState<any>(null);
    const [directionsList, setDirectionsList] = useState<any>([]);

    const [openUpload, setOpenUpload] = useState(false);
    const [openMap, setOpenMap] = useState(false);
    const [openDownload, setOpenDownload] = useState(false);
    const [settingList, setSettingList] = useState([]);
    const [loading, setLoading] = useState(false);

    const [detail, setDetail] = useState(null);

    const [selectList, setSelectList] = useState(initSelectList);

    const handleOpenUpload = () => {
        setOpenUpload(true);
    };

    const handleCloseUpload = () => {
        setOpenUpload(false);
    };
    const handleOpenMap = () => {
        setDetail(null);
        setOpenMap(true);
    };
    const handleOpenMapDetail = (e: any) => {
        setDetail({ ...e, isDuplicate: false });
        setOpenMap(true);
    };

    const handleCloseMap = () => {
        setOpenMap(false);
    };

    const handleDuplicateDetail = (e: any) => {
        setDetail({ ...e, isDuplicate: true });
        setOpenMap(true);
    };

    const handleDeleteClick = async (e: any) => {
        try {
            const today = dayjs();
            const start = dayjs(e?.startPlanDate?.toString()?.replace("Z", ""));
            const end = dayjs(e?.endPlanDate?.toString()?.replace("Z", ""));

            const isPlanRunning = start.isBefore(today) && !today.isAfter(end);
            const ans = await AlertConfirm(
                "question",
                `ลบแผนการเดินทาง`,
                isPlanRunning
                    ? `แผนการเดินรถ "${e?.desc}" กำลังดำเนินการอยู่ คุณต้องการลบแผนการเดินรถนี้หรือไม่`
                    : `คุณต้องการลบ "${e?.desc}" ใช่หรือไม่?`
            );
            if (ans) {
                const path = `/api/v1/eta/plan/delete/${e?.id}`;
                const res = await axiosBaseInstance.post(
                    `${import.meta.env.VITE_BASE_URL}${path}`
                );
                const { status } = res;
                if (status === 204) {
                    AlertSuccess("สำเร็จ", `ลบ ${e?.desc} สำเร็จ`);
                    callPlanList(filter);
                } else {
                    AlertWarning("ไม่สำเร็จ", `ลบ ${e?.desc} ไม่สำเร็จ`);
                }
            }
        } catch (e: any) {
            if (e?.response?.status === 404) {
                AlertError("เกิดข้อผิดพลาด", `ไม่พบข้อมูลที่จะลบ`);
            } else if (
                [500, 501, 502, 503, 504]?.indexOf(e?.response?.status) > -1
            ) {
                AlertError("เกิดข้อผิดพลาด", `ไม่สามารถติดต่อเซิฟเวอร์ได้`);
            } else {
                AlertError("เกิดข้อผิดพลาด", JSON.stringify(e?.response));
            }
        }
    };

    const handleDownloadTemplate = async () => {
        setOpenDownload(true);
    };

    const handleCloseDownload = () => {
        setOpenDownload(false);
    };

    const callPlanList = async (filterValue: any) => {
        try {
            setLoading(true);
            let path = `/api/v1/eta/plans?profileId=${getUserInfoKey(
                "profileId"
            )}&lan=${getLang()}&page=${0}&size=${100}`;

            if (filterValue?.type) path = path + `&type=${filterValue?.type}`;

            if (filterValue?.start)
                path =
                    path +
                    `&start=${filterValue?.start?.format(
                        "YYYY-MM-DDTHH:mm:ss.000"
                    )}Z`;

            if (filterValue?.end)
                path =
                    path +
                    `&end=${filterValue?.end?.format(
                        "YYYY-MM-DDTHH:mm:ss.000"
                    )}Z`;

            if (filterValue?.fleetId) {
                path = `${path}&fleetId=${filterValue?.fleetId}`;
            }
            if (filterValue?.customerId) {
                path = `${path}&customerId=${filterValue?.customerId}`;
            }
            if (filterValue?.desc) {
                path = `${path}&desc=${filterValue?.desc}`;
            }
            if (filterValue?.vehObj) {
                const vehIds = filterValue.vehObj.map(
                    (veh: any) => `vehicleId=${veh.id}`
                );
                path = `${path}&${vehIds.join("&")}`;
            }

            const res = await axiosBaseInstance.get(
                `${import.meta.env.VITE_BASE_URL}${path}`
            );
            const { status, data } = res;
            if (status === 200) {
                const { result } = data;
                console.log("result ", result);
                setSettingList(result);
            } else {
                setSettingList([]);
            }
            setLoading(false);
        } catch (e) {
            console.log(e);
            setSettingList([]);
            setLoading(false);
        }
    };

    const loadMarkerAndZone = async (e: any) => {
        const selectIndex = selectList.findIndex((o) => o?.obj?.id === e?.id);
        if (selectIndex > -1) {
            const raw = selectList;
            raw[selectIndex].obj = null;
            setSelectList(raw);
            const newDirection = directionsList.filter(
                (o: any) => o?.obj?.id !== e?.id
            );
            setDirectionsList(newDirection);
            return;
        }

        const checkAvialableSelect = selectList.filter((o) => o?.obj === null);
        if (checkAvialableSelect?.length === 0) {
            AlertWarning(
                "ไม่สามารถเลือกเพิ่มได้",
                "สามารถเลือกได้สูงสุด 5 จุด"
            );
            return;
        } else {
            const emptyIndex = selectList.findIndex((o) => o?.obj === null);
            const raw = selectList;
            raw[emptyIndex].obj = e;
            setSelectList(raw);

            if (e?.type === "adv") {
                callDirection(e, raw);
            } else {
                pinMarker(e);
            }
        }
    };

    const callDirection = async (e: any, raw: any[]) => {
        try {
            setLoading(true);
            const planId = e?.id;
            const res = await axiosBaseInstance.get(
                `${
                    import.meta.env.VITE_BASE_URL
                }/api/v1/eta/plan/${planId}?profileId=${getUserInfoKey(
                    "profileId"
                )}`
            );
            let path = `/api/v1/eta/locations?profileId=${getUserInfoKey(
                "profileId"
            )}`;
            const rawFleet = e?.fleetId?.id == "0" ? "" : e?.fleetId?.id;
            if (rawFleet) {
                path = `${path}&fleetId=${rawFleet}`;
            }
            const resZoneMarker = await axiosBaseInstance.get(
                `${import.meta.env.VITE_BASE_URL}${path}`
            );

            const zoneMarkerList = resZoneMarker?.data?.result || [];
            const { status, data } = res;
            if (status === 200) {
                const stops =
                    data?.result?.stops?.map((o: any) => ({
                        ...o,
                        locationDetail:
                            zoneMarkerList?.find(
                                (e: any) =>
                                    e?.locationId === o?.locationDetail?.id
                            ) || e?.locationDetail
                    })) || [];
                if (stops?.length) {
                    const firstStop = stops?.find(
                        (o: any) =>
                            o?.locationDetail?.lat && o?.locationDetail?.lon
                    );
                    if (
                        map &&
                        firstStop?.locationDetail?.lat &&
                        firstStop?.locationDetail?.lon
                    ) {
                        map.panTo({
                            lat: firstStop?.locationDetail?.lat,
                            lng: firstStop?.locationDetail?.lon
                        });
                    }

                    if (stops?.length > 1) {
                        const directionsService =
                            new google.maps.DirectionsService();
                        const points = stops?.map((o: any) => ({
                            lat: o?.locationDetail?.lat,
                            lng: o?.locationDetail?.lon
                        }));
                        const waypoints = points
                            .slice(1, -1)
                            .map((point: any) => ({
                                location: new google.maps.LatLng(
                                    point.lat,
                                    point.lng
                                ),
                                stopover: true
                            }));

                        directionsService.route(
                            {
                                origin: new google.maps.LatLng(
                                    points[0].lat,
                                    points[0].lng
                                ),
                                destination: new google.maps.LatLng(
                                    points[points.length - 1].lat,
                                    points[points.length - 1].lng
                                ),
                                waypoints: waypoints,
                                travelMode: google.maps.TravelMode.DRIVING
                            },
                            (result, status) => {
                                if (
                                    status === google.maps.DirectionsStatus.OK
                                ) {
                                    const rawDirection = directionsList?.filter(
                                        (o: any) =>
                                            raw?.find(
                                                (e) => e?.id === o?.obj?.id
                                            )
                                    );
                                    setDirectionsList([
                                        ...rawDirection,
                                        {
                                            obj: e,
                                            direction: result,
                                            markers: stops
                                        }
                                    ]);
                                } else {
                                    console.error(
                                        `error fetching directions ${result}`
                                    );
                                    setDirectionsList((preVal: any) => [
                                        ...preVal,
                                        {
                                            obj: e,
                                            direction: null,
                                            markers: stops
                                        }
                                    ]);
                                }
                            }
                        );
                    } else {
                        setDirectionsList((preVal: any) => [
                            ...preVal,
                            { obj: e, direction: null, markers: stops }
                        ]);
                    }
                }
            } else {
                AlertWarning("เกิดข้อผิดพลาด", "ไม่สามารถปักมุดได้");
            }

            setTimeout(() => setLoading(false), 200);
        } catch (e) {
            setTimeout(() => setLoading(false), 200);
            AlertError("เกิดข้อผิดพลาด", JSON.stringify(e));
        }
    };

    const pinMarker = async (e: any) => {
        const rawDirection = directionsList;
        try {
            setLoading(true);
            // setDirections(null);
            const planId = e?.id;
            const res = await axiosBaseInstance.get(
                `${
                    import.meta.env.VITE_BASE_URL
                }/api/v1/eta/plan/${planId}?profileId=${getUserInfoKey(
                    "profileId"
                )}`
            );
            const { status, data } = res;
            if (status === 200) {
                const stops = data?.result?.stops || [];

                setDirectionsList([
                    ...rawDirection,
                    {
                        obj: e,
                        direction: null,
                        markers: stops
                    }
                ]);

                const firstStop = stops?.find(
                    (o: any) => o?.locationDetail?.lat && o?.locationDetail?.lon
                );
                if (
                    map &&
                    firstStop?.locationDetail?.lat &&
                    firstStop?.locationDetail?.lon
                ) {
                    map.panTo({
                        lat: firstStop?.locationDetail?.lat,
                        lng: firstStop?.locationDetail?.lon
                    });
                }
            }
            setTimeout(() => setLoading(false), 200);
        } catch (e) {
            console.log(e);
            setTimeout(() => setLoading(false), 200);
        }
    };

    const onLoad = useCallback(function callback(map: any) {
        setMap(map);
    }, []);

    const onUnmount = useCallback(function callback(_map: any) {
        setMap(null);
    }, []);

    const getColor = (e: any) => {
        const o = selectList.find((o) => o?.obj?.id === e?.obj?.id);
        return o?.color || "";
    };
    const getColorByID = (id: any) => {
        const o = selectList.find((o) => o?.obj?.id === id);
        return o?.color || "";
    };

    const customMarkerSVG = (e: any) => {
        const o = selectList.find((o) => o?.obj?.id === e?.obj?.id);
        const color = o?.color || "";
        return {
            path: "M 0,0 -4,-10 a 10,10 0 1,1 8,0 Z",
            fillColor: color,
            fillOpacity: 1,
            strokeColor: "#000",
            strokeWeight: 1,
            scale: 1.5,
            labelOrigin: new google.maps.Point(0, -18)
        };
    };

    useEffect(() => {
        callPlanList(filter);
    }, [filter, cnt]);

    useEffect(() => {
        callPlanList({ ...filter, start: null, end: null });
    }, [refreshCnt]);

    useEffect(() => {
        dispatch(showRightMenu());

        return () => {
            dispatch(hideRightMenu());
        };
    }, []);

    return (
        <>
            <Card
                sx={{
                    marginTop: "5px",
                    marginLeft: "2rem",
                    marginRight: "2rem",
                    paddingTop: "10px",
                    paddingBottom: "20px",
                    borderRadius: "10px",
                    minHeight: "calc(100vh - 105px)",
                    maxHeight: "calc(100vh - 105px)"
                }}
            >
                <CardContent>
                    <Box className="flex flex-row justify-between">
                        <Label text={"ตั้งค่าเส้นทางการเดินรถ"} type="header" />
                        <Button
                            variant="outlined"
                            onClick={() => {
                                menuReducer.isShowRightMenu
                                    ? dispatch(hideRightMenu())
                                    : dispatch(showRightMenu());
                            }}
                        >
                            ค้นหา
                        </Button>
                    </Box>
                    <Divider className="mt-1 mb-2"></Divider>
                    <Box>
                        <Box sx={{ marginLeft: "3vw", marginRight: "3vw" }}>
                            {isLoaded ? (
                                <GoogleMap
                                    onLoad={onLoad}
                                    onUnmount={onUnmount}
                                    center={center}
                                    zoom={zoom}
                                    mapContainerStyle={{
                                        height: "calc(100vh - 65vh)",
                                        borderRadius: "0.5rem"
                                    }}
                                    options={{
                                        mapTypeControl: true,
                                        fullscreenControl: true,
                                        zoomControl: true,
                                        streetViewControl: true
                                    }}
                                >
                                    {directionsList
                                        ?.filter((o: any) => o?.direction)
                                        ?.map((o: any) => {
                                            return (
                                                <DirectionsRenderer
                                                    directions={o?.direction}
                                                    options={{
                                                        suppressMarkers: true,
                                                        polylineOptions: {
                                                            strokeColor:
                                                                getColor(o),
                                                            strokeOpacity: 0.6,
                                                            strokeWeight: 6
                                                        }
                                                    }}
                                                />
                                            );
                                        })}

                                    {directionsList
                                        ?.filter((o: any) => o?.markers)
                                        ?.map((o: any) => {
                                            return o?.markers?.map(
                                                (
                                                    marker: any,
                                                    index: number
                                                ) => {
                                                    return (
                                                        <Marker
                                                            key={index}
                                                            position={{
                                                                lat: marker
                                                                    ?.locationDetail
                                                                    ?.lat,
                                                                lng: marker
                                                                    ?.locationDetail
                                                                    ?.lon
                                                            }}
                                                            title={
                                                                marker?.order?.toString() ??
                                                                ""
                                                            }
                                                            icon={customMarkerSVG(
                                                                o
                                                            )}
                                                            label={
                                                                marker?.order?.toString()
                                                                    ? {
                                                                          text: `${marker?.order}`,
                                                                          color: "white"
                                                                      }
                                                                    : ""
                                                            }
                                                        />
                                                    );
                                                }
                                            );
                                        })}
                                </GoogleMap>
                            ) : null}
                        </Box>
                    </Box>
                    <Divider className="mt-4 mb-4"></Divider>
                    <Grid2
                        sx={{ paddingLeft: "1rem", paddingRight: "1rem" }}
                        spacing={2}
                        className="flex flex-row justify-between"
                    >
                        <Label text={"แผนการเดินรถ"} type="title" />
                        <Grid2 spacing={2} className="flex justify-end gap-1">
                            <Button
                                variant="contained"
                                style={{ backgroundColor: "#007FA4" }}
                                onClick={handleOpenUpload}
                            >
                                นำเข้าแผนเดินรถ
                            </Button>
                            <Button
                                variant="contained"
                                style={{ backgroundColor: "#007FA4" }}
                                onClick={handleDownloadTemplate}
                            >
                                ดาวน์โหลด เทมเพลต
                            </Button>
                            <Button
                                variant="contained"
                                style={{ backgroundColor: "#007FA4" }}
                                onClick={handleOpenMap}
                            >
                                เพิ่มแผนการเดินรถ
                            </Button>
                        </Grid2>
                    </Grid2>
                    <List
                        style={{
                            maxHeight: "calc(100vh - 60vh)",
                            overflow: "auto",
                            paddingLeft: "1rem",
                            paddingRight: "1rem"
                        }}
                    >
                        {settingList.map((o: any, i) => {
                            return (
                                <DetailCardContent
                                    onLabelClick={(e) => loadMarkerAndZone(e)}
                                    onEditClick={(e) => handleOpenMapDetail(e)}
                                    onDeleteClick={(e) => handleDeleteClick(e)}
                                    onDulplicateClick={(e) =>
                                        handleDuplicateDetail(e)
                                    }
                                    value={o}
                                    key={i}
                                    bgColor={getColorByID(o?.id)}
                                />
                            );
                        })}
                    </List>
                    <UploadDialog
                        open={openUpload}
                        handleClose={handleCloseUpload}
                    />
                    <MapDialog
                        open={openMap}
                        value={detail}
                        handleClose={handleCloseMap}
                    />
                    <DownloadTemplateDialog
                        open={openDownload}
                        handleClose={handleCloseDownload}
                    />
                </CardContent>
            </Card>
            <LoadingDialog open={loading} />
        </>
    );
};

type DetailCardContentProp = {
    onLabelClick: (e: any) => void;
    onDeleteClick?: (e: any) => void;
    onDulplicateClick?: (e: any) => void;
    onEditClick?: (e: any) => void;
    value: any;
    bgColor?: string;
};

const DetailCardContent = ({
    onLabelClick,
    onDeleteClick,
    onDulplicateClick,
    onEditClick,
    value,
    bgColor
}: DetailCardContentProp) => {
    return (
        <Card
            className="w-full"
            sx={{
                borderRadius: "12px",
                marginBottom: "0px",
                marginY: 1
            }}
        >
            <CardContent sx={{ marginBottom: "-15px" }}>
                <div className="flex justify-between">
                    <Box
                        onClick={(e) => {
                            e.preventDefault();
                            onLabelClick(value);
                        }}
                        sx={{ display: "flex", flexDirection: "row" }}
                    >
                        <Label
                            text={value?.desc || ""}
                            type="subtitle"
                            className="mb-0 font-bold text-slate-500 cursor-pointer"
                        ></Label>

                        {value?.type === "adv" && (
                            <Box className="flex flex-row">
                                <Star
                                    sx={{
                                        cursor: "auto",
                                        marginTop: "-5px",
                                        paddingLeft: "7px",
                                        color: "gold",
                                        width: 30,
                                        height: 30
                                    }}
                                />
                                {bgColor && (
                                    <Box
                                        sx={{
                                            marginLeft: "7px",
                                            width: 20,
                                            height: 20,
                                            backgroundColor: bgColor,
                                            borderRadius: 1
                                        }}
                                    />
                                )}
                            </Box>
                        )}
                        {value?.type === "basic" && bgColor && (
                            <Box
                                sx={{
                                    marginTop: "2px",
                                    marginLeft: "10px",
                                    width: 20,
                                    height: 20,
                                    backgroundColor: bgColor,
                                    borderRadius: 1
                                }}
                            />
                        )}
                    </Box>

                    <div className="flex gap-4">
                        <div className="flex gap-1">
                            {value?.tags?.map((o: any, i: number) => {
                                return <Chip label={o} key={"chilp" + i} />;
                            })}
                        </div>
                        <div>
                            <Chip
                                label={value?.status}
                                style={{
                                    backgroundColor: "#ABEFC6",
                                    color: "#067647"
                                }}
                            />
                        </div>
                        <div className="flex gap-1">
                            <IconButton
                                onClick={(e) => {
                                    e.preventDefault();
                                    onDeleteClick ? onDeleteClick(value) : null;
                                }}
                                aria-label="delete"
                                style={{
                                    backgroundColor: "#98A2B3",
                                    color: "white"
                                }}
                            >
                                <Delete />
                            </IconButton>
                            <IconButton
                                onClick={(e) => {
                                    e.preventDefault();
                                    onDulplicateClick
                                        ? onDulplicateClick(value)
                                        : null;
                                }}
                                aria-label="copy"
                                style={{
                                    backgroundColor: "#007FA4",
                                    color: "white"
                                }}
                            >
                                <FileCopy />
                            </IconButton>

                            <IconButton
                                onClick={(e) => {
                                    e.preventDefault();
                                    onEditClick ? onEditClick(value) : null;
                                }}
                                aria-label="edit"
                                style={{
                                    backgroundColor: "#003E51",
                                    color: "white"
                                }}
                            >
                                <Edit />
                            </IconButton>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};

export default ETASetting;


