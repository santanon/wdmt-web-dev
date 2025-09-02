import { AxiosError } from "axios";
import { t } from "i18next";
import { AlertError, AlertSuccess } from "shared/services/alertService";
import { axiosBaseInstance } from "shared/services/axiosService";
import { getUserInfo } from "shared/util/localstorageUtil";

export async function putEditedData(
  form: FormData,
  id: number,
  menu: string,
  language: string
) {
  try {
    const token = getUserInfo();
    const res = await axiosBaseInstance.put(
      `${import.meta.env.VITE_ERP_BASE_URL}/${
        menu == "device-serial"
          ? "deviceserial"
          : menu == "master-code"
          ? "mastercode"
          : menu == "vehicle-model"
          ? "vehiclemodel"
          : menu == "user-account"
          ? "useraccount"
          : menu
      }/${id}`,
      form,
      {
        headers: {
          "Content-Type": `${
            menu == "customer" ||
            menu == "address" ||
            menu == "person" ||
            menu == "vehicle"
              ? "multipart/form-data"
              : "application/json"
          }`,
          Authorization: "Bearer " + token,
        },
      }
    );

    if (res.status == 200) {
      const result = await AlertSuccess(t("edited-successfully"));
      if (result) return true;
    }
  } catch (err) {
    let errMsg: string;

    if (err instanceof AxiosError) {
      errMsg =
        language == "th"
          ? err.response?.data.message.th
          : language == "en"
          ? err.response?.data.message.en
          : "";
    } else if (err instanceof Error) {
      errMsg = err.message;
    } else {
      errMsg = JSON.stringify(err);
    }

    AlertError(t("error-occur"), errMsg);
  }
}
