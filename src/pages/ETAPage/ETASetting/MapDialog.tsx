/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React, {
    useCallback,
    useEffect,
    useLayoutEffect,
    useRef,
    useState
} from "react";
import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Switch,
    Typography,
    Box,
    Grid,
    IconButton,
    TextField,
    InputAdornment,
    Skeleton
} from "@mui/material";
import {
    DirectionsRenderer,
    GoogleMap,
    Marker,
    useLoadScript
} from "@react-google-maps/api";
import AutoCompleteSingle from "components/components/auto-complete/AutoCompleteSingle";
import FleetDDL from "components/components/main-ddl/fleet";
import VehicleDDL from "components/components/main-ddl/vehicle";
import { Add, Cancel, Close, Delete, Save, Sync } from "@mui/icons-material";
import { axiosBaseInstance } from "shared/services/axiosService";
import { getLang, getUserInfoKey } from "shared/util/localstorageUtil";
import Label from "components/components/label/Label";
import { t } from "i18next";
import dayjs from "dayjs";
import duration from "dayjs/plugin/duration";
import {
    AlertConfirm,
    AlertError,
    AlertErrorFromResponse,
    AlertSuccess,
    AlertWarning
} from "shared/services/alertService";
import LoadingDialog from "components/components/loading-dialog/LoadingDialog";
import { useAppDispatch } from "store/store";
import { setRefreshCount } from "store/slices/menuSlice";
import { uniqueArray } from "shared/util/format";
import { defaultFleet } from "pages/TrackingPage/trackingConfig";
import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { ETASetting } from "interfaces/setting_type/permissionType";
import { useGetPermissionQuery } from "store/setting_slice/settingApiSlice";

dayjs.extend(duration);

function secondsToHms(d: number) {
    if (!d || Number.isNaN(d)) return "";
    return dayjs.duration(d, "seconds").format("HH:mm:ss");
}

interface MapDialogProps {
    open: boolean;
    value?: any;
    handleClose: () => void;
}

const MapDialog: React.FC<MapDialogProps> = ({ open, value, handleClose }) => {
    const dispatch = useAppDispatch();
    const { data } = useGetPermissionQuery();

    const emptyStop = {
        zoneMarkerValue: null,
        dateTime: { start: null, end: null }
    };

    const [advanceETA, setAdvanceETA] = useState(false);
    const [routePlan, setRoutePlan] = useState<any>(null);

    const [customer, setCustomer] = useState<any>(null);
    const [customerFleet, setCustomerFleet] = useState<any>(null);
    const [licensePlate, setLicensePlate] = useState<any>();

    // const [plan, setPlan] = useState<any[]>([]);
    const [customerList, setCustomerList] = useState<any[]>([]);
    const [rawCustomerList, setRawCustomerList] = useState<any[]>([]);
    const [vehList, setVehList] = useState<any[]>([]);

    const [licensePlateList, setLicensePlateList] = useState<any[]>([]);
    const [fleetList, setFleetList] = useState<any[]>([]);
    const [stops, setStops] = useState<any>([emptyStop, emptyStop]);
    const stopsEndRef = useRef<HTMLDivElement | null>(null);

    const [zoneMarkerList, setZoneMarkerList] = useState<any[]>([]);

    const [detail, setDetail] = useState<any>();
    const [callingAPI, setCallingAPI] = useState<boolean>(false);
    const [callingCustomer, setCallingCustomer] = useState<boolean>(false);

    const dialogContentRef = useRef<HTMLDivElement | null>(null);

    const { isLoaded } = useLoadScript({
        id: "google-map-script",
        googleMapsApiKey: import.meta.env.VITE_GOOGLEMAP_API
    });
    const [zoom] = useState(13);
    const [center] = useState({ lat: 13.736717, lng: 100.523186 });
    const [map, setMap] = useState<any>(null);
    const [markers, setMarkers] = useState<any>([]);
    const [directions, setDirections] = useState<any>(null);
    const [cntVehDDL, setCntVehDDL] = useState(0);
    const [isLoadingZoneMarker, setIsLoadingZoneMarker] =
        useState<boolean>(false);

    const [alertEnabled, setAlertEnabled] = useState<boolean>(false);
    const [alert1, setAlert1] = useState<number>(0);
    const [alert2, setAlert2] = useState<number>(0);
    const [alert3, setAlert3] = useState<number>(0);

    const [cannotEdit, setCannotEdit] = useState<boolean>(false);
    const [minDate, setMinDate] = useState<any>(null);

    const [isCanDraft, setIsCanDraft] = useState<boolean>(true);
    const [isPlanEnded, setIsPlanEnded] = useState<boolean>(false);

    const handleStartDateTimeChange = (index: number, newValue: any) => {
        setStops((prevStops: any) =>
            prevStops.map((stop: any, i: number) =>
                i === index
                    ? {
                          ...stop,
                          dateTime: { ...stop.dateTime, start: newValue }
                      }
                    : stop
            )
        );
    };

    const handleEndDateTimeChange = (index: number, newValue: any) => {
        setStops((prevStops: any) =>
            prevStops.map((stop: any, i: number) =>
                i === index
                    ? {
                          ...stop,
                          dateTime: {
                              ...stop.dateTime,
                              end: newValue
                                  ? newValue.format("HH:mm:ss") !== "00:00:00"
                                      ? newValue
                                      : dayjs(
                                            newValue.format(
                                                "YYYY-MM-DDT23:59:59"
                                            )
                                        )
                                  : null
                          }
                      }
                    : stop
            )
        );
    };

    const handleDistanceChange = (index: number, newValue: number) => {
        setStops((prevStops: any) =>
            prevStops.map((stop: any, i: number) =>
                i === index
                    ? {
                          ...stop,
                          distance: newValue
                      }
                    : stop
            )
        );
    };

    const addNewZone = () => {
        setStops((prev: any) => [...prev, emptyStop]);
    };

    const getZoneMarker = async (fleetId: any, rawDetail?: any) => {
        try {
            setIsLoadingZoneMarker(true);
            let path = `/api/v1/eta/locations?profileId=${getUserInfoKey(
                "profileId"
            )}`;
            const rawFleet = fleetId == "0" ? "" : fleetId;
            if (rawFleet) {
                path = `${path}&fleetId=${rawFleet}`;
            }
            const res = await axiosBaseInstance.get(
                `${import.meta.env.VITE_BASE_URL}${path}`
            );

            let result: any[] = [];

            const { status, data } = res;

            if (status === 200 && data?.result?.length) {
                result =
                    data?.result?.map((o: any) => ({
                        ...o,
                        label: o?.desc,
                        value: o?.locationId
                    })) || [];
            }
            setZoneMarkerList(result);
            if (rawDetail) applyStop(result, rawDetail);
            setIsLoadingZoneMarker(false);
        } catch (e) {
            console.log(e);
            setZoneMarkerList([]);
            setIsLoadingZoneMarker(false);
        }
    };

    const applyStop = (result: any[], rawDetail: any) => {
        if (rawDetail) {
            if (rawDetail?.stops?.length) {
                const newStops = rawDetail?.stops?.map((o: any) => {
                    const rawValue = result.find(
                        (e: any) => e.locationId === o?.locationDetail?.id
                    );
                    let distance = 0;
                    if (!advanceETA && o.distance) {
                        distance = o.distance / 1000;
                    }
                    return {
                        ...o,
                        raw: rawValue,
                        zoneMarkerValue: rawValue,
                        dateTime: {
                            start: o?.arriveTime ? dayjs(o?.arriveTime) : null,
                            end: o?.leaveTime ? dayjs(o?.leaveTime) : null
                        },
                        distance
                    };
                });
                setStops(newStops);
            }
        } else {
            setStops([emptyStop]);
        }
    };

    const getCustomerList = async () => {
        setCallingCustomer(true);
        const profileId = getUserInfoKey("profileId");
        const res = await axiosBaseInstance.get(
            `${
                import.meta.env.VITE_BASE_URL
            }/api/v1/lookup/customer/${profileId}?lan=${getLang()}`
        );
        const { status, data } = res;

        if (status === 200) {
            let list =
                data?.result?.map((o: any) => ({
                    ...o,
                    label: o.text,
                    value: o.id
                })) ?? [];
            list = [...list];

            setCustomerList(list);
            setRawCustomerList(list);
        } else {
            setCustomerList([]);
            setRawCustomerList([]);
        }

        setTimeout(() => setCallingCustomer(false), 300);
    };

    const loadDetail = async (detail: any) => {
        try {
            console.log("!!!!!!!!! loadDetail !!!!!!!!!! ", detail);
            const today = dayjs();
            const startPlan = dayjs(
                detail?.startPlanDate?.toString()?.replace("Z", "")
            );
            const endPlan = dayjs(
                detail?.endPlanDate?.toString()?.replace("Z", "")
            );

            const isStartPlanLessThanOneHourFromToday = startPlan.isBefore(
                today.add(1, "hour")
            );
            const isTodayMoreThanEndPlan = today.isAfter(endPlan);

            setIsPlanEnded(isTodayMoreThanEndPlan);

            if (
                detail?.status === "approve" &&
                isStartPlanLessThanOneHourFromToday &&
                !detail?.isDuplicate
            ) {
                setIsCanDraft(false);
                setCannotEdit(true);
            } else if (
                !isStartPlanLessThanOneHourFromToday &&
                !isTodayMoreThanEndPlan &&
                detail?.status !== "draft" &&
                !detail?.isDuplicate
            ) {
                // can edit date but min date just more current start plan
                setIsCanDraft(false);
                setCannotEdit(false);
                setMinDate(startPlan);
            } else if (detail?.status === "draft" || detail?.isDuplicate) {
                // can edit all
                setIsCanDraft(true);
                setCannotEdit(false);
                setMinDate(null);
            } else {
                // not allow to edit
                setCannotEdit(true);
                setMinDate(null);
            }

            setCallingAPI(true);
            const planId = detail?.id;
            const res = await axiosBaseInstance.get(
                `${
                    import.meta.env.VITE_BASE_URL
                }/api/v1/eta/plan/${planId}?profileId=${getUserInfoKey(
                    "profileId"
                )}`
            );
            const { status, data } = res;

            if (status === 200) {
                const { result } = data;
                const stopsList = data?.result?.stops || [];
                setMarkers(stopsList);

                const rawResult = result;

                const finalResult = {
                    ...result,
                    startPlanDate: startPlan,
                    endPlanDate: endPlan,
                    id: detail?.isDuplicate ? 0 : detail?.id,
                    desc: detail?.isDuplicate
                        ? `${detail?.desc} Copy`
                        : detail?.desc,
                    stops: result?.stops?.map((o: any) => ({
                        ...o,
                        arriveTime: o?.arriveTime
                            ? o?.arriveTime?.toString()?.replace("Z", "")
                            : null,
                        leaveTime: o?.leaveTime
                            ? o?.leaveTime?.toString()?.replace("Z", "")
                            : null
                    }))
                };

                setRoutePlan(finalResult?.desc || "");

                setDetail(finalResult);
                getZoneMarker(finalResult?.fleet?.id, finalResult);

                setAdvanceETA(rawResult.type === "adv");

                // const objPlan = plan?.find((o) => o?.label === result?.desc);
                const objCustomer = customerList?.find(
                    (o) => o?.id === rawResult?.customer?.id
                );
                setCustomer(objCustomer);

                const objCustomerFleet = fleetList?.find(
                    (o) => o?.id === finalResult?.fleet?.id
                );
                setCustomerFleet(objCustomerFleet);

                setCntVehDDL((preVal) => preVal + 1);
                console.log("result ", result);
                setAlertEnabled(
                    result.alert1 || result.alert2 || result.alert3 || false
                );
                setAlert1(result.alert1 || "");
                setAlert2(result.alert2 || "");
                setAlert3(result.alert3 || "");
            }
            setTimeout(() => {
                setCallingAPI(false);
            }, 200);
        } catch (e) {
            setTimeout(() => {
                setCallingAPI(false);
            }, 200);
        }
    };

    const removeElementAtIndex = (index: number) => {
        setStops((prevArray: any) => [
            ...prevArray.slice(0, index),
            ...prevArray.slice(index + 1)
        ]);
    };
    const getPayload = (status = "draft") => {
        let start = null;
        let end = null;
        if (stops?.length) {
            start = stops[0]?.dateTime?.start?.format(
                "YYYY-MM-DDTHH:mm:ss.SSSZ"
            );
            end = stops[stops.length - 1]?.dateTime?.end?.format(
                "YYYY-MM-DDTHH:mm:ss.SSSZ"
            );
        }
        let payload = {
            desc: routePlan ?? "",
            type: advanceETA ? "adv" : "basic",
            status: status,
            startPlanDate: start,
            endPlanDate: end,
            customer: { id: customer?.id, name: customer?.text },
            fleet: { id: customerFleet?.id, name: customerFleet?.text },
            stops: stops.map((o: any, i: number) => {
                end = (
                    i + 1 === stops?.length && !o?.dateTime?.end
                        ? o?.dateTime?.start
                        : o?.dateTime?.end
                )?.format("YYYY-MM-DDTHH:mm:ss.SSSZ");

                const distance = (() => {
                    if (!advanceETA && o.distance) {
                        return o.distance * 1000;
                    }
                    if (advanceETA) {
                        return directions?.routes?.[0].legs[i - 1]?.distance
                            ?.value;
                    }
                    return 0;
                })();
                const estimationTime = (() => {
                    if (!advanceETA && o.estimationTime) {
                        return o.estimationTime;
                    }
                    if (advanceETA) {
                        return directions?.routes?.[0].legs[i - 1]?.duration
                            ?.value;
                    }
                    return undefined;
                })();
                return {
                    id: o?.id && !value?.isDuplicate ? o?.id : 0,
                    order: i + 1,
                    type: o?.zoneMarkerValue?.option_text,
                    arriveTime: o?.dateTime?.start?.format(
                        "YYYY-MM-DDTHH:mm:ss.SSSZ"
                    ),
                    leaveTime: o?.dateTime?.end?.format(
                        "YYYY-MM-DDTHH:mm:ss.SSSZ"
                    ),
                    locationDetail: {
                        desc: o?.zoneMarkerValue?.desc,
                        id: o?.zoneMarkerValue?.locationId,
                        type: o?.zoneMarkerValue?.type,
                        lat: o?.zoneMarkerValue?.lat,
                        lon: o?.zoneMarkerValue?.lon
                    },
                    distance,
                    estimationTime
                };
            }),
            vehicles: licensePlate.map((o: any) => ({
                vehId: o?.id,
                licPlate: o?.text
            })),
            alert1: (alertEnabled && alert1) || undefined,
            alert2: (alertEnabled && alert2) || undefined,
            alert3: (alertEnabled && alert3) || undefined
        };
        payload = { ...payload, endPlanDate: end };
        return payload;
    };
    const saveDraf = async (_ev: any, confirmed?: boolean) => {
        if (!validateFields()) {
            return; // Stop execution if validation fails
        }
        setCallingAPI(true);
        const payload = getPayload("draft");

        (payload as any).confirmed = confirmed;
        try {
            const planId = detail?.id && !value?.isDuplicate ? detail?.id : 0;
            const res = await axiosBaseInstance.post(
                `${
                    import.meta.env.VITE_BASE_URL
                }/api/v1/eta/plan/${planId}?profileId=${getUserInfoKey(
                    "profileId"
                )}`,
                payload
            );
            const { status, data } = res;
            if (status === 200) {
                AlertSuccess(
                    "สำเร็จ",
                    planId
                        ? "อัปเดตข้อมูลการเดินรถสำเร็จ"
                        : "สร้างแผนการเดินรถสำเร็จ"
                );
                dispatch(setRefreshCount());
                handleClose();
            } else {
                await AlertErrorFromResponse(data);
            }
            setTimeout(() => setCallingAPI(false), 200);
        } catch (e: any) {
            setTimeout(() => setCallingAPI(false), 200);

            const message = e?.response?.data?.message;
            const result = e?.response?.data?.result || [];
            if (message === "vehicle-validation" && result?.length > 0) {
                const isNotCancelable = result.some((o: any) => !o?.cancelable);
                const vehTitle = t("plan-saving");
                const vehMessage = t(
                    `vehicle-validation.${
                        isNotCancelable
                            ? "veh-not-cancelable"
                            : "veh-cancelable"
                    }`,
                    { keySeparator: "." }
                );

                const dialogResult = await (isNotCancelable
                    ? AlertWarning(vehTitle, vehMessage)
                    : AlertConfirm("warning", vehTitle, vehMessage));

                if (dialogResult) {
                    await saveDraf(_ev, true);
                }
            } else {
                await AlertErrorFromResponse(e?.response?.data || e);
            }
        }
    };
    const saveAndApprove = async (_ev: any, confirmed?: boolean) => {
        if (!validateFields()) {
            return; // Stop execution if validation fails
        }
        setCallingAPI(true);
        const payload = getPayload("approve");

        (payload as any).confirmed = confirmed;
        try {
            const planId = detail?.id && !value?.isDuplicate ? detail?.id : 0;
            const res = await axiosBaseInstance.post(
                `${
                    import.meta.env.VITE_BASE_URL
                }/api/v1/eta/plan/${planId}?profileId=${getUserInfoKey(
                    "profileId"
                )}`,
                payload
            );
            const { status, data } = res;
            setTimeout(() => setCallingAPI(false), 200);
            if (status === 200) {
                AlertSuccess(
                    "สำเร็จ",
                    planId
                        ? "อัปเดตข้อมูลการเดินรถสำเร็จ"
                        : "สร้างแผนการเดินรถสำเร็จ"
                );
                dispatch(setRefreshCount());
                handleClose();
            } else {
                await AlertErrorFromResponse(data);
            }
        } catch (e: any) {
            setTimeout(() => setCallingAPI(false), 200);

            const message = e?.response?.data?.message;
            const result = e?.response?.data?.result || [];
            if (message === "vehicle-validation" && result?.length > 0) {
                const isNotCancelable = result.some((o: any) => !o?.cancelable);
                const vehTitle = t("plan-saving");
                const vehMessage = t(
                    `vehicle-validation.${
                        isNotCancelable
                            ? "veh-not-cancelable"
                            : "veh-cancelable"
                    }`,
                    { keySeparator: "." }
                );

                const dialogResult = await (isNotCancelable
                    ? AlertWarning(vehTitle, vehMessage)
                    : AlertConfirm("warning", vehTitle, vehMessage));

                if (dialogResult) {
                    await saveAndApprove(_ev, true);
                }
            } else {
                await AlertErrorFromResponse(e?.response?.data || e);
            }
        }
    };

    const handleStopSelect = (e: any, i: number) => {
        setStops((prevStops: any) =>
            prevStops.map((stop: any, index: number) =>
                index === i
                    ? {
                          ...stop,
                          zoneMarkerValue: e
                      }
                    : stop
            )
        );
    };

    const decorateDirection = (stopList: any[], points: any[]) => {
        setDirections(null);
        if (advanceETA && points?.length > 1) {
            const directionsService = new google.maps.DirectionsService();

            const waypoints = points.slice(1, -1).map((point: any) => ({
                location: new google.maps.LatLng(point.lat, point.lng),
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
                    if (status === google.maps.DirectionsStatus.OK) {
                        setDirections(result);
                        // Extracting distance and duration
                        let totalDistance = 0;
                        let totalDuration = 0;

                        result?.routes[0].legs.forEach((leg) => {
                            totalDistance += leg?.distance?.value || 0; // distance in meters
                            totalDuration += leg?.duration?.value || 0; // duration in seconds
                        });
                    } else {
                        console.error(`error fetching directions ${result}`);
                        setDirections(null);
                    }
                }
            );

            const firstStop = stopList?.find(
                (o: any) =>
                    (o?.locationDetail?.lat && o?.locationDetail?.lon) ||
                    (o?.zoneMarkerValue?.lat && o?.zoneMarkerValue?.lon)
            );

            if (firstStop)
                map.panTo({
                    lat:
                        firstStop?.locationDetail?.lat ||
                        firstStop?.zoneMarkerValue?.lat,
                    lng:
                        firstStop?.locationDetail?.lon ||
                        firstStop?.zoneMarkerValue?.lon
                });
        } else if (stopList?.length) {
            const firstStop = stopList?.find(
                (o) =>
                    (o?.locationDetail?.lat && o?.locationDetail?.lon) ||
                    (o?.zoneMarkerValue?.lat && o?.zoneMarkerValue?.lon)
            );

            if (firstStop)
                map.panTo({
                    lat:
                        firstStop?.locationDetail?.lat ||
                        firstStop?.zoneMarkerValue?.lat,
                    lng:
                        firstStop?.locationDetail?.lon ||
                        firstStop?.zoneMarkerValue?.lon
                });
        }
    };

    const clearValue = () => {
        setAdvanceETA(false);
        setRoutePlan("");
        setCustomer(null);
        setCustomerFleet(defaultFleet);
        setLicensePlate([]);
        setDetail(null);
        setStops([emptyStop, emptyStop]);
        setAlert1(180);
        setAlert2(120);
        setAlert3(60);
        setDirections(null);
        setMarkers(null);
        setAlertEnabled(false);
        setCannotEdit(false);
        setMinDate(null);
        setIsCanDraft(true);
        setIsPlanEnded(false);
    };

    // const scrollToTop = () => {
    //     if (dialogTopRef.current) {
    //         dialogTopRef.current.scrollIntoView({ behavior: "smooth" });
    //     }
    // };

    // const handleScroll = () => {
    //     if (dialogContentRef.current) {
    //         const { scrollTop } = dialogContentRef.current;
    //         setShowScrollTop(scrollTop > 100); // แสดงปุ่มเมื่อเลื่อนลงมา 100px
    //     }
    // };

    const handleVehicleListChange = (e: any[]) => {
        if (e.length === 0) {
            // If no vehicles are selected, show the full customer list
            setCustomerList([...rawCustomerList]);
        } else {
            // Filter the customer list based on the selected vehicles
            const list = e.map((o: any) => o?.option_id);
            const uniqueCustomer = uniqueArray(list);
            const newCustomerList = rawCustomerList?.filter(
                (o: any) => uniqueCustomer.indexOf(o?.id) > -1
            );
            setCustomerList([...newCustomerList]);
        }
    };

    useEffect(() => {
        handleVehicleListChange(vehList);
    }, [vehList]);

    useEffect(() => {
        const eta: ETASetting | undefined = data?.eta;

        if ((eta && eta?.alert1 && alertEnabled && !alert1) || alert1 === 0) {
            setAlert1(eta!.alert1);
        }
        if ((eta && eta?.alert2 && alertEnabled && !alert2) || alert2 === 0) {
            setAlert2(eta!.alert2);
        }
        if ((eta && eta?.alert3 && alertEnabled && !alert3) || alert3 === 0) {
            setAlert3(eta!.alert3);
        }
    }, [alertEnabled]);

    const onLoad = useCallback(function callback(map: any) {
        setMap(map);
    }, []);

    const onUnmount = useCallback(function callback(_map: any) {
        setMap(null);
    }, []);

    const validateFields = (): boolean => {
        // Assuming routePlan, customer, customerFleet, licensePlate, and stops are required
        if (!routePlan || routePlan.trim() === "") {
            AlertError("เกิดข้อผิดพลาด", "กรุณากรอกแผนการเดินรถ");
            return false;
        }

        // if (!customer) {
        //     AlertError("เกิดข้อผิดพลาด", "กรุณากรอกลูกค้า");
        //     return false;
        // }

        if (alertEnabled) {
            if (stops?.length) {
                const startTime = dayjs(
                    stops[0]?.dateTime?.start?.toString()?.replace("Z", "")
                );
                const now = dayjs();
                const diffInHours = startTime.diff(now, "hour");
                const isLessThanOneHour = diffInHours < 1;
                if (isLessThanOneHour) {
                    if (alert1 > 60) {
                        AlertError(
                            "เกิดข้อผิดพลาด",
                            "แจ้งเตือนครั้งที่ 1 ต้องไม่มากกว่า เวลาเข้าจุดแรก"
                        );
                        return false;
                    }
                }

                if (alert2 > alert1) {
                    AlertError(
                        "เกิดข้อผิดพลาด",
                        "แจ้งเตือนครั้งที่ 2 จะต้องน้อยกว่า แจ้งเตือนครั้งที่ 1"
                    );
                    return false;
                } else if (alert3 > alert2) {
                    AlertError(
                        "เกิดข้อผิดพลาด",
                        "แจ้งเตือนครั้งที่ 3 จะต้องน้อยกว่า แจ้งเตือนครั้งที่ 2"
                    );
                    return false;
                }
            }
        }

        if (!customerFleet) {
            AlertError("เกิดข้อผิดพลาด", "กรุณากรอกกลุ่มยานยนต์");
            return false;
        }

        if (!licensePlate || licensePlate.length === 0) {
            AlertError("เกิดข้อผิดพลาด", "กรุณากรอกทะเบียน");
            return false;
        }

        // Validate stops

        if (stops.length < 2) {
            AlertError("เกิดข้อผิดพลาด", "กรุณาระบุจุดจอดอย่างน้อย 2 จุด");
        }

        for (let i = 0; i < stops.length; i++) {
            const stop = stops[i];
            if (!stop.zoneMarkerValue) {
                AlertError(
                    "เกิดข้อผิดพลาด",
                    `กรุณากรอกโซนมาร์คเกอร์ ของจุดจอด ที่ ${i + 1}.`
                );
                return false;
            }
            if (
                !stop.dateTime.start || i + 1 !== stops?.length
                    ? !stop.dateTime.end
                    : false
            ) {
                AlertError(
                    "เกิดข้อผิดพลาด",
                    `กรุณากรอกวันที่ ของจุดจอด ที่ ${i + 1}.`
                );
                return false;
            }

            const testTime = dayjs(
                stop?.dateTime?.start?.toString()?.replace("Z", "")
            ).isAfter(dayjs(stop?.dateTime?.end?.toString()?.replace("Z", "")));

            if (stop?.dateTime?.start && stop?.dateTime?.end && testTime) {
                AlertError(
                    "เกิดข้อผิดพลาด",
                    `จุดจอดที่ ${i + 1} เวลาเข้า ต้องน้อยกว่า เวลาออก.`
                );
                return false;
            }
        }

        return true;
    };

    useLayoutEffect(() => {
        const points = stops
            .filter(
                (o: any) =>
                    (o?.locationDetail?.lat && o?.locationDetail?.lon) ||
                    (o?.zoneMarkerValue?.lat && o?.zoneMarkerValue?.lon)
            )
            .map((o: any) => ({
                lat: o?.locationDetail?.lat || o?.zoneMarkerValue?.lat,
                lng: o?.locationDetail?.lon || o?.zoneMarkerValue?.lon
            }));

        setMarkers(stops);
        if (points.length > 1) {
            decorateDirection(stops, points);
        }
        if (stopsEndRef.current) {
            setTimeout(() => {
                stopsEndRef.current?.scrollIntoView({ behavior: "smooth" });
            }, 0);
        }
    }, [stops]);

    useEffect(() => {
        const today = dayjs().add(1, "hour");
        setMinDate(today.format("DD/MM/YYYY HH:mm:ss"));

        getCustomerList();
        getZoneMarker("0");
        return () => {
            clearValue();
        };
    }, []);

    useEffect(() => {
        if (value && open) {
            loadDetail(value);
        } else {
            clearValue();
        }

        if (!open) {
            clearValue();
        }
    }, [value, open]);

    useEffect(() => {
        if (detail?.vehicles?.length && licensePlateList?.length) {
            const rawVeh = detail?.vehicles?.map((o: any) => o?.vehId);
            const vehList: any = licensePlateList.filter(
                (o) => rawVeh.indexOf(o?.id) > -1
            );
            setLicensePlate(vehList);
        }
    }, [detail, licensePlateList]);

    useEffect(() => {
        if (!customerFleet && detail?.fleet?.id && fleetList?.length) {
            const obj = fleetList.find((o) => o?.id === detail?.fleet?.id);
            setCustomerFleet(obj);
            setCntVehDDL((preVal) => preVal + 1);
        }
    }, [detail, fleetList]);

    return (
        <>
            <Dialog
                PaperProps={{
                    sx: {
                        maxHeight: "85vh"
                    }
                }}
                open={open}
                onClose={handleClose}
                maxWidth="xl"
                fullWidth
            >
                <DialogTitle>
                    ตั้งค่าการเดินรถ
                    <IconButton
                        aria-label="close"
                        onClick={handleClose}
                        sx={{
                            position: "absolute",
                            right: 8,
                            top: 8,
                            color: (theme) => theme.palette.grey[500]
                        }}
                    >
                        <Close />
                    </IconButton>
                </DialogTitle>
                <DialogContent ref={dialogContentRef}>
                    <Box
                        display={"flex"}
                        position="sticky"
                        top={0}
                        zIndex={1000}
                        bgcolor="white"
                    >
                        <Box
                            display="flex"
                            alignItems="center"
                            marginBottom={2}
                        >
                            <Switch
                                disabled={cannotEdit}
                                checked={advanceETA}
                                onChange={(e) => {
                                    e.preventDefault();
                                    setAdvanceETA(!advanceETA);
                                    setAlertEnabled(!advanceETA);
                                }}
                            />
                            <Typography>ตัวเลือกแอดวานซ์</Typography>
                        </Box>
                        {advanceETA && (
                            <Box
                                display="flex"
                                alignItems="center"
                                marginBottom={2}
                            >
                                <Switch
                                    disabled={cannotEdit}
                                    name="alertEnabled"
                                    checked={alertEnabled}
                                    onChange={(e) => {
                                        e.preventDefault();
                                        setAlertEnabled(!alertEnabled);
                                    }}
                                />
                                <Typography>
                                    แจ้งเตือนก่อนถึงเวลาเข้า
                                </Typography>
                            </Box>
                        )}
                    </Box>
                    <Box marginBottom={2}>
                        {isLoaded ? (
                            <GoogleMap
                                onLoad={onLoad}
                                onUnmount={onUnmount}
                                center={center}
                                zoom={zoom}
                                mapContainerStyle={{
                                    width: "100%",
                                    height: "calc(35vh)"
                                }}
                                options={{
                                    mapTypeControl: true,
                                    fullscreenControl: true,
                                    zoomControl: true,
                                    streetViewControl: true
                                }}
                            >
                                {directions && (
                                    <DirectionsRenderer
                                        directions={directions}
                                        options={{ suppressMarkers: true }}
                                    />
                                )}
                                {markers?.length
                                    ? markers?.map(
                                          (stop: any, index: number) => {
                                              return (
                                                  <Marker
                                                      key={index}
                                                      position={{
                                                          lat:
                                                              stop
                                                                  ?.locationDetail
                                                                  ?.lat ||
                                                              stop
                                                                  ?.zoneMarkerValue
                                                                  ?.lat,
                                                          lng:
                                                              stop
                                                                  ?.locationDetail
                                                                  ?.lon ||
                                                              stop
                                                                  ?.zoneMarkerValue
                                                                  ?.lon
                                                      }}
                                                      title={
                                                          (
                                                              stop?.order ||
                                                              index + 1
                                                          )?.toString() ?? ""
                                                      }
                                                      label={
                                                          (
                                                              stop?.order ||
                                                              index + 1
                                                          )?.toString()
                                                              ? {
                                                                    text: `${
                                                                        stop?.order ||
                                                                        index +
                                                                            1
                                                                    }`,
                                                                    color: "white"
                                                                }
                                                              : ""
                                                      }
                                                  />
                                              );
                                          }
                                      )
                                    : null}
                            </GoogleMap>
                        ) : null}
                    </Box>
                    <Grid container spacing={2}>
                        <Grid item xs={6}>
                            <Label
                                text={"แผนการเดินทาง"}
                                required={true}
                            ></Label>
                            <TextField
                                disabled={cannotEdit}
                                error={!routePlan}
                                required={true}
                                margin="none"
                                fullWidth
                                autoFocus
                                value={routePlan}
                                onChange={(event) => {
                                    event?.preventDefault();
                                    setRoutePlan(event.target.value);
                                }}
                                InputProps={{
                                    style: {
                                        borderRadius: "8px"
                                    },
                                    inputProps: {
                                        style: {
                                            borderRadius: "14px",
                                            paddingTop: "11.5px",
                                            paddingBottom: "11.5px"
                                        }
                                    }
                                }}
                            />
                        </Grid>
                        <Grid item xs={6}>
                            {callingCustomer ? (
                                <Box sx={{ minWidth: 200 }}>
                                    <Label
                                        text={t("customer")}
                                        required={true}
                                    ></Label>
                                    <Skeleton
                                        animation={"wave"}
                                        variant="rounded"
                                        sx={{ minWidth: "100%" }}
                                        height={40}
                                    />
                                </Box>
                            ) : (
                                <>
                                    <Label
                                        text={t("customer")}
                                        required={false}
                                    ></Label>
                                    <AutoCompleteSingle
                                        disabled={cannotEdit}
                                        option={customerList}
                                        value={customer}
                                        onChange={(e) => {
                                            setCustomer(e);
                                            setCntVehDDL(
                                                (preVal) => preVal + 1
                                            );
                                        }}
                                        onClear={() => {
                                            setCustomerList(rawCustomerList);
                                        }}
                                    />
                                </>
                            )}
                        </Grid>
                        <Grid item xs={6}>
                            <FleetDDL
                                disabled={cannotEdit}
                                required={true}
                                value={customerFleet}
                                minWidth={"fit-content"}
                                defaultValue={defaultFleet?.id}
                                onChange={(val) => {
                                    setCustomerFleet(val);
                                    if (val?.id > -1) {
                                        getZoneMarker(val?.id);
                                    }
                                    setCntVehDDL((preVal) => preVal + 1);
                                    setLicensePlate([]);
                                    const clearStop = stops.map((o: any) => ({
                                        ...o,
                                        zoneMarkerValue: null
                                    }));
                                    setStops(clearStop);
                                }}
                                onListChange={(val) => {
                                    setFleetList(val);
                                    setLicensePlate([]);
                                    const clearStop = stops.map((o: any) => ({
                                        ...o,
                                        zoneMarkerValue: null
                                    }));
                                    setStops(clearStop);
                                }}
                                onClear={() => {
                                    setLicensePlate([]);
                                    const clearStop = stops.map((o: any) => ({
                                        ...o,
                                        zoneMarkerValue: null
                                    }));
                                    setStops(clearStop);
                                }}
                            />
                        </Grid>
                        <Grid item xs={6}>
                            <VehicleDDL
                                disabled={cannotEdit}
                                required={true}
                                customer={customer?.id}
                                fleet={customerFleet?.id}
                                cntFilter={cntVehDDL}
                                value={licensePlate}
                                onChange={function (val): void {
                                    setLicensePlate(val);
                                }}
                                onListChange={(val) => {
                                    setLicensePlateList(val);
                                    setVehList(val);
                                }}
                                onClearValues={function (): void {
                                    setLicensePlate([]);
                                }}
                            />
                        </Grid>

                        <Grid
                            item
                            xs={4}
                            sx={{ display: !alertEnabled ? "none" : "" }}
                        >
                            <Label text={"แจ้งเตือน ครั้งที่ 1"}></Label>
                            <TextField
                                disabled={!alertEnabled || cannotEdit}
                                margin="none"
                                fullWidth
                                value={alert1}
                                type="number"
                                onChange={(event) => {
                                    const value = Math.abs(
                                        +event.target.value || 0
                                    );
                                    setAlert1(value > 300 ? 300 : value);
                                }}
                                InputProps={{
                                    style: {
                                        borderRadius: "8px"
                                    },
                                    inputProps: {
                                        min: 0,
                                        max: 300,
                                        style: {
                                            borderRadius: "14px",
                                            paddingTop: "11.5px",
                                            paddingBottom: "11.5px"
                                        }
                                    },
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            ( นาที )
                                        </InputAdornment>
                                    )
                                }}
                            />
                        </Grid>
                        <Grid
                            item
                            xs={4}
                            sx={{ display: !alertEnabled ? "none" : "" }}
                        >
                            <Label text={"แจ้งเตือน ครั้งที่ 2"}></Label>
                            <TextField
                                margin="none"
                                fullWidth
                                value={alert2}
                                type="number"
                                disabled={!alertEnabled || cannotEdit}
                                onChange={(event) => {
                                    const value = Math.abs(
                                        +event.target.value || 0
                                    );
                                    setAlert2(value > 300 ? 300 : value);
                                }}
                                InputProps={{
                                    style: {
                                        borderRadius: "8px"
                                    },
                                    inputProps: {
                                        min: 0,
                                        max: 300,
                                        style: {
                                            borderRadius: "14px",
                                            paddingTop: "11.5px",
                                            paddingBottom: "11.5px"
                                        }
                                    },
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            ( นาที )
                                        </InputAdornment>
                                    )
                                }}
                            />
                        </Grid>
                        <Grid
                            item
                            xs={4}
                            sx={{ display: !alertEnabled ? "none" : "" }}
                        >
                            <Label text={"แจ้งเตือน ครั้งที่ 3"}></Label>
                            <TextField
                                margin="none"
                                fullWidth
                                value={alert3}
                                type="number"
                                disabled={!alertEnabled || cannotEdit}
                                onChange={(event) => {
                                    const value = Math.abs(
                                        +event.target.value || 0
                                    );
                                    setAlert3(value > 300 ? 300 : value);
                                }}
                                InputProps={{
                                    style: {
                                        borderRadius: "8px"
                                    },
                                    inputProps: {
                                        min: 0,
                                        max: 300,
                                        style: {
                                            borderRadius: "14px",
                                            paddingTop: "11.5px",
                                            paddingBottom: "11.5px"
                                        }
                                    },
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            ( นาที )
                                        </InputAdornment>
                                    )
                                }}
                            />
                        </Grid>

                        {stops?.map((o: any, i: number) => {
                            const todayOneHour = dayjs().add(1, "hour");
                            const formatMinDate = todayOneHour;
                            return (
                                <React.Fragment key={"zone-marker-" + i}>
                                    <Grid item md={3} lg={3} xl={2}>
                                        <Label
                                            text={`โซน (${i + 1})`}
                                            required={true}
                                        ></Label>
                                        {!isLoadingZoneMarker ? (
                                            isPlanEnded && o?.locationDetail ? (
                                                <TextField
                                                    key={`detail-fixed-text-${o?.locationDetail?.id}`}
                                                    disabled={true}
                                                    margin="none"
                                                    fullWidth
                                                    value={
                                                        o?.locationDetail?.desc
                                                    }
                                                    InputProps={{
                                                        style: {
                                                            borderRadius: "8px"
                                                        },
                                                        inputProps: {
                                                            min: 0,
                                                            style: {
                                                                borderRadius:
                                                                    "14px",
                                                                paddingTop:
                                                                    "11.5px",
                                                                paddingBottom:
                                                                    "11.5px"
                                                            }
                                                        }
                                                    }}
                                                    sx={{
                                                        "input::-webkit-outer-spin-button, input::-webkit-inner-spin-button":
                                                            {
                                                                WebkitAppearance:
                                                                    "none",
                                                                margin: 0
                                                            },
                                                        "input[type=number]": {
                                                            MozAppearance:
                                                                "textfield"
                                                        }
                                                    }}
                                                />
                                            ) : (
                                                <AutoCompleteSingle
                                                    keyCompare="locationId"
                                                    disabled={cannotEdit}
                                                    error={!o?.zoneMarkerValue}
                                                    option={
                                                        i === 0
                                                            ? zoneMarkerList?.filter(
                                                                  (o: any) =>
                                                                      o?.subType ===
                                                                      "dc"
                                                              )
                                                            : zoneMarkerList
                                                    }
                                                    value={o.zoneMarkerValue}
                                                    onChange={(e) =>
                                                        handleStopSelect(e, i)
                                                    }
                                                />
                                            )
                                        ) : (
                                            <Box sx={{ minWidth: 200 }}>
                                                <Skeleton
                                                    animation={"wave"}
                                                    variant="rounded"
                                                    sx={{ minWidth: "100%" }}
                                                    height={40}
                                                />
                                            </Box>
                                        )}
                                    </Grid>
                                    <Grid
                                        item
                                        md={8}
                                        lg={9}
                                        xl={10}
                                        sx={{
                                            display: "flex",
                                            flexDirection: "row",
                                            gap: "10px"
                                        }}
                                    >
                                        <Grid>
                                            <Label
                                                text={"เวลาเข้า"}
                                                sx={{
                                                    paddingBottom: 0,
                                                    marginBottom: -1
                                                }}
                                            ></Label>

                                            <LocalizationProvider
                                                dateAdapter={AdapterDayjs}
                                            >
                                                <DemoContainer
                                                    components={["DatePicker"]}
                                                >
                                                    <DatePicker
                                                        label={""}
                                                        disabled={cannotEdit}
                                                        value={
                                                            o?.dateTime?.start
                                                        }
                                                        minDate={
                                                            i === 0
                                                                ? minDate ||
                                                                  formatMinDate
                                                                : stops[i - 1]
                                                                      ?.dateTime
                                                                      ?.end
                                                        }
                                                        slotProps={{
                                                            textField: {
                                                                error: !o
                                                                    ?.dateTime
                                                                    ?.start,
                                                                inputProps: {
                                                                    placeholder:
                                                                        "เวลาเข้า"
                                                                }
                                                            }
                                                        }}
                                                        onChange={(val) => {
                                                            handleStartDateTimeChange(
                                                                i,
                                                                val
                                                            );
                                                        }}
                                                        format="DD/MM/YYYY HH:mm"
                                                        className="w-full"
                                                        sx={{
                                                            "& .MuiInputBase-root":
                                                                {
                                                                    height: "46px",
                                                                    overflow:
                                                                        "hidden",
                                                                    borderRadius:
                                                                        "10px"
                                                                },
                                                            "& .MuiOutlinedInput-input":
                                                                {
                                                                    height: "46px"
                                                                }
                                                        }}
                                                    />
                                                </DemoContainer>
                                            </LocalizationProvider>
                                        </Grid>
                                        <Grid>
                                            <Label
                                                text={"เวลาออก"}
                                                sx={{
                                                    paddingBottom: 0,
                                                    marginBottom: -1
                                                }}
                                            ></Label>

                                            <LocalizationProvider
                                                dateAdapter={AdapterDayjs}
                                            >
                                                <DemoContainer
                                                    components={["DatePicker"]}
                                                >
                                                    <DatePicker
                                                        label={""}
                                                        disabled={cannotEdit}
                                                        value={o?.dateTime?.end}
                                                        minDate={
                                                            i === 0
                                                                ? minDate ||
                                                                  formatMinDate
                                                                : stops[i - 1]
                                                                      ?.dateTime
                                                                      ?.end
                                                        }
                                                        slotProps={{
                                                            textField: {
                                                                error:
                                                                    i + 1 !==
                                                                    stops?.length
                                                                        ? !o
                                                                              ?.dateTime
                                                                              ?.end
                                                                        : false,
                                                                inputProps: {
                                                                    placeholder:
                                                                        "เวลาออก"
                                                                }
                                                            }
                                                        }}
                                                        onChange={(val) => {
                                                            handleEndDateTimeChange(
                                                                i,
                                                                val
                                                            );
                                                        }}
                                                        format="DD/MM/YYYY HH:mm"
                                                        className="w-full"
                                                        sx={{
                                                            "& .MuiInputBase-root":
                                                                {
                                                                    height: "46px",
                                                                    overflow:
                                                                        "hidden",
                                                                    borderRadius:
                                                                        "10px"
                                                                },
                                                            "& .MuiOutlinedInput-input":
                                                                {
                                                                    height: "46px"
                                                                }
                                                        }}
                                                    />
                                                </DemoContainer>
                                            </LocalizationProvider>
                                        </Grid>
                                        <Grid
                                            item
                                            xs={3.5}
                                            md={2.5}
                                            lg={2.5}
                                            xl={2.5}
                                        >
                                            {i > 0 && (
                                                <>
                                                    <Label text="ระยะทาง (ก.ม.)" />
                                                    <TextField
                                                        disabled={
                                                            advanceETA ||
                                                            cannotEdit
                                                        }
                                                        margin="none"
                                                        fullWidth
                                                        value={
                                                            advanceETA
                                                                ? directions
                                                                      ?.routes?.[0]
                                                                      .legs[
                                                                      i - 1
                                                                  ]?.distance
                                                                      ?.value /
                                                                  1000
                                                                : o.distance
                                                        }
                                                        type="number"
                                                        onChange={(event) => {
                                                            const value =
                                                                Math.abs(
                                                                    +event
                                                                        .target
                                                                        .value ||
                                                                        0
                                                                );
                                                            handleDistanceChange(
                                                                i,
                                                                value
                                                            );
                                                        }}
                                                        InputProps={{
                                                            style: {
                                                                borderRadius:
                                                                    "8px" // Apply borderRadius directly
                                                            },
                                                            inputProps: {
                                                                min: 0,
                                                                style: {
                                                                    borderRadius:
                                                                        "14px",
                                                                    paddingTop:
                                                                        "11.5px",
                                                                    paddingBottom:
                                                                        "11.5px"
                                                                }
                                                            }
                                                        }}
                                                        sx={{
                                                            "input::-webkit-outer-spin-button, input::-webkit-inner-spin-button":
                                                                {
                                                                    WebkitAppearance:
                                                                        "none",
                                                                    margin: 0
                                                                },
                                                            "input[type=number]":
                                                                {
                                                                    MozAppearance:
                                                                        "textfield"
                                                                }
                                                        }}
                                                    />
                                                </>
                                            )}
                                        </Grid>
                                        <Grid item xs={3} md={2} lg={2} xl={2}>
                                            {i > 0 && (
                                                <>
                                                    <Label text="ระยะเวลา" />
                                                    <TextField
                                                        margin="none"
                                                        fullWidth
                                                        value={
                                                            advanceETA
                                                                ? secondsToHms(
                                                                      directions
                                                                          ?.routes?.[0]
                                                                          .legs[
                                                                          i - 1
                                                                      ]
                                                                          ?.duration
                                                                          ?.value
                                                                  )
                                                                : o.duration
                                                        }
                                                        type="text"
                                                        disabled={true}
                                                        InputProps={{
                                                            style: {
                                                                borderRadius:
                                                                    "8px" // Apply borderRadius directly
                                                            },
                                                            inputProps: {
                                                                style: {
                                                                    borderRadius:
                                                                        "14px",
                                                                    paddingTop:
                                                                        "11.5px",
                                                                    paddingBottom:
                                                                        "11.5px"
                                                                }
                                                            }
                                                        }}
                                                        sx={{
                                                            "input::-webkit-outer-spin-button, input::-webkit-inner-spin-button":
                                                                {
                                                                    WebkitAppearance:
                                                                        "none",
                                                                    margin: 0
                                                                },
                                                            "input[type=number]":
                                                                {
                                                                    MozAppearance:
                                                                        "textfield"
                                                                }
                                                        }}
                                                    />
                                                </>
                                            )}
                                        </Grid>
                                        <Grid
                                            item
                                            xs={2}
                                            md={2}
                                            lg={1}
                                            xl={1}
                                            sx={{
                                                textAlign: "center",
                                                marginTop: "20px"
                                            }}
                                        >
                                            {i !== 0 && (
                                                <IconButton
                                                    disabled={cannotEdit}
                                                    onClick={() =>
                                                        removeElementAtIndex(i)
                                                    }
                                                    aria-label="edit"
                                                    style={{
                                                        backgroundColor:
                                                            "#98A2B3",
                                                        color: "white"
                                                    }}
                                                >
                                                    <Delete />
                                                </IconButton>
                                            )}
                                        </Grid>
                                    </Grid>
                                </React.Fragment>
                            );
                        })}
                        <div ref={stopsEndRef} />
                    </Grid>
                </DialogContent>
                <DialogActions sx={{ padding: "16px" }}>
                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: "row",
                            justifyContent: "space-between",
                            width: "100%"
                        }}
                    >
                        <Box>
                            <Button
                                sx={{ display: "none" }}
                                startIcon={<Cancel />}
                                onClick={handleClose}
                                variant="outlined"
                                color="primary"
                            >
                                ยกเลิก
                            </Button>
                        </Box>
                        <Box>
                            <Button
                                sx={{ display: cannotEdit ? "none" : "" }}
                                startIcon={<Add />}
                                variant="outlined"
                                color="primary"
                                onClick={addNewZone}
                            >
                                เพิ่มจุดจอด
                            </Button>
                        </Box>
                        <Box sx={{ display: "flex", gap: "8px" }}>
                            <Button
                                sx={{
                                    display:
                                        cannotEdit || !isCanDraft ? "none" : ""
                                }}
                                startIcon={<Save />}
                                color="primary"
                                variant="contained"
                                onClick={saveDraf}
                            >
                                บันทึกฉบับร่าง
                            </Button>
                            <Button
                                sx={{ display: cannotEdit ? "none" : "" }}
                                startIcon={<Sync />}
                                color="primary"
                                variant="contained"
                                onClick={saveAndApprove}
                            >
                                บันทึกและใช้งาน
                            </Button>
                        </Box>
                    </Box>
                </DialogActions>
            </Dialog>
            <LoadingDialog open={callingAPI} />
        </>
    );
};

export default MapDialog;

