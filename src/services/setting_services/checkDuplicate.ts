import { AxiosError } from "axios";
import i18next, { t } from "i18next";
import { AlertError } from "shared/services/alertService";
import { axiosBaseInstance } from "shared/services/axiosService";
import { headers } from "shared/setting/headers";
import { getUserInfo } from "shared/util/localstorageUtil";

export async function checkDuplicatePerson(
  firstname: string,
  lastname: string
) {
  try {
    const token = getUserInfo();
    const res = await axiosBaseInstance.get(
      `${
        import.meta.env.VITE_ERP_BASE_URL
      }/person/check?firstname=${firstname}&lastname=${lastname}`,
      {
        headers: {
          ...headers,
          Authorization: "Bearer " + token,
        },
      }
    );

    if (res.status == 200) {
      return true;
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
          : ""
        : err
    );
  }
}
