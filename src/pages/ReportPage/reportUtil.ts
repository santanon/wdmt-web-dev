/* eslint-disable @typescript-eslint/no-explicit-any */
import { t } from "i18next";
import { AlertSuccess, AlertWarning } from "shared/services/alertService";
import { axiosBaseInstance } from "shared/services/axiosService";
import { getLang, getUserInfoKey } from "shared/util/localstorageUtil";

export type ReportType = 'activity' | 'playback' | 'lostsignal' | 'disobey' | 'driverlicense';
export type ExportType = "pdf" | "xlsx";


const profileId = getUserInfoKey("profileId");

const getUrl = (val: IFilterPayload, report: ReportType, type: ExportType) => {
    return `${
                import.meta.env.VITE_BASE_URL
            }/api/v1/report/${report}/export/${profileId}?fleetId=${
                val?.fleetId !== "0" ? val?.fleetId : ""
            }&customerId=${
                val?.customerId ?? ""
            }&lan=${getLang()}&export=${type}`;
}

const exportFile = async (val: IFilterPayload, report: ReportType, type: ExportType) => {
    try {
        const url = getUrl(val, report, type);
        const res: any = await axiosBaseInstance.post(url, val);
        const { status, statusText } = res;
        if (status === 200) {
            AlertSuccess(t('success'), t('report-creating'));
            return true;
        } else {
            AlertWarning(t("error-occur"), statusText.toString());
            return false;
        }
    } catch (e: any) {
        console.log('export error');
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
        return false;
    }
}

export const exportPDF = (val: IFilterPayload, report: ReportType) => exportFile(val,report, 'pdf');
export const exportExcel = (val: IFilterPayload, report: ReportType) => exportFile(val,report, 'xlsx');