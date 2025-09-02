/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Star } from "@mui/icons-material";
import {
    Box,
    Checkbox,
    Divider,
    IconButton,
    List,
    ListItem,
    ListItemAvatar,
    ListItemText,
    TablePagination
} from "@mui/material";
import {
    DirectionsRenderer,
    GoogleMap,
    Marker,
    Polyline,
    useLoadScript
} from "@react-google-maps/api";
import axios from "axios";
import LoadingDialog from "components/components/loading-dialog/LoadingDialog";
import React, { useMemo } from "react";
import { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { AlertError } from "shared/services/alertService";
import { axiosBaseInstance } from "shared/services/axiosService";
import { getLang, getUserInfoKey } from "shared/util/localstorageUtil";
import { menuSelector } from "store/slices/menuSlice";

import car6 from "assets/icons/Car-type-6.png";
import dayjs from "dayjs";
import MapLoading from "pages/TrackingPage/MapComponent/MapLoading";
import ToggleTraffic from "pages/TrackingPage/MapComponent/ToggleTraffic";

type ETAListMapNewProps = {
    cntRefresh: number;
};

const ETAListMapNew = ({ cntRefresh }: ETAListMapNewProps) => {
    const initSelectList: any[] = [
        {
            color: "#FF0000",
            obj: null,
            markers: null,
            directions: null,
            historyObj: null
        },
        {
            color: "#FFA500",
            obj: null,
            markers: null,
            directions: null,
            historyObj: null
        },
        {
            color: "#008000",
            obj: null,
            markers: null,
            directions: null,
            historyObj: null
        },
        {
            color: "#0000FF",
            obj: null,
            markers: null,
            directions: null,
            historyObj: null
        },
        {
            color: "#FFC0CB",
            obj: null,
            markers: null,
            directions: null,
            historyObj: null
        }
    ];

    const { filter, cnt } = useSelector(menuSelector);
    const { isLoaded } = useLoadScript({
        id: "google-map-script",
        googleMapsApiKey: import.meta.env.VITE_GOOGLEMAP_API
    });

    const [empPosition, setEmpPosition] = useState<number>(-1);
    const [page, setPage] = useState(0);
    const [zoom, setZoom] = useState(15);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [cntTotal, setCntTotal] = useState(0);

    const [list, setList] = useState<any[]>([]);
    const [callingAPI, setCallingAPI] = useState(false);
    const [isFetchMarker, setIsFetchMarker] = useState(false);
    const [map, setMap] = useState<any>(null);

    const [selectList, setSelectList] = useState(initSelectList);
    const [rerenderKey, setRerenderKey] = useState(0);

    const [center] = useState<any>({
        lat: 13.736717,
        lng: 100.523186
    });

    // Define the debounce timer type
    let debounceTimer: ReturnType<typeof setTimeout> | null = null;

    // Debounce function with TypeScript annotations
    const debounce = (callback: () => void, time: number) => {
        if (debounceTimer !== null) clearTimeout(debounceTimer);
        debounceTimer = setTimeout(callback, time);
    };

    const getDataTable = useCallback(
        async (filter?: any) => {
            try {
                const CancelToken = axios.CancelToken;
                const source = CancelToken.source();
                setCallingAPI(true);
                let url = `${
                    import.meta.env.VITE_BASE_URL
                }/api/v1/eta/activities/timeline?profileId=${getUserInfoKey(
                    "profileId"
                )}&page=${page}&size=${rowsPerPage}`;

                if (filter?.start) {
                    url = `${url}&start=${filter.start.format(
                        "YYYY-MM-DDTHH:mm:ss.000"
                    )}Z`;
                }
                if (filter?.end) {
                    url = `${url}&end=${filter.end.format(
                        "YYYY-MM-DDTHH:mm:ss.000"
                    )}Z`;
                }
                if (filter?.fleetId) {
                    url = `${url}&fleetId=${filter?.fleetId}`;
                }
                if (filter?.customerId) {
                    url = `${url}&customerId=${filter?.customerId}`;
                }
                if (filter?.desc) {
                    url = `${url}&desc=${filter?.desc}`;
                }
                if (filter?.vehObj?.length) {
                    const idList = filter?.vehObj?.map((o: any) => o?.id);
                    let stringC = "";
                    idList.forEach((e: any) => {
                        stringC = stringC + `&vehicleId=${e}`;
                    });
                    url = `${url}${stringC}`;
                }

                const res = await axiosBaseInstance.get(url, {
                    cancelToken: source.token
                });
                const { status, data } = res;

                if (status === 200) {
                    const raw = data?.result?.map((o: any) => ({
                        ...o,
                        checked: false
                    }));
                    setCntTotal(data?.total);
                    setList(raw);
                } else {
                    setCntTotal(0);
                    AlertError("เกิดข้อผิดพลาด", data?.message);
                }
                setTimeout(() => setCallingAPI(false), 300);
            } catch (e: any) {
                setCntTotal(0);
                setTimeout(() => setCallingAPI(false), 300);
                AlertError("เกิดข้อผิดพลาด", JSON.stringify(e));
            }
        },
        [page, rowsPerPage]
    );

    const handleCheckChange = (i: number, checked: boolean) => {
        const objCheck = list[i];
        const updatedSelectList = [...selectList];

        const selectObjIndex = updatedSelectList.findIndex(
            (o) =>
                o?.obj?.etaPlanId === objCheck?.etaPlanId &&
                o?.obj?.vehCurLat === objCheck?.vehCurLat &&
                o?.obj?.vehCurLon === objCheck?.vehCurLon
        );

        if (selectObjIndex > -1) {
            updatedSelectList[selectObjIndex] = {
                ...updatedSelectList[selectObjIndex],
                obj: null,
                markers: null,
                directions: null,
                historyObj: null
            };
        } else {
            const emptyPosition = selectList.findIndex((o) => o?.obj === null);
            selectList[emptyPosition].obj = objCheck;
            setEmpPosition(emptyPosition);
            callHistory(selectList, checked ? objCheck : null);
        }

        setSelectList(updatedSelectList);
    };

    const callHistory = async (detailList: any[], objCheck: any) => {
        let raw = [];
        const checkedList = detailList?.filter((o: any) => o?.obj !== null);
        if (checkedList?.length === 0) {
            // clear all marker and direction
            return;
        }
        setIsFetchMarker(true);

        try {
            const today = dayjs();
            raw = checkedList
                ?.map((o) => o?.obj)
                ?.map((o: any) => {
                    const end = dayjs(
                        o?.endPlanDate?.toString()?.replace("Z", "")
                    );
                    const isTodayMoreThanEndPlan = today.isAfter(end);
                    return {
                        ...o,
                        isPlanEnd: isTodayMoreThanEndPlan
                    };
                });

            const end = dayjs(
                objCheck?.endPlanDate?.toString()?.replace("Z", "")
            );
            const isEndPlan = today.isAfter(end);

            let result: any[] = [];
            const payload = raw.map((o: any) => ({
                vehId: o?.vehId,
                planId: o?.etaPlanId
            }));
            const res = await axiosBaseInstance.post(
                `/api/v1/eta/activities/route?profileId=${getUserInfoKey(
                    "profileId"
                )}&lan=${getLang()}`,
                payload
            );
            const { status, data } = res;

            if (status === 200) {
                result = data?.success?.result?.map((obj: any) => {
                    obj.route = obj?.route
                        ?.filter((o: any) => o?.lat && o?.lon)
                        ?.map((r: any) => ({
                            ...r,
                            lng: r?.lon
                        }));
                    return obj;
                });
            }

            const indexObj = detailList?.findIndex(
                (o: any) =>
                    o?.obj?.etaPlanId === objCheck?.etaPlanId &&
                    o?.obj?.vehId === objCheck?.vehId
            );
            const historyVeh = result?.find(
                (e: any) =>
                    e?.vehId === objCheck?.vehId &&
                    e?.planId === objCheck?.etaPlanId
            );

            const marker = objCheck?.timeline?.filter(
                (o: any) => o?.type === "veh"
            );

            const firstStop = objCheck?.timeline?.find(
                (o: any) =>
                    o?.type === "veh" && o?.locationLat && o?.locationLon
            );

            if (indexObj > -1 && historyVeh?.route?.length && isEndPlan) {
                selectList[indexObj] = {
                    ...selectList[indexObj],
                    markers: marker,
                    directions: null,
                    historyObj: historyVeh?.route
                };
                setSelectList(selectList);
                const firstStops = objCheck?.timeline[0];
                panMapto(firstStops?.locationLat, firstStops?.locationLon);
            } else if (
                indexObj > -1 &&
                (historyVeh?.route?.length === 0 || !isEndPlan)
            ) {
                const isAdvance = objCheck?.type === "adv";
                if (isAdvance) {
                    const points = objCheck?.timeline?.filter(
                        (o: any) =>
                            o?.type === "veh" &&
                            o?.locationLat &&
                            o?.locationLon
                    );
                    if (points?.length > 1) {
                        const directionsService =
                            new google.maps.DirectionsService();
                        const waypoints = points
                            .slice(1, -1)
                            .map((point: any) => ({
                                location: new google.maps.LatLng(
                                    point.locationLat,
                                    point.locationLon
                                ),
                                stopover: true
                            }));

                        directionsService.route(
                            {
                                origin: new google.maps.LatLng(
                                    points[0].locationLat,
                                    points[0].locationLon
                                ),
                                destination: new google.maps.LatLng(
                                    points[points.length - 1].locationLat,
                                    points[points.length - 1].locationLon
                                ),
                                waypoints: waypoints,
                                travelMode: google.maps.TravelMode.DRIVING
                            },
                            (result, status) => {
                                if (
                                    status === google.maps.DirectionsStatus.OK
                                ) {
                                    selectList[indexObj] = {
                                        ...selectList[indexObj],
                                        markers: marker,
                                        directions: result,
                                        historyObj: null
                                    };
                                    setSelectList(selectList);
                                    panMapto(
                                        firstStop?.locationLat,
                                        firstStop?.locationLon
                                    );
                                } else {
                                    console.error(
                                        `error fetching directions ${result}`
                                    );
                                    selectList[indexObj] = {
                                        ...selectList[indexObj],
                                        markers: marker,
                                        directions: null,
                                        historyObj: null
                                    };
                                    setSelectList(selectList);
                                    panMapto(
                                        firstStop?.locationLat,
                                        firstStop?.locationLon
                                    );
                                }
                            }
                        );
                    } else {
                        selectList[indexObj] = {
                            ...selectList[indexObj],
                            markers: marker,
                            directions: null,
                            historyObj: null
                        };
                        setSelectList(selectList);
                        panMapto(
                            firstStop?.locationLat,
                            firstStop?.locationLon
                        );
                    }
                } else {
                    selectList[indexObj] = {
                        ...selectList[indexObj],
                        markers: marker,
                        directions: null,
                        historyObj: null
                    };
                    setSelectList(selectList);
                    panMapto(firstStop?.locationLat, firstStop?.locationLon);
                }
            }

            setTimeout(() => setIsFetchMarker(false), 300);
        } catch (e: any) {
            setTimeout(() => setIsFetchMarker(false), 300);
        }
    };

    const panMapto = (lat: number, lon: number) => {
        if (map) {
            map.panTo({ lat: lat, lng: lon });
        }
    };

    const handleChangePage = useCallback(
        (
            event: React.MouseEvent<HTMLButtonElement> | null,
            newPage: number
        ) => {
            event?.preventDefault();
            setPage(newPage); // This will trigger the useEffect to fetch data
        },
        []
    );

    const handleChangeRowsPerPage = useCallback(
        (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
            event?.preventDefault();
            setRowsPerPage(parseInt(event.target.value, 10)); // This will trigger the useEffect to fetch data
            setPage(0); // Reset the page to 0 when changing rows per page
        },
        []
    );

    const getColor = (e: any, isDebug = false) => {
        const obj = selectList?.find(
            (o) =>
                o?.obj?.etaPlanId === e?.etaPlanId && o?.obj?.vehId === e?.vehId
        );

        if (isDebug) {
            console.log("e ", e);
            console.log("obj ", obj);
        }

        return obj?.color || "";
    };

    const customMarkerSVG = (e: any, isDebug = false) => {
        const color = e?.color || getColor(e, isDebug);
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

    const getCheck = (o: any) => {
        return (
            selectList?.findIndex(
                (e) =>
                    e?.obj?.etaPlanId === o?.etaPlanId &&
                    e?.obj?.vehId === o?.vehId
            ) > -1
        );
    };

    const onLoad = useCallback((map: any) => {
        setMap(map);
    }, []);

    const onUnmount = useCallback(() => {
        setMap(null);
    }, []);

    useEffect(() => {
        setSelectList(initSelectList);

        setMap(null);
        setRerenderKey(0);

        return () => {
            setSelectList(initSelectList);

            setMap(null);
            setRerenderKey(0);
        };
    }, []);

    const getMarkerList = useMemo(() => {
        let rawList = selectList?.filter((o: any) =>
            o?.markers?.map((e: any) => ({
                ...e,
                originalLocationLat: o?.locationLat,
                originalLocationLon: o?.locationLon
            }))
        );

        const angleOffset = 90 * (Math.PI / 180);

        const distance =
            zoom <= 10
                ? 0.02
                : zoom <= 15
                ? 0.002
                : zoom <= 18
                ? 0.0002
                : 0.00002;

        rawList = rawList?.map((o: any, i: number) => {
            const duplicates = selectList?.filter((s) => s?.obj);
            const etaPlanIdCounts = duplicates.reduce((acc, item) => {
                const etaPlanId = item.obj.etaPlanId;
                acc[etaPlanId] = (acc[etaPlanId] || 0) + 1;
                return acc;
            }, {});

            if (etaPlanIdCounts[o?.obj?.etaPlanId]) {
                return {
                    ...o,
                    markers: o?.markers?.map((e: any) => {
                        const latOffset =
                            distance * Math.sin(angleOffset * (i - 1));
                        const lonOffset =
                            distance * Math.cos(angleOffset * (i - 1));
                        return {
                            ...e,
                            renderLocationLat:
                                i !== 0
                                    ? e?.locationLat + latOffset
                                    : e?.locationLat,
                            renderLocationLon:
                                i !== 0
                                    ? e?.locationLon + lonOffset
                                    : e?.locationLon
                        };
                    })
                };
            } else {
                return {
                    ...o,
                    markers: o?.markers?.map((m: any) => {
                        return {
                            ...m,
                            renderLocationLat: m?.locationLat,
                            renderLocationLon: m?.locationLon
                        };
                    })
                };
            }
        });
        // console.log("zoom is ", zoom);
        // console.log("markerList is ", rawList);
        return rawList;
    }, [selectList, zoom, empPosition]);

    useEffect(() => {
        getDataTable(filter);
    }, [getDataTable, filter, cnt, cntRefresh]);

    if (map) {
        map.addListener("zoom_changed", () => {
            debounce(() => setZoom(map.getZoom()), 300);
        });
    }

    return (
        <>
            <Box className="flex flex-row">
                <Box
                    sx={{
                        width: "25%",
                        marginLeft: "-10px",
                        marginRight: "16px",
                        paddingX: "14px",
                        borderRight: "2px solid #A0A0A0"
                    }}
                >
                    <List
                        sx={{
                            width: "100%",
                            maxWidth: 360,
                            bgcolor: "background.paper",
                            maxHeight: "calc(100vh - 305px)",
                            overflow: "auto"
                        }}
                    >
                        {list?.map((o: any, i: number) => (
                            <ListCard
                                isFetchMarker={isFetchMarker}
                                detail={o}
                                key={`car-detail-card-${i}-${o?.vehId}-${o?.etaPlanId}`}
                                onCheckChange={(val: boolean) =>
                                    handleCheckChange(i, val)
                                }
                                check={getCheck(o)}
                                disabled={
                                    selectList?.filter((o) => o?.obj !== null)
                                        .length >= 5 &&
                                    selectList?.findIndex(
                                        (e) =>
                                            e?.obj?.etaPlanId ===
                                                o?.etaPlanId &&
                                            e?.obj?.vehId === o?.vehId
                                    ) === -1
                                }
                                bgColor={getColor(o)}
                            />
                        ))}
                    </List>
                </Box>
                <Box sx={{ width: "75%" }}>
                    {isLoaded ? (
                        <GoogleMap
                            key={"map-list"}
                            zoom={zoom}
                            center={center}
                            mapContainerStyle={{
                                width: "100%",
                                height: "calc(100vh - 295px)",
                                borderRadius: "8px"
                            }}
                            options={{
                                mapTypeControl: true,
                                fullscreenControl: true,
                                zoomControl: true,
                                streetViewControl: true
                            }}
                            onLoad={onLoad}
                            onUnmount={onUnmount}
                        >
                            <ToggleTraffic
                                left={10}
                                bottom={15}
                                width={"300px"}
                            />

                            {selectList
                                ?.filter((o: any) => o?.directions)
                                ?.map((d: any, i: number) => (
                                    <DirectionsRenderer
                                        key={`direction-map-list-${i}-${rerenderKey}`}
                                        directions={d?.directions}
                                        options={{ suppressMarkers: true }}
                                    />
                                ))}

                            {selectList
                                ?.filter((o: any) => o?.historyObj)
                                ?.map((r: any, i: number) => (
                                    <React.Fragment
                                        key={`fragment-path-${i}-${rerenderKey}`}
                                    >
                                        <Polyline
                                            key={`polyline-path-point-${i}-${rerenderKey}`}
                                            path={r?.historyObj?.map(
                                                (o: any) => ({
                                                    lat: o?.lat,
                                                    lng: o?.lon
                                                })
                                            )}
                                            options={{
                                                strokeColor:
                                                    r?.historyObj[0]?.color,
                                                strokeOpacity: 0.8,
                                                strokeWeight: 4
                                            }}
                                        />
                                    </React.Fragment>
                                ))}

                            {getMarkerList?.map((o: any, i: number) =>
                                o?.markers?.map((m: any, j: number) => (
                                    <Marker
                                        key={`marker-path-stop-point-${i}-${j}-${rerenderKey}`}
                                        position={{
                                            lat: m?.renderLocationLat,
                                            lng: m?.renderLocationLon
                                        }}
                                        icon={customMarkerSVG(o)}
                                        title={m?.label}
                                        label={
                                            m?.label
                                                ? {
                                                      text: `${m?.label}`,
                                                      color: "white"
                                                  }
                                                : ""
                                        }
                                    />
                                ))
                            )}

                            {isFetchMarker ? <MapLoading /> : null}
                        </GoogleMap>
                    ) : null}
                </Box>
            </Box>
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "start",
                    marginLeft: "-2rem"
                }}
            >
                <TablePagination
                    component="div"
                    count={cntTotal}
                    page={page}
                    onPageChange={handleChangePage}
                    rowsPerPage={rowsPerPage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                />
            </Box>
            <LoadingDialog open={callingAPI} />
        </>
    );
};

export default ETAListMapNew;

type ListCardProp = {
    detail: any;
    isFetchMarker: boolean;
    onCheckChange: (val: boolean) => void;
    disabled: boolean;
    bgColor: string;
    check: boolean;
};

const ListCard = ({
    detail,
    isFetchMarker,
    onCheckChange,
    disabled,
    bgColor,
    check = false
}: ListCardProp) => {
    const [checked, setChecked] = useState(check);

    const handleCheckboxChange = (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        const isChecked = event.target.checked;
        setChecked(isChecked);
        onCheckChange(isChecked);
    };

    return (
        <React.Fragment>
            <ListItem
                sx={{
                    paddingLeft: 0
                }}
            >
                <Checkbox
                    disabled={disabled || isFetchMarker} // Disable checkbox if the limit is reached or marker is fetching
                    edge="start"
                    checked={checked}
                    onChange={handleCheckboxChange}
                />
                <ListItemAvatar>
                    <img
                        className="fixed-height-img"
                        src={car6}
                        alt="Vehicle"
                    />
                </ListItemAvatar>
                <ListItemText
                    primary={`${detail?.vehReg} ${detail?.provinceTh}`}
                    secondary={`${detail?.etaPlanDesc}`}
                    primaryTypographyProps={{
                        sx: {
                            fontSize: "15px",
                            fontWeight: 600
                        }
                    }}
                    secondaryTypographyProps={{
                        sx: {
                            fontSize: "13px",
                            color: "gray"
                        }
                    }}
                />
                {detail?.type === "adv" ? (
                    <IconButton
                        edge="end"
                        aria-label="star"
                        sx={{
                            display: "flex",
                            flexDirection: "column",
                            cursor: "default",
                            gap: "5px",
                            "&:hover": {
                                backgroundColor: "transparent"
                            },
                            "&:focus": {
                                outline: "none"
                            }
                        }}
                    >
                        <Star
                            sx={{
                                cursor: "auto",
                                marginTop: "-15px",
                                paddingLeft: "5px",
                                color: "gold"
                            }}
                        />
                        {bgColor && (
                            <Box
                                sx={{
                                    width: 20,
                                    height: 20,
                                    backgroundColor: bgColor,
                                    borderRadius: 1
                                }}
                            />
                        )}
                    </IconButton>
                ) : (
                    bgColor && (
                        <Box
                            sx={{
                                width: 20,
                                height: 16,
                                backgroundColor: bgColor,
                                borderRadius: 1
                            }}
                        />
                    )
                )}
            </ListItem>
            <Divider />
        </React.Fragment>
    );
};

