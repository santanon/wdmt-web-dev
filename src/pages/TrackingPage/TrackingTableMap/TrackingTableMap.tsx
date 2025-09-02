/* eslint-disable no-unsafe-optional-chaining */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect, useRef } from "react";
import {
    Box,
    Divider,
    Table,
    TableContainer,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
    Paper,
    TableSortLabel
} from "@mui/material";
import { getAllVehicleList } from "services/tracking/tracking-service";
import { AlertWarning } from "shared/services/alertService";
import TrackingListMapMonitor from "../TrackingListMap/TrackingListMapMonitor";
import LoadingDialog from "components/components/loading-dialog/LoadingDialog";
import axios from "axios";

type TrackingTableMapProps = {
    fleetId: string | number;
    status: string | number;
    customerId: string | number;
    vehId: any[];
    autoRefresh: number;
};

type TrackingTableMapRenderProps = {
    height: string | number;
    vehicleList: any[];
    handleRowClick: (val: any) => void;
    focusIndex: number;
};

const timeFormat = (dateTime: string): string => {
    if (!dateTime) return dateTime;

    const date = new Date(dateTime.replace("Z", ""));
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0'); // month is 0-based
    const year = date.getFullYear();
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${day}/${month}/${year} ${hours}:${minutes}`;
};

const RenderTable = ({
    height,
    vehicleList,
    handleRowClick,
    focusIndex
}: TrackingTableMapRenderProps) => {
    const [orderBy, setOrderBy] = useState<keyof any | null>(null);
    const [order, setOrder] = useState<"asc" | "desc">("asc");

    const handleSort = (property: keyof any) => {
        const isAsc = orderBy === property && order === "asc";
        setOrder(isAsc ? "desc" : "asc");
        setOrderBy(property);
    };

    const sortedVehicleList = vehicleList.sort((a: any, b: any) => {
        if (orderBy) {
            if (order === "asc") {
                return a[orderBy] < b[orderBy] ? -1 : 1;
            } else {
                return a[orderBy] > b[orderBy] ? -1 : 1;
            }
        }
        return 0;
    });

    return (
        <Box
            sx={{
                height: height,
                backgroundColor: "#f0f0f0",
                overflow: "auto"
            }}
        >
            <TableContainer component={Paper} sx={{ maxHeight: height }}>
                <Table stickyHeader>
                    <TableHead>
                        <TableRow sx={{ backgroundColor: "#f0f0f0" }}>
                            <TableCell>
                                <TableSortLabel
                                    active={orderBy === "evtDesc"}
                                    direction={
                                        orderBy === "evtDesc" ? order : "asc"
                                    }
                                    onClick={() => handleSort("evtDesc")}
                                >
                                    เหตุการณ์
                                </TableSortLabel>
                            </TableCell>
                            <TableCell>
                                <TableSortLabel
                                    active={orderBy === "registration"}
                                    direction={
                                        orderBy === "registration"
                                            ? order
                                            : "asc"
                                    }
                                    onClick={() => handleSort("registration")}
                                >
                                    ทะเบียน
                                </TableSortLabel>
                            </TableCell>
                            <TableCell>
                                <TableSortLabel
                                    active={orderBy === "timestamp"}
                                    direction={
                                        orderBy === "timestamp" ? order : "asc"
                                    }
                                    onClick={() => handleSort("timestamp")}
                                >
                                    วัน - เวลา
                                </TableSortLabel>
                            </TableCell>
                            <TableCell>
                                <TableSortLabel
                                    active={orderBy === "location"}
                                    direction={
                                        orderBy === "location" ? order : "asc"
                                    }
                                    onClick={() => handleSort("location")}
                                >
                                    สถานที่
                                </TableSortLabel>
                            </TableCell>
                            <TableCell>
                                <TableSortLabel
                                    active={orderBy === "speed"}
                                    direction={
                                        orderBy === "speed" ? order : "asc"
                                    }
                                    onClick={() => handleSort("speed")}
                                >
                                    ความเร็ว
                                </TableSortLabel>
                            </TableCell>
                            <TableCell>
                                <TableSortLabel
                                    active={orderBy === "fuel"}
                                    direction={
                                        orderBy === "fuel" ? order : "asc"
                                    }
                                    onClick={() => handleSort("fuel")}
                                >
                                    เชื้อเพลิง
                                </TableSortLabel>
                            </TableCell>
                            <TableCell>
                                <TableSortLabel
                                    active={orderBy === "temperature"}
                                    direction={
                                        orderBy === "temperature"
                                            ? order
                                            : "asc"
                                    }
                                    onClick={() => handleSort("temperature")}
                                >
                                    อุณหภูมิ
                                </TableSortLabel>
                            </TableCell>
                            <TableCell>
                                <TableSortLabel
                                    active={orderBy === "driver"}
                                    direction={
                                        orderBy === "driver" ? order : "asc"
                                    }
                                    onClick={() => handleSort("driver")}
                                >
                                    คนขับ
                                </TableSortLabel>
                            </TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {sortedVehicleList?.length
                            ? sortedVehicleList?.map((row, index) => (
                                  <TableRow
                                      key={`row-index-${index}`}
                                      onClick={() => handleRowClick(row)}
                                      sx={{
                                          cursor: "pointer",
                                          border:
                                              focusIndex === index
                                                  ? "2px solid black"
                                                  : "none",
                                          "&:hover": {
                                              backgroundColor: "#f5f5f5"
                                          }
                                      }}
                                  >
                                      <TableCell
                                          sx={{
                                              borderTop:
                                                  focusIndex === index
                                                      ? "2px solid black"
                                                      : "none",
                                              borderBottom:
                                                  focusIndex === index
                                                      ? "2px solid black"
                                                      : "none"
                                          }}
                                      >
                                          {row.evtDesc}
                                      </TableCell>
                                      <TableCell
                                          sx={{
                                              maxWidth: "100px",
                                              borderTop:
                                                  focusIndex === index
                                                      ? "2px solid black"
                                                      : "none",
                                              borderBottom:
                                                  focusIndex === index
                                                      ? "2px solid black"
                                                      : "none"
                                          }}
                                      >
                                          {row.registration}
                                      </TableCell>
                                      <TableCell
                                          sx={{
                                              borderTop:
                                                  focusIndex === index
                                                      ? "2px solid black"
                                                      : "none",
                                              borderBottom:
                                                  focusIndex === index
                                                      ? "2px solid black"
                                                      : "none"
                                          }}
                                      >
                                          {timeFormat(row.timestamp)}
                                      </TableCell>
                                      <TableCell
                                          sx={{
                                              borderTop:
                                                  focusIndex === index
                                                      ? "2px solid black"
                                                      : "none",
                                              borderBottom:
                                                  focusIndex === index
                                                      ? "2px solid black"
                                                      : "none"
                                          }}
                                      >
                                          {row?.location}
                                      </TableCell>
                                      <TableCell
                                          sx={{
                                              borderTop:
                                                  focusIndex === index
                                                      ? "2px solid black"
                                                      : "none",
                                              borderBottom:
                                                  focusIndex === index
                                                      ? "2px solid black"
                                                      : "none"
                                          }}
                                      >
                                          {row?.speed}
                                      </TableCell>
                                      <TableCell
                                          sx={{
                                              borderTop:
                                                  focusIndex === index
                                                      ? "2px solid black"
                                                      : "none",
                                              borderBottom:
                                                  focusIndex === index
                                                      ? "2px solid black"
                                                      : "none"
                                          }}
                                      >
                                          {row?.fuel}
                                      </TableCell>
                                      <TableCell
                                          sx={{
                                              borderTop:
                                                  focusIndex === index
                                                      ? "2px solid black"
                                                      : "none",
                                              borderBottom:
                                                  focusIndex === index
                                                      ? "2px solid black"
                                                      : "none"
                                          }}
                                      >
                                          {row?.temperature}
                                      </TableCell>
                                      <TableCell
                                          sx={{
                                              borderTop:
                                                  focusIndex === index
                                                      ? "2px solid black"
                                                      : "none",
                                              borderBottom:
                                                  focusIndex === index
                                                      ? "2px solid black"
                                                      : "none"
                                          }}
                                      >
                                          {row?.driver}
                                      </TableCell>
                                  </TableRow>
                              ))
                            : null}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
};

const TrackingTableMap = ({
    fleetId,
    status,
    customerId,
    vehId,
    autoRefresh
}: TrackingTableMapProps) => {
    const heightComponent = "calc(100vh - 195px)";
    const initialWidth = 50;
    const [width] = useState(initialWidth);

    // local state
    const [rennderIndex, setRenderIndex] = useState(0);
    const [vehicles, setVehicles] = useState<any[]>();
    const [detailObj, setDetailObj] = useState<any>();
    const [focusIndex, setFocusIndex] = useState<number>(-1);
    const [isFetchData, setIsFetchData] = useState<boolean>(false);
    const intervalIdRef = useRef<NodeJS.Timeout | null>(null);

    const getVehicleList = async (
        fleet: string | number,
        vehId: any[],
        status: string | number,
        customer: string | number,
        cancelToken?: any
    ) => {
        try {
            setIsFetchData(true);
            const res: any = await getAllVehicleList(
                fleet === 0 ? "" : fleet,
                vehId,
                status,
                customer === 0 ? "" : customer,
                cancelToken
            );

            if (rennderIndex <= res?.list?.length) {
                setRenderIndex(0);
            }

            let runningList: any[] = [];
            res?.list?.forEach((o: any) => {
                runningList = [...(runningList || []), ...(o?.details || [])];
            });

            setVehicles(runningList);

            setTimeout(() => {
                setIsFetchData(false);
            }, 200);
        } catch (e: any) {
            if (e?.response?.status === 504 || e?.code === "ERR_NETWORK") {
                AlertWarning(
                    "แจ้งเตือน!!!",
                    "เนื่องจากเงื่อนไขที่เลือกมีปริมาณข้อมูลจำนวนมาก กรุณาระบุช่วงเวลาให้น้อยลง"
                );
            }
            setVehicles([]);

            setTimeout(() => {
                setIsFetchData(false);
            }, 200);
        }
    };

    const resetInterval = () => {
        if (intervalIdRef.current) {
            clearInterval(intervalIdRef.current);
        }

        const intervalTime = autoRefresh ? Number(autoRefresh) : 60;
        intervalIdRef.current = setInterval(() => {
            getVehicleList(fleetId, vehId, status, customerId);
        }, intervalTime * 1000);
    };

    useEffect(() => {
        const cancelTokenSrc = axios.CancelToken.source();

        // Initial fetch and reset interval
        getVehicleList(
            fleetId,
            vehId,
            status,
            customerId,
            cancelTokenSrc.token
        );
        resetInterval();

        return () => {
            if (intervalIdRef.current) {
                clearInterval(intervalIdRef.current);
            }
            cancelTokenSrc.cancel("Request canceled due to cleanup.");
        };
    }, [fleetId, status, vehId, customerId, autoRefresh]);

    useEffect(() => {
        setFocusIndex(-1);
        setDetailObj(null);
    }, [fleetId, status, vehId, customerId]);
    return (
        <Box
            sx={{
                display: "flex",
                height: heightComponent,
                overflow: "hidden"
            }}
        >
            <Box
                sx={{
                    width: (width / 100) * window.innerWidth,
                    height: heightComponent,
                    overflow: "auto"
                }}
            >
                <RenderTable
                    height={heightComponent}
                    vehicleList={vehicles || []}
                    handleRowClick={(val: any) => {
                        const index = vehicles?.findIndex(
                            (o: any) => o?.vehId === val?.vehId
                        );

                        const setIndex = focusIndex === index ? -1 : index;
                        setFocusIndex(setIndex || -1);
                        setDetailObj(val);
                    }}
                    focusIndex={focusIndex}
                />
            </Box>

            <Divider orientation="vertical" flexItem sx={{ marginX: "3px" }} />

            <Box
                sx={{
                    width: `${100 - width}%`,
                    overflow: "auto",
                    height: heightComponent
                }}
            >
                <Box sx={{ height: heightComponent }}>
                    <TrackingListMapMonitor
                        autoRefresh={autoRefresh}
                        fleetId={fleetId}
                        status={status}
                        customerId={customerId}
                        veh={vehId}
                        detailObj={detailObj}
                        vehicleList={vehicles?.length ? vehicles : []}
                        widthDetail={"calc(50vw - 100px)"}
                    />
                </Box>
            </Box>

            <LoadingDialog open={isFetchData} />
        </Box>
    );
};

export default TrackingTableMap;

