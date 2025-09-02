import { PersonSelector } from "interfaces/setting_type/personType";
import { axiosBaseInstance } from "shared/services/axiosService";
import { headers } from "shared/setting/headers";
import { getUserInfo } from "shared/util/localstorageUtil";

export default async function getPersonSelector(
  setPersonSelector: React.Dispatch<
    React.SetStateAction<PersonSelector | undefined>
  >,
  role?: string
) {
  try {
    const token = getUserInfo();
    const res = await axiosBaseInstance.get(
      `${import.meta.env.VITE_ERP_BASE_URL}/person/select${
        role ? `?role=${role}` : ""
      }`,
      {
        headers: {
          ...headers,
          Authorization: "Bearer " + token,
        },
      }
    );
    setPersonSelector(res.data);
  } catch (err) {
    console.log(err);
  }
}
