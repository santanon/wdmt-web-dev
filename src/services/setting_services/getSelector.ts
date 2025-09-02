import { MasterCodeSelector } from "interfaces/setting_type/mastercodeType";
import { EventSelector, Zone } from "interfaces/setting_type/notificationType";
import React from "react";
import { axiosBaseInstance } from "shared/services/axiosService";
import { headers } from "shared/setting/headers";
import { getUserInfo } from "shared/util/localstorageUtil";

export async function getSelector(
    setSelectorData: React.Dispatch<
        React.SetStateAction<MasterCodeSelector | undefined>
    >,
    menu: string
): Promise<void> {
    try {
        const token = getUserInfo();
        const res = await axiosBaseInstance.get(
            `${import.meta.env.VITE_ERP_BASE_URL}/mastercode/select?${
                menu == "customer"
                    ? "category=customer&class=sales_type&category=customer&class=customer_type"
                    : menu == "person"
                    ? "category=person&class=title&category=role&class=null"
                    : menu == "address"
                    ? "category=address&class=null&category=address&class=person&category=address&class=customer"
                    : menu == "contact"
                    ? "category=contact&class=null"
                    : menu == "vehicle"
                    ? "category=vehicle&class=type&category=vehicle&class=registration_type&category=vehicle&class=registration_province"
                    : menu == "document"
                    ? "category=document&class=customer&category=document&class=person&category=document&class=address"
                    : menu == "card"
                    ? "category=card&class=null"
                    : menu == "device-serial"
                    ? "category=device&class=type"
                    : menu == "device"
                    ? "category=sim&class=type&category=device_config&class=loop_time_engine&category=device_config&class=gateway_port&category=device_config&class=ip_address&category=device_config&class=software_version&category=device_config&class=sms_server_number&category=device_config&class=sms_message_center&category=vehicle&class=driving_license&category=device_option&class=speed_alert&category=device_option&class=sos&category=device_option&class=camera&category=device_config&class=type"
                    : menu == "package"
                    ? "category=package&class=name&category=package&class=type"
                    : menu == "user-account"
                    ? "category=customer&class=customer_type&category=eta&class=select"
                    : menu == "vehicle-model"
                    ? "category=vehicle_model&class=voltage_status&category=vehicle&class=type"
                    : menu == "profile"
                    ? "category=eta&class=select"
                    : ""
            }`,
            {
                headers: {
                    ...headers,
                    Authorization: "Bearer " + token
                }
            }
        );

        setSelectorData(res.data);
    } catch (err) {
        console.log(err);
    }
}

export async function getEventSelector(
    setEventSelector: React.Dispatch<
        React.SetStateAction<EventSelector | undefined>
    >
) {
    try {
        const token = getUserInfo();
        const res = await axiosBaseInstance.get(
            `${import.meta.env.VITE_ERP_BASE_URL}/event/select`,
            {
                headers: {
                    ...headers,
                    Authorization: "Bearer " + token
                }
            }
        );
        setEventSelector(res.data);
    } catch (err) {
        console.log(err);
    }
}

export async function getZoneSelector(
    setZoneSelector: React.Dispatch<React.SetStateAction<Zone | undefined>>,
    fleet_id: number | null
) {
    try {
        console.log(!!fleet_id);
        const token = getUserInfo();
        const res = await axiosBaseInstance.get(
            `${import.meta.env.VITE_ERP_BASE_URL}/zone/select` +
                (fleet_id ? `?fleet_id=${fleet_id}` : ""),
            {
                headers: {
                    ...headers,
                    Authorization: "Bearer " + token
                }
            }
        );
        setZoneSelector(res.data);
    } catch (err) {
        console.log(err);
    }
}
