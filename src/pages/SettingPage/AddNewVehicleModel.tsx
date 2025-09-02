import React, { useEffect, useState } from "react";
// import { v4 as uuidv4 } from "uuid";
import Input from "components/setting_component/Input/Input";
import InputFrame from "components/setting_component/Input/InputFrame";
import Divider from "components/setting_component/Table/Divider";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";

import Selector from "components/setting_component/Input/Selector";
import { errorPopUpState } from "store/setting_slice/errorPopUpSlice";
import { ErrorPopUpType } from "interfaces/setting_type/componentType";
import Frame from "components/setting_component/Layout/Frame";
import { BrandSelector } from "interfaces/setting_type/vehicleType";
import { getBrandSelector } from "services/setting_services/getVehicleSelector";
import { SendVehicleModel } from "interfaces/setting_type/vehicleModelType";
import {
    addNewOEditVehicleModelState,
    setCc,
    setMaxEmptyVoltage1,
    setMaxEmptyVoltage2,
    setMaxEmptyVoltage3,
    setMaxFuel1,
    setMaxFuel2,
    setMaxFuel3,
    setMaxFuelVoltage1,
    setMaxFuelVoltage2,
    setMaxFuelVoltage3,
    setOil1,
    setOil2,
    setOil3,
    setVehicleModelModel
} from "store/setting_slice/addOEdit/addNewOEditVehicleModelSlice";
import { t } from "i18next";
import { MasterCodeSelector } from "interfaces/setting_type/mastercodeType";
import { getSelector } from "services/setting_services/getSelector";
import { useGetPermissionQuery } from "store/setting_slice/settingApiSlice";

export default function AddNewVehicleModel() {
    const [brandSelector, setBrandSelector] = useState<
        BrandSelector | undefined
    >();
    const [selector, setSelector] = useState<MasterCodeSelector>();

    const location = useLocation();
    const segments = location.pathname.split("/").splice(2);
    const menu = segments[0];
    const addNew1OId = segments[1];
    const addNew2OEdit = segments[2];
    // const addNew2 = segments[3];
    // const navigate = useNavigate();

    const dispatch = useDispatch();
    const addNewOEditVehicleModel: SendVehicleModel = useSelector(
        addNewOEditVehicleModelState
    );
    const errorPopUp: ErrorPopUpType = useSelector(errorPopUpState);
    const permission = useGetPermissionQuery();

    useEffect(() => {
        getBrandSelector(setBrandSelector);
        getSelector(setSelector, "vehicle-model");
    }, []);

    return (
        <Frame
            breadCrumbs={menu !== "vehicle-model"}
            pb={menu !== "vehicle-model" ? "long" : null}
        >
            <Divider title={t("vehicle-model-detail")} />
            <InputFrame>
                <Selector
                    label={t("brand") + "*"}
                    disabled={
                        !isNaN(Number(addNew1OId)) ||
                        !permission.data!.mapPermission.button435
                    }
                    type={"selector"}
                    brandSelector={brandSelector}
                    defaultValue={addNewOEditVehicleModel.vehicleModel.brand}
                    required={
                        errorPopUp.active &&
                        !addNewOEditVehicleModel.vehicleModel.brand
                    }
                />

                <Input
                    label={t("model") + "*"}
                    placeholder={t("model")}
                    type="regular"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        !permission.data!.mapPermission.button435
                    }
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        dispatch(setVehicleModelModel(e.currentTarget.value))
                    }
                    defaultValue={addNewOEditVehicleModel.vehicleModel.model}
                    required={
                        errorPopUp.active &&
                        !addNewOEditVehicleModel.vehicleModel.model
                    }
                />

                <Selector
                    label={t("vehicleType") + "*"}
                    type="selector"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        !permission.data!.mapPermission.button435
                    }
                    selectorData={selector?.response[1]}
                    defaultValue={
                        addNewOEditVehicleModel.vehicleModel.vehicle_type
                    }
                    required={
                        errorPopUp.active &&
                        !addNewOEditVehicleModel.vehicleModel
                            .vehicle_type_code_id
                    }
                />
            </InputFrame>

            <Divider title={t("additional-details")} />
            <InputFrame>
                <Input
                    label={t("cylinder-capacity")}
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        !permission.data!.mapPermission.button435
                    }
                    type={"number"}
                    defaultValue={addNewOEditVehicleModel.vehicleModel.cc}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        dispatch(setCc(Number(e.currentTarget.value)))
                    }
                />

                <Selector
                    label={t("status")}
                    type="selector"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        !permission.data!.mapPermission.button435
                    }
                    selectorData={selector?.response[0]}
                    defaultValue={
                        addNewOEditVehicleModel.vehicleModel.voltage_status
                    }
                />
            </InputFrame>
            <InputFrame>
                <Input
                    label={t("oil-level-1")}
                    placeholder={t("oil-level-1")}
                    type="checkbox-form"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        !permission.data!.mapPermission.button435
                    }
                    defaultValue={addNewOEditVehicleModel.vehicleModel.oil_1}
                    onChecked={(e: React.ChangeEvent<HTMLInputElement>) => {
                        dispatch(setOil1(e.currentTarget.checked));
                    }}
                />
                <Input
                    label={t("min-voltage-1")}
                    placeholder={t("min-voltage-1")}
                    type="number"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        !addNewOEditVehicleModel.vehicleModel.oil_1 ||
                        !permission.data!.mapPermission.button435
                    }
                    defaultValue={
                        addNewOEditVehicleModel.vehicleModel
                            .max_empty_voltage_1 ?? ""
                    }
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        dispatch(
                            setMaxEmptyVoltage1(Number(e.currentTarget.value))
                        )
                    }
                />
                <Input
                    label={t("max-voltage-1")}
                    placeholder={t("max-voltage-1")}
                    type="number"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        !addNewOEditVehicleModel.vehicleModel.oil_1 ||
                        !permission.data!.mapPermission.button435
                    }
                    defaultValue={
                        addNewOEditVehicleModel.vehicleModel
                            .max_fuel_voltage_1 ?? ""
                    }
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        dispatch(
                            setMaxFuelVoltage1(Number(e.currentTarget.value))
                        )
                    }
                />
                <Input
                    label={t("fuel-capacity-1")}
                    placeholder={t("fuel-capacity-1")}
                    type="number"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        !addNewOEditVehicleModel.vehicleModel.oil_1 ||
                        !permission.data!.mapPermission.button435
                    }
                    defaultValue={
                        addNewOEditVehicleModel.vehicleModel.max_fuel_1 ?? ""
                    }
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        dispatch(setMaxFuel1(Number(e.currentTarget.value)))
                    }
                />
            </InputFrame>
            <InputFrame>
                <Input
                    label={t("oil-level-2")}
                    placeholder={t("oil-level-2")}
                    type="checkbox-form"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        !permission.data!.mapPermission.button435
                    }
                    defaultValue={addNewOEditVehicleModel.vehicleModel.oil_2}
                    onChecked={(e: React.ChangeEvent<HTMLInputElement>) => {
                        dispatch(setOil2(e.currentTarget.checked));
                    }}
                />
                <Input
                    label={t("min-voltage-2")}
                    placeholder={t("min-voltage-2")}
                    type="number"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        !addNewOEditVehicleModel.vehicleModel.oil_2 ||
                        !permission.data!.mapPermission.button435
                    }
                    defaultValue={
                        addNewOEditVehicleModel.vehicleModel
                            .max_empty_voltage_2 ?? ""
                    }
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        dispatch(
                            setMaxEmptyVoltage2(Number(e.currentTarget.value))
                        )
                    }
                />
                <Input
                    label={t("max-voltage-2")}
                    placeholder={t("max-voltage-2")}
                    type="number"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        !addNewOEditVehicleModel.vehicleModel.oil_2 ||
                        !permission.data!.mapPermission.button435
                    }
                    defaultValue={
                        addNewOEditVehicleModel.vehicleModel
                            .max_fuel_voltage_2 ?? ""
                    }
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        dispatch(
                            setMaxFuelVoltage2(Number(e.currentTarget.value))
                        )
                    }
                />
                <Input
                    label={t("fuel-capacity-2")}
                    placeholder={t("fuel-capacity-2")}
                    type="number"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        !addNewOEditVehicleModel.vehicleModel.oil_2 ||
                        !permission.data!.mapPermission.button435
                    }
                    defaultValue={
                        addNewOEditVehicleModel.vehicleModel.max_fuel_2 ?? ""
                    }
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        dispatch(setMaxFuel2(Number(e.currentTarget.value)))
                    }
                />
            </InputFrame>
            <InputFrame>
                <Input
                    label={t("oil-level-3")}
                    placeholder={t("oil-level-3")}
                    type="checkbox-form"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        !permission.data!.mapPermission.button435
                    }
                    defaultValue={addNewOEditVehicleModel.vehicleModel.oil_3}
                    onChecked={(e: React.ChangeEvent<HTMLInputElement>) => {
                        dispatch(setOil3(e.currentTarget.checked));
                    }}
                />
                <Input
                    label={t("min-voltage-3")}
                    placeholder={t("min-voltage-3")}
                    type="number"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        !addNewOEditVehicleModel.vehicleModel.oil_3 ||
                        !permission.data!.mapPermission.button435
                    }
                    defaultValue={
                        addNewOEditVehicleModel.vehicleModel
                            .max_empty_voltage_3 ?? ""
                    }
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        dispatch(
                            setMaxEmptyVoltage3(Number(e.currentTarget.value))
                        )
                    }
                />
                <Input
                    label={t("max-voltage-3")}
                    placeholder={t("max-voltage-3")}
                    type="number"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        !addNewOEditVehicleModel.vehicleModel.oil_3 ||
                        !permission.data!.mapPermission.button435
                    }
                    defaultValue={
                        addNewOEditVehicleModel.vehicleModel
                            .max_fuel_voltage_3 ?? ""
                    }
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        dispatch(
                            setMaxFuelVoltage3(Number(e.currentTarget.value))
                        )
                    }
                />
                <Input
                    label={t("fuel-capacity-3")}
                    placeholder={t("fuel-capacity-3")}
                    type="number"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        !addNewOEditVehicleModel.vehicleModel.oil_3 ||
                        !permission.data!.mapPermission.button435
                    }
                    defaultValue={
                        addNewOEditVehicleModel.vehicleModel.max_fuel_3 ?? ""
                    }
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        dispatch(setMaxFuel3(Number(e.currentTarget.value)))
                    }
                />
            </InputFrame>
        </Frame>
    );
}
