import { DeviceSerialSelector } from "interfaces/setting_type/deviceType";
import { axiosBaseInstance } from "shared/services/axiosService";
import { headers } from "shared/setting/headers";
import { getUserInfo } from "shared/util/localstorageUtil";

export default async function getDeviceSerialSelector(
  setDeviceSerialSelector: React.Dispatch<
    React.SetStateAction<DeviceSerialSelector | undefined>
  >,
  deviceType: string
) {
  try {
    const token = getUserInfo();
    const res = await axiosBaseInstance.get(
      `${
        import.meta.env.VITE_ERP_BASE_URL
      }/deviceserial/select?type=${deviceType}`,
      {
        headers: {
          ...headers,
          Authorization: "Bearer " + token,
        },
      }
    );
    setDeviceSerialSelector(res.data);
  } catch (err) {
    console.log(err);
  }
}
