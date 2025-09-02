import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
// import { v4 as uuidv4 } from "uuid";
import { getSelector } from "services/setting_services/getSelector";
import Input from "components/setting_component/Input/Input";
import InputFrame from "components/setting_component/Input/InputFrame";
import Divider from "components/setting_component/Table/Divider";
import {
    addOEditDeviceSerialState,
    setImeiSerial,
    setSerialId
} from "store/setting_slice/addOEdit/addOEditDeviceSerialSlice";
import { SendDeviceSerial } from "interfaces/setting_type/deviceSerialType";
import { ErrorPopUpType } from "interfaces/setting_type/componentType";
import { errorPopUpState } from "store/setting_slice/errorPopUpSlice";
import Selector from "components/setting_component/Input/Selector";
import Frame from "components/setting_component/Layout/Frame";
import { MasterCodeSelector } from "interfaces/setting_type/mastercodeType";
import { t } from "i18next";
import { useGetPermissionQuery } from "store/setting_slice/settingApiSlice";

interface Props {
    scrollToElem: React.RefObject<HTMLDivElement>;
}

export default function AddNewDeviceSerial({ scrollToElem }: Props) {
    const [selectorData, setSelectorData] = useState<MasterCodeSelector>();

    const location = useLocation();
    const segments = location.pathname.split("/").splice(2);
    const menu = segments[0];
    const addNew1OId = segments[1];
    const addNew2OEdit = segments[2];
    // const addNew2 = segments[3];

    const dispatch = useDispatch();
    const addOEditDeviceSerial: SendDeviceSerial = useSelector(
        addOEditDeviceSerialState
    );
    const errorPopUp: ErrorPopUpType = useSelector(errorPopUpState);
    const permission = useGetPermissionQuery();

    // useEffect
    useEffect(() => {
        getSelector(setSelectorData, "device-serial");
    }, []);

    return (
        <Frame
            breadCrumbs={menu !== "device-serial"}
            pb={menu !== "device-serial" ? "long" : null}
        >
            <Divider
                title={t("device-extra-device-detail")}
                scrollToElem={scrollToElem}
            />
            <InputFrame>
                <Input
                    label={t("serial-id") + "*"}
                    placeholder={t("serial-id")}
                    type="regular"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        (menu == "device-serial" &&
                            !permission.data!.mapPermission.button431)
                    }
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        dispatch(setSerialId(e.currentTarget.value));
                    }}
                    required={
                        errorPopUp.active &&
                        !addOEditDeviceSerial.deviceSerial.serial_id
                    }
                    defaultValue={addOEditDeviceSerial.deviceSerial.serial_id}
                />
                <Selector
                    label={t("type/gps-model/accessory") + "*"}
                    type="selector"
                    selectorData={selectorData?.response[0]}
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        (menu == "device-serial" &&
                            !permission.data!.mapPermission.button431)
                    }
                    required={
                        errorPopUp.active &&
                        !addOEditDeviceSerial.deviceSerial.device_type_code_id
                    }
                    defaultValue={addOEditDeviceSerial.deviceSerial.device_type}
                />
                <Input
                    label="IMEI"
                    placeholder="IMEI"
                    type="regular"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        (menu == "device-serial" &&
                            !permission.data!.mapPermission.button431)
                    }
                    defaultValue={addOEditDeviceSerial.deviceSerial.imei_serial}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        dispatch(setImeiSerial(e.currentTarget.value));
                    }}
                />

                <Input
                    label={t("createDate")}
                    placeholder={t("createDate")}
                    type="date-time"
                    disabled
                    defaultValue={addOEditDeviceSerial.deviceSerial.create_date}
                />
            </InputFrame>
        </Frame>
    );
}
