/* eslint-disable @typescript-eslint/no-explicit-any */
import {
    Divider,
    Paper,
    Skeleton,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow
} from "@mui/material";
import Label from "components/components/label/Label";
import FilterReport from "./FilterReport";
import { getLang, getUserInfoKey } from "shared/util/localstorageUtil";
import { useState } from "react";
import { AlertWarning } from "shared/services/alertService";
import { forceDecimalPoints } from "shared/util/format";
import { useTranslation } from "react-i18next";
import TablePagination from "@mui/material/TablePagination";
import { axiosBaseInstance } from "shared/services/axiosService";
import { exportExcel, exportPDF } from "./reportUtil";


const DailyReportPage = () => {
    const { t } = useTranslation();
    const [pageProp, setPageProp] = useState({
        page: 0,
        size: 100
    });

    const [rows, setRows] = useState<any[]>([]);

    const [inputVal, setInputVal] = useState();
    const [isNoData, setIsNoData] = useState(false);
    const [fetching, setFetching] = useState(false);
    const [total, setTotal] = useState(0);
    const [fetchingBase64, setFetchingBase64] = useState(false);

    const handleChangePage = (
        event: React.MouseEvent<HTMLButtonElement> | null,
        newPage: number
    ) => {
        console.log("new page ", newPage);
        event?.preventDefault();

        if (rows?.length < pageProp.size && newPage > pageProp.page) {
            return;
        }
        setPageProp((preVal: any) => ({ ...preVal, page: newPage }));
        search(inputVal, newPage);
    };

    const handleChangeRowsPerPage = (
        event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        event?.preventDefault();
        setPageProp((preVal: any) => ({
            ...preVal,
            page: 0,
            size: parseInt(event.target.value, 10)
        }));
        search(inputVal);
    };

    const search = async (
        val: any,
        page = pageProp.page,
        size = pageProp.size
    ) => {
        setInputVal(val);
        setIsNoData(false);
        setFetching(true);
        try {
            const profileId = getUserInfoKey("profileId");
            const res: any = await axiosBaseInstance.post(
                `${
                    import.meta.env.VITE_BASE_URL
                }/api/v1/report/activity/${profileId}?fleetId=${
                    val?.fleetId !== "0" ? val?.fleetId : ""
                }&customerId=${
                    val?.customerId ?? ""
                }&lan=${getLang()}&page=${page}&size=${size}`,
                val
            );
            const { status, data, statusText } = res;
            if (status === 200) {
                setRows(data?.result);
                setTotal(Number(data?.total));
            } else {
                setIsNoData(true);
                setRows([]);
                AlertWarning("", statusText.toString());
                setTotal(0);
            }
            setFetching(false);
        } catch (e: any) {
            setRows([]);
            setFetching(false);
            if (e?.response?.status === 404 || e?.response?.status === 500) {
                setIsNoData(true);
                AlertWarning("", t("not-found"), t("ok"));
            } else if (
                e?.response?.status === 504 ||
                e?.code === "ERR_NETWORK"
            ) {
                AlertWarning(
                    "แจ้งเตือน!!!",
                    "เนื่องจากเงื่อนไขที่เลือกมีปริมาณข้อมูลจำนวนมาก กรุณาระบุช่วงเวลาให้น้อยลง"
                );
            } else {
                AlertWarning(t("error-occur"), e.toString(), t("ok"));
            }
            setTotal(0);
        }
    };

    const handleExport = async (val: IFilterPayload, exportType?: string) => {
        if (exportType === "pdf") {
            await exportPdf(val);
        } else {
            await exportXLSX(val);
        }
    };

    const exportXLSX = async (val: IFilterPayload) => {
        setFetchingBase64(true);
        await exportExcel(val, 'activity');
        setFetchingBase64(false);
    };

    const exportPdf = async (val: IFilterPayload) => {
        setFetchingBase64(true);
        await exportPDF(val, 'activity');
        setFetchingBase64(false);
    };

    return (
        <>
            <Label text={t("report-daily-title")} type="header" />
            <Divider className="mt-2 mb-4"></Divider>
            <FilterReport
                eventId="activity"
                type="activity"
                isFetchingData={fetching}
                isFetchingBase64={fetchingBase64}
                filterInput={[
                    "customer",
                    "fleet",
                    "date",
                    "event-report",
                    "vehicle"
                ]}
                onSearchClicked={search}
                onExportClicked={handleExport}
                dataLength={rows?.length}
            ></FilterReport>
            {fetching ? (
                <div style={{ height: "80vh", marginTop: "-10vh" }}>
                    <Skeleton width="100%" height="100%" />
                </div>
            ) : rows?.length ? (
                <>
                    <TableContainer
                        component={Paper}
                        sx={{
                            maxHeight: "45vh",
                            maxWidth: "calc(100vw - 328px)",
                            overflowX: "auto",
                            overflowY: "auto",
                            mt: 4
                        }}
                    >
                        <Table
                            // sx={{ minWidth: 650 }}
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
                                <TableRow>
                                    <TableCell>{t("licensePlate")}</TableCell>
                                    <TableCell align="center">
                                        {t("report-date-time")}
                                    </TableCell>
                                    <TableCell align="center">
                                        {t("report-lat")}
                                    </TableCell>
                                    <TableCell align="center">
                                        {t("report-lon")}
                                    </TableCell>
                                    <TableCell align="center">
                                        {t("place")}
                                    </TableCell>
                                    <TableCell align="center">
                                        {t("speed")}
                                    </TableCell>
                                    <TableCell align="center">
                                        {t("driver")}
                                    </TableCell>
                                    <TableCell align="center">
                                        {t("report-event-name")}
                                    </TableCell>
                                    <TableCell align="center">
                                        {t("monitor-history-temperature")}
                                    </TableCell>
                                    <TableCell align="center">
                                        {t("report-zone-name")}
                                    </TableCell>
                                    <TableCell align="center">{`${t(
                                        "oil-level"
                                    )} (${t(
                                        "monitor-history-liter"
                                    )})`}</TableCell>
                                    <TableCell align="center">
                                        {t("report-idle-time")}
                                    </TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {rows && rows?.length ? (
                                    rows.map((row: any, index: number) => (
                                        <TableRow
                                            key={index}
                                            sx={{
                                                "&:last-child td, &:last-child th":
                                                    { border: 0 }
                                            }}
                                        >
                                            <TableCell
                                                component="th"
                                                scope="row"
                                            >
                                                {row?.registration}
                                            </TableCell>
                                            <TableCell align="center">
                                                {row?.timestamp
                                                    ? row?.timestamp
                                                    : "-"}
                                            </TableCell>
                                            <TableCell align="center">
                                                {row?.lat
                                                    ? forceDecimalPoints(
                                                          row?.lat
                                                      )
                                                    : "-"}
                                            </TableCell>
                                            <TableCell align="center">
                                                {row?.lon
                                                    ? forceDecimalPoints(
                                                          row?.lon
                                                      )
                                                    : "-"}
                                            </TableCell>
                                            <TableCell align="left">
                                                {row?.location}
                                            </TableCell>
                                            <TableCell align="center">
                                                {row?.speed}
                                            </TableCell>
                                            <TableCell align="center">
                                                {row?.driver}
                                            </TableCell>
                                            <TableCell align="center">
                                                {row?.evtDesc}
                                            </TableCell>
                                            <TableCell align="center">
                                                {row?.temperature
                                                    ? forceDecimalPoints(
                                                          row?.temperature,
                                                          2
                                                      )
                                                    : "-"}
                                            </TableCell>
                                            <TableCell align="center">
                                                {row?.zoneDesc}
                                            </TableCell>
                                            <TableCell align="center">
                                                {row?.fuel}
                                            </TableCell>
                                            <TableCell align="center">
                                                {row?.idleTime}
                                            </TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <></>
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </>
            ) : (
                <></>
            )}
            {isNoData ? (
                <div className="ml-4 mt-10">{t("not-found")}</div>
            ) : (
                <></>
            )}
            <TablePagination
                component="div"
                count={total}
                page={pageProp.page}
                rowsPerPage={pageProp.size}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
            />
        </>
    );
};

export default DailyReportPage;

