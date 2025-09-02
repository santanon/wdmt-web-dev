import { Base64 } from "js-base64";
import { axiosBaseInstance } from "shared/services/axiosService";
// import { axiosBaseInstance } from "shared/services/axiosService";
import { headers } from "shared/setting/headers";
import { bufferToFile } from "shared/setting/jsFunction";
import { getUserInfo } from "shared/util/localstorageUtil";

export async function getFeatureExcel(profile_id: number[]) {
    try {
        const token = Base64.encode(JSON.stringify(getUserInfo()));

        const res = await axiosBaseInstance.post(
            `/api/v1/report/feature`,
            {
                profile_id
            },
            {
                headers: {
                    ...headers,
                    Authorization: "Bearer " + token
                }
            }
        );

        const bufferData = res.data.response.data;

        bufferToFile(bufferData, "Permission.xlsx");
    } catch (err) {
        console.log(err);
    }
}
