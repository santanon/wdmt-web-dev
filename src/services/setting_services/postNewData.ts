import axios from "axios";
import { t } from "i18next";
import { AlertError, AlertSuccess } from "shared/services/alertService";
import { axiosBaseInstance } from "shared/services/axiosService";
import { getUserInfo } from "shared/util/localstorageUtil";

export async function postNewData(
  form: FormData,
  menu: string,
  language: string
) {
  try {
    const token = getUserInfo();
    const res = await axiosBaseInstance.post(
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
      }`,
      form,
      {
        headers: {
          "Content-Type": `${
            menu == "customer" ||
            menu == "address" ||
            menu == "person" ||
            menu == "vehicle" ||
            menu == "document"
              ? "multipart/form-data"
              : "application/json"
          }`,
          Authorization: "Bearer " + token,
        },
      }
    );

    if (res.status == 201) {
      const result = await AlertSuccess(t("added-successfully"));
      if (result) return true;
    }
  } catch (err) {
    console.log(err);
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
