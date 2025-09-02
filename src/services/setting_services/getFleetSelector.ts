import { FleetSelector } from "interfaces/setting_type/fleetType";
import { axiosBaseInstance } from "shared/services/axiosService";
import { headers } from "shared/setting/headers";
import { getUserInfo } from "shared/util/localstorageUtil";

export default async function getFleetSelector(
  setFleetSelector: React.Dispatch<
    React.SetStateAction<FleetSelector | undefined>
  >
) {
  try {
    const token = getUserInfo();
    const res = await axiosBaseInstance.get(
      `${import.meta.env.VITE_ERP_BASE_URL}/fleet/select`,
      {
        headers: {
          ...headers,
          Authorization: "Bearer " + token,
        },
      }
    );

    setFleetSelector(res.data);
  } catch (err) {
    console.log(err);
  }
}
