import { Data } from "interfaces/setting_type/dataType";
import { axiosBaseInstance } from "shared/services/axiosService";
import { headers } from "shared/setting/headers";
import { getUserInfo } from "shared/util/localstorageUtil";
import { store } from "store/store";

export async function getPopUpData(
  setIndividualDataData: React.Dispatch<React.SetStateAction<Data | undefined>>,
  setPopUpLoading: React.Dispatch<React.SetStateAction<boolean>>,
  popUpType: string,
  search: string,
  menu: string,
  signal: AbortSignal
) {
  const fleetId = store.getState().addOEditNotification.notification.fleet_id;

  try {
    setIndividualDataData(undefined);
    const token = getUserInfo();
    setPopUpLoading(true);
    const res = await axiosBaseInstance.get(
      `${import.meta.env.VITE_ERP_BASE_URL}/${
        popUpType == "fleet"
          ? "fleet/tree"
          : popUpType == "customer_lessee"
          ? `customer?filter=${search}&rental=1`
          : menu == "notification"
          ? `vehicle/select?filter=${search}&fleet_id=${fleetId}`
          : `${popUpType}?filter=${search}${
              popUpType == "device"
                ? "&package=1"
                : menu == "fleet" || menu == "vehicle"
                ? "&role=driver"
                : menu == "user-account"
                ? "&role=user"
                : ""
            }`
      }`,
      {
        method: "GET",
        signal: signal,
        headers: {
          ...headers,
          Authorization: "Bearer " + token,
        },
      }
    );

    setIndividualDataData(res.data);
  } catch (err) {
    console.log(err);
  } finally {
    setPopUpLoading(false);
  }
}

export async function getVehicleByFleetId(
  setPopUpData: React.Dispatch<React.SetStateAction<Data | undefined>>,
  setPopUpLoading: React.Dispatch<React.SetStateAction<boolean>>,
  signal: AbortSignal,
  body: {
    fleetExist: number[];
  }
) {
  try {
    setPopUpLoading(true);
    setPopUpData(undefined);
    const token = getUserInfo();
    const res = await axiosBaseInstance.post(
      `${import.meta.env.VITE_ERP_BASE_URL}/vehicle/select/eta`,
      body,
      {
        method: "POST",
        signal: signal,
        headers: {
          ...headers,
          Authorization: "Bearer " + token,
        },
      }
    );

    setPopUpData(res.data);
  } catch (err) {
    console.log(err);
  } finally {
    setPopUpLoading(false);
  }
}
