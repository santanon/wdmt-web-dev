import { Data } from "interfaces/setting_type/dataType";
import { Notification } from "interfaces/setting_type/notificationType";
import { Base64 } from "js-base64";
import React from "react";
import { axiosBaseInstance } from "shared/services/axiosService";
import { headers } from "shared/setting/headers";
import { getUserInfo } from "shared/util/localstorageUtil";

// Get ข้อมูลในส่วนของหน้า Main
export async function getData(
    setData: React.Dispatch<React.SetStateAction<Data | undefined>>,
    module: string,
    signal: AbortSignal,
    setLoading: React.Dispatch<React.SetStateAction<boolean>>
): Promise<void> {
    try {
        const token = Base64.encode(JSON.stringify(getUserInfo()));
        if (module == "device-serial") module = "deviceserial";
        else if (module == "master-code") module = "mastercode";
        else if (module == "vehicle-model") module = "vehiclemodel";
        else if (module == "user-account") module = "useraccount";
        const url = new URL(window.location.href);
        const filter = url.searchParams.get("filter");

        const res = await axiosBaseInstance.get(
            `${import.meta.env.VITE_ERP_BASE_URL}/${module}?${
                filter ? `filter=${filter}` : ""
            }`,
            {
                headers: {
                    ...headers,
                    Authorization: "Bearer " + token
                },
                signal: signal,
                method: "GET"
            }
        );

        setData(res.data);
    } catch (err) {
        console.log(err);
    } finally {
        if (!signal.aborted) setLoading(false);
    }
}

export async function getNotification(
    setNotification: React.Dispatch<
        React.SetStateAction<Notification | undefined>
    >,
    fleetId: string,
    eventId: string,
    filter: string
) {
    try {
        const token = getUserInfo();
        const response = await axiosBaseInstance.get(
            `${
                import.meta.env.VITE_ERP_BASE_URL
            }/notification/fleet/${fleetId}/event/${eventId}?filter=${filter}`,
            {
                headers: {
                    ...headers,
                    Authorization: "Bearer " + token
                }
            }
        );

        setNotification(response.data);
    } catch (err) {
        console.log(err);
    }
}
