/* eslint-disable @typescript-eslint/no-explicit-any */
import { Divider, Skeleton } from "@mui/material";
import Label from "components/components/label/Label";
import FilterReport from "./FilterReport";
import { getLang, getUserInfoKey } from "shared/util/localstorageUtil";
import { useRef, useState } from "react";
import { AlertWarning } from "shared/services/alertService";
import { useTranslation } from "react-i18next";
import { exportDataNChartToPDF } from "./pdfReport";
import { axiosBaseInstance } from "shared/services/axiosService";
import CustomChart from "components/setting_component/chart/CustomChart";
import { ChartData } from "chart.js";
import {
    bufferToFile,
    calDateInRange,
    capChartImages,
    convertDate,
    currentDate,
    formatDate,
    listLicensePlate
} from "shared/setting/jsFunction";
import i18next from "i18next";
import { getOilReportBuffer } from "services/setting_services/get";

import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

dayjs.extend(utc);
dayjs.extend(timezone);

export default function EngineTemperatureReportPage() {
    const { t } = useTranslation();

    const [rows, setRows] = useState<any[]>([]);
    const [fetching, setFetching] = useState(false);
    const [fetchingBase64, setFetchingBase64] = useState(false);
    const chartElement = useRef(null);

    const fetch = async (val: any) => {
        const profileId = getUserInfoKey("profileId");
        const result = await axiosBaseInstance.post(
            `${
                import.meta.env.VITE_BASE_URL
            }/api/v1/report/temperature/${profileId}?fleetId=${
                val?.fleetId !== "0" ? val?.fleetId : ""
            }&customerId=${
                val?.customerId ?? ""
            }&lan=${getLang()}&page=0&size=100000`,
            val
        );

        return result.data.result;
    };

    // const splitFetch = async (val: any) => {
    //     const numberOfDays = calDateInRange(val.startDate, val.endDate);
    //     const startDate = val.startDate;
    //     const endDate = val.endDate;
    //     const currentDate = new Date(startDate);
    //     currentDate.setHours(0, 0, 0, 0);
    //     let currentDateMilliSec = currentDate.getTime();

    //     const millisecInADay = 24 * 60 * 60 * 1000;
    //     const fetches: Promise<any>[] = Array.from(
    //         { length: numberOfDays },
    //         (_v, i) => {
    //             val.startDate =
    //                 0 == Number(i)
    //                     ? startDate
    //                     : formatDate(new Date(currentDateMilliSec));
    //             val.endDate =
    //                 numberOfDays == Number(i) + 1
    //                     ? endDate
    //                     : formatDate(
    //                           new Date(currentDateMilliSec + millisecInADay)
    //                       );
    //             currentDateMilliSec += millisecInADay;
    //             return fetch(val);
    //         }
    //     );

    //     const asynchronousFetch = (await Promise.all(fetches)).flat();

    //     return { status: 200, statusText: "", data: asynchronousFetch };
    // };
    const splitFetch = async (val: any) => {
        const numberOfDays = calDateInRange(val.startDate, val.endDate);
        const startDate = val.startDate;
        const endDate = val.endDate;
        const currentDate = new Date(startDate);
        currentDate.setHours(0, 0, 0, 0);
        let currentDateMilliSec = currentDate.getTime();

        const millisecInADay = 24 * 60 * 60 * 1000;

        const fetches: Promise<any>[] = Array.from(
            { length: numberOfDays },
            (_v, i) => {
                val.startDate =
                    i === 0
                        ? startDate
                        : formatDate(new Date(currentDateMilliSec));
                val.endDate =
                    i + 1 === numberOfDays
                        ? endDate
                        : formatDate(new Date(currentDateMilliSec + millisecInADay));
                currentDateMilliSec += millisecInADay;

                return fetch(val); // ไม่ต้อง try-catch ที่นี่
            }
        );

        const results = await Promise.allSettled(fetches);

        const successData: any[] = results
            .filter(r => r.status === "fulfilled" && Array.isArray((r as any).value))
            .flatMap((r: any) => r.value);

        if (successData.length === 0) {
            throw {
                response: {
                    status: 404,
                    statusText: "ไม่พบข้อมูลในช่วงวันที่ที่เลือก",
                },
            };
        }

        return { status: 200, statusText: "", data: successData };
    };

    const search = async (val: any) => {
        setFetching(true);
        try {
            const res = await splitFetch(val);

            const { status, data, statusText } = res;

            if (status === 200) {
                console.log(data.length);
                console.log(res.data);
                setRows(data);
            } else {
                setRows([]);
                AlertWarning("", statusText.toString());
            }
            setFetching(false);
        } catch (e: any) {
            setRows([]);
            setFetching(false);
            if (e?.response?.status === 404 || e?.response?.status === 500) {
                AlertWarning("", `ไม่พบข้อมูล`);
            } else if (
                e?.response?.status === 504 ||
                e?.code === "ERR_NETWORK"
            ) {
                AlertWarning(
                    "แจ้งเตือน!!!",
                    "เนื่องจากเงื่อนไขที่เลือกมีปริมาณข้อมูลจำนวนมาก กรุณาระบุช่วงเวลาให้น้อยลง"
                );
            } else {
                AlertWarning("เกิดข้อผิดพลาด", e.toString());
            }
        }
    };

    const handleExport = async (val: IFilterPayload, exportType?: string) => {
        if (exportType === "pdf") {
            await exportPdf(val);
        } else {
            await exportXLSX(val);
        }
    };

    const headers = [
        t("licensePlate"),
        t("day/time"),
        t("status"),
        t("temperature"),
        t("min-temp"),
        t("max-temp"),
        t("lat"),
        t("lon"),
        t("location")
    ];

    const bodyKey = [
        "registration",
        "timestamp",
        "engineStatus",
        "temperature",
        "temperatureMin",
        "temperatureMax",
        "lat",
        "lon",
        "location"
    ];

    const reportTitle = t("temperature-report");

    const convertToTime = (utcTime: string) => {
        return dayjs.utc(utcTime).tz("Asia/Bangkok").format("YYYY-MM-DDTHH:mm:ss");
    };

    const exportXLSX = async (val: any) => {
        setFetchingBase64(true);
        try {

            console.log("🚀 Debugging rows before processing...");

            const rowsWithTimeZone  = rows.map(row => ({
                ...row,
                timestamp: convertToTime(row.timestamp)
            }));
            
    
            const result = await getOilReportBuffer({
                ...val,
                data: [rowsWithTimeZone],
                images: await capChartImages(chartElement),
                lang: i18next.language,
                headers: headers,
                bodyKey: bodyKey,
                reportTitle: reportTitle,
                licensePlateList: listLicensePlate([rowsWithTimeZone], "registration")
            });
    
            if (result) {
                //const fileName = reportTitle + " " + currentDate() + ".xlsx";
                bufferToFile(
                    result.response.data,
                    reportTitle + " " + currentDate() + ".xlsx"
                );
                // 🔥 Debug log หลังจากสร้างไฟล์แล้ว
                // console.log("✅ Exported Excel File:", fileName);
                // console.log("✅ Data saved to Excel rows:", rows);
                // console.log("✅ Data saved to Excel convertedRows:", rowsWithTimeZone);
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
        } finally {
            setFetchingBase64(false);
        }
    };

    const exportPdf = async (val: IFilterPayload) => {
        try {
            exportDataNChartToPDF(
                [rows],
                await capChartImages(chartElement),
                headers,
                bodyKey,
                reportTitle,
                listLicensePlate([rows], "registration"),
                val.vehId!
            );
        } catch (e: unknown) {
            AlertWarning(t("error-occur"), (e as Error).message);
        }
    };

    const chartDatasets = (data: any) => {
        const datasets: ChartData["datasets"] = [];
        let indexOfValidTemp = data.findIndex(
            (d: any) => d.temperature !== "-"
        );
        if (indexOfValidTemp == -1) indexOfValidTemp = 0;
        const temperature = data[indexOfValidTemp].temperature.split(",");
        const t1 = Number(temperature[0]);
        const t2 = Number(temperature[1]);
        const t3 = Number(temperature[2]);

        if (!isNaN(t1))
            datasets.push({
                type: "line",
                data: data
                    .reduce((acc: any, obj: any) => {
                        if (obj.temperature !== "-") acc.push(obj);
                        return acc;
                    }, [])
                    .map((r: any) => {
                        const temp = r.temperature?.split(",")[0]?.trim();
                        return temp !== undefined ? Number(temp) : NaN;
                    })
                    .filter((v: any) => !isNaN(v)),
                borderColor: CHART_COLORS.blue,
                label: t("temp-sensor-1")
            });
        if (!isNaN(t2))
            datasets.push({
                type: "line",
                data: data
                    .reduce((acc: any, obj: any) => {
                        if (obj.temperature !== "-") acc.push(obj);
                        return acc;
                    }, [])
                    .map((r: any) => {
                        const temp = r.temperature?.split(",")[1]?.trim();
                        return temp !== undefined ? Number(temp) : NaN;
                    })
                    .filter((v: any) => !isNaN(v)),
                borderColor: CHART_COLORS.red,
                label: t("temp-sensor-2")
            });
        if (!isNaN(t3))
            datasets.push({
                type: "line",
                data: data
                    .reduce((acc: any, obj: any) => {
                        if (obj.temperature !== "-") acc.push(obj);
                        return acc;
                    }, [])
                    .map((r: any) => {
                        const temp = r.temperature?.split(",")[2]?.trim();
                        return temp !== undefined ? Number(temp) : NaN;
                    })
                    .filter((v: any) => !isNaN(v)),
                borderColor: CHART_COLORS.yellow,
                label: t("temp-sensor-3")
            });

        return datasets;
    };

    const CHART_COLORS = {
        red: "rgb(255, 99, 132)",
        orange: "rgb(255, 159, 64)",
        yellow: "rgb(255, 205, 86)",
        green: "rgb(75, 192, 192)",
        blue: "rgb(54, 162, 235)",
        purple: "rgb(153, 102, 255)",
        grey: "rgb(201, 203, 207)"
    };

    const findMaxTemparature = (data: { temperature: string }[]) => {
        let max = 0;
        for (const obj of data) {
            for (const currentTemp of obj.temperature.split(",")) {
                if (currentTemp !== "-" && !isNaN(Number(currentTemp))){
                    //console.log("temp", currentTemp)
                    max = Math.max(max, Number(currentTemp));
                    //console.log("max", max)
                }
            }
        }

        return (Math.ceil(max / 10) * 10) + 10;
    };

    const findMinTemparature = (data: { [key: string]: string }[]) => {
        let min = 0;
        for (const obj of data) {
            for (const currentTemp of obj.temperature.split(",")) {
                if (currentTemp !== "-" && !isNaN(Number(currentTemp))){
                    min = Math.min(min, Number(currentTemp));
                }
            }
        }

        return (Math.floor(min / 10) * 10) - 10;
    };

    return (
        <>
            <Label text={t("report-engine-temperature-title")} type="header" />
            <Divider className="mt-2 mb-4"></Divider>
            <FilterReport
                // infomation={t(
                //     "เนื่องจากปัญหาด้านโครงสร้างของฐานข้อมูลอุณหภูมิทำให้ ณ ปัจจุบันการดึงข้อมูลยังทำได้ไม่สมบูรณ์"
                // )}
                type="temperature"
                eventId="temperature"
                isFetchingData={fetching}
                isFetchingBase64={fetchingBase64}
                filterInput={["empty", "customer", "date", "vehicle", "fleet"]}
                onSearchClicked={search}
                onExportClicked={handleExport}
                dataLength={rows?.length}
            ></FilterReport>
            {fetching ? (
                <div style={{ height: "80vh", marginTop: "-10vh" }}>
                    <Skeleton width="100%" height="100%" />
                </div>
            ) : rows?.length ? (
                <div ref={chartElement}>
                    <CustomChart
                        xAxisName="Datetime ( yyyy-mm-dd hh:mm:ss )"
                        yAxisName="Temperature (celsius)"
                        chartTitle={
                            t("engine-temperature-report") +
                            " " +
                            rows[0].registration
                        }
                        datasets={chartDatasets(rows)}
                        labels={rows
                            .reduce((acc, obj) => {
                                if (obj.temperature !== "-") acc.push(obj);
                                return acc;
                            }, [])
                            .map((r: any) =>
                                convertDate(new Date(r.timestamp))
                            )}
                        labelCallback={(context) => {
                            const index = (context.dataIndex as number) || 0;
                            const data = (
                                context.dataset as { [key: string]: number[] }
                            ).data[index];
                            return " " + data + " " + t("celsius");
                        }}
                        afterBodyCallback={(context) => {
                            const index = context[0].dataIndex as number;
                            const dp = rows[index];
                            const isNormal = dp.evtDesc === "NORMAL";
                            const temperatureStatus = isNormal ? t("temp-normal") : dp.evtDesc;
                            //console.log("evtDesc:", dp);
                            return `${t("status")}: ${dp.engineStatus}
${t("location")}: ${dp.location}
${t("temperature-status")}: ${temperatureStatus}`;
                        }}

                        max={findMaxTemparature(rows)}
                        min={findMinTemparature(rows)}
                        interactionMode="index"
                    />
                </div>
            ) : (
                <></>
            )}
        </>
    );
}

