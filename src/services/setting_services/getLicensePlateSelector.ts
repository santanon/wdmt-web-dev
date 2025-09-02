import { VehicleSelector } from "interfaces/setting_type/vehicleType";
import { axiosBaseInstance } from "shared/services/axiosService";
import { headers } from "shared/setting/headers";
import { getUserInfo } from "shared/util/localstorageUtil";

export default async function getLicensePlateSelector(
  setLicensePlateSelector: React.Dispatch<
    React.SetStateAction<VehicleSelector | undefined>
  >
) {
  try {
    const token = getUserInfo();
    const res = await axiosBaseInstance.get(
      `${import.meta.env.VITE_ERP_BASE_URL}/vehicle/select`,
      {
        headers: {
          ...headers,
          Authorization: "Bearer " + token,
        },
      }
    );
    setLicensePlateSelector(res.data);
  } catch (err) {
    console.log(err);
  }
}
