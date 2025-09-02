import { AxiosError } from "axios";
import { t } from "i18next";
import { AlertError, AlertSuccess } from "shared/services/alertService";
import { headers } from "shared/setting/headers";
import i18next from "i18next";
import { axiosBaseInstance } from "shared/services/axiosService";
import { getUserInfo } from "shared/util/localstorageUtil";

export async function deleteData(id: number, module: string, form: FormData) {
  try {
    const token = getUserInfo();

    if (module == "device-serial") module = "deviceserial";
    else if (module == "master-code") module = "mastercode";
    else if (module == "user-account") module = "useraccount";
    else if (module == "vehicle-model") module = "vehiclemodel";
    const res = await axiosBaseInstance.delete(
      `${import.meta.env.VITE_ERP_BASE_URL}/${module}/${id}`,
      {
        data: form,
        headers: {
          ...headers,
          Authorization: "Bearer " + token,
        },
      }
    );

    if (res.status == 200) {
      const result = await AlertSuccess(t("deleted-successfully"));
      if (result) return true;
    }
  } catch (err) {
    console.log(err);
    AlertError(
      t("error-occur"),
      err instanceof AxiosError
        ? i18next.language == "th"
          ? err.response?.data.message.th
          : i18next.language == "en"
          ? err.response?.data.message.en
          : err.response?.data.message.cn
        : err
    );
  }
}
