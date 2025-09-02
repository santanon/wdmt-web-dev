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
import { ProfileSelector } from "interfaces/setting_type/profileType";
import { getProfileSelector } from "services/setting_services/getProfileSelector";
import {
    addOEditUserAccountState,
    setUserAccountEmail,
    setUserFullName,
    setUserPassword,
    setUserPassword2,
    setUserUsername
} from "store/setting_slice/addOEdit/addOEditUserAccountSlice";
import { t } from "i18next";
import { MasterCodeSelector } from "interfaces/setting_type/mastercodeType";
import { getSelector } from "services/setting_services/getSelector";
import { setDisplayCustomerFetch } from "store/setting_slice/displaySlice";
import { setCustomerExist } from "store/setting_slice/addNewOAddExistSlice";
import { getCustomerFromUserAccount } from "services/setting_services/getCustomerFromModule";
import { getUserInfo } from "shared/util/localstorageUtil";
import { useGetPermissionQuery } from "store/setting_slice/settingApiSlice";
import { isWDMTAdmin } from "shared/setting/jsFunction";

export default function AddNewUserAccount() {
    const [selector, setSelector] = useState<MasterCodeSelector>();
    const [profileSelector, setProfileSelector] = useState<ProfileSelector>();

    const location = useLocation();
    const segments = location.pathname.split("/").splice(2);
    const menu = segments[0];
    const addNew1OId = segments[1];
    const addNew2OEdit = segments[2];
    // const addNew2 = segments[3];
    // const navigate = useNavigate();

    const dispatch = useDispatch();
    const addOEditUserAccount = useSelector(addOEditUserAccountState);
    const errorPopUp: ErrorPopUpType = useSelector(errorPopUpState);
    const permission = useGetPermissionQuery();

    useEffect(() => {
        getSelector(setSelector, "user-account");
        getProfileSelector(setProfileSelector);
    }, []);

    useEffect(() => {
        // เอาไว้ดึง customer ของ useraccount ข้างบน
        if (addNew1OId == "add-new-user-account") {
            const userInfo = getUserInfo();
            const fetchData = async () => {
                const result = await getCustomerFromUserAccount(
                    Number(userInfo.userId)
                );

                // ถ้าเรียกแล้วมันมี user ข้างบนมี customer ผูกอยู่ จะเพิ่มที่มีให้อัตโนมัติ แม้ว่า user นั้น ๆ จะไม่มี permission มองเห็นตารางลูกค้าก็ตาม
                if (result?.data.response.customer.length) {
                    dispatch(
                        setDisplayCustomerFetch(result.data.response.customer)
                    );
                    for (const obj of result.data.response.customer) {
                        dispatch(setCustomerExist(Number(obj.customer_id)));
                    }
                }
            };
            fetchData();
        }
    }, [dispatch, addNew1OId]);
                       
    return (
        <Frame
            breadCrumbs={menu !== "user-account"}
            pb={menu !== "user-account" ? "long" : null}
        >
            <Divider title={t("user-account-detail")} />
            <InputFrame>
                <Input
                    label={t("userName") + "*"}
                    placeholder={t("userName")}
                    type="regular"
                    disabled={
                        !isNaN(Number(addNew1OId)) ||
                        !permission.data!.mapPermission.button436
                    }
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        dispatch(setUserUsername(e.currentTarget.value))
                    }
                    defaultValue={addOEditUserAccount.userAccount.username}
                    required={
                        errorPopUp.active &&
                        !addOEditUserAccount.userAccount.username
                    }
                />
                <Input
                    label={t("password") + (isNaN(Number(addNew1OId)) ? "*" : "")}
                    placeholder={t("password")}
                    type="password"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        !permission.data!.mapPermission.button436
                    }
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        dispatch(setUserPassword(e.currentTarget.value))
                    }
                    defaultValue={
                        addOEditUserAccount.userAccount.password
                    }
                    required={
                        errorPopUp.active &&
                        (!addOEditUserAccount.userAccount.password ||
                            addOEditUserAccount.userAccount.password !==
                            addOEditUserAccount.userAccount.password2)
                        && isNaN(Number(addNew1OId))
                    }
                />
                <Input
                    label={t("confirm-password") + (isNaN(Number(addNew1OId)) ? "*" : "")}
                    placeholder={t("password")}
                    type="password"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        !permission.data!.mapPermission.button436
                    }
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        dispatch(setUserPassword2(e.currentTarget.value))
                    }
                    defaultValue={
                        addOEditUserAccount.userAccount.password2
                    }
                    required={
                        errorPopUp.active &&
                        (!addOEditUserAccount.userAccount.password2 ||
                            addOEditUserAccount.userAccount.password !==
                            addOEditUserAccount.userAccount.password2)
                        && isNaN(Number(addNew1OId))
                    }
                />
                <Selector
                    label={t("profile") + "*"}
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        !permission.data!.mapPermission.button436
                    }
                    type={"selector"}
                    profileSelector={profileSelector}
                    defaultValue={addOEditUserAccount.userAccount.profile_name}
                    required={
                        errorPopUp.active &&
                        !addOEditUserAccount.userAccount.profile_id
                    }
                />

                <Input
                    label={t("name") + "*"}
                    placeholder={t("name")}
                    type="regular"
                    disabled={
                        !isNaN(Number(addNew1OId)) ||
                        !permission.data!.mapPermission.button436
                    }
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        dispatch(setUserFullName(e.currentTarget.value))
                    }
                    defaultValue={addOEditUserAccount.userAccount.name}
                    required={
                        errorPopUp.active &&
                        !addOEditUserAccount.userAccount.name
                    }
                />

                <Input
                    label={t("notification-email")}
                    placeholder={t("notification-email")}
                    type="regular"
                    disabled={
                        !isNaN(Number(addNew1OId)) ||
                        !permission.data!.mapPermission.button436
                    }
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        dispatch(setUserAccountEmail(e.currentTarget.value))
                    }
                    defaultValue={addOEditUserAccount.userAccount.email}
                />
                <Selector
                    label={t("user-account-type") + "*"}
                    disabled={
                        !isNaN(Number(addNew1OId)) ||
                        !permission.data!.mapPermission.button436
                    }
                    type={"selector"}
                    selectorData={selector?.response[0]}
                    defaultValue={addOEditUserAccount.userAccount.user_type}
                    required={
                        errorPopUp.active &&
                        !addOEditUserAccount.userAccount.user_type_code_id
                    }
                />
                {isWDMTAdmin() ? (
                    <Selector
                        label={t("ประเภท/รูปแบบการคิดเงิน") + "*"}
                        disabled={
                            (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                            !permission.data!.mapPermission.button436
                        }
                        type={"selector"}
                        selectorData={selector?.response[1]}
                        defaultValue={addOEditUserAccount.userAccount.eta_type}
                        required={
                            errorPopUp.active &&
                            !addOEditUserAccount.userAccount.eta_code_id
                        }
                    />
                ) : null}
            </InputFrame>
        </Frame>
    );
}
