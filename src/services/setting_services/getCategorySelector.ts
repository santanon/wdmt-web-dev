import { CategorySelector } from "interfaces/setting_type/mastercodeType";
import { axiosBaseInstance } from "shared/services/axiosService";
import { headers } from "shared/setting/headers";
import { getUserInfo } from "shared/util/localstorageUtil";

export default async function getCategorySelector(
  setCategorySelector: React.Dispatch<
    React.SetStateAction<CategorySelector | undefined>
  >
) {
  try {
    const token = getUserInfo();

    const res = await axiosBaseInstance.get(
      `${import.meta.env.VITE_ERP_BASE_URL}/mastercode/category/select`,
      {
        headers: {
          ...headers,
          Authorization: "Bearer " + token,
        },
      }
    );
    setCategorySelector(res.data);
  } catch (err) {
    console.log(err);
  }
}
