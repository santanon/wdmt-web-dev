/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { AlertWarning } from "shared/services/alertService";
import pdfReport from "./pdfReport";
import { getLang, getUserInfoKey } from "shared/util/localstorageUtil";
import { axiosBaseInstance } from "shared/services/axiosService";
import { downloadBase64ToXLSX } from "shared/util/format";
import {
    Divider,
    Paper,
    Skeleton,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TablePagination,
    TableRow
} from "@mui/material";
import FilterReport from "./FilterReport";
import Label from "components/components/label/Label";

const ETAPlanReportPage = () => {
    const { t } = useTranslation();
    const [pageProp, setPageProp] = useState({
        page: 0,
        size: 100
    });
    const [total, setTotal] = useState(0);

    const [rows, setRows] = useState<any[]>([]);

    const [inputVal, setInputVal] = useState();
    const [isNoData, setIsNoData] = useState(false);
    const [fetching, setFetching] = useState(false);
    const [fetchingBase64, setFetchingBase64] = useState(false);

    const handleChangePage = (
        event: React.MouseEvent<HTMLButtonElement> | null,
        newPage: number
    ) => {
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
                }/api/v1/report/eta/activity/${profileId}?fleetId=${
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
        try {
            const profileId = getUserInfoKey("profileId");
            const res: any = await axiosBaseInstance.post(
                `${
                    import.meta.env.VITE_BASE_URL
                }/api/v1/report/eta/activity/${profileId}?fleetId=${
                    val?.fleetId !== "0" ? val?.fleetId : ""
                }&customerId=${
                    val?.customerId ?? ""
                }&lan=${getLang()}&export=xlsx`,
                val
            );
            const { status, data, statusText } = res;
            if (status === 200) {
                const result = data?.result;
                downloadBase64ToXLSX(result.base64, result.reportName);
                setFetchingBase64(false);
            } else {
                AlertWarning(t("error-occur"), statusText.toString());
            }
        } catch (e: any) {
            if (e?.response?.status === 504 || e?.code === "ERR_NETWORK") {
                AlertWarning(
                    "แจ้งเตือน!!!",
                    "เนื่องจากเงื่อนไขที่เลือกมีปริมาณข้อมูลจำนวนมาก กรุณาระบุช่วงเวลาให้น้อยลง"
                );
            } else {
                AlertWarning(
                    t("error-occur"),
                    e?.response?.data?.message ?? e.toString()
                );
            }

            setFetchingBase64(false);
        }
    };

    const exportPdf = async (val: IFilterPayload) => {
        setFetchingBase64(true);

        try {
            const profileId = getUserInfoKey("profileId");
            const res = await axiosBaseInstance.post<IReportResultResponse>(
                `${
                    import.meta.env.VITE_BASE_URL
                }/api/v1/report/eta/activity/${profileId}?fleetId=${
                    val?.fleetId !== "0" ? val?.fleetId : ""
                }&customerId=${
                    val?.customerId ?? ""
                }&lan=${getLang()}&export=pdf`,
                val
            );

            const { status, data, statusText } = res;
            if (status !== 200) {
                AlertWarning(t("error-occur"), statusText.toString());
                return;
            }

            const result = data?.result;

            const { save } = pdfReport({
                t,
                title: "report-eta-plan-title",
                fileName: "ETAPlanReport",
                data: result,
                headers: [
                    "planDesc",
                    "sourceId",
                    "sourceName",
                    "destinationId",
                    "destinationName",
                    "subcontract",
                    "registration",
                    "registrationTrailer",
                    "vehicleType",
                    "createDate",
                    "sourceArriveTime",
                    "sourceActualArriveTime",
                    "sourceActualLeaveTime",
                    "destinationActualArriveTime",
                    "destinationActualLeaveTime",
                    "actualRetrunDCTime",
                    "totalTime",
                    "totalDistance",
                    "etaStatus",
                    "startKilometer",
                    "endKilometer"
                ],
                bodySelectors: [
                    "planDesc",
                    "sourceId",
                    "sourceName",
                    "destinationId",
                    "destinationName",
                    "subcontract",
                    "registration",
                    "registrationTrailer",
                    "vehicleType",
                    "createDate",
                    "sourceArriveTime",
                    "sourceActualArriveTime",
                    "sourceActualLeaveTime",
                    "destinationActualArriveTime",
                    "destinationActualLeaveTime",
                    "actualRetrunDCTime",
                    "totalTime",
                    "totalDistance",
                    "etaStatus",
                    "startKilometer",
                    "endKilometer"
                ],
                columnStyles: {
                    0: {
                        cellWidth: 25
                    },
                    1: {
                        // cellWidth: 16
                    },
                    6: {
                        cellWidth: 20
                    }
                }
            });
            save();
        } catch (e: any) {
            if (e?.response?.status === 504 || e?.code === "ERR_NETWORK") {
                AlertWarning(
                    "แจ้งเตือน!!!",
                    "เนื่องจากเงื่อนไขที่เลือกมีปริมาณข้อมูลจำนวนมาก กรุณาระบุช่วงเวลาให้น้อยลง"
                );
            } else {
                AlertWarning(
                    t("error-occur"),
                    e?.response?.data?.message ?? e.toString()
                );
            }
        }

        setFetchingBase64(false);
    };

    return (
        <>
            <Label text={t("report-eta-plan-title")} type="header" />
            <Divider className="mt-2 mb-4"></Divider>
            <FilterReport
                eventId="activity"
                type="activity"
                isFetchingData={fetching}
                isFetchingBase64={fetchingBase64}
                filterInput={["customer", "fleet", "date", "event", "vehicle"]}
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
                        <Table stickyHeader aria-label="sticky table">
                            <TableHead
                                sx={{
                                    ".MuiTableCell-head": {
                                        backgroundColor: "#F0F0F0",
                                        color: "black"
                                    }
                                }}
                            >
                                <TableRow>
                                    <TableCell>{t("planDesc")}</TableCell>
                                    <TableCell>{t("sourceId")}</TableCell>
                                    <TableCell>{t("sourceName")}</TableCell>
                                    <TableCell>{t("destinationId")}</TableCell>
                                    <TableCell>
                                        {t("destinationName")}
                                    </TableCell>
                                    <TableCell>{t("subcontract")}</TableCell>
                                    <TableCell>{t("licensePlate")}</TableCell>
                                    <TableCell>
                                        {t("registrationTrailer")}
                                    </TableCell>
                                    <TableCell>{t("vehicleType")}</TableCell>
                                    <TableCell>{t("createDate")}</TableCell>

                                    <TableCell>{t("ArrivePlanTime")}</TableCell>
                                    <TableCell>{t("ArriveTime")}</TableCell>
                                    <TableCell>{t("LeaveTime")}</TableCell>
                                    <TableCell>
                                        {t("destinationActualArriveTime")}
                                    </TableCell>
                                    <TableCell>
                                        {t("destinationActualLeaveTime")}
                                    </TableCell>
                                    <TableCell>
                                        {t("actualRetrunDCTime")}
                                    </TableCell>
                                    <TableCell>{t("totalTime")}</TableCell>
                                    <TableCell>{t("totalDistance")}</TableCell>
                                    <TableCell>{t("etaStatus")}</TableCell>
                                    <TableCell>{t("startKilometer")}</TableCell>
                                    <TableCell>{t("endKilometer")}</TableCell>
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
                                            <TableCell>
                                                {row?.planDesc
                                                    ? row?.planDesc
                                                    : "-"}
                                            </TableCell>
                                            <TableCell>
                                                {row?.sourceId
                                                    ? row?.sourceId
                                                    : "-"}
                                            </TableCell>
                                            <TableCell>
                                                {row?.sourceName
                                                    ? row?.sourceName
                                                    : "-"}
                                            </TableCell>
                                            <TableCell>
                                                {row?.destinationId}
                                            </TableCell>
                                            <TableCell>
                                                {row?.destinationName}
                                            </TableCell>
                                            <TableCell>
                                                {row?.subcontract}
                                            </TableCell>
                                            <TableCell
                                                component="th"
                                                scope="row"
                                            >
                                                {row?.registration}
                                            </TableCell>
                                            <TableCell>
                                                {row?.registrationTrailer}
                                            </TableCell>
                                            <TableCell>
                                                {row?.vehicleType}
                                            </TableCell>
                                            <TableCell>
                                                {row?.createDate}
                                            </TableCell>
                                            <TableCell>
                                                {row?.sourceArriveTime
                                                    ? row?.sourceArriveTime
                                                    : "-"}
                                            </TableCell>
                                            <TableCell>
                                                {row?.sourceActualArriveTime
                                                    ? row?.sourceActualArriveTime
                                                    : "-"}
                                            </TableCell>

                                            <TableCell>
                                                {row?.sourceActualLeaveTime
                                                    ? row?.sourceActualLeaveTime
                                                    : "-"}
                                            </TableCell>
                                            <TableCell>
                                                {row?.destinationActualArriveTime
                                                    ? row?.destinationActualArriveTime
                                                    : "-"}
                                            </TableCell>
                                            <TableCell>
                                                {row?.destinationActualLeaveTime
                                                    ? row?.destinationActualLeaveTime
                                                    : "-"}
                                            </TableCell>
                                            <TableCell>
                                                {row?.actualRetrunDCTime
                                                    ? row?.actualRetrunDCTime
                                                    : "-"}
                                            </TableCell>
                                            <TableCell>
                                                {row?.totalTime}
                                            </TableCell>
                                            <TableCell>
                                                {row?.totalDistance}
                                            </TableCell>
                                            <TableCell>
                                                {row?.etaStatus}
                                            </TableCell>
                                            <TableCell>
                                                {row?.startKilometer}
                                            </TableCell>
                                            <TableCell>
                                                {row?.endKilometer}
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

export default ETAPlanReportPage;

