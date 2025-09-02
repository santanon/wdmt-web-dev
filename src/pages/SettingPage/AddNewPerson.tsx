import React, { useEffect, useState } from "react";
import Divider from "components/setting_component/Table/Divider";
import Input from "components/setting_component/Input/Input";
import InputFrame from "components/setting_component/Input/InputFrame";
import Selector from "components/setting_component/Input/Selector";
import { getSelector } from "services/setting_services/getSelector";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import {
    addOEditPersonState,
    setDescription,
    setEmail,
    setFirstName,
    setLastName,
    setLine,
    setMobile,
    setNickName
} from "store/setting_slice/addOEdit/addOEditPersonSlice";
import { SendPerson } from "interfaces/setting_type/personType";
import Button from "components/setting_component/Button/Button";
import ButtonRightFrame from "components/setting_component/Button/ฺButtonRightFrame";
import { v4 as uuidv4 } from "uuid";
import { useDispatch } from "react-redux";
import { setDisplayPersonInteract } from "store/setting_slice/displaySlice";
import { setPersonNew } from "store/setting_slice/addNewOAddExistSlice";
import { SendContactNew } from "interfaces/setting_type/contactType";
import {
    errorPopUpState,
    setErrorPopUpState
} from "store/setting_slice/errorPopUpSlice";
import { ErrorPopUpType } from "interfaces/setting_type/componentType";
import Frame from "components/setting_component/Layout/Frame";
import { MasterCodeSelector } from "interfaces/setting_type/mastercodeType";
import { t } from "i18next";
import { AlertError } from "shared/services/alertService";
import { checkDuplicatePerson } from "services/setting_services/checkDuplicate";
import { useGetPermissionQuery } from "store/setting_slice/settingApiSlice";
interface Props {
    scrollToElem?: React.RefObject<HTMLDivElement>;
}
export default function AddNewPerson({ scrollToElem }: Props) {
    // useState
    const [selectorData, setSelectorData] = useState<MasterCodeSelector>();

    // Router
    const location = useLocation();
    const navigate = useNavigate();
    const segments = location.pathname.split("/").splice(2);
    const menu = segments[0];
    const addNew1OId = segments[1];
    const addNew2OEdit = segments[2];
    // const addNew2 = segments[3];

    // Redux
    const dispatch = useDispatch();
    const addOEditPerson: SendPerson = useSelector(addOEditPersonState);
    const errorPopUp: ErrorPopUpType = useSelector(errorPopUpState);
    const permission = useGetPermissionQuery();

    // useEffect
    useEffect(() => {
        getSelector(setSelectorData, "person");
    }, []);

    const handleClickSave: () => void = async () => {
        const personData = addOEditPerson.person;
        const personId = uuidv4();
        let displayRole = selectorData
            ? selectorData.response[1]
                  .reduce((acc, data) => {
                      if (addOEditPerson.person.role.includes(data.code_id)) {
                          return acc + ", " + data.value;
                      }
                      return acc;
                  }, "")
                  .slice(2)
            : "";

        if (menu == "user-account") displayRole = "ผู้ใช้งานระบบ";
        else if (menu == "fleet" || menu == "vehicle")
            displayRole = "พนักงานขับรถ";

        const contactNew: SendContactNew = { contactNew: [] };

        if (personData.mobile) {
            contactNew.contactNew.push({
                contact_code_id: 2,
                value: personData.mobile
            });
        }
        if (personData.email) {
            contactNew.contactNew.push({
                contact_code_id: 3,
                value: personData.email
            });
        }
        if (personData.line) {
            contactNew.contactNew.push({
                contact_code_id: 5,
                value: personData.email
            });
        }

        if (
            menu == "customer" &&
            (!personData.firstname ||
                !personData.lastname ||
                !personData.title_code_id ||
                !personData.role.length)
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
        } else if (
            (menu == "fleet" || menu == "vehicle" || menu == "user-account") &&
            (!personData.firstname ||
                !personData.lastname ||
                !personData.title_code_id)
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
            const result = await checkDuplicatePerson(
                personData.firstname,
                personData.lastname
            );
            if (result) {
                dispatch(
                    setPersonNew({
                        person: { ...personData, person_id: personId },
                        ...contactNew
                    })
                );
                dispatch(
                    setDisplayPersonInteract({
                        email: personData.email,
                        fullname:
                            personData.firstname + " " + personData.lastname,
                        mobile: personData.mobile,
                        person_id: personId,
                        role: displayRole,
                        RowNum: null
                    })
                );
                navigate("..", { relative: "path" });
            }
        }
    };

    return (
        <Frame
            breadCrumbs={menu !== "person"}
            pb={menu !== "person" ? "long" : null}
        >
            <Divider title={t("person-detail")} scrollToElem={scrollToElem} />
            <InputFrame>
                <Selector
                    label={t("title") + "*"}
                    type="selector"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        (menu == "person" &&
                            !permission.data!.mapPermission.button408)
                    }
                    selectorData={selectorData?.response[0]}
                    required={
                        errorPopUp.active &&
                        !addOEditPerson.person.title_code_id
                    }
                    defaultValue={addOEditPerson.person.title}
                    id={addOEditPerson.person.title_code_id}
                />
                <Input
                    label={t("firstName") + "*"}
                    placeholder={t("firstName")}
                    type="regular"
                    name="ชื่อ"
                    defaultValue={addOEditPerson.person.firstname}
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        (menu == "person" &&
                            !permission.data!.mapPermission.button408)
                    }
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        dispatch(setFirstName(e.currentTarget.value));
                    }}
                    required={
                        errorPopUp.active && !addOEditPerson.person.firstname
                    }
                />
                <Input
                    label={t("lastName") + "*"}
                    placeholder={t("lastName")}
                    type="regular"
                    defaultValue={addOEditPerson.person.lastname}
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        (menu == "person" &&
                            !permission.data!.mapPermission.button408)
                    }
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        dispatch(setLastName(e.currentTarget.value));
                    }}
                    required={
                        errorPopUp.active && !addOEditPerson.person.lastname
                    }
                />
                <Input
                    label={t("nickName")}
                    placeholder={t("nickName")}
                    type="regular"
                    defaultValue={addOEditPerson.person.nickname}
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        (menu == "person" &&
                            !permission.data!.mapPermission.button408)
                    }
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        dispatch(setNickName(e.currentTarget.value));
                    }}
                />
                {menu == "vehicle" ||
                menu == "fleet" ||
                menu == "user-account" ? (
                    <></>
                ) : (
                    <Selector
                        label={t("role") + "*"}
                        type="multi-selector"
                        disabled={
                            (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                            (menu == "person" &&
                                !permission.data!.mapPermission.button408)
                        }
                        selectorData={selectorData?.response[1]}
                        required={
                            errorPopUp.active &&
                            !addOEditPerson.person.role.length
                        }
                    />
                )}
                <Input
                    label={t("description")}
                    placeholder={t("description")}
                    type="text"
                    defaultValue={addOEditPerson.person.description}
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        (menu == "person" &&
                            !permission.data!.mapPermission.button408)
                    }
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        dispatch(setDescription(e.currentTarget.value));
                    }}
                />
                {menu !== "person" ? (
                    <>
                        <Input
                            label={t("mobile")}
                            placeholder={t("mobile")}
                            type="regular"
                            disabled={
                                (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                                (menu == "person" &&
                                    !permission.data!.mapPermission.button408)
                            }
                            onChange={(
                                e: React.ChangeEvent<HTMLInputElement>
                            ) => {
                                dispatch(setMobile(e.currentTarget.value));
                            }}
                        />
                        <Input
                            label={t("email")}
                            placeholder={t("email")}
                            type="regular"
                            disabled={
                                (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                                (menu == "person" &&
                                    !permission.data!.mapPermission.button408)
                            }
                            onChange={(
                                e: React.ChangeEvent<HTMLInputElement>
                            ) => {
                                dispatch(setEmail(e.currentTarget.value));
                            }}
                        />
                        <Input
                            label={t("line")}
                            placeholder={t("line")}
                            type="regular"
                            disabled={
                                (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                                (menu == "person" &&
                                    !permission.data!.mapPermission.button408)
                            }
                            onChange={(
                                e: React.ChangeEvent<HTMLInputElement>
                            ) => {
                                dispatch(setLine(e.currentTarget.value));
                            }}
                        />
                    </>
                ) : (
                    <></>
                )}
            </InputFrame>
            {menu !== "person" ? (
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
