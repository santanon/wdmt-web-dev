import React, { useEffect, useState } from "react";
// import { v4 as uuidv4 } from "uuid";
import Input from "components/setting_component/Input/Input";
import InputFrame from "components/setting_component/Input/InputFrame";
import Divider from "components/setting_component/Table/Divider";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import {
    CategorySelector,
    ClassSelector,
    SendMasterCode
} from "interfaces/setting_type/mastercodeType";

import Selector from "components/setting_component/Input/Selector";
import { errorPopUpState } from "store/setting_slice/errorPopUpSlice";
import { ErrorPopUpType } from "interfaces/setting_type/componentType";
import Frame from "components/setting_component/Layout/Frame";
import getCategorySelector from "services/setting_services/getCategorySelector";
import getClassSelector from "services/setting_services/geteClassSelector";
import {
    addNewOEditMasterCodeState,
    setClass,
    setMasterCodeValue
} from "store/setting_slice/addOEdit/addNewOEditMasterCodeSlice";
import { t } from "i18next";
import { useGetPermissionQuery } from "store/setting_slice/settingApiSlice";

export default function AddNewMasterCode() {
    const [categorySelector, setCategorySelector] =
        useState<CategorySelector>();
    const [classSelector, setClassSelector] = useState<ClassSelector>();

    const location = useLocation();
    const segments = location.pathname.split("/").splice(2);
    const menu = segments[0];
    const addNew1OId = segments[1];
    const addNew2OEdit = segments[2];
    // const addNew2 = segments[3];
    // const navigate = useNavigate();

    const dispatch = useDispatch();
    const addNewOEditMasterCode: SendMasterCode = useSelector(
        addNewOEditMasterCodeState
    );
    const errorPopUp: ErrorPopUpType = useSelector(errorPopUpState);
    const permission = useGetPermissionQuery();

    useEffect(() => {
        getCategorySelector(setCategorySelector);
    }, []);

    useEffect(() => {
        getClassSelector(
            setClassSelector,
            addNewOEditMasterCode.masterCode.category
        );
    }, [addNewOEditMasterCode.masterCode.category]);

    useEffect(() => {
        if (!addNewOEditMasterCode.masterCode.category) dispatch(setClass(""));
    }, [addNewOEditMasterCode.masterCode.category, dispatch]);

    return (
        <Frame
            breadCrumbs={menu !== "master-code"}
            pb={menu !== "master-code" ? "long" : null}
        >
            <Divider title={t("master-code-detail")} />
            <InputFrame>
                <Selector
                    label={t("category") + "*"}
                    disabled={
                        !isNaN(Number(addNew1OId)) ||
                        !permission.data!.mapPermission.button434
                    }
                    type={"selector"}
                    categorySelector={categorySelector ?? undefined}
                    defaultValue={addNewOEditMasterCode.masterCode.category}
                    required={
                        errorPopUp.active &&
                        !addNewOEditMasterCode.masterCode.category
                    }
                />
                <Selector
                    label={t("class") + "*"}
                    disabled={
                        !isNaN(Number(addNew1OId)) ||
                        !addNewOEditMasterCode.masterCode.category ||
                        !permission.data!.mapPermission.button434
                    }
                    type={"selector"}
                    classSelector={classSelector ?? undefined}
                    defaultValue={addNewOEditMasterCode.masterCode.class}
                    required={
                        errorPopUp.active &&
                        !addNewOEditMasterCode.masterCode.class
                    }
                />

                <Input
                    label={t("masterCodeName") + "*"}
                    placeholder={t("masterCodeName") + "*"}
                    type="regular"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        !permission.data!.mapPermission.button434
                    }
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        dispatch(setMasterCodeValue(e.currentTarget.value))
                    }
                    defaultValue={addNewOEditMasterCode.masterCode.value}
                    required={
                        errorPopUp.active &&
                        !addNewOEditMasterCode.masterCode.value
                    }
                />
            </InputFrame>
        </Frame>
    );
}
