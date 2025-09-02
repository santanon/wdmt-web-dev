/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { MonitorHeartOutlined } from "@mui/icons-material";
import { Box, Stack } from "@mui/material";
import Dropdown from "components/components/dropdown/DropDown";
import HeaderSection from "components/components/header-section/HeaderSection";
import Label from "components/components/label/Label";

import { useEffect, useState } from "react";

import MonitorTracking from "./MonitorTracking";
import {
    getLang,
    getUserInfo,
    getUserInfoKey
} from "shared/util/localstorageUtil";
import MonitorHistory from "./MonitorHistory";
import AutoCompleteSingle from "components/components/auto-complete/AutoCompleteSingle";
import { useTranslation } from "react-i18next";
import { axiosBaseInstance } from "shared/services/axiosService";
import { useGetPermissionQuery } from "store/setting_slice/settingApiSlice";

const MonitorPage = () => {
    const { t, i18n } = useTranslation();

    const defaultVal = { id: 0, text: t("all") };

    const [customer, setCustomer] = useState(defaultVal);
    const [display, setDisplay] = useState("0");
    const [fleet, setFleet] = useState(defaultVal);
    const [fleetList, setFleetList] = useState([]);
    const [customerList, setCustomerList] = useState([]);
    const [rawCustomerList, setRawCustomerList] = useState([]);
    const [isNeedFileter, setIsNeedFileter] = useState(false);
    const permission = useGetPermissionQuery();

    const displayLists = [
        {
            label: t("tracking"),
            value: "0",
            permission_id: "menu201"
        },
        {
            label: t("trackingHistory"),
            value: "1",
            permission_id: "menu202"
        }
    ];

    const onDisplayChange = (val: any) => {
        setDisplay(val);
        setIsNeedFileter(true);
    };
    const onFleetChange = (val: any) => {
        setFleet(val);
        setIsNeedFileter(true);
    };
    const onCustomerChange = (val: any) => {
        setCustomer(val);
        setIsNeedFileter(false);
    };

    const getFleetList = async () => {
        const userInfo = getUserInfo();

        if (userInfo?.profileId) {
            const res = await axiosBaseInstance.get(
                `${import.meta.env.VITE_BASE_URL}/api/v1/lookup/fleet/${
                    userInfo?.profileId
                }`
            );

            const { data, status } = res;
            if (status === 200) {
                let list = data?.result ?? [];
                list = [{ id: 0, text: t("all") }, ...list];

                setFleetList(list);
            }
        }
    };

    const getCustomerList = async () => {
        const profileId = getUserInfoKey("profileId");
        const res = await axiosBaseInstance.get(
            `${
                import.meta.env.VITE_BASE_URL
            }/api/v1/lookup/customer/${profileId}?lan=${getLang()}`
        );
        const { status, data } = res;

        if (status === 200) {
            let list = data?.result ?? [];
            list = [{ id: 0, text: t("all") }, ...list];

            setCustomerList(list);
            setRawCustomerList(list);
        } else {
            setCustomerList([]);
            setRawCustomerList([]);
        }
    };

    const uniqueArray = (array: any[]): any[] => {
        return Array.from(new Set(array));
    };

    const handleVehicleListChange = (e: any) => {
        if (isNeedFileter && Array.isArray(e)) {
            const list = e.map((o: any) => o?.option_id);
            const uniqueCustomer = uniqueArray(list);
            const newCustomerList = rawCustomerList?.filter(
                (o: any) => uniqueCustomer.indexOf(o?.id) > -1
            );
            setCustomerList(newCustomerList);
        }
    };

    useEffect(() => {
        getFleetList();
        getCustomerList();
    }, [i18n.language]);

    return (
        <>
            <div className="flex flex-row">
                <HeaderSection
                    icon={<MonitorHeartOutlined />}
                    title={"monitor"}
                    mainTitle={"monitor"}
                />

                <Stack direction="row" spacing={2} className="w-10/12">
                    <Box
                        className="flex flex-col w-1/2"
                        sx={{ maxWidth: "340px" }}
                    >
                        <Label text={t("monitor-display")}></Label>
                        <Dropdown
                            options={displayLists.filter(
                                (d) =>
                                    permission.data?.mapPermission[
                                        d.permission_id
                                    ]
                            )}
                            value={display}
                            change={onDisplayChange}
                        ></Dropdown>
                    </Box>
                    <Box
                        className="flex flex-col w-1/2"
                        sx={{ maxWidth: "340px" }}
                    >
                        <Label text={t("fleet")}></Label>
                        <AutoCompleteSingle
                            option={fleetList}
                            value={fleet}
                            onChange={onFleetChange}
                            defaultValue={defaultVal}
                        ></AutoCompleteSingle>
                    </Box>
                    <Box
                        className="flex flex-col w-1/2"
                        sx={{ maxWidth: "340px" }}
                    >
                        <Label text={t("customer")}></Label>
                        <AutoCompleteSingle
                            option={customerList}
                            value={customer}
                            onChange={onCustomerChange}
                            defaultValue={defaultVal}
                        />
                    </Box>
                </Stack>
            </div>

            {display === "0" ? (
                <MonitorTracking
                    fleetId={fleet?.id}
                    customerId={customer?.id}
                    onVehicleListChange={handleVehicleListChange}
                />
            ) : (
                <MonitorHistory
                    fleetId={fleet?.id}
                    customerId={customer?.id}
                    onVehicleListChange={handleVehicleListChange}
                />
            )}
        </>
    );
};

export default MonitorPage;
