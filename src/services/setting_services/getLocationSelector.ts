import { AddressSelector } from "interfaces/setting_type/addressType";
import { axiosBaseInstance } from "shared/services/axiosService";
import { headers } from "shared/setting/headers";
import { getUserInfo } from "shared/util/localstorageUtil";

export default async function getLocationSelector(
  setLocationSelector: React.Dispatch<
    React.SetStateAction<AddressSelector | undefined>
  >
) {
  try {
    const token = getUserInfo();
    const res = await axiosBaseInstance.get(
      `${import.meta.env.VITE_ERP_BASE_URL}/address/select`,
      {
        headers: {
          ...headers,
          Authorization: "Bearer " + token,
        },
      }
    );
    setLocationSelector(res.data);
  } catch (err) {
    console.log(err);
  }
}
