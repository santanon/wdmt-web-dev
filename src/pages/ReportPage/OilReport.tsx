import { Divider, Skeleton } from "@mui/material";
import Label from "components/components/label/Label";
import FilterReport from "./FilterReport";
import { AxiosResponse } from "axios";
import { useRef, useState } from "react";
import { AlertError, AlertWarning } from "shared/services/alertService";
import { useTranslation } from "react-i18next";
import { Oil } from "interfaces/report_type/oil_report_type";

import { getOilReportBuffer } from "services/setting_services/get";
import {
    bufferToFile,
    capChartImages,
    convertDate,
    currentDate,
    listLicensePlate
} from "shared/setting/jsFunction";
import { exportDataNChartToPDF } from "./pdfReport";
import i18next from "i18next";
import CustomChart from "components/setting_component/chart/CustomChart";
import { axiosBaseInstance } from "shared/services/axiosService";
import { getUserInfo } from "shared/util/localstorageUtil";

import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

dayjs.extend(utc);
dayjs.extend(timezone);

export default function OilReport() {
    const { t } = useTranslation();

    const [rows, setRows] = useState<Oil["response"]["oil_data"]>([]);

    const [isNoData, setIsNoData] = useState(false);
    const [fetching, setFetching] = useState(false);
    const chartCapture = useRef<HTMLDivElement>(null);
    const [fuelConsumption, setFuelConsumption] = useState<string[]>([]);
    const [totalLiter, setTotalLiter] = useState<number[]>([]);
    const [totalPrice, setTotalPrice] = useState<number[]>([]);
    const [fetchingBase64, setFetchingBase64] = useState<boolean>(false);

    const search = async (val: IFilterPayload) => {
        setIsNoData(false);
        setFetching(true);
        setFuelConsumption([]);
        setTotalLiter([]);
        setTotalPrice([]);

        try {
            const token = getUserInfo();
            const res: AxiosResponse<Oil> = await axiosBaseInstance.post(
                `${import.meta.env.VITE_BASE_URL}/api/v1/report/oil`,
                { ...val, lang: i18next.language },
                {
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const { status, data, statusText } = res;

            for (const v of data.response.oil_data) {
                if (v.length) {
                    const totalLiter = calculateTotalLiter(v);
                    setFuelConsumption((prev) => {
                        const distance = v[v.length - 1].distance_km;
                        const result = distance / totalLiter;

                        const price = val?.price ?? 0;
                        //console.log('price:', val.price);
                        return [
                            ...prev,
                            //isFinite(result) ? result.toFixed(2) : "-"
                            (isFinite(result) && result >= 0 && price > 0)
                                ? result.toFixed(2)
                                : "-"
                        ];
                    });
                    setTotalLiter((prev) => [...prev, totalLiter]);
                    setTotalPrice((prev) => [
                        ...prev,
                        (val.price || 0) * totalLiter
                    ]);
                    //console.log("Distance:", v[v.length - 1].distance_km);
                    //console.log("Total Liter:", totalLiter);
                } else {
                    setFuelConsumption((prev) => [...prev, ""]);
                    setTotalLiter((prev) => [...prev, 0]);
                    setTotalPrice((prev) => [...prev, 0]);
                }
            }

            if (status == 200 && data.response.oil_data.length) {
                setRows(data.response.oil_data);
            } else {
                setIsNoData(true);
                setRows([]);
                AlertWarning("", statusText.toString());
            }

            setFetching(false);
        } catch (e) {
            console.log(e);
            setRows([]);
            setFetching(false);
            AlertWarning("", t("not-found"), t("ok"));
        }
    };

    const handleExport = async (val: IFilterPayload, exportType?: string) => {
        if (exportType == "pdf") {
            await exportPdf(val);
        } else {
            await exportXLSX(val);
        }
    };

    const headers = [
        t("licensePlate"),
        t("day/time"),
        t("location"),
        t("speed"),
        t("oil-level-(lite)"),
        t("status"),
        t("distance-(km)")
    ];

    const bodyKey: (keyof Oil["response"]["oil_data"][0][0])[] = [
        "license_plate",
        "time",
        "location",
        "speed",
        "oil_lite",
        "status",
        "distance_km"
    ];

    const reportTitle = t("oil-level-report");

    const convertToTime = (utcTime: string) => {
        return dayjs.utc(utcTime).tz("Asia/Bangkok").format("YYYY-MM-DDTHH:mm:ss.SSS[Z]");
    };

    const exportXLSX = async (val: IFilterPayload) => {
        setFetchingBase64(true);
        try {

            console.log("Debugging rows before processing...", rows);

            const rowsWithTimeZone  = rows.map(group => 
                group.map(row => ({
                    ...row,
                    time: convertToTime(row.time)
                }))
            );

            const result = await getOilReportBuffer({
                ...val,
                data: rowsWithTimeZone,
                images: await capChartImages(chartCapture),
                lang: i18next.language,
                headers: headers,
                bodyKey: bodyKey,
                reportTitle: reportTitle,
                licensePlateList: listLicensePlate(rowsWithTimeZone, "license_plate"),
                fuelConsumption: fuelConsumption,
                totalPrice: totalPrice,
                totalLiter: totalLiter
            });

            if (result)
                bufferToFile(
                    result.response.data,
                    reportTitle + " " + currentDate() + ".xlsx"
                );
        } catch (e) {
            console.log(e);
            AlertError(e as string, e as string);
        } finally {
            setFetchingBase64(false);
        }
    };

    const exportPdf = async (val: IFilterPayload) => {
        setFetchingBase64(true);
        try {
            exportDataNChartToPDF(
                rows,
                await capChartImages(chartCapture),
                headers,
                bodyKey,
                reportTitle,
                listLicensePlate(rows, "license_plate"),
                val.vehId!,
                fuelConsumption,
                totalLiter,
                totalPrice
            );
        } catch (e) {
            console.log(e);
            AlertError(e as string, e as string);
        } finally {
            setFetchingBase64(false);
        }
    };

    const engine_off = t("engine-off");

    const calculateTotalLiter = (data: Oil["response"]["oil_data"][0]) => {
        //console.log("First record:", data[0]);
        //console.log("Last record:", data[data.length - 1]);
    
        let totalLiter = 0;
        // let rangeOil = 0;
        // let startTime: string | null = null;
        let startOil: number | null = null;
        let prevValid: typeof data[0] | null = null; // เก็บ prev ที่ไม่ใช่ status ดับเครื่องยนต์
    
        for (let i = 0; i < data.length; i++) {
            const curr = data[i];

            if (curr.status === engine_off) {
                continue;
            }

            if (prevValid === null) {
                let found = false;

                // วนจาก i+1 ไปจนจบเพื่อหา record ที่น้ำมันลดผิดปกติ
                for (let j = i + 1; j < data.length; j++) {
                    const currTime = new Date(data[i].time).getTime();
                    const nextTime = new Date(data[j].time).getTime();
                    const timeDiffMinutes = (nextTime - currTime) / (1000 * 60);

                    const oilDiff = data[i].oil_lite - data[j].oil_lite;

                    if (
                        data[j].status !== engine_off &&
                        oilDiff > 15 &&
                        timeDiffMinutes <= 10
                    ) {
                        // เจอ record ที่น้ำมันลดแบบผิดปกติ
                        startOil = data[j].oil_lite;
                        //startTime = data[j].time;
                        prevValid = data[j];
                        i = j; // ข้าม index ไปที่ record นี้เลย
                        found = true;
                        break;
                    }
                }

                // ถ้ายังไม่เจอการลด ให้ใช้ curr ปกติ
                if (!found) {
                    startOil = data[i].oil_lite;
                    //startTime = data[i].time;
                    prevValid = data[i];
                }

                continue;
            }

            const oilDiff = curr.oil_lite - prevValid.oil_lite;

            let isVolatile = false;
            const currTimeMs = new Date(curr.time).getTime();

            for (let j = i + 1; j < data.length; j++) {
                const next = data[j];

                if (next.status === engine_off) continue;

                const nextTimeMs = new Date(next.time).getTime();
                const timeDiff = nextTimeMs - currTimeMs;

                if (timeDiff > 5 * 60 * 1000) break; // over 5 min

                const oilChange = Math.abs(next.oil_lite - curr.oil_lite);
                if (oilChange > 30) {
                    //console.log(`ข้ามช่วงเวลา: จาก ${curr.oil_lite} → ${next.oil_lite} ภายใน 5 นาที (ต่างกัน ${oilChange})`);
                    isVolatile = true;
                    break;
                }
            }

            if (isVolatile) {
                prevValid = curr;
                continue;
            }

            if (oilDiff > 30 && startOil !== null ) {
                const rangeDiff = Math.abs(prevValid.oil_lite - startOil);
    
                // ตรวจสอบว่าเป็น sensor ดีดหรือไม่
                const prevTime = new Date(curr.time).getTime();
                const oilBeforeJump = prevValid.oil_lite;
    
                let isFalseJump = false;
    
                for (let j = i + 1; j < data.length; j++) {
                    const next = data[j];
    
                    if (next.status === engine_off) continue;
    
                    const nextTime = new Date(next.time).getTime();
                    const timeDiff = nextTime - prevTime;
    
                    if (timeDiff > 15 * 60 * 1000) break; // เกิน 15 นาทีแล้ว
    
                    const rollbackDiff = Math.abs(next.oil_lite - oilBeforeJump);
                    if (rollbackDiff < 5) {
                        isFalseJump = true;
                        //console.log(`เจอค่าไฟดีดขึ้น (จาก ${prevValid.oil_lite} ไป ${curr.oil_lite}) แล้วกลับลงมาเป็น ${next.oil_lite} ภายใน 15 นาที`);
                        break;
                    }
                }

                if (!isFalseJump) {
                    // นับเป็นการเติมน้ำมันจริง
                    //console.log(`เติมน้ำมัน: จาก ${startOil} เวลา ${startTime} ถึง ${prevValid.oil_lite} เวลา ${prevValid.time}, ต่างกัน ${rangeDiff}`);
                    //rangeOil++;

                    totalLiter += rangeDiff;
    
                    // เริ่มช่วงใหม่
                    startOil = curr.oil_lite;
                    //startTime = curr.time;
                    prevValid = curr;
                    //console.log(`จาก ${startOil} เวลา ${startTime} ถึง ${prevValid.oil_lite} เวลา ${prevValid.time}`);
                    continue;
                }
            }
    
            prevValid = curr;
        }

        if (startOil !== null && prevValid && startOil !== prevValid.oil_lite) {
            const rangeDiff = Math.abs(prevValid.oil_lite - startOil);
            //console.log(`(ปิดจบ) เติมน้ำมัน: จาก ${startOil} เวลา ${startTime} ถึง ${prevValid.oil_lite} เวลา ${prevValid.time}, ต่างกัน ${rangeDiff}`);
            //rangeOil++;

            totalLiter += rangeDiff;
        }
    
        //console.log("รวมจำนวนช่วงเติมน้ำมัน =", rangeOil);
        //console.log("totalLiter =", totalLiter);
        return totalLiter;
    };
    
    return (
        <>
            <Label text={t("report-oil")} type="header" />
            <Divider className="mt-2 mb-4"></Divider>
            <FilterReport
                // infomation="number-of-choosable-vehicle-equals-to-31-divided-by-number-of-days-in-choosing-days-(round-down-and-10-maximum-vehicles)"
                onExportClicked={handleExport}
                eventId="oil"
                type="oil"
                isFetchingData={fetching}
                filterInput={[
                    "customer",
                    "fleet",
                    "date",
                    "vehicle",
                    "oil-price"
                ]}
                onSearchClicked={search}
                dataLength={rows?.length}
                isFetchingBase64={fetchingBase64}
            ></FilterReport>

            {fetching ? (
                <div style={{ height: "80vh", marginTop: "-10vh" }}>
                    <Skeleton width="100%" height="100%" />
                </div>
            ) : rows?.length ? (
                <>
                    <div
                        className={`w-full
                        flex flex-col gap-10
                        mt-10
            `}
                        ref={chartCapture}
                    >
                        {rows.map((r, i) => (
                            <>
                                {r.length ? (
                                    <>
                                        <CustomChart
                                            xAxisName="Datetime ( yyyy-mm-dd hh:mm:ss )"
                                            yAxisName="Oil Level ( lite )"
                                            labels={r.map((d) =>
                                                convertDate(new Date(d.time))
                                            )}
                                            datasets={[
                                                {
                                                    type: "line",
                                                    label: t("in-zone"),
                                                    data: r.map((_data, i) =>
                                                        r[i].status ==
                                                            t("in-zone") ||
                                                        (i > 0 &&
                                                            r[i - 1].status ==
                                                                t("in-zone") &&
                                                            r[i].status !==
                                                                t("in-zone"))
                                                            ? r[i].oil_lite
                                                            : null
                                                    ),
                                                     borderColor:
                                                        "rgba(161, 106, 106)",
                                                    backgroundColor:
                                                        "rgba(161, 106, 106, .75)",
                                                    fill: true
                                                },
                                                {
                                                    type: "line",
                                                    label: t("out-zone"),
                                                    data: r.map((_data, i) =>
                                                        r[i].status ==
                                                            t("out-zone") ||
                                                        (i > 0 &&
                                                            r[i - 1].status ==
                                                                t("out-zone") &&
                                                            r[i].status !==
                                                                t("out-zone"))
                                                            ? r[i].oil_lite
                                                            : null
                                                    ),
                                                    borderColor:
                                                        "rgba(237, 139, 33)",
                                                    backgroundColor:
                                                        "rgba(237, 139, .75)",
                                                    fill: true
                                                },
                                                {
                                                    type: "line",
                                                    label: t("exceeding-speed"),
                                                    data: r.map((_data, i) =>
                                                        r[i].status ==
                                                            t(
                                                                "exceeding-speed"
                                                            ) ||
                                                        (i > 0 &&
                                                            r[i - 1].status ==
                                                                t(
                                                                    "exceeding-speed"
                                                                ) &&
                                                            r[i].status !==
                                                                t(
                                                                    "exceeding-speed"
                                                                ))
                                                            ? r[i].oil_lite
                                                            : null
                                                    ),
                                                    borderColor:
                                                        "rgba(255, 0, 0)",
                                                    backgroundColor:
                                                        "rgba(255, 0, 0, .75)",
                                                    fill: true
                                                },
                                                {
                                                    type: "line",
                                                    label: t("idle-engine"),
                                                    data: r.map((_data, i) =>
                                                        r[i].status ==
                                                            t("idle-engine") ||
                                                        (i > 0 &&
                                                            r[i - 1].status ==
                                                                t(
                                                                    "idle-engine"
                                                                ) &&
                                                            r[i].status !==
                                                                t(
                                                                    "idle-engine"
                                                                ))
                                                            ? r[i].oil_lite
                                                            : null
                                                    ),
                                                    borderColor:
                                                        "rgba(256, 4, 252)",
                                                    backgroundColor:
                                                        "rgba(256, 4, 252, .75)",
                                                    fill: true
                                                },
                                                {
                                                    type: "line",
                                                    label: t("engine-on"),
                                                    data: r.map((_data, i) =>
                                                        r[i].status ==
                                                            t("engine-on") ||
                                                        (i > 0 &&
                                                            r[i - 1].status ==
                                                                t(
                                                                    "engine-on"
                                                                ) &&
                                                            r[i].status !==
                                                                t("engine-on"))
                                                            ? r[i].oil_lite
                                                            : null
                                                    ),
                                                    borderColor:
                                                        "rgba(51, 204, 51)",
                                                    backgroundColor:
                                                        "rgba(51, 204, 51, .75)",
                                                    fill: true
                                                },
                                                {
                                                    type: "line",
                                                    label: t("engine-off"),
                                                    data: r.map((_data, i) =>
                                                        r[i].status ==
                                                            t("engine-off") ||
                                                        (i > 0 &&
                                                            r[i - 1].status ==
                                                                t(
                                                                    "engine-off"
                                                                ) &&
                                                            r[i].status !==
                                                                t("engine-off"))
                                                            ? r[i].oil_lite
                                                            : null
                                                    ),
                                                    borderColor:
                                                        "rgba(242, 243, 244)",
                                                    backgroundColor:
                                                        "rgba(242, 243, 244, .75)",
                                                    fill: true
                                                },
                                                {
                                                    type: "line",
                                                    label: t("normal-status"),
                                                    data: r.map((_data, i) =>
                                                        (r[i].status !==
                                                            t("engine-off") &&
                                                            r[i].status !==
                                                                t(
                                                                    "idle-engine"
                                                                )) ||
                                                        (i > 0 &&
                                                            r[i - 1].status !==
                                                                t(
                                                                    "engine-off"
                                                                ) &&
                                                            r[i - 1].status !==
                                                                t(
                                                                    "idle-engine"
                                                                ) &&
                                                            (r[i].status ==
                                                                t(
                                                                    "engine-off"
                                                                ) ||
                                                                r[i].status ==
                                                                    t(
                                                                        "idle-engine"
                                                                    )))
                                                            ? r[i].oil_lite
                                                            : null
                                                    ),
                                                    borderColor:
                                                        "rgba(207, 254, 170)",
                                                    backgroundColor:
                                                        "rgba(207, 254, 170, .75)",
                                                    fill: true
                                                }
                                            ]}
                                            chartTitle={
                                                t(
                                                    "table-shows-oil-level-of-the-vehicle"
                                                ) +
                                                " " +
                                                r[0].license_plate
                                            }
                                            max={r[0].max_fuel}
                                            afterBodyCallback={(
                                                context: [
                                                    { [key: string]: unknown }
                                                ]
                                            ) => {
                                                const index = context[0]
                                                    .dataIndex as number;
                                                const dp = r[index];
                                                return `${t("status")}: ${
                                                    dp.status
                                                }
${t("location")}: ${dp.location}
${t("distance-(km)")}: ${dp.distance_km}
${t("speed")}: ${dp.speed} km/hr`;
                                            }}
                                            labelCallback={(context: {
                                                [key: string]: unknown;
                                            }) => {
                                                const index =
                                                    (context.dataIndex as number) ||
                                                    0;
                                                const data = (
                                                    context.dataset as {
                                                        [key: string]: number[];
                                                    }
                                                ).data[index];
                                                return (
                                                    " " +
                                                    data +
                                                    " " +
                                                    t("liter")
                                                );
                                            }}
                                            additionalInfo={[
                                                `${t(
                                                    "total-liter"
                                                )}: ${totalLiter[i].toFixed(
                                                    2
                                                )} ${t("liter")}`,
                                                `${t(
                                                    "fuel-consumption-ratio"
                                                )}: ${fuelConsumption[i]} ${t(
                                                    "km/liter"
                                                )}`,
                                                `${t(
                                                    "total-oil-price"
                                                )}: ${totalPrice[i].toFixed(
                                                    2
                                                )} ${t("baht")}`
                                            ]}
                                        />
                                    </>
                                ) : (
                                    <>
                                        <CustomChart />
                                    </>
                                )}
                            </>
                        ))}
                    </div>
                </>
            ) : (
                <></>
            )}
            {isNoData ? (
                <div className="ml-4 mt-10">{t("not-found")}</div>
            ) : (
                <></>
            )}
        </>
    );
}
