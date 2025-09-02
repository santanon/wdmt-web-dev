/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { Fragment, useEffect, useRef, useState } from "react";
import Divider from "../Table/Divider";
import Input from "../Input/Input";
import Table from "../Table/Table";
import ButtonRightFrame from "../Button/ฺButtonRightFrame";
import Button from "../Button/Button";
import Thead from "../Table/Thead";
import Tbody from "../Table/Tbody";
import Th from "../Table/Th";
import Tr from "../Table/Tr";
import Td from "../Table/Td";
import { useDispatch, useSelector } from "react-redux";

import {
  AddExistPopUp,
  AddNewOAddExist,
  Memo,
} from "interfaces/setting_type/reduxType";
import {
  popUpAddExistState,
  setPopUpAddExistDefault,
} from "store/setting_slice/popUpAddExistSlice";
import { Data } from "interfaces/setting_type/dataType";
import {
  getPopUpData,
  getVehicleByFleetId,
} from "services/setting_services/getPopUpData";
import { memoState } from "store/setting_slice/memoSlice";
import {
  addNewOAddExistState,
  setAddressExist,
  setCustomerExist,
  setCustomerRentExist,
  setDeviceExist,
  setFleetExist,
  setPersonExist,
  setVehicleExist,
} from "store/setting_slice/addNewOAddExistSlice";
import {
  deleteState,
  removeAddressDelete,
  removeCustomerDelete,
  removeCustomerRentDelete,
  removeDeviceDelete,
  removeFleetDelete,
  removePersonDelete,
  removeVehicleDelete,
} from "store/setting_slice/deleteSlice";
import { Delete } from "interfaces/setting_type/reduxType";
import {
  setDisplayAddressInteract,
  setDisplayCustomerInteract,
  setDisplayDeviceInteract,
  setDisplayFleetInteract,
  setDisplayPersonInteract,
  setDisplayRenterInteract,
  setDisplayVehicleInteract,
} from "store/setting_slice/displaySlice";
import {
  addOEditPackageState,
  setVehicleCurrent,
} from "store/setting_slice/addOEdit/addOEditPackageSlice";
import { SendPackage } from "interfaces/setting_type/packageType";
import { t } from "i18next";
import {
  translateFilter,
  translateHeaderPopUp,
} from "shared/setting/translateMenuOAdd1OId";
import Tag from "../Table/Tag";
import Tree, { FleetHashMap } from "../Tree/Tree";
import { Skeleton } from "@mui/material";

export default function AddExistPopup() {
  const [popUpData, setPopUpData] = useState<Data>();
  const [popUpLoading, setPopUpLoading] = useState<boolean>(false);
  const [search, setSearch] = useState<string>("");
  const [limitCHecked, setLimitChecked] = useState<number>(0);
  const [limitCheckedId, setLimitCheckedId] = useState<number>(0);
  const [checkedBg, setCheckedBg] = useState<number[]>([]);
  const [selectedFleets, setSelectedFleets] = useState<
    FleetHashMap | undefined
  >();

  const tbody = useRef<HTMLTableSectionElement>(null);
  const filter = useRef<HTMLInputElement>(null);

  // Router
  const segments = location.pathname.split("/").splice(2);
  const menu = segments[0];
  const addNewOId = segments[1];

  // Redux
  const dispatch = useDispatch();
  const popUpAddExist: AddExistPopUp = useSelector(popUpAddExistState);
  const memo: Memo = useSelector(memoState);
  const addNewOAddExist: AddNewOAddExist = useSelector(addNewOAddExistState);
  const deleted: Delete = useSelector(deleteState);
  const addOEditPackage: SendPackage = useSelector(addOEditPackageState);
  // const display: DisplayData = useSelector(displayState);

  useEffect(() => {
    const abortController = new AbortController();
    const signal = abortController.signal;

    if (popUpAddExist.type) {
      if (popUpAddExist.type == "vehicle" && menu == "profile") {
        const body = {
          fleetExist: Array.from(
            new Set(memo.fleet_id.concat(addNewOAddExist.fleetExist))
          ).filter((fleet_id) => !deleted.fleetDelete.includes(fleet_id)),
        };
        getVehicleByFleetId(setPopUpData, setPopUpLoading, signal, body);
      } else
        getPopUpData(
          setPopUpData,
          setPopUpLoading,
          popUpAddExist.type,
          search,
          menu,
          signal
        );
    }
    return () => abortController.abort();
  }, [search, popUpAddExist.type, menu]);

  const handleAddExistSearch = () => {
    if (filter.current) setSearch(filter.current.value);
  };

  const handleSelected = () => {
    const trElems = tbody.current?.childNodes;
    if (trElems) {
      for (const trElem of trElems) {
        if (trElem instanceof HTMLTableRowElement) {
          const checkInput = trElem.childNodes[0]
            .childNodes[0] as HTMLInputElement;
          const tdElems = trElem.childNodes;
          if (checkInput.checked) {
            if (
              popUpAddExist.type == "customer" ||
              popUpAddExist.type == "customer_lessee"
            ) {
              const customerId = Number(trElem.id);
              const customerName = tdElems[1].textContent;
              const mobile = tdElems[2].textContent;
              const email = tdElems[3].textContent;
              const newCustomer = {
                RowNum: null,
                customer_id: customerId,
                customer_name: customerName ?? "",
                email: email ?? "",
                telephone: mobile ?? "",
              };

              if (popUpAddExist.type == "customer") {
                const displayCustomer = () =>
                  dispatch(setDisplayCustomerInteract(newCustomer));

                if (
                  !memo.customer_id.includes(customerId) &&
                  !addNewOAddExist.customerExist.includes(customerId)
                ) {
                  dispatch(setCustomerExist(customerId));
                  displayCustomer();
                } else if (deleted.customerDelete.includes(customerId)) {
                  dispatch(removeCustomerDelete(customerId));
                  displayCustomer();
                }
              } else if (popUpAddExist.type == "customer_lessee") {
                const displayCustomerRent = () =>
                  dispatch(setDisplayRenterInteract(newCustomer));

                if (
                  !memo.renter_id.includes(customerId) &&
                  !addNewOAddExist.customerRentExist.includes(customerId)
                ) {
                  dispatch(setCustomerRentExist(customerId));
                  displayCustomerRent();
                } else if (deleted.customerRentDelete.includes(customerId)) {
                  dispatch(removeCustomerRentDelete(customerId));
                  displayCustomerRent();
                }
              }
            } else if (popUpAddExist.type == "person") {
              const personId = Number(trElem.id);
              const personName = tdElems[1].textContent;
              let role = "";
              tdElems[2].childNodes[0].childNodes.forEach(
                (roleElem) => (role += ", " + roleElem.textContent)
              );
              role = role.slice(2);
              const mobile = tdElems[3].textContent;
              const email = tdElems[4].textContent;

              const displayPerson = () => {
                dispatch(
                  setDisplayPersonInteract({
                    RowNum: null,

                    email: email ?? "",
                    fullname: personName ?? "",
                    mobile: mobile ?? "",
                    person_id: personId,
                    role: role ?? "",
                  })
                );
              };
              if (
                menu == "vehicle" &&
                addNewOAddExist.personExist.length == 0
              ) {
                dispatch(setPersonExist(personId));
                if (deleted.personDelete.includes(personId))
                  dispatch(removePersonDelete(personId));
                displayPerson();
              } else {
                if (
                  !memo.person_id.includes(personId) &&
                  !addNewOAddExist.personExist.includes(personId)
                ) {
                  dispatch(setPersonExist(personId));
                  displayPerson();
                } else if (deleted.personDelete.includes(personId)) {
                  dispatch(removePersonDelete(personId));
                  displayPerson();
                }
              }
            } else if (popUpAddExist.type == "address") {
              const addressId = Number(trElem.id);
              const location = tdElems[1].textContent;

              let addressType = "";
              tdElems[2].childNodes[0].childNodes.forEach(
                (type) => (addressType += ", " + type.textContent)
              );
              addressType = addressType.slice(2);
              const displayAddress = () => {
                dispatch(
                  setDisplayAddressInteract({
                    RowNum: null,
                    address_id: addressId,
                    address_type: addressType ?? "",
                    location: location ?? "",
                  })
                );
              };
              if (
                !memo.address_id.includes(addressId) &&
                !addNewOAddExist.addressExist.includes(addressId)
              ) {
                dispatch(setAddressExist(addressId));
                displayAddress();
              } else if (deleted.addressDelete.includes(addressId)) {
                dispatch(removeAddressDelete(addressId));
                displayAddress();
              }
            } else if (popUpAddExist.type == "vehicle") {
              const vehicleId = Number(trElem.id);
              const licensePlate = tdElems[1].textContent;
              const frameNo = tdElems[2].textContent;
              const vehicleType = tdElems[3].textContent;
              const vehicleModel = tdElems[4].textContent;
              const displayVehicle = () => {
                dispatch(
                  setDisplayVehicleInteract({
                    RowNum: null,
                    frame_no: frameNo ?? "",
                    license_plate: licensePlate ?? "",
                    model_type: vehicleModel ?? "",
                    vehicle_id: vehicleId,
                    vehicle_type: vehicleType ?? "",
                    owner: 0,
                  })
                );
              };
              if (
                menu == "package" &&
                addOEditPackage.vehicleCurrent.length == 0
              ) {
                dispatch(setVehicleCurrent(vehicleId));
                if (deleted.vehicleDelete.includes(vehicleId))
                  dispatch(removeVehicleDelete(vehicleId));
                displayVehicle();
              } else {
                if (
                  !memo.vehicle_id.includes(vehicleId) &&
                  !addNewOAddExist.vehicleExist.includes(vehicleId)
                ) {
                  dispatch(setVehicleExist(vehicleId));
                  displayVehicle();
                } else if (deleted.vehicleDelete.includes(vehicleId)) {
                  dispatch(removeVehicleDelete(vehicleId));
                  displayVehicle();
                }
              }
            } else if (popUpAddExist.type == "device") {
              const deviceId = Number(trElem.id);
              const vehId = Number(tdElems[2].textContent);
              const serialId = tdElems[3].textContent;
              const deviceType = tdElems[4].textContent;
              const simType = tdElems[5].textContent;
              const displayDevice = () => {
                dispatch(
                  setDisplayDeviceInteract({
                    RowNum: null,
                    box_type: deviceType ?? "",
                    device_id: deviceId,
                    device_serial_id: null,
                    serial_id: serialId ?? "",
                    sim_type: simType ?? "",
                    veh_id: vehId,
                  })
                );
              };
              if (menu == "vehicle") {
                dispatch(setDeviceExist(deviceId));
                if (deleted.deviceDelete.includes(deviceId)) {
                  dispatch(removeDeviceDelete(deviceId));
                }
                displayDevice();
              }
            }
          }
        }
      }
    } else if (selectedFleets && popUpAddExist.type == "fleet") {
      for (const i in selectedFleets) {
        const fleetId = selectedFleets[i].fleetId;
        const fleetName = selectedFleets[i].fleetName;
        const noOfVehicles = selectedFleets[i].noOfVehicles;
        const displayFleet = () => {
          dispatch(
            setDisplayFleetInteract({
              RowNum: null,
              fleet_id: fleetId,
              fleet_name: fleetName,
              vehicle_count: noOfVehicles,
              parent_fleet_id: 0,
              children: [],
              total_vehicle_count: 0,
            })
          );
        };
        if (
          !memo.fleet_id.includes(fleetId) &&
          !addNewOAddExist.fleetExist.includes(fleetId)
        ) {
          dispatch(setFleetExist(fleetId));
          displayFleet();
        } else if (deleted.fleetDelete.includes(fleetId)) {
          dispatch(removeFleetDelete(fleetId));
          displayFleet();
        }
      }
    }

    defaultState();
  };

  const handleLimitChecked: (e: React.ChangeEvent<HTMLInputElement>) => void = (
    e
  ) => {
    const checkedId = Number(e.currentTarget.parentElement?.parentElement?.id);
    if (e.currentTarget.checked) {
      setLimitChecked((prev) => prev + 1);
      setLimitCheckedId(checkedId);
    } else {
      setLimitChecked((prev) => prev - 1);
      setLimitCheckedId(0);
    }
  };

  const handleCheckedBg = (e: React.MouseEvent<HTMLInputElement>) => {
    const id = Number(e.currentTarget.parentElement?.parentElement?.id);

    if (e.currentTarget.checked) setCheckedBg((prev) => [...prev, id]);
    else setCheckedBg((prev) => prev.filter((idd) => idd !== id));
  };

  const defaultState = () => {
    dispatch(setPopUpAddExistDefault());
    setSearch("");
    setLimitChecked(0);
    setLimitCheckedId(0);
    setCheckedBg([]);
    setPopUpData(undefined);
  };

  const handleCheckAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.currentTarget.checked;
    if (checked) {
      const allIds = [];
      switch (popUpAddExist.type) {
        case "address":
          for (const obj of popUpData?.response.address ?? [])
            typeof obj.address_id == "number"
              ? allIds.push(obj.address_id)
              : undefined;
          break;
        case "contact":
          break;
        case "customer":
          for (const obj of popUpData?.response.customer ?? [])
            typeof obj.customer_id == "number"
              ? allIds.push(obj.customer_id)
              : undefined;
          break;
        case "customer_lessee":
          for (const obj of popUpData?.response.customer ?? [])
            typeof obj.customer_id == "number"
              ? allIds.push(obj.customer_id)
              : undefined;
          break;
        case "device":
          for (const obj of popUpData?.response.device ?? [])
            typeof obj.device_id == "number"
              ? allIds.push(obj.device_id)
              : undefined;
          break;
        case "fleet":
          for (const obj of popUpData?.response.fleet ?? [])
            typeof obj.fleet_id == "number"
              ? allIds.push(obj.fleet_id)
              : undefined;
          break;
        case "person":
          for (const obj of popUpData?.response.person ?? [])
            typeof obj.person_id == "number"
              ? allIds.push(obj.person_id)
              : undefined;
          break;
        case "vehicle":
          for (const obj of popUpData?.response.vehicle ?? [])
            typeof obj.vehicle_id == "number"
              ? allIds.push(obj.vehicle_id)
              : undefined;
          break;
      }
      setCheckedBg([...allIds]);
    } else {
      setCheckedBg([]);
    }
  };

  return (
    <>
      {popUpAddExist.backdrop ? (
        <Fragment>
          {/* ฉากดำ */}
          <div
            className={`fixed top-0 left-0 z-[10000]
                      bg-black opacity-50
                        w-full h-full `}
            onClick={defaultState}
          ></div>

          <div
            className={`fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[10001]
                         bg-white w-[1000px] h-[600px] rounded-md 
                         p-5
                         grid gap-y-3 grid-rows-[auto_1fr_auto]`}
          >
            <div className="col-span-2 grid gap-y-3">
              <h1 className="text-[#344054]">
                {translateHeaderPopUp(popUpAddExist.type)}
              </h1>
              <Divider title="" />
              {popUpAddExist.type !== "fleet" ? (
                <Input
                  name="customerFilter"
                  type="filter"
                  label={translateFilter(popUpAddExist.type, t)}
                  placeholder={translateFilter(popUpAddExist.type, t)}
                  refObject={filter}
                  onClick={handleAddExistSearch}
                  onEnter={handleAddExistSearch}
                />
              ) : (
                <></>
              )}
            </div>

            {!popUpLoading ? (
              <div
                className={`overflow-auto 
                           border-[#EAECF0]
                           h-full
                           col-span-2`}
              >
                {popUpData ? (
                  <>
                    {!popUpData.response.fleets ? (
                      <Table>
                        {"customer" in popUpData.response &&
                        popUpData.response.customer &&
                        popUpData.response.customer.length > 0 ? (
                          <Fragment>
                            <Thead>
                              <Tr type="thead">
                                <Th
                                  type="customer"
                                  noOption
                                  onChange={
                                    popUpAddExist.type == "customer"
                                      ? menu == "vehicle" ||
                                        menu == "user-account"
                                        ? undefined
                                        : handleCheckAll
                                      : handleCheckAll
                                  }
                                />
                              </Tr>
                            </Thead>
                            <Tbody refObject={tbody}>
                              {popUpData.response.customer
                                .filter((data) => {
                                  // กรอง สำหรับปุ่ม เพิ่มที่มีของ customer
                                  if (popUpAddExist.type == "customer") {
                                    return (
                                      (!memo.customer_id.includes(
                                        Number(data.customer_id)
                                      ) &&
                                        !addNewOAddExist.customerExist.includes(
                                          Number(data.customer_id)
                                        )) ||
                                      deleted.customerDelete.includes(
                                        Number(data.customer_id)
                                      )
                                    );
                                    // กรอง สำหรับปุ่ม เพิ่มที่มีของ renter
                                  } else if (
                                    popUpAddExist.type == "customer_lessee"
                                  ) {
                                    return (
                                      ((!memo.renter_id.includes(
                                        Number(data.customer_id)
                                      ) &&
                                        !addNewOAddExist.customerRentExist.includes(
                                          Number(data.customer_id)
                                        )) ||
                                        deleted.customerRentDelete.includes(
                                          Number(data.customer_id)
                                        )) &&
                                      Number(addNewOId) !== data.customer_id
                                    );
                                  }
                                })
                                .map((data) => (
                                  <Tr
                                    type="tbody"
                                    key={data.customer_id}
                                    id={data.customer_id.toString()}
                                  >
                                    <Td>
                                      <Input
                                        type="checkbox"
                                        handleCheckedBg={handleCheckedBg}
                                        checked={checkedBg.includes(
                                          Number(data.customer_id)
                                        )}
                                        disabled={
                                          popUpAddExist.type == "customer"
                                            ? (menu == "vehicle" ||
                                                menu == "user-account") &&
                                              limitCHecked == 1 &&
                                              limitCheckedId !==
                                                Number(data.customer_id)
                                            : false
                                        }
                                        handleLimitChecked={
                                          popUpAddExist.type == "customer"
                                            ? menu == "vehicle" ||
                                              menu == "user-account"
                                              ? handleLimitChecked
                                              : undefined
                                            : undefined
                                        }
                                      />
                                    </Td>
                                    <Td>{data.customer_name}</Td>
                                    <Td>{data.telephone}</Td>
                                    <Td>{data.email}</Td>
                                  </Tr>
                                ))}
                            </Tbody>
                          </Fragment>
                        ) : "person" in popUpData.response &&
                          popUpData.response.person &&
                          popUpData.response.person.length > 0 ? (
                          <Fragment>
                            <Thead>
                              <Tr type="thead">
                                <Th
                                  type="person"
                                  noOption
                                  onChange={
                                    menu == "vehicle" || menu == "user-account"
                                      ? undefined
                                      : handleCheckAll
                                  }
                                />
                              </Tr>
                            </Thead>
                            <Tbody refObject={tbody}>
                              {popUpData.response.person
                                .filter(
                                  (data) =>
                                    (!memo.person_id.includes(
                                      Number(data.person_id)
                                    ) &&
                                      !addNewOAddExist.personExist.includes(
                                        Number(data.person_id)
                                      )) ||
                                    deleted.personDelete.includes(
                                      Number(data.person_id)
                                    )
                                )
                                .map((data) => (
                                  <Tr
                                    type="tbody"
                                    key={data.person_id}
                                    id={data.person_id.toString()}
                                  >
                                    <Td>
                                      <Input
                                        type="checkbox"
                                        disabled={
                                          (menu == "vehicle" ||
                                            menu == "user-account") &&
                                          limitCHecked == 1 &&
                                          limitCheckedId !==
                                            Number(data.person_id)
                                        }
                                        handleCheckedBg={handleCheckedBg}
                                        handleLimitChecked={handleLimitChecked}
                                        checked={checkedBg.includes(
                                          Number(data.person_id)
                                        )}
                                      />
                                    </Td>
                                    <Td>{data.fullname}</Td>
                                    <Td>
                                      <Tag title={data.role} />
                                    </Td>
                                    <Td>{data.mobile}</Td>
                                    <Td>{data.email}</Td>
                                  </Tr>
                                ))}
                            </Tbody>
                          </Fragment>
                        ) : "address" in popUpData.response &&
                          popUpData.response.address &&
                          popUpData.response.address.length > 0 ? (
                          <Fragment>
                            <Thead>
                              <Tr type="thead">
                                <Th
                                  type="address"
                                  noOption
                                  onChange={handleCheckAll}
                                />
                              </Tr>
                            </Thead>
                            <Tbody refObject={tbody}>
                              {popUpData.response.address
                                .filter(
                                  (data) =>
                                    (!memo.address_id.includes(
                                      Number(data.address_id)
                                    ) &&
                                      !addNewOAddExist.addressExist.includes(
                                        Number(data.address_id)
                                      )) ||
                                    deleted.addressDelete.includes(
                                      Number(data.address_id)
                                    )
                                )
                                .map((data) => (
                                  <Tr
                                    type="tbody"
                                    id={data.address_id.toString()}
                                    key={data.address_id}
                                  >
                                    <Td>
                                      <Input
                                        type="checkbox"
                                        handleCheckedBg={handleCheckedBg}
                                        checked={checkedBg.includes(
                                          Number(data.address_id)
                                        )}
                                      />
                                    </Td>
                                    <Td>{data.location}</Td>
                                    <Td>
                                      <Tag title={data.address_type} />
                                    </Td>
                                  </Tr>
                                ))}
                            </Tbody>
                          </Fragment>
                        ) : "vehicle" in popUpData.response &&
                          popUpData.response.vehicle &&
                          popUpData.response.vehicle.length > 0 ? (
                          <Fragment>
                            <Thead>
                              <Tr type="thead">
                                <Th
                                  type="vehicle"
                                  noOption
                                  onChange={handleCheckAll}
                                />
                              </Tr>
                            </Thead>
                            <Tbody refObject={tbody}>
                              {popUpData.response.vehicle
                                .filter(
                                  (data) =>
                                    (!memo.vehicle_id.includes(
                                      Number(data.vehicle_id)
                                    ) &&
                                      !addNewOAddExist.vehicleExist.includes(
                                        Number(data.vehicle_id)
                                      )) ||
                                    deleted.vehicleDelete.includes(
                                      Number(data.vehicle_id)
                                    )
                                )
                                .map((data) => (
                                  <Tr
                                    type="tbody"
                                    key={data.vehicle_id}
                                    id={data.vehicle_id.toString()}
                                  >
                                    <Td>
                                      <Input
                                        type="checkbox"
                                        handleCheckedBg={handleCheckedBg}
                                        checked={checkedBg.includes(
                                          Number(data.vehicle_id)
                                        )}
                                      />
                                    </Td>
                                    <Td>{data.license_plate}</Td>
                                    <Td>{data.frame_no}</Td>
                                    <Td>{data.vehicle_type}</Td>
                                    <Td>{data.model_type}</Td>
                                  </Tr>
                                ))}
                            </Tbody>
                          </Fragment>
                        ) : "device" in popUpData.response &&
                          popUpData.response.device &&
                          popUpData.response.device.length > 0 ? (
                          <Fragment>
                            <Thead>
                              <Tr type="thead">
                                <Th type="device" noOption />
                              </Tr>
                            </Thead>
                            <Tbody refObject={tbody}>
                              {popUpData.response.device
                                .filter(
                                  (data) =>
                                    (!memo.device_id.includes(
                                      Number(data.device_id)
                                    ) &&
                                      !addNewOAddExist.deviceExist.includes(
                                        Number(data.device_id)
                                      )) ||
                                    deleted.deviceDelete.includes(
                                      Number(data.device_id)
                                    )
                                )
                                .map((data) => (
                                  <Tr
                                    type="tbody"
                                    key={data.device_id}
                                    id={data.device_id.toString()}
                                  >
                                    <Td>
                                      <Input
                                        type="checkbox"
                                        handleCheckedBg={handleCheckedBg}
                                        checked={checkedBg.includes(
                                          Number(data.device_id)
                                        )}
                                        disabled={
                                          limitCHecked == 1 &&
                                          limitCheckedId !==
                                            Number(data.device_id)
                                        }
                                        handleLimitChecked={handleLimitChecked}
                                      />
                                    </Td>
                                    <Td>{data.device_id}</Td>
                                    <Td>{data.veh_id}</Td>
                                    <Td>{data.serial_id}</Td>
                                    <Td>{data.box_type}</Td>
                                    <Td>{data.sim_type}</Td>
                                  </Tr>
                                ))}
                            </Tbody>
                          </Fragment>
                        ) : (
                          <></>
                        )}
                      </Table>
                    ) : (
                      <Fragment>
                        <Tree
                          fleetData={popUpData.response.fleets}
                          setSelectedFleets={setSelectedFleets}
                        />
                      </Fragment>
                    )}
                  </>
                ) : (
                  <></>
                )}
              </div>
            ) : (
              <Skeleton
                variant="rectangular"
                sx={{ width: "100%", height: "100%", gridColumn: "span 2" }}
              />
            )}

            <ButtonRightFrame>
              <Button name="ยืนยัน" onClick={handleSelected} />
              <Button name="ยกเลิก" onClick={defaultState} />
            </ButtonRightFrame>
          </div>
        </Fragment>
      ) : (
        <Fragment></Fragment>
      )}
    </>
  );
}
