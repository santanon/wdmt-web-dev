import { AxiosError } from "axios";
import { IndividualData } from "interfaces/setting_type/dataType";
import React, { Dispatch, SetStateAction } from "react";
import { NavigateFunction } from "react-router-dom";
import { axiosBaseInstance } from "shared/services/axiosService";
import { headers } from "shared/setting/headers";
import { getUserInfo } from "shared/util/localstorageUtil";

export async function getIndividualData(
  id: string,
  setDataIndividal: React.Dispatch<
    React.SetStateAction<IndividualData | undefined>
  >,
  module: string,
  setLoading: Dispatch<SetStateAction<boolean>>,
  navigate: NavigateFunction
): Promise<void> {
  try {
    const token = getUserInfo();
    if (module == "device-serial") module = "deviceserial";
    else if (module == "master-code") module = "mastercode";
    else if (module == "vehicle-model") module = "vehiclemodel";
    else if (module == "user-account") module = "useraccount";
    const res = await axiosBaseInstance.get(
      `${import.meta.env.VITE_ERP_BASE_URL}/${module}/${id}`,
      {
        headers: {
          ...headers,
          Authorization: "Bearer " + token,
        },
      }
    );

    setDataIndividal(res.data);
  } catch (err) {
    console.log(err);
    if (err instanceof AxiosError && err.response?.data.status == 2) {
      const menu = location.pathname.split("/")[2];
      console.log(menu);
      navigate("/setting/" + menu);
    }
  } finally {
    setLoading(false);
  }
}
