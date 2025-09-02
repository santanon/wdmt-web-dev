import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Input from "components/setting_component/Input/Input";
import InputFrame from "components/setting_component/Input/InputFrame";
import Divider from "components/setting_component/Table/Divider";
import {
    addOEditAddressState,
    setAlley,
    setDistrict,
    setHouseNo,
    setName,
    setPostalCode,
    setRoad,
    setSubDistrict,
    setVillageNo
} from "store/setting_slice/addOEdit/addOEditAddressSlice";
import {
    DistrictSelector,
    ProvinceSelector,
    SendAddress,
    SubDistrictSelector
} from "interfaces/setting_type/addressType";
import { getSelector } from "services/setting_services/getSelector";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Selector from "components/setting_component/Input/Selector";
import Button from "components/setting_component/Button/Button";
import ButtonRightFrame from "components/setting_component/Button/ฺButtonRightFrame";
import {
    getDistrictSelector,
    getProvinceSelector,
    getSubDistrictSelector
} from "services/setting_services/getAddressSelector";
import { v4 as uuidv4 } from "uuid";
import { setAddressNew } from "store/setting_slice/addNewOAddExistSlice";
import { setDisplayAddressInteract } from "store/setting_slice/displaySlice";
import { ErrorPopUpType } from "interfaces/setting_type/componentType";
import {
    errorPopUpState,
    setErrorPopUpState
} from "store/setting_slice/errorPopUpSlice";
import Frame from "components/setting_component/Layout/Frame";
import { MasterCodeSelector } from "interfaces/setting_type/mastercodeType";
import { t } from "i18next";
import { AlertError } from "shared/services/alertService";
import { useGetPermissionQuery } from "store/setting_slice/settingApiSlice";

interface Props {
    scrollToElem?: React.RefObject<HTMLDivElement>;
}

export default function AddNewAddress({ scrollToElem }: Props) {
    const [selectorData, setSelectorData] = useState<MasterCodeSelector>();
    0;
    const [provinceSelector, setProvinceSelector] =
        useState<ProvinceSelector>();
    const [districtSelector, setDistrictSelector] =
        useState<DistrictSelector>();
    const [subDistrictSelector, setSubDistrictSelector] =
        useState<SubDistrictSelector>();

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
    const addOEditAddress: SendAddress = useSelector(addOEditAddressState);
    const errorPopUp: ErrorPopUpType = useSelector(errorPopUpState);
    const permission = useGetPermissionQuery();

    // useEffect
    useEffect(() => {
        getSelector(setSelectorData, "address");
    }, []);

    useEffect(() => {
        if (
            !addOEditAddress.address.province &&
            !addOEditAddress.address.district
        ) {
            getProvinceSelector(setProvinceSelector);
        }
        if (
            (addOEditAddress.address.province &&
                !addOEditAddress.address.district) ||
            (addOEditAddress.address.province &&
                addOEditAddress.address.district &&
                addOEditAddress.address.postal_code)
        ) {
            getDistrictSelector(
                setDistrictSelector,
                addOEditAddress.address.province
            );
        }
        if (
            addOEditAddress.address.province &&
            addOEditAddress.address.district
        ) {
            getSubDistrictSelector(
                setSubDistrictSelector,
                addOEditAddress.address.province,
                addOEditAddress.address.district
            );
        }
    }, [
        addOEditAddress.address.province,
        addOEditAddress.address.district,
        addOEditAddress.address.postal_code
    ]);

    useEffect(() => {
        if (!addOEditAddress.address.province) {
            dispatch(setDistrict(""));
            dispatch(setSubDistrict(""));
            dispatch(setPostalCode(""));
        }
    }, [addOEditAddress.address.province, dispatch]);

    useEffect(() => {
        if (!addOEditAddress.address.district) {
            dispatch(setSubDistrict(""));
            dispatch(setPostalCode(""));
        }
    }, [addOEditAddress.address.district, dispatch]);

    useEffect(() => {
        if (!addOEditAddress.address.sub_district) {
            dispatch(setPostalCode(""));
        }
        if (subDistrictSelector) {
            for (const obj of subDistrictSelector.response.sub_districts) {
                if (
                    obj.sub_district_th == addOEditAddress.address.sub_district
                ) {
                    dispatch(setPostalCode(obj.postal_code));
                }
            }
        }
    }, [addOEditAddress.address.sub_district, subDistrictSelector, dispatch]);

    const handleClickSave = async () => {
        const addressData = addOEditAddress.address;
        const addressId = uuidv4();
        const displayAddressType =
            selectorData?.response[0]
                .concat(selectorData.response[2])
                .reduce((acc, data) => {
                    if (
                        addOEditAddress.address.address_type_code_id.includes(
                            data.code_id
                        )
                    ) {
                        return acc + ", " + data.value;
                    }
                    return acc;
                }, "")
                .slice(2) ?? "";

        if (
            !addOEditAddress.address.address_type_code_id.length ||
            !addOEditAddress.address.province ||
            !addOEditAddress.address.district ||
            !addOEditAddress.address.sub_district ||
            !addOEditAddress.address.postal_code
        ) {
            dispatch(
                setErrorPopUpState({
                    active: await AlertError(
                        t("error-occur"),
                        t("please-fill-in-all-required-data-before-submitting")
                    ),
                    message: ""
                })
            );
        } else {
            dispatch(setAddressNew({ ...addressData, address_id: addressId }));
            dispatch(
                setDisplayAddressInteract({
                    address_id: addressId,
                    address_type: displayAddressType,
                    RowNum: null,
                    location:
                        addressData.name +
                        " " +
                        addressData.house_no +
                        " " +
                        addressData.village_no +
                        " " +
                        addressData.alley +
                        " " +
                        addressData.road +
                        " " +
                        addressData.sub_district +
                        " " +
                        addressData.district +
                        " " +
                        addressData.province +
                        " " +
                        addressData.postal_code
                })
            );
            navigate("..", { relative: "path" });
        }
    };

    return (
        <Frame
            breadCrumbs={menu !== "address"}
            pb={menu !== "address" ? "long" : null}
        >
            <Divider title={t("address-detail")} scrollToElem={scrollToElem} />
            <InputFrame>
                <Selector
                    label={t("addressType") + "*"}
                    selectorData={selectorData?.response[0].concat(
                        selectorData.response[2]
                    )}
                    type="multi-selector"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        (menu == "address" &&
                            !permission.data!.mapPermission.button417)
                    }
                    required={
                        errorPopUp.active &&
                        !addOEditAddress.address.address_type_code_id.length
                    }
                />
                <Input
                    label={t("building/village-name")}
                    placeholder={t("building/village-name")}
                    type="regular"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        (menu == "address" &&
                            !permission.data!.mapPermission.button417)
                    }
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        dispatch(setName(e.currentTarget.value));
                    }}
                    defaultValue={addOEditAddress.address.name}
                />
                <Input
                    label={t("houseNo")}
                    placeholder={t("houseNo")}
                    type="regular"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        (menu == "address" &&
                            !permission.data!.mapPermission.button417)
                    }
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        dispatch(setHouseNo(e.currentTarget.value));
                    }}
                    defaultValue={addOEditAddress.address.house_no}
                />
                <Input
                    label={t("villageNo")}
                    placeholder={t("villageNo")}
                    type="regular"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        (menu == "address" &&
                            !permission.data!.mapPermission.button417)
                    }
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        dispatch(setVillageNo(e.currentTarget.value));
                    }}
                    defaultValue={addOEditAddress.address.village_no}
                />
                <Input
                    label={t("alley")}
                    placeholder={t("alley")}
                    type="regular"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        (menu == "address" &&
                            !permission.data!.mapPermission.button417)
                    }
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        dispatch(setAlley(e.currentTarget.value));
                    }}
                    defaultValue={addOEditAddress.address.alley}
                />
                <Input
                    label={t("road")}
                    placeholder={t("road")}
                    type="regular"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        (menu == "address" &&
                            !permission.data!.mapPermission.button417)
                    }
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        dispatch(setRoad(e.currentTarget.value));
                    }}
                    defaultValue={addOEditAddress.address.road}
                />
                <Selector
                    label={t("province") + "*"}
                    type="selector"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        (menu == "address" &&
                            !permission.data!.mapPermission.button417)
                    }
                    provinceSelector={provinceSelector}
                    required={
                        errorPopUp.active && !addOEditAddress.address.province
                    }
                    defaultValue={addOEditAddress.address.province}
                />
                <Selector
                    label={t("district") + "*"}
                    type="selector"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        !addOEditAddress.address.province ||
                        (menu == "address" &&
                            !permission.data!.mapPermission.button417)
                    }
                    districtSelector={districtSelector}
                    required={
                        errorPopUp.active && !addOEditAddress.address.district
                    }
                    defaultValue={addOEditAddress.address.district}
                />
                <Selector
                    label={t("subDistrict") + "*"}
                    type="selector"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        !addOEditAddress.address.district ||
                        !addOEditAddress.address.province ||
                        (menu == "address" &&
                            !permission.data!.mapPermission.button417)
                    }
                    subDistrictSelector={subDistrictSelector}
                    required={
                        errorPopUp.active &&
                        !addOEditAddress.address.sub_district
                    }
                    defaultValue={addOEditAddress.address.sub_district}
                />
                <Selector
                    label={t("postalCode") + "*"}
                    type="selector"
                    disabled={true}
                    required={
                        errorPopUp.active &&
                        !addOEditAddress.address.postal_code
                    }
                    defaultValue={addOEditAddress.address.postal_code}
                />
            </InputFrame>
            {menu !== "address" ? (
                <ButtonRightFrame fixed>
                    <Button name="บันทึก" onClick={handleClickSave} />
                    <Link to=".." relative="path">
                        <Button name="ยกเลิก" />
                    </Link>
                </ButtonRightFrame>
            ) : (
                <></>
            )}
        </Frame>
    );
}
