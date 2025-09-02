import { CustomerSelector } from "interfaces/setting_type/customerType";
import { axiosBaseInstance } from "shared/services/axiosService";
import { headers } from "shared/setting/headers";
import { getUserInfo } from "shared/util/localstorageUtil";

export default async function getCustomerSelector(
  setCustomerSelector: React.Dispatch<
    React.SetStateAction<CustomerSelector | undefined>
  >
) {
  try {
    const token = getUserInfo();
    const res = await axiosBaseInstance.get(
      `${import.meta.env.VITE_ERP_BASE_URL}/customer/select`,
      {
        headers: {
          ...headers,
          Authorization: "Bearer " + token,
        },
      }
    );
    setCustomerSelector(res.data);
  } catch (err) {
    console.log(err);
  }
}
