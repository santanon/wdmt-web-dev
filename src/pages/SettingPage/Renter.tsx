import React, { ChangeEvent, useEffect, useState } from "react";
import Selector from "components/setting_component/Input/Selector";
import Divider from "components/setting_component/Table/Divider";
import Input from "components/setting_component/Input/Input";
import InputFrame from "components/setting_component/Input/InputFrame";

import { getSelector } from "services/setting_services/getSelector";
import { useDispatch } from "react-redux";

import { SendRenter } from "interfaces/setting_type/customerType";
import Button from "components/setting_component/Button/Button";
import ButtonRightFrame from "components/setting_component/Button/ฺButtonRightFrame";
import { Link, useNavigate } from "react-router-dom";
import Frame from "components/setting_component/Layout/Frame";
import { setCustomerRentNew } from "store/setting_slice/addNewOAddExistSlice";
import { SendContactNew } from "interfaces/setting_type/contactType";
import { setDisplayRenterInteract } from "store/setting_slice/displaySlice";
import { v4 as uuidv4 } from "uuid";
import { MasterCodeSelector } from "interfaces/setting_type/mastercodeType";
import { useTranslation } from "react-i18next";
import { email, telephone } from "shared/setting/masterCode";
import { AlertWarning } from "shared/services/alertService";
import { useGetPermissionQuery } from "store/setting_slice/settingApiSlice";

interface Props {
    scrollToElem?: React.RefObject<HTMLDivElement>;
}

export default function Renter({ scrollToElem }: Props) {
    const [selectorData, setSelectorData] = useState<MasterCodeSelector>();
    const [renter, setRenter] = useState<SendRenter>({
        customer: {
            customer_id: "",
            customer_name: "",
            customer_type: "",
            customer_type_code_id: null,
            sales_type: "",
            sales_type_code_id: null,
            email: "",
            mobile: "",
            tin: "",
            erp_code: ""
        }
    });
    const [required, setRequired] = useState<boolean>(false);

    const dispatch = useDispatch();
    const permission = useGetPermissionQuery();

    const navigate = useNavigate();
    const segments = location.pathname.split("/").splice(2);
    const menu = segments[0];
    const addNew1OId = segments[1];
    const addNew2OEdit = segments[2];
    // const addNew2 = segments[3];

    const { t } = useTranslation();

    useEffect(() => {
        getSelector(setSelectorData, "customer");
    }, []);

    const handleSetRequiredTrue = () => {
        setRequired(true);
    };

    const handleSetCustomerName = (e: ChangeEvent<HTMLInputElement>) => {
        const value = e.currentTarget.value;
        setRenter((prev) => ({
            ...prev,
            customer: { ...prev.customer, customer_name: value }
        }));
    };

    const handleSetCustomerType = (id: null | number, value: string) => {
        setRenter((prev) => ({
            ...prev,
            customer: {
                ...prev.customer,
                customer_type: value,
                customer_type_code_id: id
            }
        }));
    };

    const handleSetSalesType = (id: null | number, value: string) => {
        setRenter((prev) => ({
            ...prev,
            customer: {
                ...prev.customer,
                sales_type: value,
                sales_type_code_id: id
            }
        }));
    };

    const handleSetTelephone = (e: ChangeEvent<HTMLInputElement>) => {
        const value = e.currentTarget.value;
        setRenter((prev) => ({
            ...prev,
            customer: { ...prev.customer, mobile: value }
        }));
    };

    const handleSetEmail = (e: ChangeEvent<HTMLInputElement>) => {
        const value = e.currentTarget.value;
        setRenter((prev) => ({
            ...prev,
            customer: { ...prev.customer, email: value }
        }));
    };

    const handleClickSave = () => {
        const contactNew: SendContactNew["contactNew"] = [];
        const customerId = uuidv4();

        if (renter.customer.mobile)
            contactNew.push({
                contact_code_id: telephone,
                value: renter.customer.mobile
            });
        if (renter.customer.email)
            contactNew.push({
                contact_code_id: email,
                value: renter.customer.email
            });

        if (
            !renter.customer.customer_name ||
            !renter.customer.customer_type_code_id ||
            !renter.customer.sales_type_code_id
        ) {
            handleSetRequiredTrue();
            AlertWarning(
                "Warning",
                t("please-fill-in-all-required-data-before-submitting")
            );
        } else {
            dispatch(
                setDisplayRenterInteract({
                    customer_id: customerId,
                    customer_name: renter.customer.customer_name,
                    email: renter.customer.email,
                    RowNum: null,
                    telephone: renter.customer.mobile
                })
            );

            dispatch(
                setCustomerRentNew({
                    contactNew: contactNew,
                    customer: {
                        customer_id: customerId,
                        customer_name: renter.customer.customer_name,
                        customer_type: renter.customer.customer_type,
                        customer_type_code_id:
                            renter.customer.customer_type_code_id,
                        email: renter.customer.email,
                        mobile: renter.customer.mobile,
                        sales_type: renter.customer.sales_type,
                        sales_type_code_id: renter.customer.sales_type_code_id,
                        tin: renter.customer.tin,
                        erp_code: renter.customer.erp_code
                    }
                })
            );

            navigate("..", { relative: "path" });
        }
    };

    return (
        <Frame breadCrumbs={menu !== "customer"} pb="long">
            <Divider
                title={t("customer-company-renter-details")}
                scrollToElem={scrollToElem}
            />
            <InputFrame>
                <Input
                    label={t("customerName") + "*"}
                    placeholder={t("customerName")}
                    defaultValue={renter.customer.customer_name}
                    type="regular"
                    name="ชื่อลูกค้า"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        (menu == "customer" &&
                            !permission.data!.mapPermission.button401)
                    }
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        handleSetCustomerName(e)
                    }
                    required={required && !renter.customer.customer_name}
                />
                <Selector
                    label={t("customerType") + "*"}
                    selectorData={selectorData?.response[1]}
                    type={"selector"}
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        (menu == "customer" &&
                            !permission.data!.mapPermission.button401)
                    }
                    required={
                        required && !renter.customer.customer_type_code_id
                    }
                    defaultValue={renter.customer.customer_type}
                    handleSetCustomerType={handleSetCustomerType}
                />
                <Selector
                    label={t("salesType") + "*"}
                    selectorData={selectorData?.response[0]}
                    type={"selector"}
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        (menu == "customer" &&
                            !permission.data!.mapPermission.button401)
                    }
                    required={required && !renter.customer.sales_type_code_id}
                    defaultValue={renter.customer.sales_type}
                    handleSetSalesType={handleSetSalesType}
                />

                <Input
                    label={t("telephone")}
                    placeholder={t("telephone")}
                    defaultValue={renter.customer.mobile}
                    type="regular"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        (menu == "customer" &&
                            !permission.data!.mapPermission.button401)
                    }
                    onChange={handleSetTelephone}
                />
                <Input
                    label={t("email")}
                    placeholder={t("email")}
                    defaultValue={renter.customer.email}
                    type="regular"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        (menu == "customer" &&
                            !permission.data!.mapPermission.button401)
                    }
                    onChange={handleSetEmail}
                />
            </InputFrame>

            <ButtonRightFrame fixed>
                <Button name="บันทึก" onClick={handleClickSave} />
                <Link to=".." relative="path">
                    <Button name="ยกเลิก" />
                </Link>
            </ButtonRightFrame>
        </Frame>
    );
}
