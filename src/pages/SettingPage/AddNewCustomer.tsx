import React, { useEffect, useRef, useState } from "react";
import Selector from "components/setting_component/Input/Selector";
import Divider from "components/setting_component/Table/Divider";
import Input from "components/setting_component/Input/Input";
import InputFrame from "components/setting_component/Input/InputFrame";
import { useSelector } from "react-redux";
import {
    addOEditCustomerState,
    setCustomerEmail,
    setCustomerErpCode,
    setCustomerMobile,
    setCustomerName,
    setCustomerTin
} from "store/setting_slice/addOEdit/addOEditCustomerSlice";
import { getSelector } from "services/setting_services/getSelector";
import { useDispatch } from "react-redux";
import {
    errorPopUpState,
    setErrorPopUpState
} from "store/setting_slice/errorPopUpSlice";
import { SendCustomer } from "interfaces/setting_type/customerType";
import Button from "components/setting_component/Button/Button";
import ButtonRightFrame from "components/setting_component/Button/ฺButtonRightFrame";
import { Link, useNavigate } from "react-router-dom";
import Frame from "components/setting_component/Layout/Frame";
import { setCustomerNew } from "store/setting_slice/addNewOAddExistSlice";
import { SendContactNew } from "interfaces/setting_type/contactType";
import { setDisplayCustomerInteract } from "store/setting_slice/displaySlice";
import { v4 as uuidv4 } from "uuid";
import { ErrorPopUpType } from "interfaces/setting_type/componentType";
import { MasterCodeSelector } from "interfaces/setting_type/mastercodeType";
import { useTranslation } from "react-i18next";
import { AlertError } from "shared/services/alertService";
import { useGetPermissionQuery } from "store/setting_slice/settingApiSlice";

interface Props {
    scrollToElem?: React.RefObject<HTMLDivElement>;
}

export default function AddNewCustomer({ scrollToElem }: Props) {
    const addOEditCustomer: SendCustomer = useSelector(addOEditCustomerState);
    const [selectorData, setSelectorData] = useState<MasterCodeSelector>();

    const scrollToDivElem = useRef<HTMLDivElement>(null);

    // Redux
    const dispatch = useDispatch();
    const errorPopUp: ErrorPopUpType = useSelector(errorPopUpState);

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

    const handleClickSave = async () => {
        const customerData = addOEditCustomer.customer;
        const customerId = uuidv4();
        const contactNew: SendContactNew = { contactNew: [] };

        if (customerData.email) {
            contactNew.contactNew.push({
                contact_code_id: 3,
                value: customerData.email
            });
        }

        if (customerData.mobile) {
            contactNew.contactNew.push({
                contact_code_id: 1,
                value: customerData.mobile
            });
        }

        if (
            !customerData.customer_name ||
            !customerData.customer_type_code_id ||
            !customerData.sales_type_code_id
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
            scrollToDivElem.current?.scrollIntoView({
                behavior: "smooth",
                block: "center",
                inline: "center"
            });
        } else {
            dispatch(
                setCustomerNew({
                    customer: { ...customerData, customer_id: customerId },
                    ...contactNew
                })
            );
            dispatch(
                setDisplayCustomerInteract({
                    customer_id: customerId,
                    customer_name: customerData.customer_name,
                    RowNum: null,
                    email: customerData.email,
                    telephone: customerData.mobile
                })
            );
            navigate("..", { relative: "path" });
        }
    };

    return (
        <Frame
            breadCrumbs={menu !== "customer"}
            pb={menu !== "customer" ? "long" : null}
        >
            <Divider title={t("customer-detail")} scrollToElem={scrollToElem} />
            <InputFrame>
                <Input
                    label={t("customerName") + "*"}
                    placeholder={t("customerName")}
                    defaultValue={addOEditCustomer.customer.customer_name}
                    type="regular"
                    name="ชื่อลูกค้า"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        (menu == "customer" &&
                            !permission.data!.mapPermission.button401)
                    }
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        dispatch(setCustomerName(e.currentTarget.value))
                    }
                    required={
                        errorPopUp.active &&
                        !addOEditCustomer.customer.customer_name
                    }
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
                        errorPopUp.active &&
                        !addOEditCustomer.customer.customer_type_code_id
                    }
                    defaultValue={addOEditCustomer.customer.customer_type}
                    id={addOEditCustomer.customer.customer_type_code_id}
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
                    required={
                        errorPopUp.active &&
                        !addOEditCustomer.customer.sales_type_code_id
                    }
                    defaultValue={addOEditCustomer.customer.sales_type}
                    id={addOEditCustomer.customer.sales_type_code_id}
                />
                <Input
                    label={t("tin") + "*"}
                    placeholder={t("tin")}
                    defaultValue={addOEditCustomer.customer.tin}
                    type="regular"
                    name="เลขประจำตัวผู้เสียภาษี"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        (menu == "customer" &&
                            !permission.data!.mapPermission.button401)
                    }
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        dispatch(setCustomerTin(e.currentTarget.value))
                    }
                    required={
                        errorPopUp.active && !addOEditCustomer.customer.tin
                    }
                />
                <Input
                    label={t("customer-erp-code") + "*"}
                    placeholder={t("customer-erp-code")}
                    defaultValue={addOEditCustomer.customer.erp_code}
                    type="regular"
                    name="รหัสลูกค้าบน ERP Enterprise"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        (menu == "customer" &&
                            !permission.data!.mapPermission.button401)
                    }
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        dispatch(setCustomerErpCode(e.currentTarget.value))
                    }
                    required={
                        errorPopUp.active &&
                        !addOEditCustomer.customer.erp_code
                    }
                />
                {menu !== "customer" ? (
                    <>
                        <Input
                            label={t("telephone")}
                            placeholder={t("telephone")}
                            defaultValue={addOEditCustomer.customer.mobile}
                            type="regular"
                            disabled={
                                (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                                (menu == "customer" &&
                                    !permission.data!.mapPermission.button401)
                            }
                            onChange={(
                                e: React.ChangeEvent<HTMLInputElement>
                            ) =>
                                dispatch(
                                    setCustomerMobile(e.currentTarget.value)
                                )
                            }
                        />
                        <Input
                            label={t("email")}
                            placeholder={t("email")}
                            defaultValue={addOEditCustomer.customer.email}
                            type="regular"
                            disabled={
                                (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                                (menu == "customer" &&
                                    !permission.data!.mapPermission.button401)
                            }
                            onChange={(
                                e: React.ChangeEvent<HTMLInputElement>
                            ) =>
                                dispatch(
                                    setCustomerEmail(e.currentTarget.value)
                                )
                            }
                        />
                    </>
                ) : (
                    <></>
                )}
            </InputFrame>

            {menu !== "customer" ? (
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
