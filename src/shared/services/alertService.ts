/* eslint-disable @typescript-eslint/no-explicit-any */
import Swal from "sweetalert2";
import { t } from "i18next";
import { AxiosError } from "axios";
import "./alertService.css";

const confirmText = "ok";
const cancelText = "cancel";

export const AlertSuccess = async (
    title: string,
    text?: string,
    confirmButtonText = confirmText
) => {
    const result = await Alerts(
        "success",
        title,
        text ?? "",
        t(confirmButtonText)
    );
    return result;
};

export const AlertError = async (
    title: string,
    text: string,
    confirmButtonText = confirmText
) => {
    const result = await Alerts("error", title, text, t(confirmButtonText));
    return result;
};

export const AlertErrorFromResponse = async (
    resp:
        | {
            message: string;
            result: string[];
        }
        | AxiosError
) => {
    if (resp instanceof AxiosError) {
        console.error("Error Axios:", resp);
        let text = "";
        if (resp.response?.status === 400) {
            text = t("validation-error");
        } else {
            text = t("system-error");
        }
        return await Alerts("error", t("error-occur"), text, t(confirmText));
    }

    const { message, result } = resp;
    let text = "";
    if (message === "save-error" || message === "system-error") {
        text = t(message);
    } else if (message === "validation-error") {
        text = t(result ?? "validation-error", { keySeparator: "." });
    } else if (
        message === "import-error" &&
        (result as any).cause === "validation-error"
    ) {
        const params = result as any;
        text = t(message, {
            cause: params.field,
            etaPlanDesc: params.etaPlanDesc
        });
    } else {
        text = t(message, {
            ...result,
            keySeparator: ".",
            skipOnVariables: false,
            interpolation: {
                escapeValue: false
            }
        });
    }

    return await Alerts("error", t("error-occur"), text, t(confirmText));
};

export const AlertWarning = (
    title: string,
    text: string,
    confirmButtonText = confirmText
) => {
    Alerts("warning", title, text, t(confirmButtonText));
};

export const AlertInfo = (
    title: string,
    text: string,
    confirmButtonText = confirmText
) => {
    Alerts("info", title, text, t(confirmButtonText));
};

export const AlertQuestion = (
    title: string,
    text: string,
    confirmButtonText = confirmText
) => {
    Alerts("question", title, text, t(confirmButtonText));
};

export const AlertConfirm = async (
    type: "warning" | "question" = "warning",
    title: string,
    text: string,
    confirmButtonText = confirmText,
    cancelButtonText = cancelText
) => {
    const ans = await Swal.fire({
        icon: type,
        title,
        text,
        confirmButtonText: t(confirmButtonText),
        cancelButtonText: t(cancelButtonText),
        confirmButtonColor: "#003E51",
        showCancelButton: true,
        heightAuto: false
    });
    return ans?.value;
};

export const Alerts = async (
    type: "success" | "error" | "warning" | "info" | "question",
    title: string,
    text: string,
    confirmButtonText?: string,
    cancelButtonText?: string,
    showCancelButton = false
) => {
    const result = await Swal.fire({
        icon: type,
        title,
        text,
        confirmButtonText,
        cancelButtonText,
        heightAuto: false,
        confirmButtonColor: "#003E51",
        showCancelButton
    });
    if (result?.isConfirmed) {
        return true;
    } else if (result?.isDismissed) {
        return false;
    } else {
        return result.value || result.isDismissed;
    }
};

