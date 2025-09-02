import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { getSelector } from "services/setting_services/getSelector";
import Input from "components/setting_component/Input/Input";
import InputFrame from "components/setting_component/Input/InputFrame";
import Divider from "components/setting_component/Table/Divider";
import Selector from "components/setting_component/Input/Selector";
import {
    addOEditVehicleState,
    setDIW,
    setDLT,
    setFrameNo,
    setLicensePlate,
    setModelName,
    setNumberOfAxles,
    setNumberOfTires,
    setNumberOfWheels,
    setOl,
    setSCGL,
    setTLS,
    setVehicleName
} from "store/setting_slice/addOEdit/addOEditVehicleSlice";
import {
    BrandSelector,
    ModelSelector,
    SendVehicle
} from "interfaces/setting_type/vehicleType";
import Button from "components/setting_component/Button/Button";
import ButtonRightFrame from "components/setting_component/Button/ฺButtonRightFrame";
import {
    getBrandSelector,
    getModelSelector
} from "services/setting_services/getVehicleSelector";
import { v4 as uuidv4 } from "uuid";
import { setVehicleNew } from "store/setting_slice/addNewOAddExistSlice";
import { setDisplayVehicleInteract } from "store/setting_slice/displaySlice";
import { ErrorPopUpType } from "interfaces/setting_type/componentType";
import {
    errorPopUpState,
    setErrorPopUpState
} from "store/setting_slice/errorPopUpSlice";
import Frame from "components/setting_component/Layout/Frame";
import { MasterCodeSelector } from "interfaces/setting_type/mastercodeType";
import { t } from "i18next";
import { useGetPermissionQuery } from "store/setting_slice/settingApiSlice";

interface Props {
    scrollToElem?: React.RefObject<HTMLDivElement>;
}

export default function AddNewVehicle({ scrollToElem }: Props) {
    const [selectorData, setSelectorData] = useState<MasterCodeSelector>();
    const [brandSelector, setBrandSelector] = useState<BrandSelector>();
    const [modelSelector, setModelSelector] = useState<ModelSelector>();

    const scrollToDivElem = useRef<HTMLDivElement>(null);

    // Router
    const location = useLocation();
    const segments = location.pathname.split("/").splice(2);
    const menu = segments[0];
    const addNew1OId = segments[1];
    const addNew2OEdit = segments[2];
    // const addNew2 = segments[3];
    const navigate = useNavigate();

    // Redux
    const dispatch = useDispatch();
    const addOEditVehicle: SendVehicle = useSelector(addOEditVehicleState);
    const errorPopUp: ErrorPopUpType = useSelector(errorPopUpState);
    const permission = useGetPermissionQuery();

    // useEffect
    useEffect(() => {
        getSelector(setSelectorData, "vehicle");
    }, []);

    useEffect(() => {
        if (
            !addOEditVehicle.vehicle.brand_name &&
            !addOEditVehicle.vehicle.model_name
        ) {
            getBrandSelector(setBrandSelector);
        }
        if (
            (addOEditVehicle.vehicle.brand_name &&
                !addOEditVehicle.vehicle.model_name) ||
            (addOEditVehicle.vehicle.brand_name &&
                addOEditVehicle.vehicle.model_name)
        ) {
            getModelSelector(
                setModelSelector,
                addOEditVehicle.vehicle.brand_name
            );
        }
    }, [
        addOEditVehicle.vehicle.brand_name,
        addOEditVehicle.vehicle.model_name
    ]);

    useEffect(() => {
        if (!addOEditVehicle.vehicle.brand_name) dispatch(setModelName(""));
    }, [dispatch, addOEditVehicle.vehicle.brand_name]);

    const handleClickSave = () => {
        const vehicleData = addOEditVehicle.vehicle;
        const vehiclePermit = addOEditVehicle.vehiclePermit;
        const vehicleId = uuidv4();

        if (
            !vehicleData.frame_no ||
            !vehicleData.license_plate ||
            !vehicleData.model_name ||
            !vehicleData.registration_province_code_id ||
            !vehicleData.registration_type_code_id ||
            !vehicleData.brand_name ||
            isNaN(Number(vehicleData.number_of_axles)) ||
            isNaN(Number(vehicleData.number_of_tires)) ||
            isNaN(Number(vehicleData.number_of_wheels))
        ) {
            dispatch(
                setErrorPopUpState({
                    active: true,
                    message: t(
                        "please-fill-in-all-required-data-before-submitting"
                    )
                })
            );
            scrollToDivElem.current?.scrollIntoView({
                behavior: "smooth",
                block: "center",
                inline: "center"
            });
        } else {
            dispatch(
                setVehicleNew({
                    vehicle: { ...vehicleData, vehicle_id: vehicleId },
                    vehiclePermit: vehiclePermit,
                    vehicleRemark: [],
                })
            );
            dispatch(
                setDisplayVehicleInteract({
                    frame_no: vehicleData.frame_no,
                    license_plate: vehicleData.license_plate,
                    model_type:
                        vehicleData.brand_name + " " + vehicleData.model_name,
                    RowNum: null,
                    vehicle_id: vehicleId,
                    vehicle_type: "",
                    owner: 0
                })
            );
            navigate("..", { relative: "path" });
        }
    };

    return (
        <Frame
            breadCrumbs={menu !== "vehicle"}
            pb={menu !== "vehicle" ? "long" : null}
        >
            {/* ยานพาหนะ */}
            <Divider
                title={t("vehicle-detail")}
                scrollToElem={scrollToElem}
                scrollToDivElem={scrollToDivElem}
            />
            <InputFrame>
                <Input
                    label={t("licensePlate") + "*"}
                    placeholder={t("licensePlate")}
                    type="regular"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        (menu == "vehicle" &&
                            !permission.data!.mapPermission.button423)
                    }
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        dispatch(setLicensePlate(e.currentTarget.value));
                    }}
                    required={
                        errorPopUp.active &&
                        !addOEditVehicle.vehicle.license_plate
                    }
                    defaultValue={addOEditVehicle.vehicle.license_plate}
                />
                <Selector
                    label={t("provinceType") + "*"}
                    type="selector"
                    selectorData={selectorData?.response[2]}
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        (menu == "vehicle" &&
                            !permission.data!.mapPermission.button423)
                    }
                    required={
                        errorPopUp.active &&
                        !addOEditVehicle.vehicle.registration_province_code_id
                    }
                    defaultValue={addOEditVehicle.vehicle.registration_province}
                />
                <Input
                    label={t("frameNo") + "*"}
                    placeholder={t("frameNo")}
                    type="regular"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        (menu == "vehicle" &&
                            !permission.data!.mapPermission.button423)
                    }
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        dispatch(setFrameNo(e.currentTarget.value));
                    }}
                    required={
                        errorPopUp.active && !addOEditVehicle.vehicle.frame_no
                    }
                    defaultValue={addOEditVehicle.vehicle.frame_no}
                />
                <Selector
                    label={t("brand") + "*"}
                    type="selector"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        (menu == "vehicle" &&
                            !permission.data!.mapPermission.button423)
                    }
                    brandSelector={brandSelector}
                    required={
                        errorPopUp.active && !addOEditVehicle.vehicle.brand_name
                    }
                    defaultValue={addOEditVehicle.vehicle.brand_name}
                />
                <Selector
                    label={t("model") + "*"}
                    type="selector"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        !addOEditVehicle.vehicle.brand_name ||
                        (menu == "vehicle" &&
                            !permission.data!.mapPermission.button423)
                            ? true
                            : false
                    }
                    modelSelector={modelSelector}
                    required={
                        errorPopUp.active && !addOEditVehicle.vehicle.model_name
                    }
                    defaultValue={addOEditVehicle.vehicle.model_name}
                />
                <Selector
                    label={t("registrationType") + "*"}
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        (menu == "vehicle" &&
                            !permission.data!.mapPermission.button423)
                    }
                    type="selector"
                    selectorData={selectorData?.response[1]}
                    required={
                        errorPopUp.active &&
                        !addOEditVehicle.vehicle.registration_type_code_id
                    }
                    defaultValue={addOEditVehicle.vehicle.registration_type}
                />
                <Input
                    label={t("numberOfAxles") + "*"}
                    placeholder={t("numberOfAxles")}
                    type="number"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        (menu == "vehicle" &&
                            !permission.data!.mapPermission.button423)
                    }
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        dispatch(
                            setNumberOfAxles(Number(e.currentTarget.value))
                        );
                    }}
                    required={
                        errorPopUp.active &&
                        isNaN(Number(addOEditVehicle.vehicle.number_of_axles))
                    }
                    defaultValue={addOEditVehicle.vehicle.number_of_axles}
                />
                <Input
                    label={t("numberOfWheels") + "*"}
                    placeholder={t("numberOfWheels")}
                    type="number"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        (menu == "vehicle" &&
                            !permission.data!.mapPermission.button423)
                    }
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        dispatch(
                            setNumberOfWheels(Number(e.currentTarget.value))
                        );
                    }}
                    required={
                        errorPopUp.active &&
                        isNaN(Number(addOEditVehicle.vehicle.number_of_wheels))
                    }
                    defaultValue={addOEditVehicle.vehicle.number_of_wheels}
                />
                <Input
                    label={t("numberOfTires") + "*"}
                    placeholder={t("numberOfTires")}
                    type="number"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        (menu == "vehicle" &&
                            !permission.data!.mapPermission.button423)
                    }
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        dispatch(
                            setNumberOfTires(Number(e.currentTarget.value))
                        );
                    }}
                    required={
                        errorPopUp.active &&
                        isNaN(Number(addOEditVehicle.vehicle.number_of_tires))
                    }
                    defaultValue={addOEditVehicle.vehicle.number_of_tires}
                />
                <Input
                    label={t("vehicle-name") + "*"}
                    placeholder={t("vehicle-name")}
                    type="regular"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        (menu == "vehicle" &&
                            !permission.data!.mapPermission.button423)
                    }
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        dispatch(setVehicleName(e.currentTarget.value));
                    }}
                    required={
                        errorPopUp.active &&
                        isNaN(Number(addOEditVehicle.vehicle.vehicle_name))
                    }
                    defaultValue={addOEditVehicle.vehicle.vehicle_name}
                />
            </InputFrame>
            <Divider title={t("allowSendingData")} />
            <InputFrame>
                <Input
                    label="DLT"
                    placeholder="DLT"
                    type="checkbox-form"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        (menu == "vehicle" &&
                            !permission.data!.mapPermission.button423)
                    }
                    onChecked={(e: React.ChangeEvent<HTMLInputElement>) => {
                        dispatch(setDLT(e.currentTarget.checked));
                    }}
                    defaultValue={addOEditVehicle.vehiclePermit.dlt}
                />
                <Input
                    label="WW"
                    placeholder="WW"
                    type="checkbox-form"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        (menu == "vehicle" &&
                            !permission.data!.mapPermission.button423)
                    }
                    onChecked={(e: React.ChangeEvent<HTMLInputElement>) => {
                        dispatch(setTLS(e.currentTarget.checked));
                    }}
                    defaultValue={addOEditVehicle.vehiclePermit.tls}
                />
                <Input
                    label="SCGL"
                    placeholder="SCGL"
                    type="checkbox-form"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        (menu == "vehicle" &&
                            !permission.data!.mapPermission.button423)
                    }
                    onChecked={(e: React.ChangeEvent<HTMLInputElement>) => {
                        dispatch(setSCGL(e.currentTarget.checked));
                    }}
                    defaultValue={addOEditVehicle.vehiclePermit.scgl}
                />
                <Input
                    label="DIW"
                    placeholder="DIW"
                    type="checkbox-form"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        (menu == "vehicle" &&
                            !permission.data!.mapPermission.button423)
                    }
                    onChecked={(e: React.ChangeEvent<HTMLInputElement>) => {
                        dispatch(setDIW(e.currentTarget.checked));
                    }}
                    defaultValue={addOEditVehicle.vehiclePermit.diw}
                />
                <Input
                    label="Onelink"
                    placeholder="Onelink"
                    type="checkbox-form"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        (menu == "vehicle" &&
                            !permission.data!.mapPermission.button423)
                    }
                    onChecked={(e: React.ChangeEvent<HTMLInputElement>) => {
                        dispatch(setOl(e.currentTarget.checked));
                    }}
                    defaultValue={addOEditVehicle.vehiclePermit.ol}
                />
            </InputFrame>
            {menu !== "vehicle" ? (
                <>
                    <ButtonRightFrame fixed>
                        <Button name="บันทึก" onClick={handleClickSave} />

                        <Link to=".." relative="path">
                            <Button name="ยกเลิก" />
                        </Link>
                    </ButtonRightFrame>
                </>
            ) : (
                <></>
            )}
        </Frame>
    );
}
