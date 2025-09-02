import { AxiosResponse } from "axios";
import {
  CopyFleet,
  MoveFleet,
  RemoveFleet,
} from "interfaces/setting_type/fleetType";
import {
  CopyPerson,
  MovePerson,
  RemovePerson,
} from "interfaces/setting_type/personType";
import { AlertError, AlertSuccess } from "shared/services/alertService";
import { headers } from "shared/setting/headers";
import { Base64PdfFile } from "interfaces/setting_type/documentType";
import { axiosBaseInstance } from "shared/services/axiosService";
import { getUserInfo } from "shared/util/localstorageUtil";

export const postFleetManageMove = async (body: MoveFleet) => {
  try {
    const token = getUserInfo();
    const res = await axiosBaseInstance.post(
      `${import.meta.env.VITE_ERP_BASE_URL}/fleet/manage/move`,
      body,
      {
        headers: {
          ...headers,
          Authorization: "Bearer " + token,
        },
      }
    );

    if (res) {
      await AlertSuccess("สำเร็จ", "สำเร็จ");
      return true;
    }
  } catch (err) {
    console.log(err);
    AlertError("Error Occurs", JSON.stringify(err));

    return false;
  }
};

export const postFleetManageCopy = async (body: CopyFleet) => {
  try {
    const token = getUserInfo();
    const res = await axiosBaseInstance.post(
      `${import.meta.env.VITE_ERP_BASE_URL}/fleet/manage/copy`,
      body,
      {
        headers: {
          ...headers,
          Authorization: "Bearer " + token,
        },
      }
    );
    if (res) {
      await AlertSuccess("สำเร็จ", "สำเร็จ");
      return true;
    }
  } catch (err) {
    console.log(err);
    AlertError("Error Occurs", JSON.stringify(err));

    return false;
  }
};

export const postFleetManageRemove = async (body: RemoveFleet) => {
  try {
    const token = getUserInfo();
    const res = await axiosBaseInstance.post(
      `${import.meta.env.VITE_ERP_BASE_URL}/fleet/manage/remove`,
      body,
      {
        headers: {
          ...headers,
          Authorization: "Bearer " + token,
        },
      }
    );
    if (res) {
      await AlertSuccess("สำเร็จ", "สำเร็จ");
      return true;
    }
  } catch (err) {
    console.log(err);
    AlertError("Error Occurs", JSON.stringify(err));

    return false;
  }
};

export const postNewDriver = async (body: {
  person_id: number | null;
  vehicle_id: number;
}) => {
  try {
    const token = getUserInfo();
    const res = await axiosBaseInstance.post(
      `${import.meta.env.VITE_ERP_BASE_URL}/vehicle/update/driver`,
      body,
      {
        headers: {
          ...headers,
          Authorization: "Bearer " + token,
        },
      }
    );
    if (res) {
      await AlertSuccess("สำเร็จ", "สำเร็จ");
      return true;
    }
  } catch (err) {
    console.log(err);
    AlertError("Error Occurs", JSON.stringify(err));

    return false;
  }
};

export const postMoveDriver = async (body: MovePerson) => {
  try {
    const token = getUserInfo();
    const res = await axiosBaseInstance.post(
      `${import.meta.env.VITE_ERP_BASE_URL}/person/manage/move`,
      body,
      {
        headers: {
          ...headers,
          Authorization: "Bearer " + token,
        },
      }
    );
    if (res) {
      await AlertSuccess("Success", "สำเร็จ");
      return true;
    }
  } catch (err) {
    console.log(err);
    AlertError("Error Occurs", JSON.stringify(err));

    return false;
  }
};

export const postCopyDriver = async (body: CopyPerson) => {
  try {
    const token = getUserInfo();
    const res = await axiosBaseInstance.post(
      `${import.meta.env.VITE_ERP_BASE_URL}/person/manage/copy`,
      body,
      {
        headers: {
          ...headers,
          Authorization: "Bearer " + token,
        },
      }
    );
    if (res) {
      await AlertSuccess("Success", "สำเร็จ");
      return true;
    }
  } catch (err) {
    console.log(err);
    AlertError("Error Occurs", JSON.stringify(err));

    return false;
  }
};

export const postRemoveDriver = async (body: RemovePerson) => {
  try {
    const token = getUserInfo();
    const res = await axiosBaseInstance.post(
      `${import.meta.env.VITE_ERP_BASE_URL}/person/manage/remove`,
      body,
      {
        headers: {
          ...headers,
          Authorization: "Bearer " + token,
        },
      }
    );
    if (res) {
      await AlertSuccess("Success", "สำเร็จ");
      return true;
    }
  } catch (err) {
    console.log(err);
    AlertError("Error Occurs", JSON.stringify(err));

    return false;
  }
};

export const getOilReportPdf = async (
  body: IFilterPayload & { images: string[] }
) => {
  try {
    const token = getUserInfo();
    const res: AxiosResponse<Base64PdfFile> = await axiosBaseInstance.post(
      `${import.meta.env.VITE_ERP_BASE_URL}/report/oil/pdf`,
      body,
      {
        headers: {
          ...headers,
          Authorization: "Bearer " + token,
        },
      }
    );
    return res.data.response.base64;
  } catch (err) {
    console.log(err);
    return false;
  }
};
