import { Address, SendAddress } from "./addressType";
import { Contact, SendContact, SendContactNew } from "./contactType";
import { Customer, Renter, SendCustomer, SendRenter } from "./customerType";
import { DeviceSerial } from "./deviceSerialType";
import { Device, SendDevice } from "./deviceType";
import { Fleet, SendFleet } from "./fleetType";
import { Person, SendPerson } from "./personType";
import { SendVehicle, Vehicle, VehicleRemark } from "./vehicleType";
import { Document } from "./documentType";
import { Card, SendCard } from "./cardType";
import { ApiStatus } from "./apiStatus";

export interface ActionBy {
  action_by: number;
}

export interface FileForm {
  form: FormData;
  fileTypes: number[];
}

export interface Installation extends ApiStatus {
  response: {
    installation: {
      RowNum: number;
      package_history_id: number;
      device_id: number;
      veh_id: number;
      license_plate: string;
      frame_no: string;
      install_date: string;
      uninstall_date: string;
      description: string;
    }[];
  };
}

export type DisplayData = Customer["response"] &
  Person["response"] &
  Address["response"] &
  Contact["response"] &
  Vehicle["response"] &
  Fleet["response"] &
  Device["response"] &
  DeviceSerial["response"] &
  Document["response"] &
  Card["response"] &
  Installation["response"] &
  Renter["response"] &
  VehicleRemark["response"]

export interface AddNewOAddExist {
  customerNew: SendCustomer[];
  customerExist: number[];
  addressNew: SendAddress["address"][];
  addressExist: number[];
  contactNew: SendContact["contact"][];
  contactExist: number[];
  personNew: (SendPerson & SendContactNew)[];
  personExist: number[];
  vehicleNew: SendVehicle[];
  vehicleExist: number[];
  fleetNew: SendFleet["fleet"][];
  fleetExist: number[];
  documentCodeNew: number[];
  cardNew: SendCard["card"][];
  deviceNew: SendDevice[];
  deviceExist: number[];
  deviceSwap: { new_device_id: number; old_device_id: number }[];
  customerRentNew: (SendRenter & SendContactNew)[];
  customerRentExist: number[];
  vehicleRemarkNew: SendVehicle["vehicleRemark"],
}

export interface Delete {
  customerDelete: number[];
  personDelete: number[];
  addressDelete: number[];
  contactDelete: number[];
  vehicleDelete: number[];
  fleetDelete: number[];
  documentDelete: number[];
  cardDelete: number[];
  deviceDelete: number[];
  customerRentDelete: number[];
  vehicleRemarkDelete: number[];
}

export interface Memo {
  customer_id: number[];
  person_id: number[];
  address_id: number[];
  fleet_id: number[];
  vehicle_id: number[];
  device_id: number[];
  parent_fleet_id: number;
  renter_id: number[];
  vehicle_remark_id: number[];
}

export interface AddExistPopUp {
  backdrop: boolean;
  type:
    | "person"
    | "vehicle"
    | "fleet"
    | "contact"
    | "address"
    | "customer"
    | "contact"
    | "device"
    | "customer_lessee"
    | "";
}

export interface ColumnArrangement {
  column: string;
  sort: "asc" | "desc" | "";
  filter: string;
}
