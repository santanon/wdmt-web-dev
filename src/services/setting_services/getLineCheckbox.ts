import { LineCheckbox } from "interfaces/setting_type/notificationType";
import { axiosBaseInstance } from "shared/services/axiosService";
import { headers } from "shared/setting/headers";
import { getUserInfo } from "shared/util/localstorageUtil";

export const getLineCheckbox = async (
  setLineGroup: React.Dispatch<React.SetStateAction<LineCheckbox | undefined>>
) => {
  try {
    const token = getUserInfo();
    const response = await axiosBaseInstance.get(
      `${import.meta.env.VITE_ERP_BASE_URL}/line/select`,
      {
        headers: {
          ...headers,
          Authorization: "Bearer " + token,
        },
      }
    );
    setLineGroup(response.data);
  } catch (err) {
    console.log(err);
  }
};
