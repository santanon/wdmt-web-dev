import { jsPDF } from "jspdf";
import autoTable, {
    CellDef,
    Pos,
    RowInput,
    Settings,
    Styles,
    Table
} from "jspdf-autotable";
import "assets/jsPdf/fonts";
import i18next, { TFunction, t } from "i18next";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
import imageLogo from "assets/Logo.png";
import { formatSalary } from "../../shared/util/format";
import thFont from "assets/fonts/THSarabunNew.ttf";
import { getAdditionalData } from "services/setting_services/get";
import logo from "assets/Logo.png";
import thFontBold from "assets/fonts/THSarabunNew Bold.ttf";
import { currentDate } from "shared/setting/jsFunction";

dayjs.extend(utc);
dayjs.extend(timezone);

declare class HookData {
    table: Table;
    pageNumber: number;
    pageCount: number;
    settings: Settings;
    doc: jsPDF;
    cursor: Pos | null;
}

type HeaderKey = keyof IReportResultRowItem | string;
type BodySelectorFn = (row: IReportResultRowItem) => string | CellDef;
type BodySelector = keyof IReportResultRowItem | BodySelectorFn;

type PdfReportOptions = {
    t: TFunction;
    title: string;
    headers: HeaderKey[];
    data: IReportResultRowItem[];
    bodySelectors?: BodySelector[];
    columnStyles?: { [key: string]: Partial<Styles> };
    fileName?: string;
};

const mapHeader = (t: TFunction, headers: string[]) => {
    return headers.map(
        (header) =>
            ({
                title:
                    t(`report-export-header-${header}`) !=
                    `report-export-header-${header}`
                        ? t(`report-export-header-${header}`)
                        : t(`${header}`),
                styles: {
                    halign: "center"
                }
            } as CellDef)
    );
};

const defaultFieldFormatter = (
    t: TFunction,
    fieldName: string,
    value: string | number | undefined = ""
): string | number | CellDef => {
    switch (fieldName) {
        case "timestamp":
            if (!value) {
                return "-";
            }
            return dayjs(value).utc(false).format("DD/MM/YYYY HH:mm:ss");

        case "lat":
        case "lon":
            return Number(value || 0).toFixed(8);

        case "location":
        case "registration":
            return {
                content: value,
                styles: {
                    halign: "left"
                }
            };

        case "temperature":
            if (value == -99999) {
                return t("no-data");
            }

            if (!value) {
                return "-";
            }

            return value;

        case "distance":
            if (value == null) {
                return "-";
            }
            return formatSalary(Number(value), 0);
        case "distanceTotal":
            if (value == null) {
                return "-";
            }
            return formatSalary(Number(value), 0);

        default:
            return value + "";
    }
};

const mapBody = (
    t: TFunction,
    headers: HeaderKey[],
    data: IReportResultRowItem[],
    bodySelectors?: BodySelector[]
): RowInput[] => {
    return data
        .map((row) => {
            if (!bodySelectors) {
                return headers.map((header) =>
                    defaultFieldFormatter(t, header, (<never>row)[header])
                );
            }

            return bodySelectors.map((selector) => {
                if (typeof selector === "function") {
                    return selector(row);
                }

                return defaultFieldFormatter(t, selector, row[selector]);
            });
        })
        .map((rowCells) =>
            rowCells.map((text) => {
                if (typeof text !== "string") {
                    return text;
                }

                return {
                    content: text,
                    styles: {
                        halign: "center"
                    }
                } as CellDef;
            })
        );
};

const FONT = "THSarabunNew";
const TOTAL_PAGES_EXP = "{total_pages_count_string}";
const PDF_FILENAME = "Report";

const createFileName = (fileName: string) =>
    `${fileName}_${dayjs().format("YYYYMMDD_HHmmss")}.pdf`;

const pdfReport = ({
    t,
    data,
    title,
    headers,
    bodySelectors,
    columnStyles = {
        1: {
            cellWidth: 26
        }
    },
    fileName = PDF_FILENAME
}: PdfReportOptions) => {
    const doc = new jsPDF("l", "mm", [297, 210]);

    doc.setLanguage("th");
    doc.setFont(FONT, "normal");

    autoTable(doc, {
        margin: {
            top: 30
        },
        head: [mapHeader(t, headers)],
        body: mapBody(t, headers, data, bodySelectors),
        willDrawPage: ({ doc, settings }: HookData) => {
            doc.addImage(imageLogo, "PNG", settings.margin.left, 15, 15, 10);
            doc.setFontSize(18);
            doc.setFont(FONT, "bold");
            doc.text(t(title), 35, 22);
        },
        didDrawPage: ({ doc, pageNumber }: HookData) => {
            const pageText = `${pageNumber} of ${TOTAL_PAGES_EXP}`;
            doc.setFont(FONT, "normal");
            doc.setFontSize(12);

            doc.text(
                pageText,
                doc.internal.pageSize.width -
                    doc.getStringUnitWidth(pageText) +
                    TOTAL_PAGES_EXP.length -
                    6,
                20,
                {
                    align: "right"
                }
            );
        },
        tableLineWidth: 0.2,
        styles: {
            font: FONT,
            fontStyle: "normal",
            lineWidth: 0.2
        },
        columnStyles
    });

    doc.putTotalPages(TOTAL_PAGES_EXP);

    return {
        save: () => {
            doc.save(createFileName(fileName));
        },
        output: () => {
            return doc.output("bloburl");
        }
    };
};

export default pdfReport;

const formatTime = (time: string | number) => {
    const millSec = new Date(time).getTime();
    const milSecIn7Hour = 7 * 60 * 60 * 1000;
    const thaiTime = new Date(millSec - milSecIn7Hour).toLocaleString("en-GB");
    return thaiTime;
};

const isTime = (time: string | number) => {
    const regEx = new RegExp("time", "i");
    return regEx.test(time.toString().toLowerCase());
};

export const convertObjectsToStringArray = (
    data: { [key: string]: string | number }[],
    bodyKey: string[]
) => {
    const arr: (string | number)[][] = [];

    for (const i in data) {
        const dataPoint = data[i];

        const stringArr: (string | number)[] = [Number(i) + 1];

        for (const key of bodyKey) {
            stringArr.push(
                isTime(key) ? formatTime(dataPoint[key]) : dataPoint[key]
            );
        }

        arr.push(stringArr);
    }

    return arr;
};

export const exportDataNChartToPDF = async (
    data: { [key: string]: string | number }[][],
    images: string[],
    headers: string[],
    bodyKey: string[],
    reportTitle: string,
    licensePlateList: string[],
    vehIds: number[],
    fuelConsumption?: string[],
    totalLiter?: number[],
    totalPrice?: number[]
) => {
    // a4 210*297
    const chartSize = [1520, 760];
    const doc = new jsPDF();
    doc.addFont(thFont, thFont, "normal");
    doc.addFont(thFontBold, thFontBold, "bold");
    doc.setLanguage("th");
    let runningPage = 1;

    for (const vehicleIndex in data) {
        if (data[vehicleIndex].length) {
            const additionalData = await getAdditionalData(
                vehIds[vehicleIndex],
                i18next.language as "th" | "en" | "cn"
            );

            const d = data[vehicleIndex];

            const tableHeaders = [t("no"), ...headers];
            const body = convertObjectsToStringArray(
                data[vehicleIndex],
                bodyKey
            );

            doc.addImage(logo, "png", 15, 10, 386 * 0.1, 232 * 0.1);
            doc.setFont(thFontBold, "bold");
            doc.setFontSize(25);
            doc.text(reportTitle, 90, 18);
            doc.setFont(thFont, "normal");
            doc.setFontSize(15);
            doc.text(`${t("fleet")}: ${additionalData?.fleetName}`, 15, 40);
            doc.addImage(
                images[vehicleIndex],
                "jpeg",
                20,
                45,
                chartSize[0] * 0.12,
                chartSize[1] * 0.12
            );

            doc.text(
                t("licensePlate") +
                    ": " +
                    licensePlateList[vehicleIndex] +
                    " " +
                    additionalData?.Province,
                15,
                145
            );
            doc.text(t("driver") + ": " + additionalData?.driverName, 105, 145);

            !isNaN(d[0].distance_km as number)
                ? doc.text(
                      t("distance-(km)") +
                          ": " +
                          d[data[vehicleIndex].length - 1].distance_km,
                      15,
                      155
                  )
                : null;

            fuelConsumption
                ? doc.text(
                      `${t("fuel-consumption-ratio")}: ${
                          fuelConsumption[vehicleIndex]
                      } ${t("km/liter")}`,
                      105,
                      155
                  )
                : null;

            totalLiter
                ? doc.text(
                      `${t("total-liter")}: ${totalLiter[vehicleIndex]} ${t(
                          "liter"
                      )}`,
                      15,
                      165
                  )
                : null;

            totalPrice
                ? doc.text(
                      `${t("total-oil-price")}: ${totalPrice[vehicleIndex]} ${t(
                          "baht"
                      )}`,
                      105,
                      165
                  )
                : null;

            autoTable(doc, {
                head: [tableHeaders],
                body: body,
                theme: "grid",
                styles: {
                    font: thFont
                },
                headStyles: { fillColor: [48, 132, 188] },
                rowPageBreak: "avoid",
                margin: {
                    top:
                        !fuelConsumption || !totalPrice || !totalLiter
                            ? 165
                            : 175
                },
                willDrawPage: (data) => {
                    data.settings.margin.top = 14.44;
                    doc.text(runningPage.toString(), 200, 10);
                    runningPage++;
                }
            });

            if (vehicleIndex !== (data.length - 1).toString()) doc.addPage();
            runningPage++;
        }
    }

    doc.save(`${reportTitle} ${currentDate()}.pdf`);
};

