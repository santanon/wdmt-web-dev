import axios from "axios";
import i18next, { t } from "i18next";
import { Base64 } from "js-base64";
import { AlertError, AlertSuccess } from "shared/services/alertService";
import { axiosBaseInstance } from "shared/services/axiosService";
import { headers } from "shared/setting/headers";
import { bufferToFile } from "shared/setting/jsFunction";
import { getUserInfo } from "shared/util/localstorageUtil";

export async function getFile(id: number) {
    try {
        const token = Base64.encode(JSON.stringify(getUserInfo()));
        const res = await axiosBaseInstance.get(
            `${import.meta.env.VITE_ERP_BASE_URL}/document/download/${id}`,
            {
                headers: {
                    ...headers,
                    Authorization: "Bearer " + token
                }
            }
        );

        const fileName = res.data.response.document.document_name;
        const bufferData = res.data.response.document.value.data;

        bufferToFile(bufferData, fileName);
    } catch (err) {
        console.log(err);
    }
}

export const getDocumentTemplate = async (id: number) => {
    try {
        const token = Base64.encode(JSON.stringify(getUserInfo()));
        const res = await axiosBaseInstance.get(
            `${
                import.meta.env.VITE_ERP_BASE_URL
            }/document/documentTemplate/${id}`,
            {
                headers: {
                    ...headers,
                    Authorization: "Bearer " + token
                }
            }
        );

        const fileName = res.data.response.documentTemplate.document_name;
        const bufferData = res.data.response.documentTemplate.file.data;

        bufferToFile(bufferData, fileName);
    } catch (err) {
        console.log(err);
    }
};

export const getFleetFromProfileId = async () => {
    try {
        const token = Base64.encode(JSON.stringify(getUserInfo()));
        const res = await axiosBaseInstance.get(
            `${import.meta.env.VITE_ERP_BASE_URL}/document/fleet/update`,
            {
                headers: {
                    ...headers,
                    Authorization: "Bearer " + token
                }
            }
        );

        const fileName = res.data.response.name;
        const bufferData = res.data.response.buffer.data;

        bufferToFile(bufferData, fileName);
    } catch (err) {
        console.log(err);
    }
};

export const postNewFleetStructure = async (form: FormData) => {
    try {
        const token = Base64.encode(JSON.stringify(getUserInfo()));
        const res = await axiosBaseInstance.post(
            `${import.meta.env.VITE_ERP_BASE_URL}/document/fleet/create`,
            form,
            {
                headers: {
                    "Content-Type": "multipart/form-data",
                    Authorization: "Bearer " + token
                }
            }
        );

        if (res) {
            const result = await AlertSuccess(t("added-successfully"));
            if (result) location.reload();
        }
    } catch (err) {
        console.log(err);

        if (axios.isAxiosError(err)) {
            AlertError(
                t("error-occur"),
                i18next.language == "th"
                    ? err.response?.data.message.th
                    : i18next.language == "en"
                    ? err.response?.data.message.en
                    : ""
            );
        }
    }
};

export const postChangeFleetStructure = async (form: FormData) => {
    try {
        const token = Base64.encode(JSON.stringify(getUserInfo()));
        const res = await axiosBaseInstance.post(
            `${import.meta.env.VITE_ERP_BASE_URL}/document/fleet/update`,
            form,
            {
                headers: {
                    "Content-Type": "multipart/form-data",
                    Authorization: "Bearer " + token
                }
            }
        );

        if (res) {
            const result = await AlertSuccess(t("change-successfully"));
            if (result) location.reload();
        }
    } catch (err) {
        console.log(err);

        if (axios.isAxiosError(err)) {
            AlertError(
                t("error-occur"),
                i18next.language == "th"
                    ? err.response?.data.message.th
                    : i18next.language == "en"
                    ? err.response?.data.message.en
                    : ""
            );
        }
    }
};
