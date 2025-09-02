import React from "react";
import {
  DistrictSelector,
  ProvinceSelector,
  SubDistrictSelector,
} from "interfaces/setting_type/addressType";
import { headers } from "shared/setting/headers";
import { axiosBaseInstance } from "shared/services/axiosService";
import { getUserInfo } from "shared/util/localstorageUtil";

export async function getProvinceSelector(
  setProvinceSelector: React.Dispatch<
    React.SetStateAction<ProvinceSelector | undefined>
  >
) {
  try {
    const token = getUserInfo();
    const res = await axiosBaseInstance.get(
      `${import.meta.env.VITE_ERP_BASE_URL}/address/province/select`,
      {
        headers: {
          ...headers,
          Authorization: "Bearer " + token,
        },
      }
    );
    setProvinceSelector(res.data);
  } catch (err) {
    console.log(err);
  }
}

export async function getDistrictSelector(
  setDistrictSelector: React.Dispatch<
    React.SetStateAction<DistrictSelector | undefined>
  >,
  province: string
) {
  try {
    const token = getUserInfo();

    const res = await axiosBaseInstance.get(
      `${
        import.meta.env.VITE_ERP_BASE_URL
      }/address/district/select?province=${province}`,
      {
        headers: {
          ...headers,
          Authorization: "Bearer " + token,
        },
      }
    );
    setDistrictSelector(res.data);
  } catch (err) {
    console.log(err);
  }
}

export async function getSubDistrictSelector(
  setSubDistrictSelector: React.Dispatch<
    React.SetStateAction<SubDistrictSelector | undefined>
  >,
  province: string,
  district: string
) {
  try {
    const token = getUserInfo();
    const res = await axiosBaseInstance.get(
      `${
        import.meta.env.VITE_ERP_BASE_URL
      }/address/subdistrict/select?province=${province}&district=${district}`,
      {
        headers: {
          ...headers,
          Authorization: "Bearer " + token,
        },
      }
    );
    setSubDistrictSelector(res.data);
  } catch (err) {
    console.log(err);
  }
}
