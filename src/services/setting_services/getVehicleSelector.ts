import React from "react";
import {
  BrandSelector,
  ModelSelector,
} from "interfaces/setting_type/vehicleType";
import { headers } from "shared/setting/headers";
import { axiosBaseInstance } from "shared/services/axiosService";
import axios from "axios";
import { getUserInfo } from "shared/util/localstorageUtil";

export async function getBrandSelector(
  setBrandSelector: React.Dispatch<
    React.SetStateAction<BrandSelector | undefined>
  >
) {
  try {
    const token = getUserInfo();
    const res = await axiosBaseInstance.get(
      `${import.meta.env.VITE_ERP_BASE_URL}/vehiclemodel/brand/select`,
      {
        headers: {
          ...headers,
          Authorization: "Bearer " + token,
        },
      }
    );
    setBrandSelector(res.data);
  } catch (err) {
    console.log(err);
  }
}

export async function getModelSelector(
  setModelSelector: React.Dispatch<
    React.SetStateAction<ModelSelector | undefined>
  >,
  brand_name: string
) {
  try {
    const token = getUserInfo();
    const res = await axiosBaseInstance.get(
      `${
        import.meta.env.VITE_ERP_BASE_URL
      }/vehiclemodel/model/select?brand=${brand_name}`,
      {
        headers: {
          ...headers,
          Authorization: "Bearer " + token,
        },
      }
    );
    setModelSelector(res.data);
  } catch (err) {
    if (axios.isAxiosError(err)) {
      console.log(err.response?.data);
    }
  }
}
