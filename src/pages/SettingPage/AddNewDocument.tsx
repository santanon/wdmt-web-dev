import React, { useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import Input from "components/setting_component/Input/Input";
import InputFrame from "components/setting_component/Input/InputFrame";
import Divider from "components/setting_component/Table/Divider";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
    addOEditDocumentState,
    setDocumentName
} from "store/setting_slice/addOEdit/addOEditDocumentSlice";
import { getSelector } from "services/setting_services/getSelector";
import Selector from "components/setting_component/Input/Selector";
import Button from "components/setting_component/Button/Button";
import ButtonRightFrame from "components/setting_component/Button/ฺButtonRightFrame";
import { SendDocument } from "interfaces/setting_type/documentType";
import { addNewFile, addOneFile } from "store/setting_slice/fileSlice";
import { setDisplayDocumentIntereact } from "store/setting_slice/displaySlice";
import { CustomerSelector } from "interfaces/setting_type/customerType";
import {
    errorPopUpState,
    setErrorPopUpState
} from "store/setting_slice/errorPopUpSlice";
import { ErrorPopUpType } from "interfaces/setting_type/componentType";
import { PersonSelector } from "interfaces/setting_type/personType";
import { AddressSelector } from "interfaces/setting_type/addressType";
import { VehicleSelector } from "interfaces/setting_type/vehicleType";
import getPersonSelector from "services/setting_services/getPersonSelector";
import getCustomerSelector from "services/setting_services/getCustomerSelector";
import getLocationSelector from "services/setting_services/getLocationSelector";
import getLicensePlateSelector from "services/setting_services/getLicensePlateSelector";
import Frame from "components/setting_component/Layout/Frame";
import { MasterCodeSelector } from "interfaces/setting_type/mastercodeType";
import { t } from "i18next";
import { AlertError } from "shared/services/alertService";
import { useGetPermissionQuery } from "store/setting_slice/settingApiSlice";

export default function AddNewDocument() {
    const [selectorData, setSelectorData] = useState<MasterCodeSelector>();
    const [file, setFile] = useState<File | undefined>();
    const [personSelector, setPersonSelector] = useState<PersonSelector>();
    const [customerSelector, setCustomerSelector] =
        useState<CustomerSelector>();
    const [addressSelector, setAddressSelector] = useState<AddressSelector>();
    const [vehicleSelector, setVehicleSelector] = useState<VehicleSelector>();

    const location = useLocation();
    const segments = location.pathname.split("/").splice(2);
    const menu = segments[0];
    const addNew1OId = segments[1];
    const addNew2OEdit = segments[2];
    // const addNew2 = segments[3];
    const navigate = useNavigate();

    const dispatch = useDispatch();
    const addOEditDocument: SendDocument = useSelector(addOEditDocumentState);
    const errorPopUp: ErrorPopUpType = useSelector(errorPopUpState);
    const permission = useGetPermissionQuery();

    // useEffect
    useEffect(() => {
        getSelector(setSelectorData, "document");
    }, []);

    useEffect(() => {
        getPersonSelector(setPersonSelector);
        getCustomerSelector(setCustomerSelector);
        getLocationSelector(setAddressSelector);
        getLicensePlateSelector(setVehicleSelector);
    }, []);

    const handleUploadFile = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.currentTarget.files;
        if (files) {
            if (files[0]) {
                if (menu == "document") dispatch(addOneFile(files[0]));
                else setFile(files[0]);
                dispatch(setDocumentName(files[0].name));
            }
        }
    };

    const handleClickSave = async () => {
        const documentData = addOEditDocument.document;
        const documentId = uuidv4();

        if (
            !documentData.document_type ||
            !documentData.document_name ||
            !documentData.document_code_id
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
            if (file)
                dispatch(addNewFile([file, documentData.document_code_id]));
            dispatch(
                setDisplayDocumentIntereact({
                    document_id: documentId,
                    document_name: documentData.document_name,
                    document_type: documentData.document_type,
                    owner_name: documentData.document_name,
                    RowNum: null
                })
            );
            navigate("..", { relative: "path" });
        }
    };
    return (
        <Frame
            breadCrumbs={menu !== "document"}
            pb={menu !== "document" ? "long" : null}
        >
            {menu == "document" ? (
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
                                },
                                {
                                    code_id: -3,
                                    category: "ownerType",
                                    class: "null",
                                    value: "ที่อยู่"
                                },
                                {
                                    code_id: -4,
                                    category: "ownerType",
                                    class: "null",
                                    value: "ยานพาหนะ"
                                }
                            ]}
                            label={t("ownerType") + "*"}
                            type="selector"
                            disabled={
                                !isNaN(Number(addNew1OId)) ||
                                (menu == "document" &&
                                    !permission.data!.mapPermission.button415)
                            }
                            required={
                                errorPopUp.active &&
                                !addOEditDocument.document.owner_type_code_id
                            }
                            defaultValue={addOEditDocument.document.owner_type}
                        />
                        <Selector
                            personSelector={
                                addOEditDocument.document.owner_type_code_id ==
                                -1
                                    ? personSelector
                                    : undefined
                            }
                            customerSelector={
                                addOEditDocument.document.owner_type_code_id ==
                                -2
                                    ? customerSelector
                                    : undefined
                            }
                            addressSelector={
                                addOEditDocument.document.owner_type_code_id ==
                                -3
                                    ? addressSelector
                                    : undefined
                            }
                            vehicleSelector={
                                addOEditDocument.document.owner_type_code_id ==
                                -4
                                    ? vehicleSelector
                                    : undefined
                            }
                            label={t("ownerName") + "*"}
                            type="selector"
                            disabled={
                                !isNaN(Number(addNew1OId)) ||
                                !addOEditDocument.document.owner_type_code_id ||
                                (menu == "document" &&
                                    !permission.data!.mapPermission.button415)
                            }
                            required={
                                errorPopUp.active &&
                                !addOEditDocument.document.owner_name
                            }
                            defaultValue={addOEditDocument.document.owner_name}
                        />
                    </InputFrame>
                </>
            ) : (
                <></>
            )}
            <Divider title={t("document-detail")} />
            <InputFrame>
                <Selector
                    label={t("documentType") + "*"}
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        (!addOEditDocument.document.owner_type_code_id &&
                            menu == "document") ||
                        (menu == "document" &&
                            !permission.data!.mapPermission.button415)
                    }
                    type={"selector"}
                    selectorData={
                        menu == "customer"
                            ? selectorData?.response[0]
                            : menu == "person"
                            ? selectorData?.response[1]
                            : menu == "document" &&
                              addOEditDocument.document.owner_type_code_id == -1
                            ? selectorData?.response[1]
                            : menu == "document" &&
                              addOEditDocument.document.owner_type_code_id == -2
                            ? selectorData?.response[0]
                            : menu == "document" &&
                              addOEditDocument.document.owner_type_code_id == -3
                            ? selectorData?.response[3]
                            : menu == "document" &&
                              addOEditDocument.document.owner_type_code_id == -4
                            ? selectorData?.response[2]
                            : undefined
                    }
                    required={
                        errorPopUp.active &&
                        !addOEditDocument.document.document_code_id
                    }
                    defaultValue={addOEditDocument.document.document_type}
                />
                <Input
                    label={
                        (menu == "document" && !isNaN(Number(addNew1OId))
                            ? t("documentName")
                            : t("file")) + "*"
                    }
                    handleUploadFile={
                        menu == "document" && addNew2OEdit == "edit"
                            ? undefined
                            : handleUploadFile
                    }
                    required={
                        errorPopUp.active &&
                        !addOEditDocument.document.document_name
                    }
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        (menu == "document" &&
                            !permission.data!.mapPermission.button415)
                    }
                    type={
                        menu == "document" && !isNaN(Number(addNew1OId))
                            ? "regular"
                            : "file"
                    }
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        dispatch(setDocumentName(e.currentTarget.value))
                    }
                    placeholder={t("documentName")}
                    defaultValue={
                        menu == "document" && !isNaN(Number(addNew1OId))
                            ? addOEditDocument.document.document_name
                            : undefined
                    }
                />
            </InputFrame>
            {menu !== "document" ? (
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
