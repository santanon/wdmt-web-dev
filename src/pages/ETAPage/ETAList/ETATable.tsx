/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
import {
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody
} from "@mui/material";
import axios from "axios";
import LoadingDialog from "components/components/loading-dialog/LoadingDialog";
import React, { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { AlertError } from "shared/services/alertService";
import { axiosBaseInstance } from "shared/services/axiosService";
import { getLang, getUserInfoKey } from "shared/util/localstorageUtil";
import { menuSelector } from "store/slices/menuSlice";
import TablePagination from "@mui/material/TablePagination";
import { useTranslation } from "react-i18next";
type ETATableProp = {
    cntRefresh: number;
};

const ETATable = ({ cntRefresh }: ETATableProp) => {
    const { filter, cnt } = useSelector(menuSelector);
    const [list, setList] = useState<any[]>([]);
    const [callingAPI, setCallingAPI] = useState(false);
    const [isFirstCall, setIsFirstCall] = useState(true);

    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [cntTotal, setCntTotal] = useState(0);

    const { i18n, t } = useTranslation();

    const getDataTable = async (filter?: any) => {
        try {
            if (isFirstCall) setIsFirstCall(false);
            const CancelToken = axios.CancelToken;
            const source = CancelToken.source();
            setCallingAPI(true);
            let url = `${
                import.meta.env.VITE_BASE_URL
            }/api/v1/eta/activities/table?profileId=${getUserInfoKey(
                "profileId"
            )}&lan=${getLang()}&page=${page}&size=${rowsPerPage}`;
            console.log("filter ", filter);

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
                console.log(data);
                setCntTotal(data?.total);
                setList(data?.result);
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
    };

    const handleChangePage = (
        event: React.MouseEvent<HTMLButtonElement> | null,
        newPage: number
    ) => {
        event?.preventDefault();
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (
        event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        event?.preventDefault();
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    useEffect(() => {
        getDataTable(filter);
    }, [page, rowsPerPage]);

    useEffect(() => {
        getDataTable(filter);
    }, [filter, cnt, cntRefresh]);

    const renderDate = useCallback(
        (d: string) => {
            if (!d || i18n.language !== "th") {
                return d;
            }
            const dd = d.split("/");
            return `${dd[0]}/${dd[1]}/${Number(dd[2]) + 543}`;
        },
        [i18n.language]
    );

    const statusColor = useCallback((status: string) => {
        switch (status) {
            case "non":
                return "gray";
            case "ontime":
                return "green";
            case "delay":
                return "orange";
            case "missing":
                return "red";
            default:
                return "black";
        }
    }, []);

    return (
        <>
            <Table
                sx={{ minWidth: 650 }}
                stickyHeader
                aria-label="sticky table"
            >
                <TableHead
                    sx={{
                        ".MuiTableCell-head": {
                            backgroundColor: "#F0F0F0",
                            color: "black"
                        }
                    }}
                >
                    {!callingAPI ? (
                        <TableRow>
                            <TableCell>{"ลำดับ"}</TableCell>
                            <TableCell>{"ชื่อแผนการเดินรถ"}</TableCell>
                            <TableCell>{"ชื่อจุดจอด/โซน"}</TableCell>
                            <TableCell>{"ทะเบียน"}</TableCell>
                            <TableCell>
                                {"วันที่/เวลา ที่เข้าจุดจอด/โซน"}
                            </TableCell>
                            <TableCell>
                                {"วันที่/เวลา ที่ออกจุดจอด/โซน"}
                            </TableCell>
                            <TableCell>{"สถานะตามสีจุด/เส้นสี"}</TableCell>
                            <TableCell>
                                {"ชื่อลูกค้า/บริษัท ที่สังกัด"}
                            </TableCell>
                        </TableRow>
                    ) : (
                        <TableRow></TableRow>
                    )}
                </TableHead>
                {!callingAPI ? (
                    <TableBody>
                        {list.map((o, i) => {
                            return (
                                <React.Fragment key={`row-${i}`}>
                                    <TableRow
                                        sx={{
                                            "&:last-child td, &:last-child th":
                                                {
                                                    border: 0
                                                }
                                        }}
                                    >
                                        <TableCell>{o.order}</TableCell>
                                        <TableCell>{o.etaPlanDesc}</TableCell>
                                        <TableCell>{o.location}</TableCell>
                                        <TableCell>{o.vehReg}</TableCell>
                                        <TableCell>
                                            {`${renderDate(
                                                o.actualArriveTextDate || ""
                                            )} ${
                                                o.actualArriveTextTime || ""
                                            }`.trim() || "-"}
                                        </TableCell>
                                        <TableCell>
                                            {`${renderDate(
                                                o.actualLeaveTextDate || ""
                                            )} ${
                                                o.actualLeaveTextTime || ""
                                            }`.trim() || "-"}
                                        </TableCell>
                                        <TableCell
                                            sx={{
                                                color: statusColor(o.status),
                                                fontWeight: "bold"
                                            }}
                                        >
                                            {t(o.status || "-")}
                                        </TableCell>
                                        <TableCell>
                                            {o.customerName || "-"}
                                        </TableCell>
                                    </TableRow>
                                </React.Fragment>
                            );
                        })}
                    </TableBody>
                ) : null}
            </Table>
            <TablePagination
                component="div"
                count={cntTotal}
                page={page}
                onPageChange={handleChangePage}
                rowsPerPage={rowsPerPage}
                onRowsPerPageChange={handleChangeRowsPerPage}
            />
            <LoadingDialog open={callingAPI} />
        </>
    );
};

export default ETATable;

