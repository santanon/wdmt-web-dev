import React, { Dispatch, Fragment, SetStateAction, useState } from "react";
import {
  CategorySelector,
  ClassSelector,
  MasterCodeSelector,
  SendMasterCode,
} from "interfaces/setting_type/mastercodeType";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import {
  setCustomerType,
  setCustomerTypeCodeId,
  setSalesType,
  setSalesTypeCodeId,
} from "store/setting_slice/addOEdit/addOEditCustomerSlice";
import {
  Customer,
  CustomerSelector,
} from "interfaces/setting_type/customerType";
import {
  addOEditAddressState,
  removeAddressType,
  removeAddressTypeDelete,
  setAddressType,
  setAddressTypeDelete,
  setDistrict,
  setProvince,
  setSubDistrict,
} from "store/setting_slice/addOEdit/addOEditAddressSlice";
import {
  addOEditContactState,
  setContactCodeId,
  setContactCustomerId,
  setContactPersonId,
  setContactType,
  setOwnerName,
  setOwnerType,
  setOwnerTypeCodeId,
} from "store/setting_slice/addOEdit/addOEditContactSlice";
import {
  setDeviceType,
  setDeviceTypeCodeId,
} from "store/setting_slice/addOEdit/addOEditDeviceSerialSlice";
import {
  addOEditDeviceState,
  setDeviceConfigType,
  setDeviceConfigTypeCodeId,
  setDeviceSerial,
  setDeviceSerialIdDevice,
  setDrivingLicense,
  setDrivingLicenseTypeCodeId,
  setDvrCamType,
  setDvrCamTypeCodeId,
  setGatewayPort,
  setGatewayPortCodeId,
  setIpAddress,
  setIpAddressCodeId,
  setLoopTimeEngineOff,
  setLoopTimeEngineOffCodeId,
  setLoopTimeEngineOn,
  setLoopTimeEngineOnCodeId,
  setSimType,
  setSimTypeCodeId,
  setSmsMessageCenter,
  setSmsMessageCenterCodeId,
  setSmsServerNumber,
  setSmsServerNumberCodeId,
  setSoftwareVersion,
  setSoftwareVersionCodeId,
  setSosType,
  setSosTypeCodeId,
  setSpeedAlertType,
  setSpeedAlertTypeCodeId,
} from "store/setting_slice/addOEdit/addOEditDeviceSlice";
import {
  addOEditFleetState,
  setParentFleetId,
  setParentFleetName,
} from "store/setting_slice/addOEdit/addOEditFleetSlice";
import {
  addOEditPersonState,
  removeRole,
  removeRoleDelete,
  setRole,
  setRoleDelete,
  setTitle,
  setTitleCodeId,
} from "store/setting_slice/addOEdit/addOEditPersonSlice";
import {
  addOEditVehicleState,
  setBrandName,
  setModelName,
  setRegistrationProvince,
  setRegistrationProvinceCodeId,
  setRegistrationType,
  setRegistrationTypeCodeId,
  setVehicleModelId,
} from "store/setting_slice/addOEdit/addOEditVehicleSlice";
import {
  AddressSelector,
  DistrictSelector,
  ProvinceSelector,
  SendAddress,
  SubDistrictSelector,
} from "interfaces/setting_type/addressType";
import { SendContact } from "interfaces/setting_type/contactType";
import {
  DeviceSerialSelector,
  SendDevice,
} from "interfaces/setting_type/deviceType";
import { FleetSelector, SendFleet } from "interfaces/setting_type/fleetType";
import { PersonSelector, SendPerson } from "interfaces/setting_type/personType";
import {
  BrandSelector,
  ModelSelector,
  SendVehicle,
  VehicleSelector,
} from "interfaces/setting_type/vehicleType";
import { useLocation } from "react-router-dom";
import { SendCard } from "interfaces/setting_type/cardType";
import {
  addOEditCardState,
  setCardCodeId,
  setCardOwnerName,
  setCardOwnerType,
  setCardOwnerTypeCodeId,
  setCardPersonId,
  setCardType,
} from "store/setting_slice/addOEdit/addOEditCardSlice";
import { SendDocument } from "interfaces/setting_type/documentType";
import {
  addOEditDocumentState,
  setDocumentAddressId,
  setDocumentCodeId,
  setDocumentCustomerId,
  setDocumentOwnerName,
  setDocumentOwnerType,
  setDocumentOwnerTypeCodeId,
  setDocumentPersonId,
  setDocumentType,
  setDocumentVehicleId,
} from "store/setting_slice/addOEdit/addOEditDocumentSlice";
import {
  addNewOEditMasterCodeState,
  setCategory,
  setClass,
} from "store/setting_slice/addOEdit/addNewOEditMasterCodeSlice";
import {
  setVehicleModelBrand,
  setVehicleType,
  setVehicleTypeCodeId,
  setVoltageStatus,
  setVoltageStatusCodeId,
} from "store/setting_slice/addOEdit/addNewOEditVehicleModelSlice";
import {
  setPackageName,
  setPackageNameCodeId,
  setPackageType,
  setPackageTypeCodeId,
} from "store/setting_slice/addOEdit/addOEditPackageSlice";
import i18next, { t } from "i18next";
import { ProfileSelector } from "interfaces/setting_type/profileType";
import { SendUserAccount } from "interfaces/setting_type/userAccountType";
import {
  addOEditUserAccountState,
  setEtaCodeId,
  setEtaType,
  setUserProfile,
  setUserProfileId,
  setUserType,
  setUserTypeCodeId,
} from "store/setting_slice/addOEdit/addOEditUserAccountSlice";
import { EventSelector, Zone } from "interfaces/setting_type/notificationType";
import {
  setEvtId,
  setEvtName,
  setFleetId,
  setFleetName,
  setZoneId,
  setZoneName,
} from "store/setting_slice/addOEdit/addOEditNotificationSlice";
import { getCustomerFromFleet } from "services/setting_services/getCustomerFromModule";
import {
  setCustomerExist,
  setDefaultCustomerExist,
} from "store/setting_slice/addNewOAddExistSlice";
import {
  setDefaultDisplayCustomer,
  setDisplayCustomerFetch,
  setDisplayCustomerInteract,
} from "store/setting_slice/displaySlice";
import { Memo } from "interfaces/setting_type/reduxType";
import { memoState } from "store/setting_slice/memoSlice";
import {
  setCustomerDelete,
  setDefaultCustomerDelete,
} from "store/setting_slice/deleteSlice";
import axios, { AxiosResponse } from "axios";
import { headers } from "shared/setting/headers";
import {
  setProfileEtaCodeId,
  setProfileEtaType,
} from "store/setting_slice/addOEdit/addOEditProfileSlice";
import { getUserInfo } from "shared/util/localstorageUtil";

interface Props {
  selectorData?: MasterCodeSelector["response"][0];
  fleetSelector?: FleetSelector;
  provinceSelector?: ProvinceSelector;
  districtSelector?: DistrictSelector;
  subDistrictSelector?: SubDistrictSelector;
  brandSelector?: BrandSelector;
  modelSelector?: ModelSelector;
  label: string;
  disabled?: boolean;
  type: "selector" | "multi-selector" | "search-selector";
  defaultValue?: string;
  required?: boolean;
  personSelector?: PersonSelector;
  customerSelector?: CustomerSelector;
  addressSelector?: AddressSelector;
  vehicleSelector?: VehicleSelector;
  deviceSerialSelector?: DeviceSerialSelector;
  categorySelector?: CategorySelector;
  classSelector?: ClassSelector;
  profileSelector?: ProfileSelector;
  zoneSelector?: Zone;
  id?: number | null;
  setFleet?: React.Dispatch<
    React.SetStateAction<FleetSelector["response"]["fleets"][0] | undefined>
  >;
  setEvent?: React.Dispatch<
    React.SetStateAction<EventSelector["response"]["events"][0] | undefined>
  >;
  eventSelector?: EventSelector;
  setNewPerson?: Dispatch<
    SetStateAction<{ name: string; person_id: number | null }>
  >;
  handleSetSalesType?: (id: null | number, value: string) => void;
  handleSetCustomerType?: (id: null | number, value: string) => void;
}

export default function Selector({
  selectorData,
  label,
  disabled,
  type,
  fleetSelector,
  provinceSelector,
  districtSelector,
  subDistrictSelector,
  defaultValue,
  brandSelector,
  modelSelector,
  required,
  personSelector,
  addressSelector,
  customerSelector,
  vehicleSelector,
  deviceSerialSelector,
  categorySelector,
  classSelector,
  profileSelector,
  id,
  eventSelector,
  zoneSelector,
  setEvent,
  setFleet,
  setNewPerson,
  handleSetCustomerType,
  handleSetSalesType,
}: Props) {
  // useState
  const [toggleSearchSelector, setToggleSearchSelector] =
    useState<boolean>(false);

  const [searchString, setSearchString] = useState<string>("");
  const [page, setPage] = useState<number>(10);
  const pattern = new RegExp(searchString, "ig");

  // Router
  const location = useLocation();
  const segments = location.pathname.split("/").splice(2);
  const menu = segments[0];
  const addNew1OId = segments[1];
  const addNew2OEdit = segments[2];
  const addNew2 = segments[3];

  // Redux
  const dispatch = useDispatch();
  // const addOEditCustomer: SendCustomer = useSelector(addOEditCustomerState);
  const addOEditPerson: SendPerson = useSelector(addOEditPersonState);
  const addOEditContact: SendContact = useSelector(addOEditContactState);
  const addOEditAddress: SendAddress = useSelector(addOEditAddressState);
  const addOEditFleet: SendFleet = useSelector(addOEditFleetState);
  const addOEditVehicle: SendVehicle = useSelector(addOEditVehicleState);
  const addOEditDevice: SendDevice = useSelector(addOEditDeviceState);
  const addOEditCard: SendCard = useSelector(addOEditCardState);
  const addOEditDocument: SendDocument = useSelector(addOEditDocumentState);
  const addNewOEditMasterCode: SendMasterCode = useSelector(
    addNewOEditMasterCodeState
  );
  const addOEditUserAccount: SendUserAccount = useSelector(
    addOEditUserAccountState
  );
  const memo: Memo = useSelector(memoState);

  const handleScroll: (e: React.UIEvent<HTMLUListElement>) => void = (e) => {
    const ulElem = e.currentTarget;
    if (ulElem.clientHeight + ulElem.scrollTop >= ulElem.scrollHeight - 10) {
      setPage((prev) => prev + 10);
    }
  };

  const handleToggleSearchSelector = () => {
    setToggleSearchSelector(!toggleSearchSelector);
  };

  const handleClickSelector: (
    e: React.MouseEvent<HTMLLIElement>
  ) => void = async (e) => {
    if (selectorData) {
      const code_id = Number(e.currentTarget.id);
      const dataName = e.currentTarget.getAttribute("data-name") ?? "";
      const category = selectorData[0].category;
      const mcClass = selectorData[0].class;
      if (category == "customer" && mcClass == "customer_type") {
        if (handleSetCustomerType) {
          handleSetCustomerType(code_id, dataName);
        } else {
          if (menu == "user-account") {
            dispatch(setUserType(dataName));
            dispatch(setUserTypeCodeId(code_id));
            if (
              addNew2OEdit == "add-new-customer" ||
              addNew2 == "add-new-customer"
            ) {
              dispatch(setCustomerTypeCodeId(code_id));
              dispatch(setCustomerType(dataName));
            }
          } else {
            dispatch(setCustomerTypeCodeId(code_id));
            dispatch(setCustomerType(dataName));
          }
        }
      } else if (category == "customer" && mcClass == "sales_type") {
        if (handleSetSalesType) {
          handleSetSalesType(code_id, dataName);
        } else {
          dispatch(setSalesTypeCodeId(code_id));
          dispatch(setSalesType(dataName));
        }
      } else if (category == "person" && mcClass == "title") {
        dispatch(setTitleCodeId(code_id));
        dispatch(setTitle(dataName));
      } else if (category == "contact" && mcClass == "null") {
        dispatch(setContactCodeId(code_id));
        dispatch(setContactType(dataName));
      } else if (category == "vehicle" && mcClass == "registration_type") {
        dispatch(setRegistrationTypeCodeId(code_id));
        dispatch(setRegistrationType(dataName));
      } else if (category == "vehicle" && mcClass == "registration_province") {
        dispatch(setRegistrationProvinceCodeId(code_id));
        dispatch(setRegistrationProvince(dataName));
      } else if (category == "vehicle" && mcClass == "driving_license") {
        dispatch(setDrivingLicense(dataName));
        dispatch(setDrivingLicenseTypeCodeId(code_id));
      } else if (category == "card" && mcClass == "null") {
        dispatch(setCardCodeId(code_id));
        dispatch(setCardType(dataName));
      } else if (
        category == "document" &&
        (mcClass == "customer" ||
          mcClass == "person" ||
          mcClass == "vehicle" ||
          mcClass == "address")
      ) {
        dispatch(setDocumentCodeId(code_id));
        dispatch(setDocumentType(dataName));
      } else if (category == "ownerType" && mcClass == "null") {
        if (menu == "card") {
          dispatch(setCardOwnerTypeCodeId(code_id));
          dispatch(setCardOwnerType(dataName));
        } else if (menu == "contact") {
          dispatch(setOwnerTypeCodeId(code_id));
          dispatch(setOwnerType(dataName));
        } else if (menu == "document") {
          dispatch(setDocumentOwnerTypeCodeId(code_id));
          dispatch(setDocumentOwnerType(dataName));
        }
      } else if (category == "device" && mcClass == "type") {
        dispatch(setDeviceTypeCodeId(code_id));
        dispatch(setDeviceType(dataName));
      } else if (category == "sim" && mcClass == "type") {
        dispatch(setSimTypeCodeId(code_id));
        dispatch(setSimType(dataName));
      } else if (category == "device_config" && mcClass == "loop_time_engine") {
        if (label == t("loopTimeEngineOn") + "*") {
          dispatch(setLoopTimeEngineOnCodeId(code_id));
          dispatch(setLoopTimeEngineOn(dataName));
        } else if (label == t("loopTimeEngineOff") + "*") {
          dispatch(setLoopTimeEngineOffCodeId(code_id));
          dispatch(setLoopTimeEngineOff(dataName));
        }
      } else if (category == "device_config" && mcClass == "gateway_port") {
        dispatch(setGatewayPortCodeId(code_id));
        dispatch(setGatewayPort(dataName));
      } else if (category == "device_config" && mcClass == "ip_address") {
        dispatch(setIpAddressCodeId(code_id));
        dispatch(setIpAddress(dataName));
      } else if (category == "device_config" && mcClass == "software_version") {
        dispatch(setSoftwareVersionCodeId(code_id));
        dispatch(setSoftwareVersion(dataName));
      } else if (
        category == "device_config" &&
        mcClass == "sms_server_number"
      ) {
        dispatch(setSmsServerNumberCodeId(code_id));
        dispatch(setSmsServerNumber(dataName));
      } else if (
        category == "device_config" &&
        mcClass == "sms_message_center"
      ) {
        dispatch(setSmsMessageCenterCodeId(code_id));
        dispatch(setSmsMessageCenter(dataName));
      } else if (category == "package" && mcClass == "name") {
        dispatch(setPackageName(dataName));
        dispatch(setPackageNameCodeId(code_id));
      } else if (category == "package" && mcClass == "type") {
        dispatch(setPackageType(dataName));
        dispatch(setPackageTypeCodeId(code_id));
      } else if (category == "device_option" && mcClass == "sos") {
        dispatch(setSosType(dataName));
        dispatch(setSosTypeCodeId(code_id));
      } else if (category == "device_option" && mcClass == "speed_alert") {
        dispatch(setSpeedAlertType(dataName));
        dispatch(setSpeedAlertTypeCodeId(code_id));
      } else if (category == "device_option" && mcClass == "camera") {
        dispatch(setDvrCamType(dataName));
        dispatch(setDvrCamTypeCodeId(code_id));
      } else if (category == "device_config" && mcClass == "type") {
        dispatch(setDeviceConfigType(dataName));
        dispatch(setDeviceConfigTypeCodeId(code_id));
      } else if (category == "vehicle_model" && mcClass == "voltage_status") {
        dispatch(setVoltageStatus(dataName));
        dispatch(setVoltageStatusCodeId(code_id));
      } else if (category == "vehicle" && mcClass == "type") {
        dispatch(setVehicleType(dataName));
        dispatch(setVehicleTypeCodeId(code_id));
      } else if (category == "eta" && mcClass == "select") {
        if (menu == "user-account") {
          dispatch(setEtaType(dataName));
          dispatch(setEtaCodeId(code_id));
        } else if (menu == "profile") {
          dispatch(setProfileEtaType(dataName));
          dispatch(setProfileEtaCodeId(code_id));
        }
      }
    } else if (fleetSelector) {
      const fleet_id = Number(e.currentTarget.id);
      const dataName = e.currentTarget.getAttribute("data-name") ?? "";
      if (menu == "notification" && setFleet) {
        setFleet({
          fleet_id: fleet_id,
          fleet_name: dataName,
          total_vehicle_count: 0,
          vehicle_count: 0,
        });
      } else if (menu == "notification") {
        dispatch(setFleetId(fleet_id));
        dispatch(setFleetName(dataName));
      } else {
        dispatch(setParentFleetId(fleet_id));
        dispatch(setParentFleetName(dataName));
        if (menu == "fleet") {
          dispatch(setDefaultCustomerExist());
          dispatch(setDefaultDisplayCustomer());
          dispatch(setDefaultCustomerDelete());
          const result = await getCustomerFromFleet(fleet_id);

          if (addNew1OId == "add-new-fleet") {
            if (result)
              for (const obj of result.data.response.customer) {
                dispatch(setCustomerExist(Number(obj.customer_id)));
                dispatch(setDisplayCustomerInteract(obj));
              }
          } else if (addNew2OEdit == "edit") {
            if (fleet_id !== memo.parent_fleet_id) {
              for (const customer_id of memo.customer_id)
                dispatch(setCustomerDelete(customer_id));

              if (result)
                for (const obj of result.data.response.customer) {
                  dispatch(setCustomerExist(Number(obj.customer_id)));
                  dispatch(setDisplayCustomerInteract(obj));
                }
            } else if (
              typeof memo.parent_fleet_id == "number" &&
              fleet_id == memo.parent_fleet_id
            ) {
              const token = getUserInfo();
              const res: AxiosResponse<Customer> = await axios.get(
                `${import.meta.env.VITE_ERP_BASE_URL}/fleet/${Number(
                  addNew1OId
                )}`,
                {
                  headers: {
                    ...headers,
                    Authorization: "Bearer " + token,
                  },
                }
              );

              dispatch(setDisplayCustomerFetch(res.data.response.customer));
            }
          }
        }
      }
    } else if (provinceSelector) {
      const province = e.currentTarget.id;
      dispatch(setProvince(province));
    } else if (districtSelector) {
      const district = e.currentTarget.id;
      dispatch(setDistrict(district));
    } else if (subDistrictSelector) {
      const subDistrict = e.currentTarget.id;
      dispatch(setSubDistrict(subDistrict));
    } else if (brandSelector) {
      const brand = e.currentTarget.id;
      dispatch(setBrandName(brand));
      dispatch(setVehicleModelBrand(brand));
    } else if (modelSelector) {
      const modelId = e.currentTarget.id;
      const modelName = e.currentTarget.getAttribute("data-name");
      dispatch(setModelName(modelName ?? ""));
      dispatch(setVehicleModelId(Number(modelId)));
    } else if (personSelector) {
      const personId = Number(e.currentTarget.id);
      const dataName = e.currentTarget.getAttribute("data-name") ?? "";
      if (menu == "card") {
        dispatch(setCardPersonId(personId));
        dispatch(setCardOwnerName(dataName));
      } else if (menu == "contact") {
        dispatch(setContactPersonId(personId));
        dispatch(setOwnerName(dataName));
      } else if (menu == "document") {
        dispatch(setDocumentPersonId(personId));
        dispatch(setDocumentOwnerName(dataName));
      } else if (menu == "fleet-management" && setNewPerson) {
        setNewPerson({ name: dataName, person_id: personId });
      }
    } else if (customerSelector) {
      const customerId = Number(e.currentTarget.id);
      const dataName = e.currentTarget.getAttribute("data-name") ?? "";
      if (menu == "contact") {
        dispatch(setContactCustomerId(customerId));
        dispatch(setOwnerName(dataName));
      } else if (menu == "document") {
        dispatch(setDocumentCustomerId(customerId));
        dispatch(setDocumentOwnerName(dataName));
      }
    } else if (addressSelector) {
      const addressId = Number(e.currentTarget.id);
      const dataName = e.currentTarget.getAttribute("data-name") ?? "";

      if (menu == "document") {
        dispatch(setDocumentAddressId(addressId));
        dispatch(setDocumentOwnerName(dataName));
      }
    } else if (vehicleSelector) {
      const vehicleId = Number(e.currentTarget.id);
      const dataName = e.currentTarget.getAttribute("data-name") ?? "";
      if (menu == "document") {
        dispatch(setDocumentVehicleId(vehicleId));
        dispatch(setDocumentOwnerName(dataName));
      }
    } else if (deviceSerialSelector) {
      const deviceSerialId = Number(e.currentTarget.id);
      const dataName = e.currentTarget.getAttribute("data-name") ?? "";

      dispatch(setDeviceSerialIdDevice(deviceSerialId));
      dispatch(setDeviceSerial(dataName));
    } else if (categorySelector) {
      const dataName = e.currentTarget.getAttribute("data-name") ?? "";
      dispatch(setCategory(dataName));
    } else if (classSelector) {
      const dataName = e.currentTarget.getAttribute("data-name") ?? "";
      dispatch(setClass(dataName));
    } else if (profileSelector) {
      const profileId = Number(e.currentTarget.id);
      const dataName = e.currentTarget.getAttribute("data-name") ?? "";
      dispatch(setUserProfileId(profileId));
      dispatch(setUserProfile(dataName));
    } else if (eventSelector) {
      const id = Number(e.currentTarget.id);
      const dataName = e.currentTarget.getAttribute("data-name") ?? "";
      if (setEvent)
        setEvent({
          evt_id: id,
          evt_name_en: dataName.split("|")[1],
          evt_name_th: dataName.split("|")[0],
        });
      else {
        dispatch(
          setEvtName(
            i18next.language == "th"
              ? dataName.split("|")[0]
              : i18next.language == "en"
              ? dataName.split("|")[1]
              : ""
          )
        );
        dispatch(setEvtId(id));
      }
    } else if (zoneSelector) {
      const id = Number(e.currentTarget.id);
      const dataName = e.currentTarget.getAttribute("data-name") ?? "";
      dispatch(setZoneId(id));
      dispatch(setZoneName(dataName));
    }

    handleToggleSearchSelector();
  };

  const handleShowMultiSelector: () => React.ReactNode = () => {
    let selectedData: MasterCodeSelector["response"][0];

    if (selectorData) {
      const category = selectorData[0].category;
      const mcClass = selectorData[0].class;
      if (category == "role" && mcClass == "null") {
        selectedData = selectorData.filter((id) =>
          addOEditPerson.person.role.includes(id.code_id)
        );
      } else if (category == "address" && mcClass == "null") {
        selectedData = selectorData.filter((id) =>
          addOEditAddress.address.address_type_code_id.includes(id.code_id)
        );
      } else {
        selectedData = [];
      }
    } else {
      selectedData = [];
    }

    if (selectedData.length) {
      return (
        <>
          {selectedData.length > 0 ? (
            <ul className="flex flex-row gap-2 ">
              {selectedData.map((data) => (
                <li
                  className="input-n-selector__border p-1 whitespace-nowrap"
                  key={data.code_id}
                >
                  {data.value}
                </li>
              ))}
            </ul>
          ) : (
            <></>
          )}
        </>
      );
    } else {
      return <span className="opacity-50">{t("pleaseSelect")}</span>;
    }
  };

  const handleCheckMultiSelector: (
    e: React.MouseEvent<HTMLInputElement>
  ) => void = (e) => {
    const checked = e.currentTarget.checked;
    const id = Number(e.currentTarget.id);

    if (selectorData) {
      const category = selectorData[0].category;
      const mcClass = selectorData[0].class;
      if (category == "role" && mcClass == "null") {
        if (checked) {
          dispatch(setRole(id));
          dispatch(removeRoleDelete(id));
        } else if (!checked) {
          dispatch(setRoleDelete(id));
          dispatch(removeRole(id));
        }
      } else if (
        category == "address" &&
        (mcClass == "null" || mcClass == "customer" || mcClass == "person")
      ) {
        if (checked) {
          dispatch(setAddressType(id));
          dispatch(removeAddressTypeDelete(id));
        } else if (!checked) {
          dispatch(setAddressTypeDelete(id));
          dispatch(removeAddressType(id));
        }
      }
    }
  };

  return (
    <Fragment>
      {/* invisible bg */}
      <div
        className={`fixed left-0 top-0 z-[1000]
                    w-screen h-screen
                  bg-black opacity-0
                    ${toggleSearchSelector ? "" : "hidden"}`}
        onClick={handleToggleSearchSelector}
      ></div>

      {/* selector */}
      <div
        className={`flex flex-col relative
        ${disabled ? "" : "cursor-pointer"}`}
      >
        <label>{label}</label>
        <div
          tabIndex={0}
          className={`focus:border-[#D6BBFB] focus:ring focus:ring-[#98A2B3]/[.14] 
                        shadow-sm
                        overflow-hidden ${
                          required
                            ? "border border-[#DC3545] rounded-md ring ring-[#98A2B3]/[.14]"
                            : "input-n-selector__border"
                        } input-n-selector__size flex items-center ${
            disabled ? "bg-[#EFEFEF4D]" : ""
          }`}
          onClick={disabled ? undefined : handleToggleSearchSelector}
        >
          <span
            className={`w-[200px] hide-scroll-bar
            overflow-x-scroll whitespace-nowrap ${
              type == "selector" && !defaultValue ? `opacity-50` : ``
            }`}
          >
            {type == "selector"
              ? defaultValue || t("pleaseSelect")
              : type == "multi-selector"
              ? handleShowMultiSelector()
              : undefined}
          </span>

          {/* ปุ่มกากบาท */}
          {disabled ? (
            <></>
          ) : (
            <>
              {defaultValue ? (
                <i
                  className="fa-solid fa-x"
                  onClick={type == "selector" ? handleClickSelector : undefined}
                />
              ) : (
                <i className="fa-solid fa-chevron-down" />
              )}
            </>
          )}
        </div>
        {/* selector dropdown */}
        <div
          className={`input-n-selector__shadow 
          input-n-selector__border 
          w-[240px] 
          absolute top-[70px] z-[1000]
          bg-white
           ${toggleSearchSelector ? "" : "hidden"}`}
        >
          <div
            className={`input-n-selector__border p-2 m-1 
          grid grid-cols-[auto_1fr] gap-3`}
          >
            <label htmlFor="">
              <i className="fa-solid fa-magnifying-glass" />
            </label>

            <input
              className="w-full"
              placeholder="ค้นหา"
              onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
                setSearchString(e.currentTarget.value);
                setPage(10);
              }}
            />
          </div>
          {/* selector */}

          <ul
            className={`max-h-60 overflow-y-scroll overflow-hidden`}
            onScroll={handleScroll}
          >
            {type == "selector" ? (
              <>
                {selectorData ? (
                  selectorData
                    .filter((data) => data.value.match(pattern))
                    .map((data) => (
                      <li
                        className={`px-3 grid grid-cols-[auto_1fr] items-center 
                        overflow-hidden
                         hover:bg-[#007FA4]/30 h-[50px] hover:rounded-md ${
                           id == data.code_id
                             ? "bg-[#007FA4]/30 rounded-md"
                             : ""
                         }`}
                        id={data.code_id.toString()}
                        key={data.code_id}
                        data-name={data.value}
                        onClick={handleClickSelector}
                      >
                        {data.value}
                      </li>
                    ))
                    .slice(0, page)
                ) : fleetSelector ? (
                  <>
                    {fleetSelector.response.fleets
                      .filter(
                        (data) =>
                          data.fleet_name.match(pattern) ||
                          (menu == "fleet" && typeof addNew1OId == "number"
                            ? data.fleet_id !== addNew1OId
                            : false)
                      )
                      .map((data) => (
                        <li
                          className={`px-3 grid grid-cols-[auto_1fr] items-center 
                          overflow-hidden
                           hover:bg-[#007FA4]/30 h-[50px] hover:rounded-md ${
                             addOEditFleet.fleet.fleet_id == data.fleet_id
                               ? "bg-[#007FA4]/30 rounded-md"
                               : ""
                           }`}
                          id={data.fleet_id.toString()}
                          onClick={handleClickSelector}
                          key={data.fleet_id}
                          data-name={data.fleet_name}
                        >
                          {data.fleet_name +
                            ` [ ${
                              data.vehicle_count +
                              `${
                                data.total_vehicle_count !== data.vehicle_count
                                  ? " (" + data.total_vehicle_count + ")"
                                  : ""
                              }`
                            } ]`}
                        </li>
                      ))
                      .slice(0, page)}
                  </>
                ) : provinceSelector ? (
                  <>
                    {provinceSelector.response.provinces
                      .filter((data) => data.province_th.match(pattern))
                      .map((data) => (
                        <li
                          className={`px-3 grid grid-cols-[auto_1fr] items-center 
                          overflow-hidden
                           hover:bg-[#007FA4]/30 h-[50px] hover:rounded-md ${
                             addOEditAddress.address.province ==
                             data.province_th
                               ? "bg-[#007FA4]/30 rounded-md"
                               : ""
                           }`}
                          id={data.province_th}
                          onClick={handleClickSelector}
                          key={data.province_th}
                        >
                          {data.province_th}
                        </li>
                      ))
                      .slice(0, page)}
                  </>
                ) : districtSelector ? (
                  <>
                    {districtSelector.response.districts
                      .filter((data) => data.district_th.match(pattern))
                      .map((data) => (
                        <li
                          className={`px-3 grid grid-cols-[auto_1fr] items-center 
                          overflow-hidden
                           hover:bg-[#007FA4]/30 h-[50px] hover:rounded-md ${
                             addOEditAddress.address.district ==
                             data.district_th
                               ? "bg-[#007FA4]/30 rounded-md"
                               : ""
                           }`}
                          id={data.district_th}
                          onClick={handleClickSelector}
                          key={data.district_th}
                        >
                          {data.district_th}
                        </li>
                      ))
                      .slice(0, page)}
                  </>
                ) : subDistrictSelector ? (
                  <>
                    {subDistrictSelector.response.sub_districts
                      .filter((data) => data.sub_district_th.match(pattern))
                      .map((data) => (
                        <li
                          className={`px-3 grid grid-cols-[auto_1fr] items-center 
                          overflow-hidden
                           hover:bg-[#007FA4]/30 h-[50px] hover:rounded-md ${
                             addOEditAddress.address.sub_district ==
                             data.sub_district_th
                               ? "bg-[#007FA4]/30 rounded-md"
                               : ""
                           }`}
                          id={data.sub_district_th}
                          onClick={handleClickSelector}
                          key={data.sub_district_th}
                        >
                          {data.sub_district_th}
                        </li>
                      ))
                      .slice(0, page)}
                  </>
                ) : brandSelector ? (
                  <>
                    {brandSelector.response.brands
                      .filter((data) => data.brand.match(pattern))
                      .map((data) => (
                        <li
                          className={`px-3 grid grid-cols-[auto_1fr] items-center 
                          overflow-hidden
                           hover:bg-[#007FA4]/30 h-[50px] hover:rounded-md ${
                             addOEditVehicle.vehicle.brand_name == data.brand
                               ? "bg-[#007FA4]/30 rounded-md"
                               : ""
                           }`}
                          id={data.brand}
                          onClick={handleClickSelector}
                          key={data.brand}
                        >
                          {data.brand}
                        </li>
                      ))
                      .slice(0, page)}
                  </>
                ) : modelSelector ? (
                  <>
                    {modelSelector.response.models
                      .filter((data) => data.model.match(pattern))
                      .map((data) => (
                        <li
                          className={`px-3 grid grid-cols-[auto_1fr] items-center 
                          overflow-hidden
                           hover:bg-[#007FA4]/30 h-[50px] hover:rounded-md ${
                             addOEditVehicle.vehicle.model_name == data.model
                               ? "bg-[#007FA4]/30 rounded-md"
                               : ""
                           }`}
                          id={data.vehicle_model_id.toString()}
                          data-name={data.model}
                          onClick={handleClickSelector}
                          key={data.model}
                        >
                          {data.model}
                        </li>
                      ))
                      .slice(0, page)}
                  </>
                ) : personSelector ? (
                  <>
                    {personSelector.response.persons
                      .filter((data) => data.fullname.match(pattern))
                      .map((data) => (
                        <li
                          className={`px-3 grid grid-cols-[auto_1fr] items-center 
                          overflow-hidden
                           hover:bg-[#007FA4]/30 h-[50px] hover:rounded-md ${
                             (addOEditCard.card.person_id &&
                               addOEditCard.card.person_id == data.person_id) ||
                             (addOEditContact.contact.person_id &&
                               addOEditContact.contact.person_id ==
                                 data.person_id) ||
                             (addOEditDocument.document.person_id &&
                               addOEditDocument.document.person_id ==
                                 data.person_id)
                               ? "bg-[#007FA4]/30 rounded-md"
                               : ""
                           }`}
                          id={data.person_id.toString()}
                          onClick={handleClickSelector}
                          key={data.person_id}
                          data-name={data.fullname}
                        >
                          {data.fullname}
                        </li>
                      ))
                      .slice(0, page)}
                  </>
                ) : customerSelector ? (
                  <>
                    {customerSelector.response.customers
                      .filter((data) => data.customer_name.match(pattern))
                      .map((data) => (
                        <li
                          className={`px-3 grid grid-cols-[auto_1fr] items-center 
                          overflow-hidden
                           hover:bg-[#007FA4]/30 h-[50px] hover:rounded-md ${
                             (addOEditContact.contact.customer_id &&
                               addOEditContact.contact.customer_id ==
                                 data.customer_id) ||
                             (addOEditDocument.document.customer_id &&
                               addOEditDocument.document.customer_id ==
                                 data.customer_id)
                               ? "bg-[#007FA4]/30 rounded-md"
                               : ""
                           }`}
                          id={data.customer_id.toString()}
                          onClick={handleClickSelector}
                          key={data.customer_id}
                          data-name={data.customer_name}
                        >
                          {data.customer_name}
                        </li>
                      ))
                      .slice(0, page)}
                  </>
                ) : addressSelector ? (
                  <>
                    {addressSelector.response.addresses
                      .filter((data) => data.location.match(pattern))
                      .map((data) => (
                        <li
                          className={`px-3 grid grid-cols-[auto_1fr] items-center 
                          overflow-hidden
                          hover:bg-[#007FA4]/30 h-[50px] hover:rounded-md ${
                            addOEditDocument.document.address_id &&
                            addOEditDocument.document.address_id ==
                              data.address_id
                              ? "bg-[#007FA4]/30 rounded-md"
                              : ""
                          }`}
                          id={data.address_id.toString()}
                          onClick={handleClickSelector}
                          key={data.address_id}
                          data-name={data.location}
                        >
                          {data.location}
                        </li>
                      ))
                      .slice(0, page)}
                  </>
                ) : vehicleSelector ? (
                  <>
                    {vehicleSelector.response.vehicle
                      .filter((data) => data.license_plate.match(pattern))
                      .map((data) => (
                        <li
                          className={`px-3 grid grid-cols-[auto_1fr] items-center 
                          overflow-hidden
                           hover:bg-[#007FA4]/30 h-[50px] hover:rounded-md ${
                             addOEditDocument.document.vehicle_id &&
                             addOEditDocument.document.vehicle_id ==
                               data.vehicle_id
                               ? "bg-[#007FA4]/30 rounded-md"
                               : ""
                           }`}
                          id={data.vehicle_id.toString()}
                          onClick={handleClickSelector}
                          key={data.vehicle_id}
                          data-name={data.license_plate}
                        >
                          {data.license_plate}
                        </li>
                      ))
                      .slice(0, page)}
                  </>
                ) : deviceSerialSelector ? (
                  <>
                    {deviceSerialSelector.response.deviceSerials
                      .filter((data) => data.serial_id.match(pattern))
                      .map((data) => (
                        <li
                          className={`px-3 grid grid-cols-[auto_1fr] items-center 
                          overflow-hidden
                           hover:bg-[#007FA4]/30 h-[50px] hover:rounded-md ${
                             addOEditDevice.device.serial_id == data.serial_id
                               ? "bg-[#007FA4]/30 rounded-md"
                               : ""
                           }`}
                          id={data.device_serial_id.toString()}
                          onClick={handleClickSelector}
                          key={data.device_serial_id}
                          data-name={data.serial_id}
                        >
                          {data.serial_id}
                        </li>
                      ))
                      .slice(0, page)}
                  </>
                ) : categorySelector ? (
                  <>
                    {categorySelector.response.categories
                      .filter((data) => data.category.match(pattern))
                      .map((data) => (
                        <li
                          className={`px-3 grid grid-cols-[auto_1fr] items-center 
                          overflow-hidden
                           hover:bg-[#007FA4]/30 h-[50px] hover:rounded-md ${
                             addNewOEditMasterCode.masterCode.category ==
                             data.category
                               ? "bg-[#007FA4]/30 rounded-md"
                               : ""
                           }`}
                          id={data.category.toString()}
                          onClick={handleClickSelector}
                          key={data.category}
                          data-name={data.category}
                        >
                          {data.category}
                        </li>
                      ))
                      .slice(0, page)}
                  </>
                ) : classSelector ? (
                  <>
                    {classSelector.response.classes
                      .filter((data) => data.class.match(pattern))
                      .map((data) => (
                        <li
                          className={`px-3 grid grid-cols-[auto_1fr] items-center 
                          overflow-hidden
                           hover:bg-[#007FA4]/30 h-[50px] hover:rounded-md ${
                             addNewOEditMasterCode.masterCode.class ==
                             data.class
                               ? "bg-[#007FA4]/30 rounded-md"
                               : ""
                           }`}
                          id={data.class.toString()}
                          onClick={handleClickSelector}
                          key={data.class}
                          data-name={data.class}
                        >
                          {data.class}
                        </li>
                      ))
                      .slice(0, page)}
                  </>
                ) : profileSelector ? (
                  <>
                    {profileSelector.response.profiles
                      .filter((data) => data.profile_name.match(pattern))
                      .map((data) => (
                        <li
                          className={`px-3 grid grid-cols-[auto_1fr] items-center 
                          overflow-hidden
                           hover:bg-[#007FA4]/30 h-[50px] hover:rounded-md ${
                             addOEditUserAccount.userAccount.profile_id ==
                             data.profile_id
                               ? "bg-[#007FA4]/30 rounded-md"
                               : ""
                           }`}
                          id={data.profile_id.toString()}
                          onClick={handleClickSelector}
                          key={data.profile_id}
                          data-name={data.profile_name}
                        >
                          {data.profile_name}
                        </li>
                      ))
                      .slice(0, page)}
                  </>
                ) : eventSelector ? (
                  <>
                    {eventSelector.response.events
                      .filter((data) => data.evt_name_th.match(pattern))
                      .map((data) => (
                        <li
                          className={`px-3 grid grid-cols-[auto_1fr] items-center 
                          overflow-hidden
                           hover:bg-[#007FA4]/30 h-[50px] hover:rounded-md`}
                          id={data.evt_id.toString()}
                          onClick={handleClickSelector}
                          key={data.evt_id}
                          data-name={data.evt_name_th + "|" + data.evt_name_en}
                        >
                          {i18next.language == "th"
                            ? data.evt_name_th
                            : i18next.language == "en"
                            ? data.evt_name_en
                            : ""}
                        </li>
                      ))
                      .slice(0, page)}
                  </>
                ) : zoneSelector ? (
                  <>
                    {zoneSelector.response.zone
                      .filter((data) => data.zone_name.match(pattern))
                      .map((data) => (
                        <li
                          className={`px-3 grid grid-cols-[auto_1fr] items-center 
                        overflow-hidden
                         hover:bg-[#007FA4]/30 h-[50px] hover:rounded-md`}
                          id={data.zone_id.toString()}
                          onClick={handleClickSelector}
                          key={data.zone_id}
                          data-name={data.zone_name}
                        >
                          {data.zone_name}
                        </li>
                      ))
                      .slice(0, page)}
                  </>
                ) : (
                  <></>
                )}
              </>
            ) : type == "multi-selector" ? (
              <>
                {selectorData ? (
                  selectorData
                    .filter((data) => data.value.match(pattern))
                    .map((data) => (
                      <li
                        className={`px-3 items-center h-[50px] hover:rounded-md`}
                        key={data.code_id}
                      >
                        <input
                          type="checkbox"
                          className="h-[20px] w-[20px] mx-3 sr-only "
                          id={data.code_id.toString()}
                          onClick={handleCheckMultiSelector}
                          checked={
                            addOEditPerson.person.role.includes(data.code_id) ||
                            addOEditAddress.address.address_type_code_id.includes(
                              data.code_id
                            )
                          }
                        />
                        <label
                          className={`px-1 h-full flex items-center 
                          hover:bg-gray-200 hover:rounded-md 
                          cursor-pointer
                          active:bg-gray-400 ${
                            addOEditPerson.person.role.includes(data.code_id) ||
                            addOEditAddress.address.address_type_code_id.includes(
                              data.code_id
                            )
                              ? "bg-[#007FA4]/30 rounded-md"
                              : ""
                          }`}
                          htmlFor={data.code_id.toString()}
                          key={data.code_id}
                        >
                          {data.value}
                        </label>
                      </li>
                    ))
                    .slice(0, page)
                ) : (
                  <></>
                )}
              </>
            ) : (
              <></>
            )}
          </ul>
        </div>
      </div>
    </Fragment>
  );
}
