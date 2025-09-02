/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import {
    Box,
    Button,
    CircularProgress,
    Divider,
    IconButton,
    InputAdornment,
    List,
    ListItem,
    ListItemButton,
    ListItemText,
    Stack,
    SxProps,
    TextField,
    Typography
} from "@mui/material";
import {
    GoogleMap,
    Marker,
    Polyline,
    useLoadScript
} from "@react-google-maps/api";

import { useEffect, useState } from "react";

import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import dayjs, { Dayjs } from "dayjs";
import { AlertWarning } from "shared/services/alertService";

import { getLang, getUserInfoKey } from "shared/util/localstorageUtil";

import carMarker1 from "assets/icons/car-marker/green/green-n-4.png";
import speedNormal from "assets/icons/speed-normal.png";
import speedOver from "assets/icons/speed-over.png";
import tempNormal from "assets/icons/temp-normal.png";
import tempLow from "assets/icons/temp-low.png";
import tempOver from "assets/icons/temp-over.png";

import {
    FastForward,
    FastRewind,
    Pause,
    PlayArrow,
    Search
} from "@mui/icons-material";
import Dropdown from "components/components/dropdown/DropDown";
import MapCardDetail from "./MapCardDetail";
import MapMarkerDisplay from "./MapMarkerDisplay";
import MapCheckControl from "./MapCheckControl";
import MapDetailList from "./MapDetailList";
import MarkerRotate from "components/components/custom-marker/marker-rotate";
import { getCarColor } from "services/tracking/tracking-service";
import ToggleTraffic from "pages/TrackingPage/MapComponent/ToggleTraffic";

import { LocalizationProvider, DateTimePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import "dayjs/locale/th"; // import the Thai locale
import customParseFormat from "dayjs/plugin/customParseFormat"; // necessary for custom formats
import { useTranslation } from "react-i18next";
import { axiosBaseInstance } from "shared/services/axiosService";

dayjs.extend(customParseFormat);
dayjs.locale("th");

type MonitorHistoryProp = {
    fleetId: string | number;
    customerId: string | number;
    onVehicleListChange: (list: any) => void;
};

const MonitorHistory = ({
    fleetId,
    customerId,
    onVehicleListChange
}: MonitorHistoryProp) => {
    const { isLoaded } = useLoadScript({
        googleMapsApiKey: import.meta.env.VITE_GOOGLEMAP_API
    });

    const width = "100%";
    const height = "calc(100vh - 12rem)";
    const centerDefault = { lat: 13.736717, lng: 100.523186 };

    const speed = 1000;

    const playSpeedDDL = [
        { label: "x1", value: speed },
        { label: "x2", value: speed / 2 },
        { label: "x3", value: speed / 3 },
        { label: "x4", value: speed / 4 }
    ];

    const { t } = useTranslation();
    const [arrowIcon, setArrowIcon] = useState<any>();
    const [arrowIconEve, setArrowIconEve] = useState<any>();
    const [arrowStart, setArrowStart] = useState<any>();
    const [arrowEnd, setArrowEnd] = useState<any>();
    const [speedNormalMarker, setSpeedNormalMarker] = useState<any>();
    const [speedOverMarker, setSpeedOverMarker] = useState<any>();
    const [tempNormalMarker, setTempNormalMarker] = useState<any>();
    const [tempOverMarker, setTempOverMarker] = useState<any>();
    const [tempLowMarker, setTempLowMarker] = useState<any>();

    const today: dayjs.Dayjs = dayjs(new Date());

    const [zoom, setZoom] = useState(6);
    const [markers, setMarkers] = useState<any[]>([]);
    const [center, setCenter] = useState(centerDefault);
    const [view, setView] = useState(0);
    const [start, setStart] = useState<Dayjs | null>(
        dayjs(today.format("YYYY-MM-DDT00:00"))
    );
    const [end, setEnd] = useState<Dayjs | null>(
        dayjs(today.format("YYYY-MM-DDT23:59"))
    );
    const [selectedIndex, setSelectedIndex] = useState<number>(-1);
    const [vehicleList, setVehicleList] = useState<any[]>([]);
    const [rawVehicleList, setRawVehicleList] = useState<any[]>([]);

    const [customMarkerIcon, setCustomMarkerIcon] = useState<any>();
    const [playIndex, setPlayIndex] = useState(-1);

    const [markerDisplay, setMarkerDisplay] = useState(0);
    const [isFetchMarker, setIsFetchMarker] = useState(false);
    const [isPlayMarker, setIsPlayMarker] = useState(false);
    const [isUsePolyLine, setIsUsePolyLine] = useState(true);
    const [isInCorreactData, setIsInCorreactData] = useState(false);
    const [playSpeed, setPlaySpeed] = useState(speed);
    const [detail, setDetail] = useState<any>();
    const [isShowDetail, setIsShowDetail] = useState(false);

    const handleMapLoad = () => {
        setCustomMarkerIcon({
            url: carMarker1,
            scaledSize: new window.google.maps.Size(25, 60)
        });

        const defaultIcon = {
            path: google.maps.SymbolPath.FORWARD_CLOSED_ARROW,
            scale: 6,
            strokeColor: "#FFFFFF",
            fillOpacity: 0.8,
            strokeWeight: 1,
            fillColor: "#003E51"
        };

        setArrowIcon(defaultIcon);
        setArrowIconEve({
            ...defaultIcon,
            fillColor: "#007FA4"
        });
        setArrowStart({
            ...defaultIcon,
            scale: 8,
            fillColor: "#00FF00"
        });

        setArrowEnd({
            ...defaultIcon,
            scale: 8,
            fillColor: "red"
        });

        setSpeedNormalMarker({
            url: speedNormal,
            scaledSize: new window.google.maps.Size(30, 30)
        });

        setSpeedOverMarker({
            url: speedOver,
            scaledSize: new window.google.maps.Size(30, 30)
        });

        setTempNormalMarker({
            url: tempNormal,
            scaledSize: new window.google.maps.Size(30, 30)
        });

        setTempOverMarker({
            url: tempOver,
            scaledSize: new window.google.maps.Size(30, 30)
        });

        setTempLowMarker({
            url: tempLow,
            scaledSize: new window.google.maps.Size(30, 30)
        });
    };

    const handleListItemClick = (
        _event: React.MouseEvent<HTMLDivElement, MouseEvent>,
        index: number
    ) => {
        setSelectedIndex(index);
        const obj = vehicleList[index];

        setDetail(obj);
        setIsShowDetail(true);
    };

    const handleCheckChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setIsUsePolyLine(e.target.checked);
    };
    const handleCheckInCorrectDataChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        setIsInCorreactData(e.target.checked);
        if (selectedIndex > -1) {
            handleSearchClick(e, e.target.checked);
        }
    };

    const handleViewClicked = (val: number) => setView(val);

    const handleShowMarker = (index: number, detail: any) => {
        switch (true) {
            case playIndex === index:
                return customMarkerIcon;
            case index === 0:
                return arrowStart;
            case index === markers.length - 1:
                return arrowEnd;
            case markerDisplay === 0:
                return index % 2 === 0 ? arrowIconEve : arrowIcon;
            case markerDisplay === 1:
                return detail?.speedStatus !== "N"
                    ? speedOverMarker
                    : speedNormalMarker;
            case markerDisplay === 2:
                return detail?.tempStatus === "H"
                    ? tempOverMarker
                    : detail?.tempStatus === "L"
                    ? tempLowMarker
                    : tempNormalMarker;
            default:
                return arrowIcon;
        }
    };

    const getVehicle = async (
        fleet?: string | number,
        customer?: string | number
    ) => {
        try {
            const profileId = getUserInfoKey("profileId");
            if (fleet === 0) fleet = "";
            if (customer === 0) customer = "";
            const res = await axiosBaseInstance.get(
                `${
                    import.meta.env.VITE_BASE_URL
                }/api/v1/lookup/vehicle/${profileId}?lan=${getLang()}&fleetId=${fleet}&customerId=${
                    customer ?? ""
                }`
            );
            if (res?.status === 200) {
                const data = res?.data?.result;
                setRawVehicleList(data);
                setVehicleList(data);
            } else {
                setRawVehicleList([]);
                setVehicleList([]);
            }
        } catch (e: any) {
            if (e?.response?.status === 504 || e?.code === "ERR_NETWORK") {
                AlertWarning(
                    "แจ้งเตือน!!!",
                    "เนื่องจากเงื่อนไขที่เลือกมีปริมาณข้อมูลจำนวนมาก กรุณาระบุช่วงเวลาให้น้อยลง"
                );
            }
            setRawVehicleList([]);
            setVehicleList([]);
        }
    };

    const handleSearchClick = async (e: any, isIncorrect?: any) => {
        e.preventDefault();
        setIsFetchMarker(true);
        setPlayIndex(-1);
        try {
            const vehicle = vehicleList[selectedIndex];
            const payload = {
                startDate: dayjs(start).format("YYYY-MM-DD HH:mm:sss.000"),
                endDate: dayjs(end).format("YYYY-MM-DD HH:mm:sss.000")
            };
            const res = await axiosBaseInstance.post(
                `${
                    import.meta.env.VITE_BASE_URL
                }/api/v1/monitor/vehicle-history/${
                    vehicle.id
                }?lan=${getLang()}&correct=${!isIncorrect ? 1 : 0}`,
                payload
            );

            if (res?.status === 200) {
                console.log("res?.data?.result ", res?.data?.result);
                const list = res?.data?.result?.map((o: any) => {
                    return {
                        ...o,
                        position: {
                            lat: o?.lat,
                            lng: o?.lon
                        },
                        url: getCarColor(o?.vehColor, o?.vehicleType),
                        urlSelect: getCarColor(
                            o?.vehColor,
                            o?.vehicleType,
                            true
                        )
                    };
                });
                setMarkers(list);
                setTimeout(() => {
                    setCenter(list[0].position);
                }, 500);
                setTimeout(() => setZoom(13), 1000);
            } else {
                setMarkers([]);
                setZoom(6);
            }
            setIsFetchMarker(false);
        } catch (e: any) {
            if (e?.response?.status === 504 || e?.code === "ERR_NETWORK") {
                AlertWarning(
                    "แจ้งเตือน!!!",
                    "เนื่องจากเงื่อนไขที่เลือกมีปริมาณข้อมูลจำนวนมาก กรุณาระบุช่วงเวลาให้น้อยลง"
                );
            }
            setIsFetchMarker(false);
            const { response } = e;
            if (response.status) {
                AlertWarning("แจ้งเตือน", t("not-found"));
            } else {
                AlertWarning("แจ้งเตือน", `${e}`);
            }
            setMarkers([]);
            setZoom(6);
        }
    };

    const handleMarkerDisplayChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        e.preventDefault();
        setMarkerDisplay(Number(e.target.value));
    };

    const handleCarPlay = (e: any) => {
        e.preventDefault();

        setZoom(15);
        setPlayIndex(playIndex + 1 < markers?.length ? playIndex : -1);
        setIsPlayMarker(true);
    };

    const handleCarPause = (e: any) => {
        e.preventDefault();
        setIsPlayMarker(false);
    };

    const handleCarForward = (e: any) => {
        e.preventDefault();
        let startCnt = playIndex === -1 ? 0 : playIndex;
        startCnt++;
        setPlayIndex(startCnt);
        if (startCnt > -1) {
            const obj = markers[startCnt];
            setDetail(obj);
            setCenter({ lat: obj?.lat, lng: obj?.lon });
        }
    };

    const handleCarBackward = (e: any) => {
        e.preventDefault();
        let startCnt = playIndex === -1 ? 0 : playIndex;
        startCnt--;
        setPlayIndex(startCnt);
        if (startCnt > -1) {
            const obj = markers[startCnt];
            setDetail(obj);
            setCenter({ lat: obj?.lat, lng: obj?.lon });
        }
    };

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        e.preventDefault();
        const showList = rawVehicleList.filter((o: any) =>
            o?.text?.toString().toLowerCase().includes(e?.target?.value)
        );
        setVehicleList(showList ?? []);
    };

    useEffect(() => {
        let startCnt = playIndex === -1 ? 0 : playIndex;
        const intervalId = setInterval(() => {
            if (isPlayMarker) {
                startCnt++;
                setPlayIndex(startCnt);
                if (startCnt > -1) {
                    const obj = markers[startCnt];
                    setDetail(obj);
                    setCenter({ lat: obj?.lat, lng: obj?.lon });
                }

                if (startCnt >= markers.length || !markers?.length) {
                    clearInterval(intervalId);
                    setPlayIndex(-1);
                    setIsPlayMarker(false);
                }
            } else {
                clearInterval(intervalId);
            }
        }, playSpeed);

        return () => {
            clearInterval(intervalId);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isPlayMarker]);

    useEffect(() => {
        getVehicle(fleetId, customerId);
    }, [fleetId, customerId]);

    useEffect(() => {
        onVehicleListChange(rawVehicleList);
    }, [rawVehicleList]);

    // style

    const btnStye: SxProps = {
        border: "2px solid gray",
        borderRadius: "10px",
        px: "8px"
    };

    return (
        <div className="mt-4">
            <Stack direction={"row"} spacing={0}>
                <List
                    style={{
                        width: "23%",
                        marginRight: "1rem",
                        marginTop: "-1rem"
                    }}
                >
                    <ListItem key="h0">
                        <Stack direction="row" spacing={1}>
                            <Button
                                disabled={true}
                                onClick={(e) => {
                                    e.preventDefault();
                                    handleViewClicked(0);
                                }}
                                variant={view === 0 ? "contained" : "outlined"}
                            >
                                {t("all")}
                            </Button>
                            <Button
                                disabled={true}
                                onClick={(e) => {
                                    e.preventDefault();
                                    handleViewClicked(1);
                                }}
                                variant={view === 1 ? "contained" : "outlined"}
                            >
                                {t("active")}
                            </Button>
                            <Button
                                disabled={true}
                                onClick={(e) => {
                                    e.preventDefault();
                                    handleViewClicked(2);
                                }}
                                variant={view === 2 ? "contained" : "outlined"}
                            >
                                {t("inactive")}
                            </Button>
                        </Stack>
                    </ListItem>
                    <Divider></Divider>
                    <Box key="h1" sx={{ mt: 1.25, mb: 0.75 }}>
                        <TextField
                            onChange={handleSearchChange}
                            className="w-full"
                            variant="outlined"
                            sx={{
                                "& .MuiOutlinedInput-root": {
                                    borderRadius: "8px"
                                }
                            }}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Search />
                                    </InputAdornment>
                                )
                            }}
                        />
                    </Box>
                    <div
                        key="h2"
                        style={{
                            maxHeight: "40vh",
                            height: "40vh",
                            overflow: "auto"
                        }}
                    >
                        {vehicleList?.length
                            ? vehicleList.map((e, i) => (
                                  <ListItem
                                      key={"lit" + i}
                                      sx={{
                                          borderBottomColor:
                                              "rgb(226 232 240);",
                                          borderBottomWidth: "1px"
                                      }}
                                  >
                                      <ListItemButton
                                          key={"itbtn" + i}
                                          selected={selectedIndex === i}
                                          onClick={(event) => {
                                              event.preventDefault();
                                              handleListItemClick(event, i);
                                          }}
                                      >
                                          <ListItemText
                                              key={"littxt" + i}
                                              primary={e.text ?? ""}
                                          />
                                      </ListItemButton>
                                  </ListItem>
                              ))
                            : null}
                    </div>
                    <div className="pr-4">
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DemoContainer components={["DateTimePicker"]}>
                                <DateTimePicker
                                    disableFuture
                                    ampm={false}
                                    value={start}
                                    onChange={(newValue) => setStart(newValue)}
                                    label="Start"
                                    format="DD/MM/YYYY HH:mm"
                                />
                            </DemoContainer>
                        </LocalizationProvider>
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DemoContainer components={["DateTimePicker"]}>
                                <DateTimePicker
                                    ampm={false}
                                    value={end}
                                    minDateTime={start}
                                    onChange={(newValue) => setEnd(newValue)}
                                    label="End"
                                    format="DD/MM/YYYY HH:mm"
                                />
                            </DemoContainer>
                        </LocalizationProvider>

                        <Box
                            sx={{
                                display: detail && markers?.length ? "" : "none"
                            }}
                        >
                            <Divider></Divider>
                            <Stack className="my-2">
                                <Box className="flex flex-row justify-between mb-1">
                                    <Typography>
                                        กำลังเลือกรถทะเบียน{" "}
                                    </Typography>
                                    <Typography className="text-blue-600">
                                        {detail?.text ?? detail?.registration}{" "}
                                    </Typography>
                                    <Typography>จากรายการ</Typography>
                                </Box>
                                <Box className="flex flex-row">
                                    <Typography className="mr-2">
                                        วันที่/เวลา :
                                    </Typography>
                                    <Box className="flex flex-row text-blue-600">
                                        <Typography className="mr-2">
                                            {dayjs(start).format(
                                                "DD-MM-YYYY HH:mm"
                                            )}
                                        </Typography>
                                        <Typography>{` - `}</Typography>
                                        <Typography className="ml-2">
                                            {dayjs(end).format(
                                                "DD-MM-YYYY HH:mm"
                                            )}
                                        </Typography>
                                    </Box>
                                </Box>
                            </Stack>
                            <Divider></Divider>
                        </Box>

                        {isFetchMarker ? (
                            <Button
                                fullWidth
                                variant="contained"
                                sx={{ mt: 3, mb: 2 }}
                            >
                                <CircularProgress
                                    style={{
                                        color: "white",
                                        marginRight: "20px"
                                    }}
                                    size={20}
                                />
                                <Typography style={{ color: "white" }}>
                                    Loading...
                                </Typography>
                            </Button>
                        ) : (
                            <Button
                                onClick={(e) =>
                                    handleSearchClick(e, isInCorreactData)
                                }
                                className="mt-2 w-full"
                                variant="contained"
                                disabled={selectedIndex < 0}
                            >
                                {t("search")}
                            </Button>
                        )}

                        <Box className="flex flex-row justify-center">
                            <Box sx={{ width: "80px" }}>
                                <Dropdown
                                    className="mt-2 mr-2"
                                    options={playSpeedDDL}
                                    value={`${playSpeed}`}
                                    change={(val: any) =>
                                        setPlaySpeed(Number(val))
                                    }
                                ></Dropdown>
                            </Box>

                            <Stack direction="row" spacing={1}>
                                <IconButton
                                    onClick={handleCarBackward}
                                    className="mt-2"
                                    sx={{ ...btnStye, px: "16px" }}
                                    disabled={
                                        markers.length <= 0 ||
                                        isFetchMarker ||
                                        isPlayMarker ||
                                        playIndex <= -1
                                    }
                                >
                                    <FastRewind />
                                </IconButton>

                                <IconButton
                                    onClick={handleCarPause}
                                    className="mt-2"
                                    sx={btnStye}
                                    disabled={
                                        markers.length <= 0 ||
                                        isFetchMarker ||
                                        !isPlayMarker
                                    }
                                >
                                    <Pause />
                                </IconButton>

                                <IconButton
                                    onClick={handleCarPlay}
                                    className="mt-2"
                                    sx={btnStye}
                                    disabled={
                                        markers.length <= 0 ||
                                        isFetchMarker ||
                                        isPlayMarker
                                    }
                                >
                                    <PlayArrow />
                                </IconButton>

                                <IconButton
                                    onClick={handleCarForward}
                                    className="mt-2"
                                    sx={{ ...btnStye, px: "16px" }}
                                    disabled={
                                        markers.length <= 0 ||
                                        isFetchMarker ||
                                        isPlayMarker ||
                                        markers.length === playIndex + 1
                                    }
                                >
                                    <FastForward />
                                </IconButton>
                            </Stack>
                        </Box>
                    </div>
                </List>
                <div style={{ width: "77%" }}>
                    {isLoaded ? (
                        <GoogleMap
                            onLoad={handleMapLoad}
                            center={center}
                            zoom={zoom}
                            mapContainerStyle={{ width, height }}
                            options={{
                                mapTypeControl: false,
                                fullscreenControl: true,
                                zoomControl: false,
                                streetViewControl: false
                            }}
                        >
                            <Polyline
                                key={"pl1"}
                                path={
                                    markers?.length && isUsePolyLine
                                        ? markers.map((o) => ({
                                              lat: o?.lat,
                                              lng: o?.lon
                                          }))
                                        : []
                                }
                                options={{
                                    strokeColor: "#00BFFF",
                                    strokeOpacity: 0.6,
                                    strokeWeight: 3
                                }}
                            />

                            <ToggleTraffic
                                right={10}
                                bottom={115}
                                width={"300px"}
                            />

                            {markers?.length ? (
                                markers.map((m: any, index: number) =>
                                    playIndex === index ? (
                                        <MarkerRotate
                                            key={index}
                                            position={m.position}
                                            url={m.url}
                                            urlSelect={m.urlSelect}
                                            rotation={
                                                m?.course || m?.rotateAngle
                                            }
                                            onClick={() => {}}
                                            label={m?.registration ?? ""}
                                            isActive={true}
                                        />
                                    ) : (
                                        <Marker
                                            key={index}
                                            position={m.position}
                                            icon={{
                                                ...handleShowMarker(index, m),
                                                rotation: m.course
                                            }}
                                            animation={
                                                window.google.maps.Animation
                                                    .DROP
                                            }
                                            onClick={(_e: any) => {
                                                setPlayIndex(index);
                                                setDetail(m);
                                                setIsShowDetail(true);
                                            }}
                                        />
                                    )
                                )
                            ) : (
                                <></>
                            )}

                            <MapMarkerDisplay
                                markerDisplay={markerDisplay}
                                handleMarkerDisplayChange={
                                    handleMarkerDisplayChange
                                }
                            />

                            {detail ? (
                                <MapCardDetail
                                    isShowDetail={isShowDetail}
                                    markers={markers}
                                    playIndex={playIndex}
                                    detail={detail}
                                    setDetail={setDetail}
                                    setIsShowDetail={setIsShowDetail}
                                />
                            ) : (
                                <></>
                            )}

                            {markers?.length ? (
                                <MapDetailList
                                    playIndex={playIndex}
                                    vehicleList={markers}
                                    detailClick={(i: number) => {
                                        setPlayIndex(i);
                                        setDetail(markers[i]);
                                    }}
                                />
                            ) : (
                                <></>
                            )}

                            <MapCheckControl
                                label={t("monitor-history-route-line")}
                                checkValue={isUsePolyLine}
                                onCheckChange={handleCheckChange}
                                positionRight={5}
                                positionBottom={5}
                                width={"300px"}
                            />

                            <MapCheckControl
                                label={t("monitor-history-reset-data")}
                                checkValue={isInCorreactData}
                                onCheckChange={handleCheckInCorrectDataChange}
                                positionRight={5}
                                positionBottom={60}
                                width={"300px"}
                            />
                        </GoogleMap>
                    ) : null}
                </div>
            </Stack>
        </div>
    );
};

export default MonitorHistory;

