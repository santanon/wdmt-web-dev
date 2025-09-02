import axios from "axios";
import { t } from "i18next";
import { AlertError, AlertSuccess } from "shared/services/alertService";
import { axiosBaseInstance } from "shared/services/axiosService";
import { getUserInfo } from "shared/util/localstorageUtil";

export async function resetPasswordAPI(new_password: string, language: string) {
    try {
        const token = getUserInfo();

        await axiosBaseInstance.put(
            `${import.meta.env.VITE_ERP_BASE_URL}/useraccount/reset-password`,
            {
                new_password: new_password,
            },
            {
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": "Bearer " + token,
                },
            }
        )

        AlertSuccess(t("edited-successfully"));
    } catch (err) {
        console.error(String(err));
        if (axios.isAxiosError(err)) {
            AlertError(
                t("error-occur"),
                language == "th"
                    ? err.response?.data.message.th
                    : language == "en"
                        ? err.response?.data.message.en
                        : ""
            );
        }
    }
}