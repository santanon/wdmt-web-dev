import React, { useEffect, useState } from "react";
import Input from "components/setting_component/Input/Input";
import InputFrame from "components/setting_component/Input/InputFrame";
import Divider from "components/setting_component/Table/Divider";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { errorPopUpState } from "store/setting_slice/errorPopUpSlice";
import { ErrorPopUpType } from "interfaces/setting_type/componentType";
import Frame from "components/setting_component/Layout/Frame";
import { t } from "i18next";
import { SendProfile } from "interfaces/setting_type/profileType";
import {
    addOEditProfileState,
    setProfileName,
    setSpecificFleetVisible
} from "store/setting_slice/addOEdit/addOEditProfileSlice";
import { useGetPermissionQuery } from "store/setting_slice/settingApiSlice";
import { getSelector } from "services/setting_services/getSelector";
import { MasterCodeSelector } from "interfaces/setting_type/mastercodeType";
import Selector from "components/setting_component/Input/Selector";
import { setDefaultVehicleExist } from "store/setting_slice/addNewOAddExistSlice";
import { setDisplayVehicleDefault } from "store/setting_slice/displaySlice";
import { isWDMTAdmin } from "shared/setting/jsFunction";

export default function AddNewProfile() {
    // const [expandedIds, setExpandedIds] = useState<string[]>([]);

    const location = useLocation();
    const segments = location.pathname.split("/").splice(2);
    const menu = segments[0];
    const addNew1OId = segments[1];
    const addNew2OEdit = segments[2];
    // const addNew2 = segments[3];
    // const navigate = useNavigate();
    const dispatch = useDispatch();
    const addOEditProfile: SendProfile = useSelector(addOEditProfileState);
    const errorPopUp: ErrorPopUpType = useSelector(errorPopUpState);
    const permission = useGetPermissionQuery();
    const [selector, setSelector] = useState<MasterCodeSelector>();

    useEffect(() => {
        getSelector(setSelector, "profile");
    }, []);

    useEffect(() => {
        if (addOEditProfile.profile.eta_code_id !== 884) {
            dispatch(setDefaultVehicleExist());
            dispatch(setDisplayVehicleDefault());
        }
    }, [addOEditProfile]);

    return (
        <Frame
            breadCrumbs={menu !== "profile"}
            pb={menu !== "profile" ? "long" : null}
        >
            <Divider title={t("profile-data")} />
            <InputFrame>
                <Input
                    label={t("profileName") + "*"}
                    placeholder={t("profileName")}
                    type="regular"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        !permission.data!.mapPermission.button438
                    }
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        dispatch(setProfileName(e.currentTarget.value))
                    }
                    defaultValue={addOEditProfile.profile.profile_name}
                    required={
                        errorPopUp.active &&
                        !addOEditProfile.profile.profile_name
                    }
                />
                {isWDMTAdmin() ? (
                    <Selector
                        label={t("ประเภท/รูปแบบการคิดเงิน") + "*"}
                        disabled={
                            (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                            !permission.data!.mapPermission.button438
                        }
                        type={"selector"}
                        selectorData={selector?.response[0]}
                        defaultValue={addOEditProfile.profile.eta_type}
                        required={
                            errorPopUp.active &&
                            !addOEditProfile.profile.eta_code_id
                        }
                    />
                ) : null}
                <div className="flex flex-col justify-between h-full">
                    <label>{t("vehicle-visibility-type")}</label>
                    <div className="flex gap-10">
                        <Input
                            label={t("separate")}
                            type="checkbox-form"
                            disabled={
                                (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                                !permission.data!.mapPermission.button438
                            }
                            onChecked={(
                                e: React.ChangeEvent<HTMLInputElement>
                            ) =>
                                dispatch(
                                    setSpecificFleetVisible(
                                        e.currentTarget.checked
                                    )
                                )
                            }
                            defaultValue={
                                addOEditProfile.profile.specificFleetVisible
                            }
                        />
                        <Input
                            label={t("root")}
                            type="checkbox-form"
                            disabled={
                                (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                                !permission.data!.mapPermission.button438
                            }
                            onChecked={(
                                e: React.ChangeEvent<HTMLInputElement>
                            ) =>
                                dispatch(
                                    setSpecificFleetVisible(
                                        e.currentTarget.checked
                                    )
                                )
                            }
                            defaultValue={
                                !addOEditProfile.profile.specificFleetVisible
                            }
                        />
                    </div>
                </div>
            </InputFrame>
        </Frame>
    );
}
