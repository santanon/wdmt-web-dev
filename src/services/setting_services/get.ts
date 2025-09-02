import { AxiosResponse } from "axios";
import { Oil } from "interfaces/report_type/oil_report_type";
import { BufferFile } from "interfaces/setting_type/documentType";
import { FleetTree, VehicleInFleet } from "interfaces/setting_type/fleetType";
import {
  DriverWithFleet,
  PersonSelector,
} from "interfaces/setting_type/personType";
import { VehicleSelector } from "interfaces/setting_type/vehicleType";
import { Dispatch, SetStateAction } from "react";
import { AlertWarning } from "shared/services/alertService";
import { axiosBaseInstance } from "shared/services/axiosService";
import { headers } from "shared/setting/headers";
import { getUserInfo } from "shared/util/localstorageUtil";

export async function getFleetTree(
  setFleetTree: Dispatch<
    SetStateAction<FleetTree["response"]["fleets"] | undefined>
  >
) {
  try {
    const token = getUserInfo();
    const res: AxiosResponse<FleetTree> = await axiosBaseInstance.get(
      `${import.meta.env.VITE_ERP_BASE_URL}/fleet/tree`,
      {
        headers: {
          ...headers,
          Authorization: "Bearer " + token,
        },
      }
    );

    setFleetTree(res.data.response.fleets);
  } catch (err) {
    console.log(err);
  }
}

export async function getVehicleByFleet(
  fleet_id: number,
  setVehicleByFleet: Dispatch<
    SetStateAction<VehicleSelector["response"]["vehicle"] | undefined>
  >,
  signal: AbortSignal
) {
  try {
    const token = getUserInfo();
    const res: AxiosResponse<VehicleSelector> = await axiosBaseInstance.get(
      `${
        import.meta.env.VITE_ERP_BASE_URL
      }/vehicle/select?fleet_id=${fleet_id}`,
      {
        headers: {
          ...headers,
          Authorization: "Bearer " + token,
        },
        signal: signal,
      }
    );

    setVehicleByFleet(res.data.response.vehicle);

    if (!res.data.response.vehicle.length)
      AlertWarning("ไม่พบข้อมูล", "ไม่พบข้อมูล");
  } catch (err) {
    console.log(err);
  }
}

export async function getVehicleInFleet(
  setVehicleInFleet: Dispatch<
    SetStateAction<VehicleInFleet["response"] | undefined>
  >
) {
  try {
    const token = getUserInfo();
    const res: AxiosResponse<VehicleInFleet> = await axiosBaseInstance.get(
      `${import.meta.env.VITE_ERP_BASE_URL}/fleet/manage/search?search=`,
      {
        headers: {
          ...headers,
          Authorization: "Bearer " + token,
        },
      }
    );

    setVehicleInFleet(res.data.response);

    if (!res.data.response.length) AlertWarning("Warning", "ไม่พบข้อมูล");
  } catch (err) {
    console.log(err);
  }
}

export async function getOilReportBuffer(
  body: IFilterPayload & {
    images: string[];
    lang: string;
    headers: string[];
    bodyKey: string[];
    reportTitle: string;
    data: { [key: string]: string | number }[][];
    licensePlateList: string[];
    fuelConsumption?: string[];
    totalPrice?: number[];
    totalLiter?: number[];
  }
) {
  try {
    const token = getUserInfo();
    const res: AxiosResponse<BufferFile> = await axiosBaseInstance.post(
      `${import.meta.env.VITE_BASE_URL}/api/v1/report/oil/buffer`,

      // `${import.meta.env.VITE_ERP_BASE_URL}/report/oil/buffer`,
      //`http://localhost:3001/report/oil/buffer`,
      body,
      {
        headers: {
          ...headers,
          Authorization: "Bearer " + token,
        },
      }
    );
    console.log(res.data);

    if (res.status == 200) return res.data;
  } catch (err) {
    console.log(err);
    return false;
  }
}

export async function getDriverByFleetId(
  fleet_id: number,
  setPersonSelector: Dispatch<SetStateAction<PersonSelector | undefined>>
) {
  try {
    const token = getUserInfo();
    const res: AxiosResponse<PersonSelector> = await axiosBaseInstance.get(
      `${import.meta.env.VITE_ERP_BASE_URL}/person/fleet/${fleet_id}`,
      {
        headers: {
          ...headers,
          Authorization: "Bearer " + token,
        },
      }
    );

    console.log(res.data);

    setPersonSelector(res.data);
  } catch (err) {
    console.log(err);
  }
}
export async function getDriver(
  fleet_id: number,
  setDriverByFleetId: Dispatch<
    SetStateAction<PersonSelector["response"]["persons"] | undefined>
  >,
  signal: AbortSignal
) {
  try {
    const token = getUserInfo();
    const res: AxiosResponse<PersonSelector> = await axiosBaseInstance.get(
      `${
        import.meta.env.VITE_ERP_BASE_URL
      }/person/select?role=driver&fleet_id=${fleet_id}`,
      {
        headers: {
          ...headers,
          Authorization: "Bearer " + token,
        },
        signal: signal,
      }
    );

    setDriverByFleetId(res.data.response.persons);

    if (!res.data.response.persons.length)
      AlertWarning("Warning", "ไม่พบข้อมูล");
  } catch (err) {
    console.log(err);
  }
}

export async function getAllDriverNFleet(
  setDriverByFleetId: Dispatch<
    SetStateAction<DriverWithFleet["response"] | undefined>
  >
) {
  try {
    const token = getUserInfo();
    const res: AxiosResponse<DriverWithFleet> = await axiosBaseInstance.get(
      `${import.meta.env.VITE_ERP_BASE_URL}/person/manage/search?search=`,
      {
        headers: {
          ...headers,
          Authorization: "Bearer " + token,
        },
      }
    );

    setDriverByFleetId(res.data.response);
  } catch (err) {
    console.log(err);
  }
}

export async function getOilReport(body: IFilterPayload) {
  try {
    const token = getUserInfo();
    const res: AxiosResponse<Oil> = await axiosBaseInstance.post(
      `${import.meta.env.VITE_BASE_URL}/api/v1/report/oil`,
      body,
      {
        headers: {
          ...headers,
          Authorization: "Bearer " + token,
        },
      }
    );

    return res.data.response.oil_data;
  } catch (err) {
    console.log(err);
  }
}

export async function getAdditionalData(
  vehId: number,
  lang: "th" | "en" | "cn"
) {
  try {
    const token = getUserInfo();

    const res: AxiosResponse<{
      response: {
        fleetName: string;
        driverName: string;
        Province: string;
      };
    }> = await axiosBaseInstance.get(
      `${
        import.meta.env.VITE_BASE_URL
      }/api/v1/report/additional/${vehId}/${lang}`,

      // `${import.meta.env.VITE_ERP_BASE_URL}/report/additional/${vehId}/${lang}`,
      //`http://localhost:3001/report/additional/${vehId}/${lang}`,
      {
        headers: {
          ...headers,
          Authorization: "Bearer " + token,
        },
      }
    );

    return res.data.response;
  } catch (err) {
    console.log(err);
  }
}
