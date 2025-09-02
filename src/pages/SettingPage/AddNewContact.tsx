import React, { useEffect, useState } from "react";
import Divider from "components/setting_component/Table/Divider";
import Input from "components/setting_component/Input/Input";
import Selector from "components/setting_component/Input/Selector";

import ButtonRightFrame from "components/setting_component/Button/ฺButtonRightFrame";
import Button from "components/setting_component/Button/Button";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import InputFrame from "components/setting_component/Input/InputFrame";
import { v4 as uuidv4 } from "uuid";
import { getSelector } from "services/setting_services/getSelector";
import { useSelector } from "react-redux";
import {
    addOEditContactState,
    setValue
} from "store/setting_slice/addOEdit/addOEditContactSlice";
import { SendContact } from "interfaces/setting_type/contactType";
import { setContactNew } from "store/setting_slice/addNewOAddExistSlice";
import {
    CustomerSelector,
    SendCustomer
} from "interfaces/setting_type/customerType";
import { addOEditCustomerState } from "store/setting_slice/addOEdit/addOEditCustomerSlice";
import { setDisplayContactInteract } from "store/setting_slice/displaySlice";
import {
    errorPopUpState,
    setErrorPopUpState
} from "store/setting_slice/errorPopUpSlice";
import { ErrorPopUpType } from "interfaces/setting_type/componentType";
import { PersonSelector, SendPerson } from "interfaces/setting_type/personType";
import getPersonSelector from "services/setting_services/getPersonSelector";
import getCustomerSelector from "services/setting_services/getCustomerSelector";
import Frame from "components/setting_component/Layout/Frame";
import { addOEditPersonState } from "store/setting_slice/addOEdit/addOEditPersonSlice";
import { MasterCodeSelector } from "interfaces/setting_type/mastercodeType";
import { t } from "i18next";
import { AlertError } from "shared/services/alertService";
import { useGetPermissionQuery } from "store/setting_slice/settingApiSlice";

export default function AddNewContact() {
    const [selectorData, setSelectorData] = useState<MasterCodeSelector>();
    const [personSelector, setPersonSelector] = useState<PersonSelector>();
    const [customerSelector, setCustomerSelector] =
        useState<CustomerSelector>();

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
    const addOEditContact: SendContact = useSelector(addOEditContactState);
    const addOEditCustomer: SendCustomer = useSelector(addOEditCustomerState);
    const addOEditPerson: SendPerson = useSelector(addOEditPersonState);
    const errorPopUp: ErrorPopUpType = useSelector(errorPopUpState);
    const permission = useGetPermissionQuery();

    useEffect(() => {
        getSelector(setSelectorData, "contact");
        getPersonSelector(setPersonSelector);
        getCustomerSelector(setCustomerSelector);
    }, []);

    const handleClickSave = async () => {
        const contactData = addOEditContact.contact;
        const contactId = uuidv4();
        const contactType =
            selectorData?.response[0].find(
                (data) => data.code_id == contactData.contact_code_id
            )?.value ?? "";

        if (
            !addOEditContact.contact?.contact_code_id ||
            !addOEditContact.contact.value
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
            dispatch(setContactNew({ ...contactData, contact_id: contactId }));
            dispatch(
                setDisplayContactInteract({
                    contact_id: contactId,
                    contact_type: contactType,
                    owner_name:
                        menu == "customer"
                            ? addOEditCustomer.customer.customer_name
                            : menu == "person"
                            ? addOEditPerson.person.firstname +
                              " " +
                              addOEditPerson.person.lastname
                            : "",
                    RowNum: null,
                    value: contactData.value
                })
            );
            navigate("..", { relative: "path" });
        }
    };

    return (
        <Frame
            breadCrumbs={menu !== "contact"}
            pb={menu !== "contact" ? "long" : null}
        >
            {menu == "contact" ? (
                <>
                    <Divider title={t("ownerData")} />
                    <InputFrame>
                        <Selector
                            selectorData={[
                                {
                                    code_id: -1,
                                    category: "ownerType",
                                    class: "null",
                                    value: "บุคคล"
                                },
                                {
                                    code_id: -2,
                                    category: "ownerType",
                                    class: "null",
                                    value: "ลูกค้า"
                                }
                            ]}
                            label={t("ownerType") + "*"}
                            type="selector"
                            disabled={
                                !isNaN(Number(addNew1OId)) ||
                                (menu == "contact" &&
                                    !permission.data!.mapPermission.button414)
                            }
                            required={
                                errorPopUp.active &&
                                !addOEditContact.contact?.customer_id &&
                                !addOEditContact.contact?.person_id
                            }
                            defaultValue={addOEditContact.contact.owner_type}
                        />
                        <Selector
                            personSelector={
                                addOEditContact.contact.owner_type_code_id == -1
                                    ? personSelector
                                    : undefined
                            }
                            customerSelector={
                                addOEditContact.contact.owner_type_code_id == -2
                                    ? customerSelector
                                    : undefined
                            }
                            label={t("ownerName") + "*"}
                            type="selector"
                            disabled={
                                !isNaN(Number(addNew1OId)) ||
                                !addOEditContact.contact.owner_type_code_id ||
                                (menu == "contact" &&
                                    !permission.data!.mapPermission.button414)
                            }
                            required={
                                errorPopUp.active &&
                                !addOEditContact.contact.contact_code_id
                            }
                            defaultValue={addOEditContact.contact.owner_name}
                        />
                    </InputFrame>
                </>
            ) : (
                <></>
            )}
            <Divider title={t("contact-detail") + "*"} />
            <InputFrame>
                <Selector
                    selectorData={selectorData?.response[0]}
                    label={t("contactType") + "*"}
                    type="selector"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        (!addOEditContact.contact.owner_type_code_id &&
                            menu == "contact") ||
                        (menu == "contact" &&
                            !permission.data!.mapPermission.button414)
                    }
                    required={
                        errorPopUp.active &&
                        !addOEditContact.contact.contact_code_id
                    }
                    defaultValue={addOEditContact.contact.contact_type}
                />
                <Input
                    label={t("description") + "*"}
                    type={"regular"}
                    placeholder={t("description")}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        dispatch(setValue(e.currentTarget.value));
                    }}
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        (menu == "contact" &&
                            !permission.data!.mapPermission.button414)
                    }
                    required={
                        errorPopUp.active && !addOEditContact.contact.value
                    }
                    defaultValue={addOEditContact.contact.value}
                />
            </InputFrame>
            {menu !== "contact" ? (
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
