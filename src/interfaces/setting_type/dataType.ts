import { Address, IndividualAddress } from "./addressType";
import { IndividualVehicleModel, VehicleModel } from "./vehicleModelType";
import { Card, IndividualCard } from "./cardType";
import { Contact, IndividualContact } from "./contactType";
import { Customer, IndividualCustomer, Renter } from "./customerType";
import { DeviceSerial, IndividualDeviceSerial } from "./deviceSerialType";
import { Device, IndividualDevice } from "./deviceType";
import { IndividualDocument, Document } from "./documentType";
import { Fleet, FleetTree, IndividualFleet } from "./fleetType";
import { IndividualMasterCodeData, MasterCodeData } from "./mastercodeType";
import { IndividualPerson, Person } from "./personType";
import { Installation } from "./reduxType";
import { IndividualVehicle, Vehicle } from "./vehicleType";
import { IndividualPackage, Package } from "./packageType";
import { IndividualUserAccount, UserAccount } from "./userAccountType";
import { IndividualProfile, Profile } from "./profileType";
import { IndividualNotification, Notification } from "./notificationType";

export type Data = Customer &
  Person &
  Address &
  Contact &
  Vehicle &
  Fleet &
  Device &
  DeviceSerial &
  Card &
  Document &
  Installation &
  MasterCodeData &
  VehicleModel &
  Package &
  UserAccount &
  Profile &
  FleetTree &
  Renter;

export type NewDataT = Customer["response"]["customer"] &
  Person["response"]["person"] &
  Address["response"]["address"] &
  Contact["response"]["contact"] &
  Vehicle["response"]["vehicle"] &
  Fleet["response"]["fleet"] &
  Device["response"]["device"] &
  DeviceSerial["response"]["deviceSerial"] &
  Card["response"]["card"] &
  Document["response"]["document"] &
  Installation["response"]["installation"] &
  MasterCodeData["response"]["masterCode"] &
  VehicleModel["response"]["vehicleModel"] &
  Package["response"]["package"] &
  UserAccount["response"]["userAccount"] &
  Profile["response"]["profile"] &
  Renter["response"]["customer_lessee"] &
  Notification["response"]["notification"];

export type OneOfTheData =
  | Customer["response"]["customer"]
  | Person["response"]["person"]
  | Address["response"]["address"]
  | Contact["response"]["contact"]
  | Vehicle["response"]["vehicle"]
  | Fleet["response"]["fleet"]
  | Device["response"]["device"]
  | DeviceSerial["response"]["deviceSerial"]
  | Card["response"]["card"]
  | Document["response"]["document"]
  | Installation["response"]["installation"]
  | MasterCodeData["response"]["masterCode"]
  | VehicleModel["response"]["vehicleModel"]
  | Package["response"]["package"]
  | UserAccount["response"]["userAccount"]
  | Profile["response"]["profile"]
  | Renter["response"]["customer_lessee"];

export type IndividualData = IndividualCustomer &
  IndividualPerson &
  IndividualAddress &
  IndividualContact &
  IndividualVehicle &
  IndividualFleet &
  IndividualDevice &
  IndividualDeviceSerial &
  IndividualCard &
  IndividualDocument &
  IndividualVehicleModel &
  IndividualMasterCodeData &
  IndividualPackage &
  IndividualUserAccount &
  IndividualProfile &
  IndividualNotification &
  Data;

export interface HeadColumn {
  columnId: keyof NewDataT[0];
  columnName: string;
  columnSize: "small" | "medium" | "large";
}
