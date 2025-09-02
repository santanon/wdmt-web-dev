import { Fragment, useEffect, useRef, useState } from "react";
import Divider from "components/setting_component/Table/Divider";
import Button from "components/setting_component/Button/Button";
import ButtonLeftFrame from "components/setting_component/Button/ButtonLeftFrame";
import Table from "components/setting_component/Table/Table";
import ButtonRightFrame from "components/setting_component/Button/ฺButtonRightFrame";
import AddExistPopup from "components/setting_component/PopUp/AddExistPopup";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Thead from "components/setting_component/Table/Thead";
import Tbody from "components/setting_component/Table/Tbody";
import { useDispatch, useSelector } from "react-redux";
import Tr from "components/setting_component/Table/Tr";
import Th from "components/setting_component/Table/Th";
import Td from "components/setting_component/Table/Td";
import Option from "components/setting_component/Table/Option";
import {
    AddNewOAddExist,
    DisplayData,
    FileForm,
    Memo
} from "interfaces/setting_type/reduxType";
import {
    setPopUpAddExistAddress,
    setPopUpAddExistCustomer,
    setPopUpAddExistCustomerRent,
    setPopUpAddExistDevice,
    setPopUpAddExistFleet,
    setPopUpAddExistPerson,
    setPopUpAddExistVehicle
} from "store/setting_slice/popUpAddExistSlice";
import {
    displayState,
    setDisplayAddressDelete,
    setDisplayAddressFetch,
    setDisplayCardDelete,
    setDisplayCardFetch,
    setDisplayContactDelete,
    setDisplayContactFetch,
    setDisplayCustomerDelete,
    setDisplayCustomerFetch,
    setDisplayDeviceDelete,
    setDisplayDeviceFetch,
    setDisplayDocumentDelete,
    setDisplayDocumentFetch,
    setDisplayFleetDelete,
    setDisplayFleetFetch,
    setDisplayInstallationFetch,
    setDisplayPersonDelete,
    setDisplayPersonFetch,
    setDisplayRenterDelete,
    setDisplayRenterFetch,
    setDisplayVehicleDelete,
    setDisplayVehicleFetch,
    setDisplayVehicleRemarkFetch,
    setDisplayVehicleRemarkDelete,
} from "store/setting_slice/displaySlice";
import { getIndividualData } from "services/setting_services/getIndividualData";
import { IndividualData } from "interfaces/setting_type/dataType";
import { SendCustomer } from "interfaces/setting_type/customerType";
import { SendFleet } from "interfaces/setting_type/fleetType";
import { SendPerson } from "interfaces/setting_type/personType";
import { SendContact } from "interfaces/setting_type/contactType";
import { SendAddress } from "interfaces/setting_type/addressType";
import { SendVehicle } from "interfaces/setting_type/vehicleType";
import AddNewCustomer from "./AddNewCustomer";
import {
    addOEditCustomerState,
    setCustomerErpCode,
    setCustomerId,
    setCustomerName,
    setCustomerTin,
    setCustomerType,
    setCustomerTypeCodeId,
    setDefaultCustomer,
    setSalesType,
    setSalesTypeCodeId
} from "store/setting_slice/addOEdit/addOEditCustomerSlice";
import {
    addOEditPersonState,
    setDefaultPerson,
    setDescription,
    setFirstName,
    setLastName,
    setNickName,
    setPersonId,
    setRole,
    setTitle,
    setTitleCodeId
} from "store/setting_slice/addOEdit/addOEditPersonSlice";
import { Delete } from "interfaces/setting_type/reduxType";
import AddNewPerson from "./AddNewPerson";
import AddNewAddress from "./AddNewAddress";
import AddNewFleet from "./AddNewFleet";
import AddNewVehicle from "./AddNewVehicle";
import AddNewDevice from "./AddNewDevice";
import AddNewDeviceSerial from "./AddNewDeviceSerial";
import AddNewContact from "./AddNewContact";
import {
    addNewOAddExistState,
    removeAddressExist,
    removeAddressNew,
    removeCardNew,
    removeContactNew,
    removeCustomerExist,
    removeCustomerNew,
    removeCustomerRentExist,
    removeCustomerRentNew,
    removeDeviceExist,
    removeDeviceNew,
    removeFleetExist,
    removeFleetNew,
    removePersonExist,
    removePersonNew,
    removeVehicleExist,
    removeVehicleNew,
    removeVehicleRemarkNew,
    setDeviceExist,
    setDocumentCodeNew
} from "store/setting_slice/addNewOAddExistSlice";
import {
    memoAddressId,
    memoCustomerId,
    memoDeviceId,
    memoFleetId,
    memoParentFleetId,
    memoPersonId,
    memoRenterId,
    memoState,
    memoVehicleId
} from "store/setting_slice/memoSlice";
import {
    addOEditContactState,
    setContactCodeId,
    setContactCustomerId,
    setContactId,
    setContactPersonId,
    setContactType,
    setDefaultContact,
    setOwnerName,
    setOwnerType,
    setOwnerTypeCodeId,
    setValue
} from "store/setting_slice/addOEdit/addOEditContactSlice";
import {
    addOEditAddressState,
    setAddressId,
    setAddressType,
    setAlley,
    setDefaultAddress,
    setDistrict,
    setHouseNo,
    setName,
    setPostalCode,
    setProvince,
    setRoad,
    setSubDistrict,
    setVillageNo
} from "store/setting_slice/addOEdit/addOEditAddressSlice";
import {
    addOEditFleetState,
    setDefaultFleet,
    setFleetId,
    setFleetName,
    setParentFleetId,
    setParentFleetName
} from "store/setting_slice/addOEdit/addOEditFleetSlice";
import {
    addOEditVehicleState,
    setDefaultVehicle,
    setVehicle,
    setVehiclePermit
} from "store/setting_slice/addOEdit/addOEditVehicleSlice";
import { SendDevice } from "interfaces/setting_type/deviceType";
import {
    addOEditDeviceSerialState,
    setDefaultDeviceSerial,
    setDeviceSerialCreateDate,
    setDeviceSerialIdDeviceSerial,
    setDeviceType,
    setDeviceTypeCodeId,
    setImeiSerial,
    setSerialId
} from "store/setting_slice/addOEdit/addOEditDeviceSerialSlice";
import { SendDeviceSerial } from "interfaces/setting_type/deviceSerialType";
import {
    addOEditDeviceState,
    setDefaultDevice,
    setDevice,
    setDeviceConfig,
    setDeviceOption
} from "store/setting_slice/addOEdit/addOEditDeviceSlice";
import {
    deleteState,
    setAddressDelete,
    setCardDelete,
    setContactDelete,
    setCustomerDelete,
    setCustomerRentDelete,
    setDeviceDelete,
    setDocumentDelete,
    setFleetDelete,
    setPersonDelete,
    setVehicleDelete,
    setVehicleRemarkDelete
} from "store/setting_slice/deleteSlice";
import { actionByState } from "store/setting_slice/actionBySlice";
import { putEditedData } from "services/setting_services/putData";
import AddNewDocument from "./AddNewDocument";
import AddNewCard from "./AddNewCard";
import { SendCard } from "interfaces/setting_type/cardType";
import {
    addOEditCardState,
    setCardCodeId,
    setCardId,
    setCardOwnerName,
    setCardOwnerType,
    setCardOwnerTypeCodeId,
    setCardPersonId,
    setCardType,
    setCardValue,
    setDefaultCard
} from "store/setting_slice/addOEdit/addOEditCardSlice";
import { SendDocument } from "interfaces/setting_type/documentType";
import {
    addOEditDocumentState,
    setDefaultDocument,
    setDocumentAddressId,
    setDocumentCodeId,
    setDocumentCreateDate,
    setDocumentCustomerId,
    setDocumentId,
    setDocumentName,
    setDocumentOwnerName,
    setDocumentOwnerType,
    setDocumentOwnerTypeCodeId,
    setDocumentPersonId,
    setDocumentType,
    setDocumentVehicleId
} from "store/setting_slice/addOEdit/addOEditDocumentSlice";
import { filesState, removeFile } from "store/setting_slice/fileSlice";

import { setTogglePropsDefault } from "store/setting_slice/togglePropsPopUpSlice";
import {
    errorPopUpState,
    setErrorPopUpState
} from "store/setting_slice/errorPopUpSlice";
import { getFile } from "services/setting_services/getFile";
import Frame from "components/setting_component/Layout/Frame";
import { postNewData } from "services/setting_services/postNewData";
import AddNewMasterCode from "./AddNewMasterCode";
import {
    addNewOEditMasterCodeState,
    setCategory,
    setClass,
    setMasterCodeId,
    setMasterCodeValue
} from "store/setting_slice/addOEdit/addNewOEditMasterCodeSlice";
import {
    addNewOEditVehicleModelState,
    setVehicleModel
} from "store/setting_slice/addOEdit/addNewOEditVehicleModelSlice";
import { SendMasterCode } from "interfaces/setting_type/mastercodeType";
import { SendVehicleModel } from "interfaces/setting_type/vehicleModelType";
import AddNewVehicleModel from "./AddNewVehicleModel";
import AddNewPackage from "./AddNewPackage";
import AddNewUserAccount from "./AddNewUserAccount";
import { SendPackage } from "interfaces/setting_type/packageType";
import {
    addOEditPackageState,
    setDeviceCurrent,
    setPackageCancelDate,
    setPackageEndDate,
    setPackageId,
    setPackageName,
    setPackageNameCodeId,
    setPackagePrice,
    setPackageStartDate,
    setPackageType,
    setPackageTypeCodeId,
    setVehicleCurrent
} from "store/setting_slice/addOEdit/addOEditPackageSlice";
import { useTranslation } from "react-i18next";
import AddNewProfile from "./AddNewProfile";
import { SendUserAccount } from "interfaces/setting_type/userAccountType";
import {
    addOEditUserAccountState,
    setUserAccount
} from "store/setting_slice/addOEdit/addOEditUserAccountSlice";
import { SendProfile } from "interfaces/setting_type/profileType";
import {
    addOEditProfileState,
    fetchAbleIds,
    fetchCheckedIds,
    fetchFeatureJson,
    removeAbleIds,
    removeCheckedIds,
    removeFeatureJson,
    setAbleIds,
    setCheckedIds,
    setFeatureJson,
    setProfile
} from "store/setting_slice/addOEdit/addOEditProfileSlice";
import i18next from "i18next";
import Tag from "components/setting_component/Table/Tag";
import { AlertConfirm, AlertError } from "shared/services/alertService";
import { translateMenu } from "shared/setting/translateMenuOAdd1OId";
import {
    dvrCode,
    gpsAndDvrCode,
    gpsCode,
    person
} from "shared/setting/masterCode";
import AddNewNotification from "./AddNewNotification";
import { SendNotification } from "interfaces/setting_type/notificationType";
import {
    addOEditNotificationState,
    setNotification
} from "store/setting_slice/addOEdit/addOEditNotificationSlice";
import Container from "components/setting_component/Layout/Container";
import { Checkbox, Skeleton } from "@mui/material";
import { TreeView } from "@mui/x-tree-view/TreeView";
import {
    StyledTreeItem,
    MinusSquare,
    PlusSquare,
    CloseSquare
} from "components/setting_component/Tree/Tree";
import { NavigationConfig, defaultIds, recurIds } from "shared/util/navigation";
import { ErrorPopUpType } from "interfaces/setting_type/componentType";
import AdminCustomerPreset from "components/setting_component/AdminCustomerPreset";
import { useGetPermissionQuery } from "store/setting_slice/settingApiSlice";
import { isWDMTAdmin } from "shared/setting/jsFunction";
import UninstallDevice from "components/setting_component/PopUp/UninstallDevice";
import VehicleRemarkPopup from "components/setting_component/PopUp/VehicleRemarkPopup";

export default function Main_AddNewNViewNEdit() {
    // useState
    const [individualData, setIndividualData] = useState<
        IndividualData | undefined
    >();
    const [loading, setLoading] = useState<boolean>(true);
    const [requesting, setRequesting] = useState<boolean>(false);

    const scrollToElem = useRef<HTMLDivElement>(null);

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
    const displayData: DisplayData = useSelector(displayState);
    const addNewOAddExist: AddNewOAddExist = useSelector(addNewOAddExistState);
    const deleted: Delete = useSelector(deleteState);
    const addOEditCustomer: SendCustomer = useSelector(addOEditCustomerState);
    const addOEditPerson: SendPerson = useSelector(addOEditPersonState);
    const addOEditContact: SendContact = useSelector(addOEditContactState);
    const addOEditAddress: SendAddress = useSelector(addOEditAddressState);
    const addOEditFleet: SendFleet = useSelector(addOEditFleetState);
    const addOEditVehicle: SendVehicle = useSelector(addOEditVehicleState);
    const addOEditDevice: SendDevice = useSelector(addOEditDeviceState);
    const addOEditDeviceSerial: SendDeviceSerial = useSelector(
        addOEditDeviceSerialState
    );
    const addOEditCard: SendCard = useSelector(addOEditCardState);
    const addOEditDocument: SendDocument = useSelector(addOEditDocumentState);
    const files: FileForm = useSelector(filesState);
    const memo: Memo = useSelector(memoState);
    const actionBy = useSelector(actionByState);
    const addNewOEditMasterCode: SendMasterCode = useSelector(
        addNewOEditMasterCodeState
    );
    const addNewOEditVehicleModel: SendVehicleModel = useSelector(
        addNewOEditVehicleModelState
    );
    const addOEditPackage: SendPackage = useSelector(addOEditPackageState);
    const addOEditUserAccount: SendUserAccount = useSelector(
        addOEditUserAccountState
    );
    const addOEditProfile: SendProfile = useSelector(addOEditProfileState);
    const addOEditNotification: SendNotification = useSelector(
        addOEditNotificationState
    );
    const errorPopUp: ErrorPopUpType = useSelector(errorPopUpState);
    const permission = useGetPermissionQuery();

    const { t } = useTranslation();

    const customerData = addOEditCustomer.customer;
    const personData = addOEditPerson.person;
    const contactData = addOEditContact.contact;
    const fleetData = addOEditFleet.fleet;
    const addressData = addOEditAddress.address;
    const cardData = addOEditCard.card;
    const documentData = addOEditDocument.document;
    const vehicleData = addOEditVehicle.vehicle;
    const deviceData = addOEditDevice.device;
    const deviceSerialData = addOEditDeviceSerial.deviceSerial;
    const masterCode = addNewOEditMasterCode.masterCode;
    const vehicleModel = addNewOEditVehicleModel.vehicleModel;
    const deviceConfigData = addOEditDevice.deviceConfig;

    // For vehicle -> remove device then show popup (vehicle remove_reason)
    const [removeReason, setRemoveReason] = useState<{ vehicle_id: string | number, device_id: string | number, description: string }[]>([]);

    // useEffect
    useEffect(() => {
        dispatch(setDocumentCodeNew(files.fileTypes));
    }, [files.fileTypes, dispatch]);

    useEffect(() => {
        if (!isNaN(Number(addNew1OId))) {
            getIndividualData(
                addNew1OId,
                setIndividualData,
                menu,
                setLoading,
                navigate
            );
        } else setLoading(false);

        if (menu !== "customer") dispatch(setDefaultCustomer());
        if (menu !== "person") dispatch(setDefaultPerson());
        if (menu !== "fleet") dispatch(setDefaultFleet());
        if (menu !== "contact") dispatch(setDefaultContact());
        if (menu !== "vehicle") dispatch(setDefaultVehicle());
        if (menu !== "address") dispatch(setDefaultAddress());
        if (menu !== "device-serial") dispatch(setDefaultDeviceSerial());
        if (menu !== "device") dispatch(setDefaultDevice());
        if (menu !== "document") dispatch(setDefaultDocument());
        if (menu !== "card") dispatch(setDefaultCard());
    }, [menu, addNew1OId, dispatch, navigate]);

    useEffect(() => {
        if (individualData) {
            const customerData = individualData.response.customer;
            const personData = individualData.response.person;
            const contactData = individualData.response.contact;
            const addressData = individualData.response.address;
            const fleetData = individualData.response.fleet;
            const vehicleData = individualData.response.vehicle;
            const vehiclePermitData = individualData.response.vehiclePermit;
            const vehicleRemarkData = individualData.response.vehicleRemark;
            const documentData = individualData.response.document;
            const cardData = individualData.response.card;
            const deviceData = individualData.response.device;
            const deviceConfigData = individualData.response.deviceConfig;
            const deviceOptionData = individualData.response.deviceOption;
            const deviceSerialData = individualData.response.deviceSerial;
            const installationData = individualData.response.installation;
            const masterCode = individualData.response.masterCode;
            const vehicleModel = individualData.response.vehicleModel;
            const packageData = individualData.response.package;
            const profile = individualData.response.profile;
            const userAccount = individualData.response.userAccount;
            const notification = individualData.response.notification;
            const renter = individualData.response.customer_lessee;

            if (menu == "customer" && !addOEditCustomer.customer.customer_id) {
                // ลูกค้า
                dispatch(setCustomerId(customerData.customer_id));
                dispatch(setCustomerName(customerData.customer_name));
                dispatch(
                    setCustomerTypeCodeId(customerData.customer_type_code_id)
                );
                dispatch(setSalesTypeCodeId(customerData.sales_type_code_id));
                dispatch(setCustomerType(customerData.customer_type));
                dispatch(setSalesType(customerData.sales_type));
                dispatch(setCustomerTin(customerData.tin));
                dispatch(setCustomerErpCode(customerData.erp_code));

                // ผู้เช่า
                dispatch(setDisplayRenterFetch(renter));
                for (const obj of renter) {
                    dispatch(memoRenterId(Number(obj.customer_id)));
                }

                // บุคคล
                dispatch(setDisplayPersonFetch(personData));
                for (const obj of personData) {
                    dispatch(memoPersonId(Number(obj.person_id)));
                }
                // ติดต่อ
                dispatch(setDisplayContactFetch(contactData));
                // เอกสาร
                dispatch(setDisplayDocumentFetch(documentData));
                // ที่อยู่
                dispatch(setDisplayAddressFetch(addressData));
                for (const obj of addressData) {
                    dispatch(memoAddressId(Number(obj.address_id)));
                }
                // ฟลีต
                dispatch(setDisplayFleetFetch(fleetData));
                for (const obj of fleetData) {
                    dispatch(memoFleetId(Number(obj.fleet_id)));
                }
                // ยานพาหนะ
                dispatch(setDisplayVehicleFetch(vehicleData));
                for (const obj of vehicleData) {
                    dispatch(memoVehicleId(Number(obj.vehicle_id)));
                }
            } else if (menu == "person" && !addOEditPerson.person.person_id) {
                // ข้อมูลคน
                dispatch(setPersonId(personData.person_id));
                dispatch(setFirstName(personData.firstname));
                dispatch(setLastName(personData.lastname));
                dispatch(setNickName(personData.nickname));
                dispatch(setDescription(personData.description));
                dispatch(setTitleCodeId(personData.title_code_id));
                dispatch(setTitle(personData.title_type));

                for (const obj of personData.role) {
                    dispatch(setRole(obj.role_code_id));
                }

                // ลูกค้า
                dispatch(setDisplayCustomerFetch(customerData));
                for (const obj of customerData) {
                    dispatch(memoCustomerId(Number(obj.customer_id)));
                }

                // ติดต่อ
                dispatch(setDisplayContactFetch(contactData));

                // บัตร
                dispatch(setDisplayCardFetch(cardData));

                // เอกสาร
                dispatch(setDisplayDocumentFetch(documentData));

                // ที่อยู่
                dispatch(setDisplayAddressFetch(addressData));
                for (const obj of addressData) {
                    dispatch(memoAddressId(Number(obj.address_id)));
                }

                // ฟลีต
                dispatch(setDisplayFleetFetch(fleetData));
                for (const obj of fleetData) {
                    dispatch(memoFleetId(Number(obj.fleet_id)));
                }

                // ยานพาหนะ
                dispatch(setDisplayVehicleFetch(vehicleData));
                for (const obj of vehicleData) {
                    dispatch(memoVehicleId(Number(obj.vehicle_id)));
                }
            } else if (menu == "fleet" && !addOEditFleet.fleet.fleet_id) {
                // ฟลีต
                dispatch(setFleetId(fleetData.fleet_id));
                dispatch(setFleetName(fleetData.fleet_name));
                dispatch(setParentFleetId(fleetData.parent_fleet_id));
                dispatch(setParentFleetName(fleetData.parent_fleet_name));

                // จำหัวฟลีต
                if (typeof fleetData.parent_fleet_id == "number")
                    dispatch(memoParentFleetId(fleetData.parent_fleet_id));

                // ลูกค้า
                dispatch(setDisplayCustomerFetch(customerData));
                for (const obj of customerData) {
                    dispatch(memoCustomerId(Number(obj.customer_id)));
                }
                // บุคคล
                dispatch(setDisplayPersonFetch(personData));
                for (const obj of personData) {
                    dispatch(memoPersonId(Number(obj.person_id)));
                }
                // ยานพาหนะ
                dispatch(setDisplayVehicleFetch(vehicleData));
                for (const obj of vehicleData) {
                    dispatch(memoVehicleId(Number(obj.vehicle_id)));
                }
            } else if (
                menu == "vehicle" &&
                !addOEditVehicle.vehicle.vehicle_id
            ) {
                dispatch(setVehicle(vehicleData));
                dispatch(setVehiclePermit(vehiclePermitData));

                // ผู้เช่า
                dispatch(setDisplayRenterFetch(renter));
                for (const obj of renter) {
                    dispatch(memoRenterId(Number(obj.customer_id)));
                }

                // ลูกค้า
                dispatch(setDisplayCustomerFetch(customerData));
                for (const obj of customerData) {
                    dispatch(memoCustomerId(Number(obj.customer_id)));
                }
                // บุคคล
                dispatch(setDisplayPersonFetch(personData));
                for (const obj of personData) {
                    dispatch(memoPersonId(Number(obj.person_id)));
                    // dispatch(setPersonExist(Number(obj.person_id)));
                }
                // เอกสาร
                dispatch(setDisplayDocumentFetch(documentData));

                // ฟลีต
                dispatch(setDisplayFleetFetch(fleetData));
                for (const obj of fleetData) {
                    dispatch(memoFleetId(Number(obj.fleet_id)));
                }

                // อุปกรณ์
                dispatch(setDisplayDeviceFetch(deviceData));
                for (const obj of deviceData) {
                    dispatch(memoDeviceId(Number(obj.device_id)));
                    dispatch(setDeviceExist(Number(obj.device_id)));
                }

                // ประวัติติดตั้ง
                dispatch(setDisplayInstallationFetch(installationData));

                // หมายเหตุพาหนะ
                dispatch(setDisplayVehicleRemarkFetch(vehicleRemarkData));
            } else if (
                menu == "address" &&
                !addOEditAddress.address.address_id
            ) {
                // ที่อยู่
                dispatch(setAddressId(Number(addNew1OId)));
                for (const obj of addressData.address_type) {
                    dispatch(setAddressType(obj.address_type_code_id));
                }
                dispatch(setName(addressData.name));
                dispatch(setHouseNo(addressData.house_no));
                dispatch(setVillageNo(addressData.village_no));
                dispatch(setAlley(addressData.alley));
                dispatch(setRoad(addressData.road));
                dispatch(setProvince(addressData.province));
                dispatch(setDistrict(addressData.district));
                dispatch(setSubDistrict(addressData.sub_district));
                dispatch(setPostalCode(addressData.postal_code));
            } else if (
                menu == "contact" &&
                !addOEditContact.contact.contact_id
            ) {
                dispatch(setContactId(Number(addNew1OId)));
                dispatch(setContactCodeId(contactData.contact_code_id));
                dispatch(setValue(contactData.value));
                dispatch(setOwnerName(contactData.owner_name));
                dispatch(setOwnerType(contactData.owner_type));
                dispatch(setContactType(contactData.contact_type));
                if (
                    contactData.owner_type == "บุคคล" &&
                    contactData.person_id
                ) {
                    dispatch(setContactPersonId(contactData.person_id));
                    dispatch(setOwnerTypeCodeId(-1));
                } else if (
                    contactData.owner_type == "ลูกค้า" &&
                    contactData.customer_id
                ) {
                    dispatch(setContactCustomerId(contactData.customer_id));
                    dispatch(setOwnerTypeCodeId(-2));
                }
            } else if (
                menu == "document" &&
                !addOEditDocument.document.document_id
            ) {
                dispatch(setDocumentId(Number(addNew1OId)));
                dispatch(setDocumentCodeId(documentData.document_code_id));
                dispatch(setDocumentType(documentData.document_type));
                dispatch(setDocumentOwnerName(documentData.owner_name));
                dispatch(setDocumentOwnerType(documentData.owner_type));
                dispatch(setDocumentName(documentData.document_name));
                dispatch(setDocumentCreateDate(documentData.create_date));
                if (
                    documentData.owner_type == "บุคคล" &&
                    documentData.person_id
                ) {
                    dispatch(setDocumentPersonId(documentData.person_id));
                    dispatch(setDocumentOwnerTypeCodeId(-1));
                } else if (
                    documentData.owner_type == "ลูกค้า" &&
                    documentData.customer_id
                ) {
                    dispatch(setDocumentCustomerId(documentData.customer_id));
                    dispatch(setDocumentOwnerTypeCodeId(-2));
                } else if (
                    documentData.owner_type == "ที่อยู่" &&
                    documentData.address_id
                ) {
                    dispatch(setDocumentAddressId(documentData.address_id));
                    dispatch(setDocumentOwnerTypeCodeId(-3));
                } else if (
                    documentData.owner_type == "ยานพาหนะ" &&
                    documentData.vehicle_id
                ) {
                    dispatch(setDocumentVehicleId(documentData.vehicle_id));
                    dispatch(setDocumentOwnerTypeCodeId(-4));
                }
            } else if (menu == "card" && !addOEditCard.card.card_id) {
                dispatch(setCardId(Number(addNew1OId)));
                dispatch(setCardCodeId(cardData.card_code_id));
                dispatch(setCardValue(cardData.value));
                dispatch(setCardOwnerName(cardData.owner_name));
                dispatch(setCardOwnerType(cardData.owner_type));
                dispatch(setCardType(cardData.card_type));
                if (cardData.owner_type == "บุคคล" && cardData.person_id) {
                    dispatch(setCardPersonId(cardData.person_id));
                    dispatch(setCardOwnerTypeCodeId(-1));
                }
            } else if (menu == "device" && !addOEditDevice.device.device_id) {
                // device
                dispatch(setDevice(deviceData));
                // deviceConfig
                dispatch(setDeviceConfig(deviceConfigData));
                // device option
                dispatch(setDeviceOption(deviceOptionData));
            } else if (
                menu == "device-serial" &&
                !addOEditDeviceSerial.deviceSerial.device_serial_id
            ) {
                // device-serial
                dispatch(setDeviceSerialIdDeviceSerial(Number(addNew1OId)));
                dispatch(setSerialId(deviceSerialData.serial_id));
                dispatch(
                    setDeviceTypeCodeId(deviceSerialData.device_type_code_id)
                );
                dispatch(
                    setDeviceSerialCreateDate(deviceSerialData.create_date)
                );
                dispatch(setImeiSerial(deviceSerialData.imei_serial));
                dispatch(setDeviceType(deviceSerialData.device_type));

                // อุปกรณ์
                dispatch(setDisplayDeviceFetch(deviceData));
                for (const obj of deviceData) {
                    dispatch(memoDeviceId(Number(obj.device_id)));
                }

                // ประวัติติดตั้ง
                dispatch(setDisplayInstallationFetch(installationData));
            } else if (menu == "master-code") {
                dispatch(setMasterCodeId(masterCode.code_id));
                dispatch(setCategory(masterCode.category));
                dispatch(setClass(masterCode.class));
                dispatch(setMasterCodeValue(masterCode.value));
            } else if (menu == "vehicle-model") {
                dispatch(
                    setVehicleModel({
                        vehicleModel: {
                            ...vehicleModel,
                            oil_1:
                                typeof vehicleModel.max_fuel_1 == "number" ||
                                typeof vehicleModel.max_fuel_voltage_1 ==
                                "number" ||
                                typeof vehicleModel.max_empty_voltage_1 ==
                                "number",
                            oil_2:
                                typeof vehicleModel.max_fuel_2 == "number" ||
                                typeof vehicleModel.max_fuel_voltage_2 ==
                                "number" ||
                                typeof vehicleModel.max_empty_voltage_2 ==
                                "number",
                            oil_3:
                                typeof vehicleModel.max_fuel_3 == "number" ||
                                typeof vehicleModel.max_fuel_voltage_3 ==
                                "number" ||
                                typeof vehicleModel.max_empty_voltage_3 ==
                                "number"
                        }
                    })
                );
            } else if (
                menu == "package" &&
                !addOEditPackage.package.package_id
            ) {
                dispatch(setPackageId(Number(addNew1OId)));
                dispatch(setPackageEndDate(packageData.package_end_date));
                dispatch(
                    setPackageNameCodeId(packageData.package_name_code_id)
                );
                dispatch(setPackagePrice(packageData.package_price));
                dispatch(setPackageStartDate(packageData.package_start_date));
                dispatch(
                    setPackageTypeCodeId(packageData.package_type_code_id)
                );
                dispatch(setPackageCancelDate(packageData.package_cancel_date));
                dispatch(setPackageName(packageData.package_name));
                dispatch(setPackageType(packageData.package_type));

                // vehicle
                for (const obj of vehicleData) {
                    dispatch(setVehicleCurrent(obj.vehicle_id));
                    dispatch(memoVehicleId(obj.vehicle_id));
                }
                dispatch(setDisplayVehicleFetch(vehicleData));

                // device
                for (const obj of deviceData) {
                    dispatch(setDeviceCurrent(Number(obj.device_id)));
                    dispatch(memoDeviceId(Number(obj.device_id)));
                }
                dispatch(setDisplayDeviceFetch(deviceData));

                // installation
                dispatch(setDisplayInstallationFetch(installationData));
            } else if (
                menu == "user-account" &&
                !addOEditUserAccount.userAccount.user_id
            ) {
                dispatch(setUserAccount(userAccount));

                // ลูกค้า
                dispatch(setDisplayCustomerFetch(customerData));
                for (const obj of customerData) {
                    dispatch(memoCustomerId(Number(obj.customer_id)));
                }

                // บุคคล
                dispatch(setDisplayPersonFetch(personData));
                for (const obj of personData) {
                    dispatch(memoPersonId(Number(obj.person_id)));
                }
            } else if (
                menu == "profile" &&
                (!addOEditProfile.profile.profile_id ||
                    permission.data!.treePermission.length)
            ) {
                // โปรไฟล์
                dispatch(
                    setProfile({ ...profile, profile_id: Number(addNew1OId) })
                );

                // ฟีเจอร์
                dispatch(fetchCheckedIds(profile.featureJson));
                dispatch(
                    fetchAbleIds([
                        profile.featureJson,
                        permission.data!.treePermission,
                        permission.data!.mapPermission
                    ])
                );
                dispatch(fetchFeatureJson(profile.featureJson));

                // ฟลีต
                dispatch(setDisplayFleetFetch(fleetData));
                for (const obj of fleetData) {
                    dispatch(memoFleetId(Number(obj.fleet_id)));
                }

                // รถ
                dispatch(setDisplayVehicleFetch(vehicleData));
                for (const obj of vehicleData) {
                    dispatch(memoVehicleId(Number(obj.vehicle_id)));
                }
            } else if (
                menu == "notification" &&
                !addOEditNotification.notification.notification_id
            ) {
                dispatch(
                    setNotification({
                        notification: {
                            ...notification,
                            notification_id: Number(addNew1OId)
                        }
                    })
                );
                // vehicle
                for (const obj of vehicleData) {
                    dispatch(setVehicleCurrent(obj.vehicle_id));
                    dispatch(memoVehicleId(obj.vehicle_id));
                }
                dispatch(setDisplayVehicleFetch(vehicleData));
            }
        }
    }, [
        individualData,
        addOEditCustomer.customer.customer_id,
        addOEditPerson.person.person_id,
        addOEditContact.contact.contact_id,
        addOEditAddress.address.address_id,
        addOEditCard.card.card_id,
        addOEditDocument.document.document_id,
        addOEditFleet.fleet.fleet_id,
        addOEditVehicle.vehicle.vehicle_id,
        addOEditDevice.device.device_id,
        addOEditDeviceSerial.deviceSerial.device_serial_id,
        addOEditPackage.package.package_id,
        addOEditProfile.profile.profile_id,
        addOEditUserAccount.userAccount.user_id,
        addOEditNotification.notification.notification_id,
        permission.data,
        dispatch,
        menu,
        addNew1OId
    ]);

    const scrollAfterError = () => {
        scrollToElem.current?.scrollIntoView({
            behavior: "smooth",
            block: "center",
            inline: "center"
        });
    };

    const fillAllRequiredInputs = async (headError?: string, subError?: string) => {
        dispatch(
            setErrorPopUpState({
                active: await AlertError(
                    t(headError ? headError : "error-occur"),
                    t(subError ? subError : "please-fill-in-all-required-data-before-submitting")
                ),
                message: ""
            })
        );
        scrollAfterError();
    };

    const handleAddNewData: () => void = async () => {
        const sendData =
            menu == "customer"
                ? { ...addOEditCustomer }
                : menu == "person"
                    ? { ...addOEditPerson }
                    : menu == "contact"
                        ? { ...addOEditContact }
                        : menu == "address"
                            ? { ...addOEditAddress }
                            : menu == "fleet"
                                ? { ...addOEditFleet }
                                : menu == "vehicle"
                                    ? { ...addOEditVehicle }
                                    : menu == "device"
                                        ? { ...addOEditDevice }
                                        : menu == "device-serial"
                                            ? { ...addOEditDeviceSerial }
                                            : menu == "document"
                                                ? { ...addOEditDocument }
                                                : menu == "card"
                                                    ? { ...addOEditCard }
                                                    : menu == "master-code"
                                                        ? { ...addNewOEditMasterCode }
                                                        : menu == "vehicle-model"
                                                            ? { ...addNewOEditVehicleModel }
                                                            : menu == "package"
                                                                ? { ...addOEditPackage }
                                                                : menu == "user-account"
                                                                    ? { ...addOEditUserAccount }
                                                                    : menu == "profile"
                                                                        ? { ...addOEditProfile }
                                                                        : menu == "notification"
                                                                            ? { ...addOEditNotification }
                                                                            : {};

        if (
            menu == "customer" &&
            (!customerData.customer_name ||
                !customerData.customer_type_code_id ||
                !customerData.sales_type_code_id)
        ) {
            fillAllRequiredInputs();
        } else if (
            menu == "person" &&
            (!personData.firstname ||
                !personData.lastname ||
                !personData.title_code_id ||
                !personData.role.length)
        ) {
            fillAllRequiredInputs();
        } else if (
            menu == "address" &&
            (!addressData.address_type_code_id.length ||
                !addressData.province ||
                !addressData.district ||
                !addressData.sub_district ||
                !addressData.postal_code)
        ) {
            fillAllRequiredInputs();
        } else if (
            menu == "contact" &&
            (!contactData.owner_type_code_id ||
                !contactData.contact_code_id ||
                !contactData.value ||
                (!contactData.customer_id && !contactData.person_id))
        ) {
            fillAllRequiredInputs();
        } else if (
            menu == "card" &&
            (!cardData.owner_type_code_id ||
                !cardData.person_id ||
                !cardData.value)
        ) {
            fillAllRequiredInputs();
        } else if (
            menu == "document" &&
            (!documentData.document_code_id ||
                !documentData.document_name ||
                !documentData.owner_type_code_id ||
                (!documentData.address_id &&
                    !documentData.person_id &&
                    !documentData.customer_id &&
                    !documentData.vehicle_id))
        ) {
            fillAllRequiredInputs();
        } else if (menu == "fleet" && !fleetData.fleet_name) {
            fillAllRequiredInputs();
        } else if (
            menu == "vehicle" &&
            /* vehicle */
            (!vehicleData.brand_name ||
                !vehicleData.frame_no ||
                !vehicleData.license_plate ||
                !vehicleData.model_name ||
                !vehicleData.registration_province_code_id ||
                !vehicleData.registration_type_code_id ||
                isNaN(Number(vehicleData.number_of_axles)) ||
                isNaN(Number(vehicleData.number_of_tires)) ||
                isNaN(Number(vehicleData.number_of_wheels)))
        ) {
            fillAllRequiredInputs();
        } else if (
            menu == "device" &&
            !addOEditDevice.migrate &&
            !gpsAndDvrCode.includes(
                deviceData.device_config_type_code_id ?? 0
            ) &&
            (!deviceData.device_serial_id || !deviceData.veh_id)
        ) {
            fillAllRequiredInputs();
        } else if (
            menu == "device" &&
            !addOEditDevice.migrate &&
            gpsCode == deviceData.device_config_type_code_id &&
            /* deviceConfig */
            (!deviceConfigData.gateway_port_code_id ||
                !deviceConfigData.ip_address_code_id ||
                !deviceConfigData.loop_time_engine_off_code_id ||
                !deviceConfigData.loop_time_engine_on_code_id ||
                !deviceConfigData.software_version_code_id)
        ) {
            fillAllRequiredInputs();
        } else if (
            menu == "device" &&
            (deviceConfigData.mobile_number ||
                !deviceConfigData.sim_serial ||
                !deviceConfigData.sim_type_code_id ||
                !deviceConfigData.sms_message_center_code_id ||
                !deviceConfigData.sms_server_number_code_id) &&
            !addOEditDevice.migrate &&
            dvrCode == deviceData.device_config_type_code_id &&
            (!deviceConfigData.network ||
                !deviceConfigData.dvr_device_id ||
                !deviceConfigData.dvr_system_id)
        ) {
            fillAllRequiredInputs();
        } else if (
            menu == "device-serial" &&
            (!deviceSerialData.serial_id ||
                !deviceSerialData.device_type_code_id)
        ) {
            fillAllRequiredInputs();
        } else if (
            menu == "master-code" &&
            (!masterCode.category || !masterCode.class || !masterCode.value)
        ) {
            fillAllRequiredInputs();
        } else if (
            menu == "vehicle-model" &&
            (!vehicleModel.brand ||
                !vehicleModel.model ||
                !vehicleModel.vehicle_type_code_id)
        ) {
            fillAllRequiredInputs();
        } else if (
            menu == "package" &&
            (!addOEditPackage.package.package_cancel_date ||
                !addOEditPackage.package.package_end_date ||
                !addOEditPackage.package.package_start_date ||
                !addOEditPackage.package.package_type_code_id ||
                !addOEditPackage.package.package_name_code_id ||
                !addOEditPackage.package.package_price ||
                !addOEditPackage.vehicleCurrent.length)
        ) {
            fillAllRequiredInputs();
        } else if (
            menu == "package" &&
            isNaN(Number(addNew1OId)) &&
            !addOEditPackage.deviceCurrent.length
        ) {
            fillAllRequiredInputs();
        }
        // user-account
        else if (
            menu == "user-account" &&
            addNew1OId == "add-new-user-account" &&
            (!addOEditUserAccount.userAccount.username ||
                !addOEditUserAccount.userAccount.password ||
                !addOEditUserAccount.userAccount.password2 ||
                !addOEditUserAccount.userAccount.profile_id ||
                !addOEditUserAccount.userAccount.name ||
                !addOEditUserAccount.userAccount.user_type_code_id)
        ) {
            fillAllRequiredInputs();
        } else if (
            menu == "user-account" &&
            addOEditUserAccount.userAccount.user_type_code_id == person &&
            !displayData.person.length
        ) {
            fillAllRequiredInputs();
        } else if (
            menu == "user-account" &&
            isWDMTAdmin() &&
            !addOEditUserAccount.userAccount.eta_code_id
        ) {
            fillAllRequiredInputs();
        } else if (
            menu == "user-account" &&
            (addOEditUserAccount.userAccount.password !== addOEditUserAccount.userAccount.password2)
        ) {
            fillAllRequiredInputs("error-occur", "password-not-match");
        } else if (
            menu == "profile" &&
            isWDMTAdmin() &&
            !addOEditProfile.profile.eta_code_id
        ) {
            fillAllRequiredInputs();
        } else if (menu == "profile" && !addOEditProfile.profile.profile_name) {
            fillAllRequiredInputs();
        } else if (
            menu == "notification" &&
            (!addOEditNotification.notification.fleet_id ||
                !addOEditNotification.notification.evt_id ||
                !addNewOAddExist.vehicleExist.length && !displayData.vehicle.length ||
                //!addOEditNotification.notification.group_id ||
                !addOEditNotification.notification.use_line ||
                (typeof addOEditNotification.notification.no_day == "object" &&
                    !addOEditNotification.notification.no_day.length))
        ) {
            fillAllRequiredInputs();
        } else if (
            menu == "notification" &&
            (addOEditNotification.notification.evt_id == 19 ||
                addOEditNotification.notification.evt_id == 125) &&
            !addOEditNotification.notification.zone_id
        ) {
            fillAllRequiredInputs();
        } else {
            setRequesting(true);

            const form = new FormData();

            if (files.form)
                for (const obj of files.form.getAll("files"))
                    form.append("files", obj);

            if (addNew2OEdit == "edit") {
                form.append(
                    "jsonData",
                    JSON.stringify({
                        ...actionBy,
                        ...addNewOAddExist,
                        ...deleted,
                        ...sendData,
                        vehicleExist: displayData?.vehicle?.map((v) => Number(v.vehicle_id)) || [],
                        removeReason: removeReason,
                    })
                );

                dispatch(setTogglePropsDefault());

                const result = await putEditedData(
                    form,
                    Number(addNew1OId),
                    menu,
                    i18next.language
                );
                if (result) navigate(`/setting/${menu}`);
                else setRequesting(false);
            } else {
                form.append(
                    "jsonData",
                    JSON.stringify({
                        ...actionBy,
                        ...addNewOAddExist,
                        ...sendData
                    })
                );

                dispatch(setTogglePropsDefault());
                const result = await postNewData(form, menu, i18next.language);
                if (result) navigate(`/setting/${menu}`);
                else setRequesting(false);
            }
        }
    };

    // ฟังก์ชั่นลบข้อมูลที่แสดงผลตารางและ
    const handleDelete: (
        e: React.MouseEvent<HTMLLIElement>,
        type: string
    ) => void = (e, type) => {
        const id = isNaN(Number(e.currentTarget.id))
            ? e.currentTarget.id
            : Number(e.currentTarget.id);

        // ลบข้อมูลในตารางลูกค้า
        if (type == "customer") {
            // ถ้า id ที่กดลบเป็น number (คือ id ที่เป็น primary key จาก Table Customer ใน Database)
            if (typeof id == "number") {
                if (
                    memo.customer_id.includes(id) &&
                    !deleted.customerDelete.includes(id)
                ) {
                    dispatch(setCustomerDelete(Number(id)));
                } else if (addNewOAddExist.customerExist.includes(id)) {
                    dispatch(removeCustomerExist(Number(id)));
                }
                // ถ้า id ที่กดลบเป็น string (คือ id ที่ได้จากการ generate uuidv4 จากบนหน้าเว็บและยังไม่มีการเก็บ ข้อมูลตัวใหม่นั้นลง database)
            } else if (typeof id == "string") {
                for (const obj of addNewOAddExist.customerNew) {
                    if (obj.customer.customer_id == id) {
                        dispatch(removeCustomerNew(id));
                    }
                }
            }

            dispatch(setDisplayCustomerDelete(id));
        } else if (type == "customer_lessee") {
            if (typeof id == "number") {
                if (
                    memo.renter_id.includes(id) &&
                    !deleted.customerRentDelete.includes(id)
                ) {
                    dispatch(setCustomerRentDelete(Number(id)));
                } else if (addNewOAddExist.customerRentExist.includes(id)) {
                    dispatch(removeCustomerRentExist(Number(id)));
                }
            } else if (typeof id == "string") {
                for (const obj of addNewOAddExist.customerRentNew) {
                    if (obj.customer.customer_id == id) {
                        dispatch(removeCustomerRentNew(id));
                    }
                }
            }

            dispatch(setDisplayRenterDelete(id));
        } else if (type == "person") {
            if (menu == "vehicle") {
                if (typeof id == "number")
                    if (
                        memo.person_id.includes(id) &&
                        !deleted.personDelete.includes(id)
                    ) {
                        dispatch(setPersonDelete(id));
                    }
                dispatch(removePersonExist(Number(id)));
            } else {
                if (typeof id == "number") {
                    if (
                        memo.person_id.includes(id) &&
                        !deleted.personDelete.includes(id)
                    ) {
                        dispatch(setPersonDelete(Number(id)));
                    } else if (addNewOAddExist.personExist.includes(id)) {
                        dispatch(removePersonExist(Number(id)));
                    }
                } else if (typeof id == "string") {
                    for (const obj of addNewOAddExist.personNew) {
                        if (obj.person.person_id == id) {
                            dispatch(removePersonNew(id));
                        }
                    }
                }
            }

            dispatch(setDisplayPersonDelete(id));
        } else if (type == "contact") {
            if (typeof id == "number") dispatch(setContactDelete(id));
            else if (typeof id == "string") {
                for (const obj of addNewOAddExist.contactNew) {
                    if (obj.contact_id == id) {
                        dispatch(removeContactNew(id));
                    }
                }
            }
            dispatch(setDisplayContactDelete(id));
        } else if (type == "address") {
            if (typeof id == "number") {
                if (
                    memo.address_id.includes(id) &&
                    !deleted.addressDelete.includes(id)
                ) {
                    dispatch(setAddressDelete(Number(id)));
                } else if (addNewOAddExist.addressExist.includes(id)) {
                    dispatch(removeAddressExist(Number(id)));
                }
            } else if (typeof id == "string") {
                for (const obj of addNewOAddExist.addressNew) {
                    if (obj.address_id == id) {
                        dispatch(removeAddressNew(id));
                    }
                }
            }

            dispatch(setDisplayAddressDelete(id));
        } else if (type == "fleet") {
            if (typeof id == "number") {
                if (
                    memo.fleet_id.includes(id) &&
                    !deleted.fleetDelete.includes(id)
                ) {
                    dispatch(setFleetDelete(Number(id)));
                } else if (addNewOAddExist.fleetExist.includes(id)) {
                    dispatch(removeFleetExist(Number(id)));
                }
            } else if (typeof id == "string") {
                for (const obj of addNewOAddExist.fleetNew) {
                    if (obj.fleet_id == id) {
                        dispatch(removeFleetNew(id));
                    }
                }
            }

            dispatch(setDisplayFleetDelete(id));
        } else if (type == "vehicle") {
            if (typeof id == "number") {
                if (
                    memo.vehicle_id.includes(id) &&
                    !deleted.vehicleDelete.includes(id)
                ) {
                    dispatch(setVehicleDelete(Number(id)));
                } else if (addNewOAddExist.vehicleExist.includes(id)) {
                    dispatch(removeVehicleExist(Number(id)));
                }
            } else if (typeof id == "string") {
                for (const obj of addNewOAddExist.vehicleNew) {
                    if (obj.vehicle.vehicle_id == id) {
                        dispatch(removeVehicleNew(id));
                    }
                }
            }

            dispatch(setDisplayVehicleDelete(id));
        } else if (type == "document") {
            if (typeof id == "number") dispatch(setDocumentDelete(Number(id)));
            else if (typeof id == "string") dispatch(removeFile(id));
            dispatch(setDisplayDocumentDelete(id));
        } else if (type == "card") {
            if (typeof id == "number") dispatch(setCardDelete(id));
            else if (typeof id == "string") {
                for (const obj of addNewOAddExist.cardNew) {
                    if (obj.card_id == id) {
                        dispatch(removeCardNew(id));
                    }
                }
            }

            dispatch(setDisplayCardDelete(id));
        } else if (type == "device") {
            if (menu == "vehicle") {
                if (typeof id == "number")
                    if (
                        memo.device_id.includes(Number(id)) &&
                        !deleted.deviceDelete.includes(id)
                    ) {
                        dispatch(setDeviceDelete(id));
                    }
                dispatch(removeDeviceExist(Number(id)));
            } else {
                if (typeof id == "number") dispatch(setDeviceDelete(id));
                else if (typeof id == "string") {
                    for (const obj of addNewOAddExist.deviceNew) {
                        if (obj.device.device_id == id) {
                            dispatch(removeDeviceNew(id));
                        }
                    }
                }
            }
            dispatch(setDisplayDeviceDelete(id));
        } else if (type == "vehicle_remark") {
            if (menu == "vehicle") {
                if (typeof id == "number") {
                    // ตรวจสอบตรงนี้หน่อย ว่าทำไมเปิด if แล้วไม่ทำงาน
                    // if (
                    //     memo.vehicle_remark_id.includes(Number(id)) &&
                    //     !deleted.vehicleRemarkDelete.includes(id)
                    // ) {
                    dispatch(setVehicleRemarkDelete(Number(id)));
                    // }
                }  else if (typeof id == "string") {
                    for (const obj of addNewOAddExist.vehicleRemarkNew) {
                        if (obj.vehicle_remark_id == id) {
                            dispatch(removeVehicleRemarkNew(id));
                        }
                    }
                }
            }
            dispatch(setDisplayVehicleRemarkDelete(id));
        }
    };

    const handleSave = async () => {
        let name;
        const title = menu;

        if (menu == "customer") {
            name = customerData.customer_name;
        } else if (menu == "person") {
            name = personData.firstname + " " + personData.lastname;
        } else if (menu == "contact") {
            name = contactData.value;
        } else if (menu == "address") {
            name =
                addressData.sub_district +
                " " +
                addressData.district +
                " " +
                addressData.province +
                " " +
                addressData.postal_code;
        } else if (menu == "card") {
            name = cardData.value;
        } else if (menu == "document") {
            name = documentData.document_name;
        } else if (menu == "fleet") {
            name = fleetData.fleet_name;
        } else if (menu == "vehicle") {
            name = vehicleData.license_plate;
            name = deviceData.serial_id;
        } else if (menu == "device-serial") {
            name = deviceSerialData.serial_id;
        } else if (menu == "master-code") {
            name = masterCode.value;
        } else if (menu == "vehicle-model") {
            name = vehicleModel.brand + " " + vehicleModel.model;
        } else if (menu == "user-account") {
            name = addOEditUserAccount.userAccount.username;
        } else if (menu == "profile") {
            name = addOEditProfile.profile.profile_name;
        } else {
            name = "";
        }

        const result = await AlertConfirm(
            "question",
            `${t(
                addNew2OEdit == "edit" ? "changing" : "adding"
            )} ${translateMenu(menu, t)} ${
                i18next.language == "en" ? " Data" : ""
            }`,
            ` ${t(
                addNew2OEdit == "edit" ? "doYouWantToChange" : "doYouWantToAdd"
            )} ${name} ${
                addNew2OEdit == "edit"
                ? i18next.language == "th"
                    ? "ในรายการข้อมูล"
                    : "in"
                : i18next.language == "th"
                    ? "ไปยังรายการข้อมูล"
                    : "into"
            } ${translateMenu(title, t)} ${
                i18next.language == "en" ? "lists " : ""
            } ${t("orNot")}`
        );

        if (result) handleAddNewData();
    };

    const handleExpandClick = (e: React.MouseEvent<HTMLLIElement>) => {
        e.stopPropagation();
    };

    const handleCheckCheckbox = (
        e: React.MouseEvent<HTMLButtonElement>,
        id: string
    ) => {
        e.stopPropagation();

        const checked = (e.currentTarget.childNodes[0] as HTMLInputElement)
            .checked;
        if (checked) {
            dispatch(setFeatureJson([id, permission.data!.treePermission]));
            dispatch(setAbleIds([id, permission.data!.treePermission]));
            dispatch(setCheckedIds([id, permission.data!.treePermission]));
        } else {
            dispatch(removeFeatureJson(id));
            dispatch(removeAbleIds([id, permission.data!.treePermission]));
            dispatch(removeCheckedIds([id, permission.data!.treePermission]));
        }
    };

    const recurTree = (node: NavigationConfig[]) => {
        return node.map((data) => (
            <StyledTreeItem
                nodeId={data.id}
                label={
                    <>
                        <Checkbox
                            checked={addOEditProfile.profile.checkedIds.includes(
                                data.id
                            )}
                            tabIndex={-1}
                            disableRipple
                            onClick={(e) => handleCheckCheckbox(e, data.id)}
                            disabled={
                                (!defaultIds().includes(data.id) &&
                                    !addOEditProfile.profile.ableIds.includes(
                                        data.id
                                    )) ||
                                (!addNew2OEdit && !isNaN(Number(addNew1OId)))
                            }
                        />
                        {data.title}
                    </>
                }
                onClick={handleExpandClick}
            >
                {data.children && data.children.length
                    ? recurTree(data.children)
                    : null}
            </StyledTreeItem>
        ));
    };

    return (
        <Frame breadCrumbs pb="short">
            {!loading && permission.data && !permission.isLoading ? (
                <>
                    <AddExistPopup />
                    {menu == "customer" ? (
                        <AddNewCustomer scrollToElem={scrollToElem} />
                    ) : menu == "person" ? (
                        <AddNewPerson scrollToElem={scrollToElem} />
                    ) : menu == "address" ? (
                        <AddNewAddress scrollToElem={scrollToElem} />
                    ) : menu == "fleet" ? (
                        <AddNewFleet scrollToElem={scrollToElem} />
                    ) : menu == "vehicle" ? (
                        <AddNewVehicle scrollToElem={scrollToElem} />
                    ) : menu == "device" ? (
                        <AddNewDevice scrollToElem={scrollToElem} />
                    ) : menu == "device-serial" ? (
                        <AddNewDeviceSerial scrollToElem={scrollToElem} />
                    ) : menu == "contact" ? (
                        <AddNewContact />
                    ) : menu == "document" ? (
                        <AddNewDocument />
                    ) : menu == "card" ? (
                        <AddNewCard />
                    ) : menu == "master-code" ? (
                        <AddNewMasterCode />
                    ) : menu == "vehicle-model" ? (
                        <AddNewVehicleModel />
                    ) : menu == "package" ? (
                        <AddNewPackage />
                    ) : menu == "user-account" ? (
                        <AddNewUserAccount />
                    ) : menu == "profile" ? (
                        <AddNewProfile />
                    ) : menu == "notification" ? (
                        <AddNewNotification />
                    ) : (
                        <></>
                    )}

                    {/* ผู้เช่า */}
                    {(menu == "customer" &&
                        permission.data.mapPermission.button444) ||
                        (menu == "vehicle" &&
                            permission.data.mapPermission.button445) ? (
                        <Fragment>
                            <Divider title={t("renter")} />
                            {addNew2OEdit || isNaN(Number(addNew1OId)) ? (
                                <ButtonLeftFrame>
                                    {(menu == "customer" &&
                                        permission.data.mapPermission
                                            .action463) ||
                                        (menu == "vehicle" &&
                                            permission.data.mapPermission
                                                .action466) ? (
                                        <Link
                                            to={`/setting/${menu}/${
                                                isNaN(Number(addNew1OId))
                                                ? `add-new-${menu}/add-new-renter`
                                                : `${addNew1OId}/edit/add-new-renter`
                                                }`}
                                        >
                                            <Button name="เพิ่มใหม่" />
                                        </Link>
                                    ) : undefined}
                                    {(menu == "vehicle" &&
                                        permission.data.mapPermission
                                            .action467) ||
                                        (menu == "customer" &&
                                            permission.data.mapPermission
                                                .action464) ? (
                                        <Button
                                            name="เพิ่มที่มี"
                                            onClick={() => {
                                                dispatch(
                                                    setPopUpAddExistCustomerRent()
                                                );
                                            }}
                                        />
                                    ) : (
                                        <></>
                                    )}
                                </ButtonLeftFrame>
                            ) : (
                                <></>
                            )}
                            <Container tableSectionOverflow>
                                <Table>
                                    <Fragment>
                                        <Thead>
                                            <Tr type="thead">
                                                <Th
                                                    type="customer"
                                                    addNew1OId={addNew1OId}
                                                    addNew2OEdit={addNew2OEdit}
                                                />
                                            </Tr>
                                        </Thead>
                                        {displayData.customer_lessee.length ? (
                                            <Tbody>
                                                {displayData.customer_lessee.map(
                                                    (data, i) => (
                                                        <Tr
                                                            type="tbody"
                                                            key={
                                                                data.customer_id
                                                            }
                                                        >
                                                            <Td>{i + 1}</Td>
                                                            {/* <Td>{data.customer_id}</Td> */}
                                                            <Td>
                                                                {
                                                                    data.customer_name
                                                                }
                                                            </Td>
                                                            <Td>
                                                                {data.telephone}
                                                            </Td>
                                                            <Td>
                                                                {data.email}
                                                            </Td>
                                                            {!addNew2OEdit &&
                                                                !isNaN(
                                                                    Number(
                                                                        addNew1OId
                                                                    )
                                                                ) ? (
                                                                <></>
                                                            ) : (
                                                                <Option
                                                                    id={data.customer_id.toString()}
                                                                    onDelete={
                                                                        (menu ==
                                                                            "customer" &&
                                                                            permission.data!
                                                                                .mapPermission
                                                                                .action465) ||
                                                                            (menu ==
                                                                                "vehicle" &&
                                                                                permission.data!
                                                                                    .mapPermission
                                                                                    .action468)
                                                                            ? (
                                                                                e
                                                                            ) =>
                                                                                handleDelete(
                                                                                    e,
                                                                                    "customer_lessee"
                                                                                )
                                                                            : undefined
                                                                    }
                                                                />
                                                            )}
                                                        </Tr>
                                                    )
                                                )}
                                            </Tbody>
                                        ) : (
                                            <></>
                                        )}
                                    </Fragment>
                                </Table>
                            </Container>
                        </Fragment>
                    ) : (
                        <></>
                    )}

                    {/* ลูกค้า */}
                    {(menu == "person" &&
                        permission.data.mapPermission.button409) ||
                        (menu == "vehicle" &&
                            permission.data.mapPermission.button424) ||
                        (menu == "fleet" &&
                            permission.data.mapPermission.button420) ||
                        (menu == "user-account" &&
                            permission.data.mapPermission.button443) ? (
                        <Fragment>
                            <Divider title={t("customer-of-affiliation")} />
                            {addNew2OEdit || isNaN(Number(addNew1OId)) ? (
                                <ButtonLeftFrame>
                                    {(menu == "person" &&
                                        permission.data.mapPermission
                                            .action417) ||
                                        (menu == "fleet" &&
                                            permission.data.mapPermission
                                                .action428) ||
                                        (menu == "vehicle" &&
                                            permission.data.mapPermission
                                                .action437) ||
                                        (menu == "user-account" &&
                                            permission.data.mapPermission
                                                .action460) ? (
                                        <Link
                                            to={`/setting/${menu}/${
                                                isNaN(Number(addNew1OId))
                                                ? `add-new-${menu}/add-new-customer`
                                                : `${addNew1OId}/edit/add-new-customer`
                                                }`}
                                        >
                                            <Button
                                                name="เพิ่มใหม่"
                                                disabled={
                                                    (menu == "vehicle" ||
                                                        menu ==
                                                        "user-account") &&
                                                    (!!addNewOAddExist
                                                        .customerNew.length ||
                                                        !!addNewOAddExist
                                                            .customerExist
                                                            .length ||
                                                        !!displayData.customer
                                                            .length)
                                                }
                                            />
                                        </Link>
                                    ) : undefined}
                                    {(menu == "person" &&
                                        permission.data.mapPermission
                                            .action418) ||
                                        (menu == "fleet" &&
                                            permission.data.mapPermission
                                                .action429) ||
                                        (menu == "vehicle" &&
                                            permission.data.mapPermission
                                                .action438) ||
                                        (menu == "user-account" &&
                                            permission.data.mapPermission
                                                .action461) ? (
                                        <Button
                                            name="เพิ่มที่มี"
                                            disabled={
                                                (menu == "vehicle" ||
                                                    menu == "user-account") &&
                                                (!!addNewOAddExist.customerNew
                                                    .length ||
                                                    !!addNewOAddExist
                                                        .customerExist.length ||
                                                    !!displayData.customer
                                                        .length)
                                            }
                                            onClick={() => {
                                                dispatch(
                                                    setPopUpAddExistCustomer()
                                                );
                                            }}
                                        />
                                    ) : (
                                        <></>
                                    )}
                                </ButtonLeftFrame>
                            ) : (
                                <></>
                            )}
                            <Container tableSectionOverflow>
                                <Table>
                                    <Fragment>
                                        <Thead>
                                            <Tr type="thead">
                                                <Th
                                                    type="customer"
                                                    addNew1OId={addNew1OId}
                                                    addNew2OEdit={addNew2OEdit}
                                                />
                                            </Tr>
                                        </Thead>
                                        {displayData.customer.length ? (
                                            <Tbody>
                                                {displayData.customer.map(
                                                    (data, i) => (
                                                        <Tr
                                                            type="tbody"
                                                            key={
                                                                data.customer_id
                                                            }
                                                        >
                                                            <Td>{i + 1}</Td>
                                                            {/* <Td>{data.customer_id}</Td> */}
                                                            <Td>
                                                                {
                                                                    data.customer_name
                                                                }
                                                            </Td>
                                                            <Td>
                                                                {data.telephone}
                                                            </Td>
                                                            <Td>
                                                                {data.email}
                                                            </Td>
                                                            {!addNew2OEdit &&
                                                                !isNaN(
                                                                    Number(
                                                                        addNew1OId
                                                                    )
                                                                ) ? (
                                                                <></>
                                                            ) : (
                                                                <Option
                                                                    id={data.customer_id.toString()}
                                                                    onDelete={
                                                                        (menu ==
                                                                            "person" &&
                                                                            permission.data!
                                                                                .mapPermission
                                                                                .action419) ||
                                                                            (menu ==
                                                                                "fleet" &&
                                                                                permission.data!
                                                                                    .mapPermission
                                                                                    .action430) ||
                                                                            (menu ==
                                                                                "vehicle" &&
                                                                                permission.data!
                                                                                    .mapPermission
                                                                                    .action439) ||
                                                                            (menu ==
                                                                                "user-account" &&
                                                                                permission.data!
                                                                                    .mapPermission
                                                                                    .action462)
                                                                            ? (
                                                                                e
                                                                            ) =>
                                                                                handleDelete(
                                                                                    e,
                                                                                    "customer"
                                                                                )
                                                                            : undefined
                                                                    }
                                                                />
                                                            )}
                                                        </Tr>
                                                    )
                                                )}
                                            </Tbody>
                                        ) : (
                                            <></>
                                        )}
                                    </Fragment>
                                </Table>
                            </Container>
                        </Fragment>
                    ) : (
                        <></>
                    )}
                    {/* ฟลีต */}
                    {(menu == "customer" &&
                        permission.data.mapPermission.button402) ||
                        (menu == "vehicle" &&
                            permission.data.mapPermission.button425) ||
                        (menu == "profile" &&
                            permission.data.mapPermission.button440) ||
                        (menu == "person" &&
                            permission.data.mapPermission.button447) ? (
                        <>
                            <Divider
                                title={t("fleet-or-agency-in-affiliation")}
                            />
                            {addNew2OEdit || isNaN(Number(addNew1OId)) ? (
                                <ButtonLeftFrame>
                                    {(menu == "customer" &&
                                        permission.data.mapPermission
                                            .action401) ||
                                        (menu == "vehicle" &&
                                            permission.data.mapPermission
                                                .action440) ||
                                        (menu == "person" &&
                                            permission.data.mapPermission
                                                .action472) ? (
                                        <Link
                                            to={`/setting/${menu}/${
                                                isNaN(Number(addNew1OId))
                                                ? `add-new-${menu}/add-new-fleet`
                                                : `${addNew1OId}/edit/add-new-fleet`
                                                }`}
                                        >
                                            <Button name="เพิ่มใหม่" />
                                        </Link>
                                    ) : (
                                        <></>
                                    )}
                                    {(menu == "customer" &&
                                        permission.data.mapPermission
                                            .action402) ||
                                        (menu == "vehicle" &&
                                            permission.data.mapPermission
                                                .action441) ||
                                        (menu == "profile" &&
                                            permission.data.mapPermission
                                                .action456) ||
                                        (menu == "person" &&
                                            permission.data.mapPermission
                                                .action473) ? (
                                        <Button
                                            name="เพิ่มที่มี"
                                            onClick={() => {
                                                dispatch(
                                                    setPopUpAddExistFleet()
                                                );
                                            }}
                                        />
                                    ) : (
                                        <></>
                                    )}
                                </ButtonLeftFrame>
                            ) : (
                                <></>
                            )}
                            <Container tableSectionOverflow>
                                <Table>
                                    <Fragment>
                                        <Thead>
                                            <Tr type="thead">
                                                <Th
                                                    type="fleet"
                                                    addNew1OId={addNew1OId}
                                                    addNew2OEdit={addNew2OEdit}
                                                />
                                            </Tr>
                                        </Thead>
                                        {displayData.fleet.length ? (
                                            <Tbody>
                                                {displayData.fleet.map(
                                                    (data, i) => (
                                                        <Tr
                                                            type="tbody"
                                                            key={data.fleet_id}
                                                            id={data.fleet_id.toString()}
                                                        >
                                                            <Td>{i + 1}</Td>
                                                            {/* <Td>{data.fleet_id}</Td> */}
                                                            <Td>
                                                                {
                                                                    data.fleet_name
                                                                }
                                                            </Td>
                                                            <Td>
                                                                {
                                                                    data.vehicle_count
                                                                }
                                                            </Td>
                                                            {!addNew2OEdit &&
                                                                !isNaN(
                                                                    Number(
                                                                        addNew1OId
                                                                    )
                                                                ) ? (
                                                                <></>
                                                            ) : (
                                                                <Option
                                                                    id={data.fleet_id.toString()}
                                                                    onDelete={
                                                                        (menu ==
                                                                            "customer" &&
                                                                            permission.data!
                                                                                .mapPermission
                                                                                .action403) ||
                                                                            (menu ==
                                                                                "vehicle" &&
                                                                                permission.data!
                                                                                    .mapPermission
                                                                                    .action442) ||
                                                                            (menu ==
                                                                                "profile" &&
                                                                                permission.data!
                                                                                    .mapPermission
                                                                                    .action457) ||
                                                                            (menu ==
                                                                                "person" &&
                                                                                permission.data!
                                                                                    .mapPermission
                                                                                    .action474)
                                                                            ? (
                                                                                e
                                                                            ) =>
                                                                                handleDelete(
                                                                                    e,
                                                                                    "fleet"
                                                                                )
                                                                            : undefined
                                                                    }
                                                                ></Option>
                                                            )}
                                                        </Tr>
                                                    )
                                                )}
                                            </Tbody>
                                        ) : (
                                            <></>
                                        )}
                                    </Fragment>
                                </Table>
                            </Container>
                        </>
                    ) : (
                        <></>
                    )}
                    {/* ผู้ใช้งานระบบ */}
                    {(menu == "user-account" &&
                        permission.data.mapPermission.button437 &&
                        addOEditUserAccount.userAccount.user_type_code_id ==
                        31) ||
                        (menu == "customer" &&
                            permission.data.mapPermission.button403) ||
                        (menu == "fleet" &&
                            permission.data.mapPermission.button421) ||
                        (menu == "vehicle" &&
                            permission.data.mapPermission.button426) ? (
                        <Fragment>
                            <Divider
                                title={t(
                                    `${
                                        menu == "fleet"
                                        ? t(
                                            "driver-and-system-user-in-affiliation"
                                        )
                                        : menu == "vehicle"
                                            ? t("driver-name")
                                            : t("staff-in-affiliation")
                                    }`
                                )}
                            />
                            {addNew2OEdit || isNaN(Number(addNew1OId)) ? (
                                <ButtonLeftFrame>
                                    {(menu == "customer" &&
                                        permission.data.mapPermission
                                            .button404) ||
                                        (menu == "fleet" &&
                                            permission.data.mapPermission
                                                .action431) ||
                                        (menu == "vehicle" &&
                                            permission.data.mapPermission
                                                .action443) ||
                                        (menu == "user-account" &&
                                            permission.data.mapPermission
                                                .action453) ? (
                                        <Link
                                            to={`/setting/${menu}/${
                                                isNaN(Number(addNew1OId))
                                                ? `add-new-${menu}/add-new-person`
                                                : `${addNew1OId}/edit/add-new-person`
                                                }`}
                                        >
                                            <Button
                                                name="เพิ่มใหม่"
                                                disabled={
                                                    (menu == "vehicle" ||
                                                        menu ==
                                                        "user-account") &&
                                                    (addNewOAddExist.personExist
                                                        .length > 0 ||
                                                        addNewOAddExist
                                                            .personNew.length >
                                                        0 ||
                                                        displayData.person
                                                            .length > 0)
                                                }
                                                required={
                                                    menu == "user-account" &&
                                                    errorPopUp.active &&
                                                    (!addNewOAddExist.personNew
                                                        .length ||
                                                        !addNewOAddExist
                                                            .personExist.length)
                                                }
                                            />
                                        </Link>
                                    ) : undefined}
                                    {(menu == "customer" &&
                                        permission.data.mapPermission
                                            .button405) ||
                                        (menu == "fleet" &&
                                            permission.data.mapPermission
                                                .action432) ||
                                        (menu == "vehicle" &&
                                            permission.data.mapPermission
                                                .action444) ||
                                        (menu == "user-account" &&
                                            permission.data.mapPermission
                                                .action454) ? (
                                        <Button
                                            name="เพิ่มที่มี"
                                            onClick={() => {
                                                dispatch(
                                                    setPopUpAddExistPerson()
                                                );
                                            }}
                                            disabled={
                                                (menu == "vehicle" ||
                                                    menu == "user-account") &&
                                                (addNewOAddExist.personExist
                                                    .length > 0 ||
                                                    addNewOAddExist.personNew
                                                        .length > 0 ||
                                                    displayData.person.length >
                                                    0)
                                            }
                                            required={
                                                menu == "user-account" &&
                                                errorPopUp.active &&
                                                (!addNewOAddExist.personNew
                                                    .length ||
                                                    !addNewOAddExist.personExist
                                                        .length)
                                            }
                                        />
                                    ) : undefined}
                                </ButtonLeftFrame>
                            ) : (
                                <></>
                            )}
                            <Container tableSectionOverflow>
                                <Table>
                                    <Fragment>
                                        <Thead>
                                            <Tr type="thead">
                                                <Th
                                                    type="person"
                                                    addNew1OId={addNew1OId}
                                                    addNew2OEdit={addNew2OEdit}
                                                />
                                            </Tr>
                                        </Thead>
                                        {displayData.person.length ? (
                                            <Tbody>
                                                {displayData.person.map(
                                                    (data, i) => (
                                                        <Tr
                                                            type="tbody"
                                                            key={data.person_id}
                                                        >
                                                            <Td>{i + 1}</Td>
                                                            {/* <Td>{data.person_id}</Td> */}
                                                            <Td>
                                                                {data.fullname}
                                                            </Td>
                                                            <Td>
                                                                <Tag
                                                                    title={
                                                                        data.role
                                                                    }
                                                                />
                                                            </Td>
                                                            <Td>
                                                                {data.mobile}
                                                            </Td>
                                                            <Td>
                                                                {data.email}
                                                            </Td>
                                                            {!addNew2OEdit &&
                                                                !isNaN(
                                                                    Number(
                                                                        addNew1OId
                                                                    )
                                                                ) ? (
                                                                <></>
                                                            ) : (
                                                                <Option
                                                                    id={data.person_id.toString()}
                                                                    onDelete={
                                                                        (menu ==
                                                                            "customer" &&
                                                                            permission.data!
                                                                                .mapPermission
                                                                                .button406) ||
                                                                            (menu ==
                                                                                "fleet" &&
                                                                                permission.data!
                                                                                    .mapPermission
                                                                                    .action433) ||
                                                                            (menu ==
                                                                                "vehicle" &&
                                                                                permission.data!
                                                                                    .mapPermission
                                                                                    .action444) ||
                                                                            (menu ==
                                                                                "user-account" &&
                                                                                permission.data!
                                                                                    .mapPermission
                                                                                    .action455)
                                                                            ? (
                                                                                e
                                                                            ) =>
                                                                                handleDelete(
                                                                                    e,
                                                                                    "person"
                                                                                )
                                                                            : undefined
                                                                    }
                                                                ></Option>
                                                            )}
                                                        </Tr>
                                                    )
                                                )}
                                            </Tbody>
                                        ) : (
                                            <></>
                                        )}
                                    </Fragment>
                                </Table>
                            </Container>
                        </Fragment>
                    ) : (
                        <></>
                    )}
                    {/* ติดต่อ */}
                    {(menu == "customer" &&
                        permission.data.mapPermission.button404) ||
                        (menu == "person" &&
                            permission.data.mapPermission.button410) ? (
                        <Fragment>
                            <Divider title={t("contactData")} />
                            {addNew2OEdit || isNaN(Number(addNew1OId)) ? (
                                <ButtonLeftFrame>
                                    {(menu == "customer" &&
                                        permission.data.mapPermission
                                            .action407) ||
                                        (menu == "person" &&
                                            permission.data.mapPermission
                                                .action420) ? (
                                        <Link
                                            to={`/setting/${menu}/${
                                                isNaN(Number(addNew1OId))
                                                ? `add-new-${menu}/add-new-contact`
                                                : `${addNew1OId}/edit/add-new-contact`
                                                }`}
                                        >
                                            <Button name="เพิ่มใหม่" />
                                        </Link>
                                    ) : (
                                        <></>
                                    )}
                                    {/* <Button name="เพิ่มที่มี" disabled /> */}
                                </ButtonLeftFrame>
                            ) : (
                                <></>
                            )}
                            <Container tableSectionOverflow>
                                <Table>
                                    <Thead>
                                        <Tr type="thead">
                                            <Th
                                                type="contact"
                                                addNew1OId={addNew1OId}
                                                addNew2OEdit={addNew2OEdit}
                                            />
                                        </Tr>
                                    </Thead>
                                    {displayData.contact.length ? (
                                        <Tbody>
                                            {displayData.contact.map(
                                                (data, i) => (
                                                    <Tr
                                                        type="tbody"
                                                        key={data.contact_id}
                                                    >
                                                        <Td>{i + 1}</Td>
                                                        {/* <Td>{data.contact_id}</Td> */}
                                                        <Td>
                                                            {data.contact_type}
                                                        </Td>
                                                        <Td>{data.value}</Td>
                                                        <Td>
                                                            {data.owner_name}
                                                        </Td>
                                                        {!addNew2OEdit &&
                                                            !isNaN(
                                                                Number(addNew1OId)
                                                            ) ? (
                                                            <></>
                                                        ) : (
                                                            <Option
                                                                id={data.contact_id.toString()}
                                                                onDelete={
                                                                    (menu ==
                                                                        "customer" &&
                                                                        permission.data!
                                                                            .mapPermission
                                                                            .action408) ||
                                                                        (menu ==
                                                                            "person" &&
                                                                            permission.data!
                                                                                .mapPermission
                                                                                .action421)
                                                                        ? (e) =>
                                                                            handleDelete(
                                                                                e,
                                                                                "contact"
                                                                            )
                                                                        : undefined
                                                                }
                                                            ></Option>
                                                        )}
                                                    </Tr>
                                                )
                                            )}
                                        </Tbody>
                                    ) : (
                                        <></>
                                    )}
                                </Table>
                            </Container>
                        </Fragment>
                    ) : (
                        <></>
                    )}
                    {/* บัตร */}
                    {menu == "person" &&
                        permission.data.mapPermission.button411 ? (
                        <Fragment>
                            <Divider title={t("cardData")} />
                            {addNew2OEdit || isNaN(Number(addNew1OId)) ? (
                                <ButtonLeftFrame>
                                    {menu == "person" &&
                                        permission.data.mapPermission.action499 ? (
                                        <Link
                                            to={`/setting/${menu}/${
                                                isNaN(Number(addNew1OId))
                                                ? `add-new-${menu}/add-new-card`
                                                : `${addNew1OId}/edit/add-new-card`
                                                }`}
                                        >
                                            <Button name="เพิ่มใหม่" />
                                        </Link>
                                    ) : undefined}
                                    {/* <Button name="เพิ่มที่มี" disabled /> */}
                                </ButtonLeftFrame>
                            ) : (
                                <></>
                            )}
                            <Container tableSectionOverflow>
                                <Table>
                                    <Thead>
                                        <Tr type="thead">
                                            <Th
                                                type="card"
                                                addNew1OId={addNew1OId}
                                                addNew2OEdit={addNew2OEdit}
                                            />
                                        </Tr>
                                    </Thead>
                                    {displayData.card.length ? (
                                        <Tbody>
                                            {displayData.card.map((data, i) => (
                                                <Tr
                                                    type="tbody"
                                                    key={data.card_id}
                                                >
                                                    <Td>{i + 1}</Td>
                                                    {/* <Td>{data.contact_id}</Td> */}
                                                    <Td>{data.card_type}</Td>
                                                    <Td>{data.value}</Td>
                                                    <Td>{data.owner_name}</Td>
                                                    {!addNew2OEdit &&
                                                        !isNaN(
                                                            Number(addNew1OId)
                                                        ) ? (
                                                        <></>
                                                    ) : (
                                                        <Option
                                                            id={data.card_id.toString()}
                                                            onDelete={
                                                                menu ==
                                                                    "person" &&
                                                                    permission.data!
                                                                        .mapPermission
                                                                        .action422
                                                                    ? (e) =>
                                                                        handleDelete(
                                                                            e,
                                                                            "card"
                                                                        )
                                                                    : undefined
                                                            }
                                                        ></Option>
                                                    )}
                                                </Tr>
                                            ))}
                                        </Tbody>
                                    ) : (
                                        <></>
                                    )}
                                </Table>
                            </Container>
                        </Fragment>
                    ) : (
                        <></>
                    )}
                    {/* เอกสาร */}
                    {(menu == "customer" &&
                        permission.data.mapPermission.button405) ||
                        (menu == "person" &&
                            permission.data.mapPermission.button412) ||
                        (menu == "vehicle" &&
                            permission.data.mapPermission.button427) ||
                        (menu == "address" &&
                            permission.data.mapPermission.button446) ? (
                        <Fragment>
                            <Divider title={t("documentData")} />
                            {addNew2OEdit || isNaN(Number(addNew1OId)) ? (
                                <ButtonLeftFrame>
                                    {(menu == "customer" &&
                                        permission.data.mapPermission
                                            .action409) ||
                                        (menu == "person" &&
                                            permission.data.mapPermission
                                                .action423) ||
                                        (menu == "vehicle" &&
                                            permission.data.mapPermission
                                                .action446) ||
                                        (menu == "address" &&
                                            permission.data.mapPermission
                                                .action469) ? (
                                        <Link
                                            to={`/setting/${menu}/${
                                                isNaN(Number(addNew1OId))
                                                ? `add-new-${menu}/add-new-document`
                                                : `${addNew1OId}/edit/add-new-document`
                                                }`}
                                        >
                                            <Button name="เพิ่มใหม่" />
                                        </Link>
                                    ) : (
                                        <></>
                                    )}
                                    {/* <Button name="เพิ่มที่มี" disabled /> */}
                                </ButtonLeftFrame>
                            ) : (
                                <></>
                            )}
                            <Container tableSectionOverflow>
                                <Table>
                                    <Thead>
                                        <Tr type="thead">
                                            <Th
                                                type="document"
                                                addNew1OId={addNew1OId}
                                                addNew2OEdit={addNew2OEdit}
                                            />
                                        </Tr>
                                    </Thead>
                                    {displayData.document.length ? (
                                        <Tbody>
                                            {displayData.document.map(
                                                (data, i) => (
                                                    <Tr
                                                        type="tbody"
                                                        key={data.document_id}
                                                    >
                                                        <Td>{i + 1}</Td>
                                                        {/* <Td>{data.contact_id}</Td> */}
                                                        <Td>
                                                            {data.document_type}
                                                        </Td>
                                                        <Td
                                                            onClick={getFile}
                                                            id={data.document_id.toString()}
                                                        >
                                                            {data.document_name}
                                                        </Td>
                                                        <Td>
                                                            {data.owner_name}
                                                        </Td>
                                                        {!addNew2OEdit &&
                                                            !isNaN(
                                                                Number(addNew1OId)
                                                            ) ? (
                                                            <></>
                                                        ) : (
                                                            <Option
                                                                id={data.document_id.toString()}
                                                                onDelete={
                                                                    (menu ==
                                                                        "customer" &&
                                                                        permission.data!
                                                                            .mapPermission
                                                                            .action410) ||
                                                                        (menu ==
                                                                            "person" &&
                                                                            permission.data!
                                                                                .mapPermission
                                                                                .action424) ||
                                                                        (menu ==
                                                                            "address" &&
                                                                            permission.data!
                                                                                .mapPermission
                                                                                .action471)
                                                                        ? (e) =>
                                                                            handleDelete(
                                                                                e,
                                                                                "document"
                                                                            )
                                                                        : undefined
                                                                }
                                                            ></Option>
                                                        )}
                                                    </Tr>
                                                )
                                            )}
                                        </Tbody>
                                    ) : (
                                        <></>
                                    )}
                                </Table>
                            </Container>
                        </Fragment>
                    ) : (
                        <></>
                    )}
                    {/* ที่อยู่ */}
                    {(menu == "customer" &&
                        permission.data.mapPermission.button406) ||
                        (menu == "person" &&
                            permission.data.mapPermission.button413) ? (
                        <Fragment>
                            <Divider title={t("addressData")} />
                            {addNew2OEdit || isNaN(Number(addNew1OId)) ? (
                                <ButtonLeftFrame>
                                    {(menu == "customer" &&
                                        permission.data.mapPermission
                                            .action411) ||
                                        (menu == "person" &&
                                            permission.data.mapPermission
                                                .action425) ? (
                                        <Link
                                            to={`/setting/${menu}/${
                                                isNaN(Number(addNew1OId))
                                                ? `add-new-${menu}/add-new-address`
                                                : `${addNew1OId}/edit/add-new-address`
                                                }`}
                                        >
                                            <Button name="เพิ่มใหม่" />
                                        </Link>
                                    ) : undefined}
                                    {(menu == "customer" &&
                                        permission.data.mapPermission
                                            .action412) ||
                                        (menu == "person" &&
                                            permission.data.mapPermission
                                                .action426) ? (
                                        <Button
                                            name="เพิ่มที่มี"
                                            onClick={() => {
                                                dispatch(
                                                    setPopUpAddExistAddress()
                                                );
                                            }}
                                        />
                                    ) : (
                                        <></>
                                    )}
                                </ButtonLeftFrame>
                            ) : (
                                <></>
                            )}
                            <Container tableSectionOverflow>
                                <Table>
                                    <Fragment>
                                        <Thead>
                                            <Tr type="thead">
                                                <Th
                                                    type="address"
                                                    addNew1OId={addNew1OId}
                                                    addNew2OEdit={addNew2OEdit}
                                                />
                                            </Tr>
                                        </Thead>
                                        {displayData.address.length ? (
                                            <Tbody>
                                                {displayData.address.map(
                                                    (data, i) => (
                                                        <Tr
                                                            type="tbody"
                                                            key={
                                                                data.address_id
                                                            }
                                                        >
                                                            <Td>{i + 1}</Td>
                                                            {/* <Td>{data.address_id}</Td> */}
                                                            <Td>
                                                                {data.location}
                                                            </Td>
                                                            <Td>
                                                                <Tag
                                                                    title={
                                                                        data.address_type
                                                                    }
                                                                />
                                                            </Td>
                                                            {!addNew2OEdit &&
                                                                !isNaN(
                                                                    Number(
                                                                        addNew1OId
                                                                    )
                                                                ) ? (
                                                                <></>
                                                            ) : (
                                                                <Option
                                                                    id={data.address_id.toString()}
                                                                    onDelete={
                                                                        (menu ==
                                                                            "customer" &&
                                                                            permission.data!
                                                                                .mapPermission
                                                                                .action413) ||
                                                                            (menu ==
                                                                                "person" &&
                                                                                permission.data!
                                                                                    .mapPermission
                                                                                    .action427)
                                                                            ? (
                                                                                e
                                                                            ) =>
                                                                                handleDelete(
                                                                                    e,
                                                                                    "address"
                                                                                )
                                                                            : undefined
                                                                    }
                                                                ></Option>
                                                            )}
                                                        </Tr>
                                                    )
                                                )}
                                            </Tbody>
                                        ) : (
                                            <></>
                                        )}
                                    </Fragment>
                                </Table>
                            </Container>
                        </Fragment>
                    ) : (
                        <></>
                    )}

                    {/* ยานพาหนะ */}
                    {(menu == "notification" &&
                        permission.data.mapPermission.button442) ||
                        (menu == "customer" &&
                            permission.data.mapPermission.button407) ||
                        (menu == "fleet" &&
                            permission.data.mapPermission.button422) ||
                        (menu == "person" &&
                            permission.data.mapPermission.button448) ||
                        menu == "package" ||
                        (menu == "profile" &&
                            addOEditProfile.profile.eta_code_id == 884) ? (
                        <Fragment>
                            <Divider title={t("vehicle-in-affiliation")} />
                            {addNew2OEdit || isNaN(Number(addNew1OId)) ? (
                                <ButtonLeftFrame>
                                    {(menu == "customer" &&
                                        permission.data.mapPermission
                                            .action414) ||
                                        (menu == "fleet" &&
                                            permission.data.mapPermission
                                                .action434) ||
                                        (menu == "person" &&
                                            permission.data.mapPermission
                                                .action475) ? (
                                        <Link
                                            to={`/setting/${menu}/${
                                                isNaN(Number(addNew1OId))
                                                ? `add-new-${menu}/add-new-vehicle`
                                                : `${addNew1OId}/edit/add-new-vehicle`
                                                }`}
                                        >
                                            <Button name="เพิ่มใหม่" />
                                        </Link>
                                    ) : undefined}
                                    {(menu == "customer" &&
                                        permission.data.mapPermission
                                            .action415) ||
                                        (menu == "fleet" &&
                                            permission.data.mapPermission
                                                .action435) ||
                                        (menu == "notification" &&
                                            permission.data.mapPermission
                                                .action458) ||
                                        (menu == "person" &&
                                            permission.data.mapPermission
                                                .action476) ||
                                        (menu == "profile" &&
                                            addOEditProfile.profile.eta_code_id ==
                                            884) ? (
                                        <Button
                                            name="เพิ่มที่มี"
                                            onClick={() => {
                                                dispatch(
                                                    setPopUpAddExistVehicle()
                                                );
                                            }}
                                            disabled={
                                                menu == "notification" &&
                                                addNew2OEdit == "edit"
                                            }
                                            required={
                                                menu === "notification" &&
                                                errorPopUp.active &&
                                                (!addNewOAddExist.vehicleExist || addNewOAddExist.vehicleExist.length === 0)
                                            }
                                        />
                                    ) : undefined}
                                </ButtonLeftFrame>
                            ) : (
                                <></>
                            )}
                            <Container tableSectionOverflow>
                                <Table>
                                    <Fragment>
                                        <Thead>
                                            <Tr type="thead">
                                                <Th
                                                    type="vehicle"
                                                    addNew1OId={addNew1OId}
                                                    addNew2OEdit={addNew2OEdit}
                                                    noOption={
                                                        addNew2OEdit ==
                                                        "edit" &&
                                                        menu == "notification"
                                                    }
                                                />
                                            </Tr>
                                        </Thead>
                                        {displayData?.vehicle?.length > 0 ? (
                                            <Tbody>
                                                {displayData.vehicle.map(
                                                    (data, i) => (
                                                        <Tr
                                                            type="tbody"
                                                            key={
                                                                data.vehicle_id
                                                            }
                                                        >
                                                            <Td>{i + 1}</Td>
                                                            {/* <Td>{data.vehicle_id}</Td> */}
                                                            <Td>
                                                                {
                                                                    data.license_plate
                                                                }
                                                            </Td>
                                                            <Td>
                                                                {data.frame_no}
                                                            </Td>
                                                            <Td>
                                                                {
                                                                    data.vehicle_type
                                                                }
                                                            </Td>
                                                            <Td>
                                                                {
                                                                    data.model_type
                                                                }
                                                            </Td>
                                                            {!addNew2OEdit &&
                                                                !isNaN(
                                                                    Number(
                                                                        addNew1OId
                                                                    )
                                                                ) ? (
                                                                <></>
                                                            ) : (
                                                                <Option
                                                                    id={data.vehicle_id.toString()}
                                                                    onDelete={
                                                                        addNew2OEdit ==
                                                                            "edit" &&
                                                                            menu ==
                                                                            "notification"
                                                                            ? undefined
                                                                            : (menu ==
                                                                                "customer" &&
                                                                                permission.data!
                                                                                    .mapPermission
                                                                                    .action416) ||
                                                                                (menu ==
                                                                                    "fleet" &&
                                                                                    permission.data!
                                                                                        .mapPermission
                                                                                        .action436) ||
                                                                                (menu ==
                                                                                    "notification" &&
                                                                                    permission.data!
                                                                                        .mapPermission
                                                                                        .action459) ||
                                                                                (menu ==
                                                                                    "person" &&
                                                                                    permission.data!
                                                                                        .mapPermission
                                                                                        .action477) ||
                                                                                (menu ==
                                                                                    "profile" &&
                                                                                    addOEditProfile
                                                                                        .profile
                                                                                        .eta_code_id ==
                                                                                    884)
                                                                                ? (
                                                                                    e
                                                                                ) =>
                                                                                    handleDelete(
                                                                                        e,
                                                                                        "vehicle"
                                                                                    )
                                                                                : undefined
                                                                    }
                                                                ></Option>
                                                            )}
                                                        </Tr>
                                                    )
                                                )}
                                            </Tbody>
                                        ) : (
                                            <></>
                                        )}
                                    </Fragment>
                                </Table>
                            </Container>
                        </Fragment>
                    ) : (
                        <></>
                    )}
                    {/* อุปกรณ์ */}
                    {(gpsAndDvrCode.includes(
                        addOEditDeviceSerial.deviceSerial.device_type_code_id ??
                        0
                    ) &&
                        menu == "device-serial" &&
                        permission.data.mapPermission.button432) ||
                        menu == "package" ||
                        (menu == "vehicle" &&
                            permission.data.mapPermission.button428) ? (
                        <Fragment>
                            <Divider
                                title={
                                    menu == "vehicle"
                                        ? t("installed-device")
                                        : menu == "device-serial"
                                            ? t("device-configuration")
                                            : ""
                                }
                            />

                            {addNew2OEdit || isNaN(Number(addNew1OId)) ? (
                                <ButtonLeftFrame>
                                    {menu == "device-serial" &&
                                        permission.data.mapPermission.action451 ? (
                                        <Link
                                            to={`/setting/${menu}/${
                                                isNaN(Number(addNew1OId))
                                                ? `add-new-${menu}/add-new-device`
                                                : `${addNew1OId}/edit/add-new-device`
                                                }`}
                                        >
                                            <Button name="เพิ่มใหม่" />
                                        </Link>
                                    ) : (
                                        <></>
                                    )}
                                    {menu == "vehicle" &&
                                        permission.data.mapPermission.action449 ? (
                                        <Button
                                            name="เพิ่มที่มี"
                                            onClick={() => {
                                                dispatch(
                                                    setPopUpAddExistDevice()
                                                );
                                            }}
                                        />
                                    ) : (
                                        <></>
                                    )}
                                </ButtonLeftFrame>
                            ) : (
                                <></>
                            )}
                            <Container tableSectionOverflow>
                                <Table>
                                    <Fragment>
                                        <Thead>
                                            <Tr type="thead">
                                                <Th
                                                    type="device"
                                                    addNew1OId={addNew1OId}
                                                    addNew2OEdit={addNew2OEdit}
                                                />
                                            </Tr>
                                        </Thead>
                                        {displayData?.device?.length > 0 ? (
                                            <Tbody>
                                                {displayData.device.map(
                                                    (data, i) => (
                                                        <Tr
                                                            type="tbody"
                                                            key={data.device_id}
                                                        >
                                                            <Td>{i + 1}</Td>
                                                            {/* <Td>{data.installation_id}</Td> */}
                                                            <Td>
                                                                {data.device_id}
                                                            </Td>
                                                            <Td>
                                                                {data.veh_id}
                                                            </Td>
                                                            <Td>
                                                                {data.serial_id}
                                                            </Td>
                                                            <Td>
                                                                {data.box_type}
                                                            </Td>
                                                            <Td>
                                                                {data.sim_type}
                                                            </Td>
                                                            {!addNew2OEdit &&
                                                                !isNaN(
                                                                    Number(
                                                                        addNew1OId
                                                                    )
                                                                ) ? (
                                                                <></>
                                                            ) : (
                                                                <>
                                                                    {addNewOAddExist.deviceSwap.find(
                                                                        (ds) =>
                                                                        (ds.new_device_id =
                                                                            Number(
                                                                                data.device_id
                                                                            ))
                                                                    ) ? (
                                                                        <></>
                                                                    ) : (
                                                                        <UninstallDevice
                                                                            device_id={data.device_id.toString()}
                                                                            handleDelete={handleDelete}
                                                                            setRemoveReason={setRemoveReason}
                                                                        />
                                                                    )}
                                                                </>
                                                            )}
                                                        </Tr>
                                                    )
                                                )}
                                            </Tbody>
                                        ) : (
                                            <></>
                                        )}
                                    </Fragment>
                                </Table>
                            </Container>
                        </Fragment>
                    ) : (
                        <></>
                    )}
                    {/* ประวัติการติดตั้ง */}
                    {(menu == "vehicle" &&
                        permission.data.mapPermission.button429) ||
                        (menu == "device-serial" &&
                            permission.data.mapPermission.button433) ||
                        menu == "package" ? (
                        <Fragment>
                            <Divider title={t("installationHistory")} />

                            <Container tableSectionOverflow>
                                <Table>
                                    <Fragment>
                                        <Thead>
                                            <Tr type="thead">
                                                <Th
                                                    type="installation"
                                                    addNew1OId={addNew1OId}
                                                    addNew2OEdit={addNew2OEdit}
                                                    noOption
                                                />
                                            </Tr>
                                        </Thead>
                                        {displayData?.installation?.length > 0 ? (
                                            <Tbody>
                                                {displayData.installation.map(
                                                    (data, i) => (
                                                        <Tr
                                                            type="tbody"
                                                            key={
                                                                data.package_history_id
                                                            }
                                                        >
                                                            <Td>{i + 1}</Td>
                                                            {/* <Td>{data.installation_id}</Td> */}
                                                            <Td>
                                                                {data.device_id}
                                                            </Td>
                                                            <Td>
                                                                {
                                                                    data.license_plate
                                                                }
                                                            </Td>
                                                            <Td>
                                                                {data.frame_no}
                                                            </Td>
                                                            <Td>
                                                                {
                                                                    data.install_date
                                                                }
                                                            </Td>
                                                            <Td>
                                                                {
                                                                    data.uninstall_date
                                                                }
                                                            </Td>
                                                            <Td>
                                                                {
                                                                    data.description
                                                                }
                                                            </Td>
                                                        </Tr>
                                                    )
                                                )}
                                            </Tbody>
                                        ) : (
                                            <></>
                                        )}
                                    </Fragment>
                                </Table>
                            </Container>
                        </Fragment>
                    ) : (
                        <></>
                    )}

                    {/* หมายเหตุยานพาหนะ */}
                    {(menu == "vehicle" &&
                        permission?.data?.mapPermission?.button449) ? (
                        <Fragment>
                            <Divider title={t("vehicle_remark")} />
                            {addNew2OEdit || isNaN(Number(addNew1OId)) ? (
                                <ButtonLeftFrame>
                                    {(menu == "vehicle" &&
                                        permission?.data?.mapPermission
                                             ?.action478) ? (
                                        <VehicleRemarkPopup />
                                    ) : undefined}
                                </ButtonLeftFrame>
                            ) : (
                                <></>
                            )}
                            <Container tableSectionOverflow>
                                <Table>
                                    <Fragment>
                                        <Thead>
                                            <Tr type="thead">
                                                <Th
                                                    type="vehicleRemark"
                                                    addNew1OId={addNew1OId}
                                                    addNew2OEdit={addNew2OEdit}
                                                />
                                            </Tr>
                                        </Thead>
                                        {displayData?.vehicle_remark?.length ? (
                                            <Tbody>
                                                {displayData.vehicle_remark.map(
                                                    (data, i) => (
                                                        <Tr
                                                            type="tbody"
                                                            key={
                                                                data.vehicle_remark_id
                                                            }
                                                        >
                                                            <Td>{i + 1}</Td>
                                                            <Td>
                                                                {
                                                                    data.remark
                                                                }
                                                            </Td>
                                                            <Td>
                                                                {data.remark_date}
                                                            </Td>
                                                            {!addNew2OEdit &&
                                                                !isNaN(
                                                                    Number(
                                                                        addNew1OId
                                                                    )
                                                                ) ? (
                                                                <></>
                                                                ) : (
                                                                    <Option
                                                                        id={data.vehicle_remark_id.toString()}
                                                                        onDelete={
                                                                            (menu == "vehicle" &&
                                                                                permission.data!.mapPermission.action479)
                                                                                ? (e) => handleDelete(e, "vehicle_remark")
                                                                                : undefined
                                                                        }
                                                                        disabled={typeof data.vehicle_remark_id !== "string" && i !== 0}
                                                                    />
                                                                )
                                                            }
                                                        </Tr>
                                                    )
                                                )}
                                            </Tbody>
                                        ) : (
                                            <></>
                                        )}
                                    </Fragment>
                                </Table>
                            </Container>
                        </Fragment>
                    ) : (
                        <></>
                    )}
                    
                    {/* สิทธิ์การใช้งาน */}
                    {menu == "profile" ? (
                        <>
                            <Divider title={t("feature-lists")} />
                            {isWDMTAdmin() ? <AdminCustomerPreset /> : null}
                            {permission.data.treePermission.length ? (
                                <Container
                                    className={`col-span-2
                              max-h-[500px] 
                              overflow-auto
                              border`}
                                >
                                    <TreeView
                                        aria-label="customized"
                                        defaultCollapseIcon={<MinusSquare />}
                                        defaultExpandIcon={<PlusSquare />}
                                        defaultEndIcon={<CloseSquare />}
                                        defaultExpanded={recurIds(
                                            permission.data.treePermission
                                        )}
                                        sx={{ overflowX: "hidden" }}
                                    >
                                        {recurTree(
                                            permission.data.treePermission
                                        )}
                                    </TreeView>
                                </Container>
                            ) : (
                                <></>
                            )}
                        </>
                    ) : (
                        <></>
                    )}
                    <ButtonRightFrame fixed>
                        {!addNew2OEdit && !isNaN(Number(addNew1OId)) ? (
                            <></>
                        ) : (
                            <Button
                                name="บันทึก"
                                onClick={handleSave}
                                requesting={requesting}
                            />
                        )}
                        <Link to={`/setting/${menu}`}>
                            <Button name="ยกเลิก" />
                        </Link>
                    </ButtonRightFrame>
                </>
            ) : (
                <>
                    <Skeleton
                        variant="rectangular"
                        sx={{ width: "full", height: "10vh" }}
                    />
                    <Skeleton
                        variant="rectangular"
                        sx={{
                            width: "full",
                            height: "50vh",
                            gridColumn: "span 2"
                        }}
                    />
                    <Skeleton
                        variant="rectangular"
                        sx={{
                            width: "full",
                            height: "10vh",
                            gridColumn: "span 2"
                        }}
                    />
                </>
            )}
        </Frame>
    );
}
