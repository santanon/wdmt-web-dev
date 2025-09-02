import { ProfileSelector } from "interfaces/setting_type/profileType";
import { Base64 } from "js-base64";
import { axiosBaseInstance } from "shared/services/axiosService";
import { headers } from "shared/setting/headers";
import { getUserInfo } from "shared/util/localstorageUtil";

export async function getProfileSelector(
    setProfileSelector: React.Dispatch<
        React.SetStateAction<ProfileSelector | undefined>
    >
) {
    try {
        const token = Base64.encode(JSON.stringify(getUserInfo()));
        const res = await axiosBaseInstance.get(
            `${import.meta.env.VITE_ERP_BASE_URL}/profile/select`,
            {
                headers: {
                    ...headers,
                    Authorization: "Bearer " + token
                }
            }
        );
        setProfileSelector(res.data);
    } catch (err) {
        console.log(err);
    }
}

export async function getProfileSelect() {
    try {
        const token = Base64.encode(JSON.stringify(getUserInfo()));
        const res = await axiosBaseInstance.get(
            `${import.meta.env.VITE_ERP_BASE_URL}/profile/select`,
            {
                headers: {
                    ...headers,
                    Authorization: "Bearer " + token
                }
            }
        );

        return res.data.response.profiles;
    } catch (err) {
        console.log(err);
    }
}
