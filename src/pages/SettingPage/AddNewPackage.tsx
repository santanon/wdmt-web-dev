import Frame from "components/setting_component/Layout/Frame";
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
import { SendPackage } from "interfaces/setting_type/packageType";
import {
    addOEditPackageState,
    setPackageCancelDate,
    setPackageEndDate,
    setPackagePrice,
    setPackageStartDate
} from "store/setting_slice/addOEdit/addOEditPackageSlice";
import { MasterCodeSelector } from "interfaces/setting_type/mastercodeType";
import { getSelector } from "services/setting_services/getSelector";
import { t } from "i18next";

export default function AddNewPackage() {
    const [selector, setSelector] = useState<MasterCodeSelector>();

    const location = useLocation();
    const segments = location.pathname.split("/").splice(2);
    const menu = segments[0];
    const addNew1OId = segments[1];
    const addNew2OEdit = segments[2];
    // const addNew2 = segments[3];
    // const navigate = useNavigate();

    const dispatch = useDispatch();
    const addOEditPackage: SendPackage = useSelector(addOEditPackageState);
    const errorPopUp: ErrorPopUpType = useSelector(errorPopUpState);

    useEffect(() => {
        getSelector(setSelector, "package");
    }, []);

    return (
        <Frame
            breadCrumbs={menu !== "package"}
            pb={menu !== "package" ? "long" : null}
        >
            <Divider title={t("packageData")} />
            <InputFrame>
                <Selector
                    label={t("packageName") + "*"}
                    disabled={!addNew2OEdit && !isNaN(Number(addNew1OId))}
                    type={"selector"}
                    selectorData={selector?.response[0]}
                    defaultValue={addOEditPackage.package.package_name}
                    required={
                        errorPopUp.active &&
                        !addOEditPackage.package.package_name_code_id
                    }
                />
                <Selector
                    label={t("packageType") + "*"}
                    disabled={!addNew2OEdit && !isNaN(Number(addNew1OId))}
                    type={"selector"}
                    selectorData={selector?.response[1]}
                    defaultValue={addOEditPackage.package.package_type}
                    required={
                        errorPopUp.active &&
                        !addOEditPackage.package.package_type_code_id
                    }
                />
                <Input
                    label={t("price") + "*"}
                    placeholder={t("price")}
                    type="number"
                    disabled={!addNew2OEdit && !isNaN(Number(addNew1OId))}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        dispatch(setPackagePrice(Number(e.currentTarget.value)))
                    }
                    defaultValue={addOEditPackage.package.package_price}
                    required={
                        errorPopUp.active &&
                        !addOEditPackage.package.package_price
                    }
                />
                <Input
                    label={t("contractStartDate") + "*"}
                    placeholder={t("contractStartDate")}
                    type="date-time"
                    disabled={!addNew2OEdit && !isNaN(Number(addNew1OId))}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        dispatch(setPackageStartDate(e.currentTarget.value))
                    }
                    defaultValue={addOEditPackage.package.package_start_date}
                    required={
                        errorPopUp.active &&
                        !addOEditPackage.package.package_start_date
                    }
                />
                <Input
                    label={t("contractEndDate") + "*"}
                    placeholder={t("contractEndDate")}
                    type="date-time"
                    disabled={!addNew2OEdit && !isNaN(Number(addNew1OId))}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        dispatch(setPackageEndDate(e.currentTarget.value))
                    }
                    defaultValue={addOEditPackage.package.package_end_date}
                    required={
                        errorPopUp.active &&
                        !addOEditPackage.package.package_end_date
                    }
                />

                <Input
                    label={t("contractCancelDate") + "*"}
                    placeholder={t("contractCancelDate")}
                    type="date-time"
                    disabled={!addNew2OEdit && !isNaN(Number(addNew1OId))}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        dispatch(setPackageCancelDate(e.currentTarget.value))
                    }
                    defaultValue={addOEditPackage.package.package_cancel_date}
                    required={
                        errorPopUp.active &&
                        !addOEditPackage.package.package_cancel_date
                    }
                />
            </InputFrame>
        </Frame>
    );
}
