import { ClassSelector } from "interfaces/setting_type/mastercodeType";
import { axiosBaseInstance } from "shared/services/axiosService";
import { headers } from "shared/setting/headers";
import { getUserInfo } from "shared/util/localstorageUtil";

export default async function getClassSelector(
  setClassSelector: React.Dispatch<
    React.SetStateAction<ClassSelector | undefined>
  >,
  category: string
) {
  try {
    const token = getUserInfo();
    const res = await axiosBaseInstance.get(
      `${
        import.meta.env.VITE_ERP_BASE_URL
      }/mastercode/class/select?category=${category}`,
      {
        headers: {
          ...headers,
          Authorization: "Bearer " + token,
        },
      }
    );
    setClassSelector(res.data);
  } catch (err) {
    console.log(err);
  }
}
