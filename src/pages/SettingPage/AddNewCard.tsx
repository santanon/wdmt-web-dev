import React, { useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import Input from "components/setting_component/Input/Input";
import InputFrame from "components/setting_component/Input/InputFrame";
import Divider from "components/setting_component/Table/Divider";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { SendCard } from "interfaces/setting_type/cardType";
import {
    addOEditCardState,
    setCardValue
} from "store/setting_slice/addOEdit/addOEditCardSlice";
import Selector from "components/setting_component/Input/Selector";
import { getSelector } from "services/setting_services/getSelector";
import ButtonRightFrame from "components/setting_component/Button/ฺButtonRightFrame";
import Button from "components/setting_component/Button/Button";
import { ErrorPopUpType } from "interfaces/setting_type/componentType";
import {
    errorPopUpState,
    setErrorPopUpState
} from "store/setting_slice/errorPopUpSlice";
import getPersonSelector from "services/setting_services/getPersonSelector";
import { PersonSelector, SendPerson } from "interfaces/setting_type/personType";
import Frame from "components/setting_component/Layout/Frame";
import { setCardNew } from "store/setting_slice/addNewOAddExistSlice";
import { setDisplayCardInteract } from "store/setting_slice/displaySlice";
import { addOEditPersonState } from "store/setting_slice/addOEdit/addOEditPersonSlice";
import { MasterCodeSelector } from "interfaces/setting_type/mastercodeType";
import { t } from "i18next";
import { AlertError } from "shared/services/alertService";
import { useGetPermissionQuery } from "store/setting_slice/settingApiSlice";

export default function AddNewCard() {
    const [selectorData, setSelectorData] = useState<MasterCodeSelector>();
    const [personSelector, setPersonSelector] = useState<PersonSelector>();

    const location = useLocation();
    const segments = location.pathname.split("/").splice(2);
    const menu = segments[0];
    const addNew1OId = segments[1];
    const addNew2OEdit = segments[2];
    // const addNew2 = segments[3];
    const navigate = useNavigate();

    const dispatch = useDispatch();
    const addOEditCard: SendCard = useSelector(addOEditCardState);
    const addOEditPerson: SendPerson = useSelector(addOEditPersonState);
    const errorPopUp: ErrorPopUpType = useSelector(errorPopUpState);

    const permission = useGetPermissionQuery();

    // useEffect
    useEffect(() => {
        getSelector(setSelectorData, "card");
        getPersonSelector(setPersonSelector);
    }, []);

    const handleClickSave = async () => {
        const cardData = addOEditCard.card;
        const cardId = uuidv4();
        const cardType =
            selectorData?.response[0].find(
                (data) => data.code_id == addOEditCard.card.card_code_id
            )?.value ?? "";
        const ownerName =
            addOEditPerson.person.firstname +
            " " +
            addOEditPerson.person.lastname;

        if (!cardData.card_code_id || !cardData.value) {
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
            dispatch(setCardNew({ ...cardData, card_id: cardId }));
            dispatch(
                setDisplayCardInteract({
                    card_id: cardId,
                    card_type: cardType,
                    owner_name: ownerName,
                    RowNum: null,
                    value: cardData.value
                })
            );
            navigate("..", { relative: "path" });
        }
    };
    return (
        <Frame
            breadCrumbs={menu !== "card"}
            pb={menu !== "card" ? "long" : null}
        >
            {menu == "card" ? (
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
                                }
                            ]}
                            label={t("ownerType") + "*"}
                            type="selector"
                            disabled={
                                !isNaN(Number(addNew1OId)) ||
                                (menu == "card" &&
                                    !permission.data!.mapPermission.button416)
                            }
                            required={
                                errorPopUp.active &&
                                !addOEditCard.card.owner_type_code_id
                            }
                            defaultValue={addOEditCard.card.owner_type}
                        />
                        <Selector
                            personSelector={personSelector}
                            label={t("ownerName") + "*"}
                            type="selector"
                            disabled={
                                !isNaN(Number(addNew1OId)) ||
                                !addOEditCard.card.owner_type_code_id ||
                                (menu == "card" &&
                                    !permission.data!.mapPermission.button416)
                            }
                            required={
                                errorPopUp.active &&
                                !addOEditCard.card.person_id
                            }
                            defaultValue={addOEditCard.card.owner_name}
                        />
                    </InputFrame>
                </>
            ) : (
                <></>
            )}
            <Divider title={t("card-detail")} />
            <InputFrame>
                <Selector
                    label={t("cardType") + "*"}
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        (menu == "card" &&
                            !permission.data!.mapPermission.button416)
                    }
                    type={"selector"}
                    selectorData={selectorData?.response[0]}
                    required={
                        errorPopUp.active && !addOEditCard.card.card_code_id
                    }
                    defaultValue={addOEditCard.card.card_type}
                />
                <Input
                    label={t("description") + "*"}
                    type="regular"
                    defaultValue={addOEditCard.card.value}
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        (menu == "card" &&
                            !permission.data!.mapPermission.button416)
                    }
                    required={errorPopUp.active && !addOEditCard.card.value}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        dispatch(setCardValue(e.currentTarget.value))
                    }
                    placeholder={t("description")}
                />
            </InputFrame>
            {menu !== "card" ? (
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
