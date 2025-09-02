import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { AddNewOAddExist } from "interfaces/setting_type/reduxType";
import { SendPerson } from "interfaces/setting_type/personType";
import { SendCustomer, SendRenter } from "interfaces/setting_type/customerType";
import { SendAddress } from "interfaces/setting_type/addressType";
import { SendVehicle, VehicleRemark2 } from "interfaces/setting_type/vehicleType";
import { SendFleet } from "interfaces/setting_type/fleetType";
import {
  SendContact,
  SendContactNew,
} from "interfaces/setting_type/contactType";
import { SendCard } from "interfaces/setting_type/cardType";
import { RootState } from "store/store";
import { SendDevice } from "interfaces/setting_type/deviceType";

const initialState: AddNewOAddExist = {
  customerNew: [],
  customerExist: [],
  addressNew: [],
  addressExist: [],
  contactNew: [],
  contactExist: [],
  personNew: [],
  personExist: [],
  vehicleNew: [],
  vehicleExist: [],
  fleetNew: [],
  fleetExist: [],
  documentCodeNew: [],
  cardNew: [],
  deviceNew: [],
  deviceExist: [],
  deviceSwap: [],
  customerRentExist: [],
  customerRentNew: [],
  vehicleRemarkNew: [],
};

const addNewOAddExistSlice = createSlice({
  name: "addNewOAddExist",
  initialState,
  reducers: {
    //
    setCustomerRentNew(
      state,
      action: PayloadAction<SendRenter & SendContactNew>
    ) {
      state.customerRentNew.push(action.payload);
    },
    removeCustomerRentNew(state, action: PayloadAction<string>) {
      state.customerRentNew = state.customerRentNew.filter(
        (obj) => obj.customer.customer_id !== action.payload
      );
    },
    //
    setCustomerRentExist(state, action: PayloadAction<number>) {
      state.customerRentExist.push(action.payload);
    },
    removeCustomerRentExist(state, action: PayloadAction<number>) {
      state.customerRentExist = state.customerRentExist.filter(
        (id) => id !== action.payload
      );
    },
    //
    setDefaultCustomerExist(state) {
      state.customerExist = initialState.customerExist;
    },
    //
    setCustomerNew(
      state,
      action: PayloadAction<SendCustomer & SendContactNew>
    ) {
      state.customerNew.push(action.payload);
    },
    removeCustomerNew(state, action: PayloadAction<string>) {
      state.customerNew = state.customerNew.filter(
        (data) => data.customer.customer_id !== action.payload
      );
    },
    //
    setCustomerExist(state, action: PayloadAction<number>) {
      state.customerExist.push(action.payload);
    },
    removeCustomerExist(state, action: PayloadAction<number>) {
      state.customerExist = state.customerExist.filter(
        (id) => id !== action.payload
      );
    },
    //
    setPersonNew(state, action: PayloadAction<SendPerson & SendContactNew>) {
      state.personNew.push(action.payload);
    },
    removePersonNew(state, action: PayloadAction<string>) {
      state.personNew = state.personNew.filter(
        (data) => data.person.person_id !== action.payload
      );
    },
    //
    setPersonExist(state, action: PayloadAction<number>) {
      state.personExist.push(action.payload);
    },
    removePersonExist(state, action: PayloadAction<number>) {
      state.personExist = state.personExist.filter(
        (id) => id !== action.payload
      );
    },
    setAddressNew(state, action: PayloadAction<SendAddress["address"]>) {
      state.addressNew.push(action.payload);
    },
    removeAddressNew(state, action: PayloadAction<string>) {
      state.addressNew = state.addressNew.filter(
        (data) => data.address_id !== action.payload
      );
    },
    setAddressExist(state, action: PayloadAction<number>) {
      state.addressExist.push(action.payload);
    },
    removeAddressExist(state, action: PayloadAction<number>) {
      state.addressExist = state.addressExist.filter(
        (id) => id !== action.payload
      );
    },
    setVehicleNew(state, action: PayloadAction<SendVehicle>) {
      state.vehicleNew.push(action.payload);
    },
    setDefaultVehicleExist(state) {
      state.vehicleExist = [];
    },
    removeVehicleNew(state, action: PayloadAction<string>) {
      state.vehicleNew = state.vehicleNew.filter(
        (data) => data.vehicle.vehicle_id !== action.payload
      );
    },
    setVehicleExist(state, action: PayloadAction<number>) {
      state.vehicleExist.push(action.payload);
    },
    removeVehicleExist(state, action: PayloadAction<number>) {
      state.vehicleExist = state.vehicleExist.filter(
        (id) => id !== action.payload
      );
    },
    setFleetNew(state, action: PayloadAction<SendFleet["fleet"]>) {
      state.fleetNew.push(action.payload);
    },
    removeFleetNew(state, action: PayloadAction<string>) {
      state.fleetNew = state.fleetNew.filter(
        (data) => data.fleet_id !== action.payload
      );
    },
    setFleetExist(state, action: PayloadAction<number>) {
      state.fleetExist.push(action.payload);
    },
    removeFleetExist(state, action: PayloadAction<number>) {
      state.fleetExist = state.fleetExist.filter((id) => id !== action.payload);
    },
    setContactNew(state, action: PayloadAction<SendContact["contact"]>) {
      state.contactNew.push(action.payload);
    },
    removeContactNew(state, action: PayloadAction<string>) {
      state.contactNew = state.contactNew.filter(
        (data) => data.contact_id !== action.payload
      );
    },
    setContactExist(state, action: PayloadAction<number>) {
      state.contactExist.push(action.payload);
    },
    removeContactExist(state, action: PayloadAction<number>) {
      state.contactExist = state.contactExist.filter(
        (id) => id !== action.payload
      );
    },
    setDocumentCodeNew(state, action: PayloadAction<number[]>) {
      state.documentCodeNew = action.payload;
    },
    removeDocumentCodeNew(state, action: PayloadAction<number>) {
      state.documentCodeNew = state.documentCodeNew.splice(action.payload, 1);
    },
    setCardNew(state, action: PayloadAction<SendCard["card"]>) {
      state.cardNew.push(action.payload);
    },
    removeCardNew(state, action: PayloadAction<string>) {
      state.cardNew = state.cardNew.filter(
        (data) => data.card_id !== action.payload
      );
    },
    setDeviceNew(state, action: PayloadAction<SendDevice>) {
      state.deviceNew.push(action.payload);
    },
    removeDeviceNew(state, action: PayloadAction<string>) {
      state.deviceNew = state.deviceNew.filter(
        (data) => data.device.device_id !== action.payload
      );
    },
    setDeviceExist(state, action: PayloadAction<number>) {
      state.deviceExist.push(action.payload);
    },
    removeDeviceExist(state, action: PayloadAction<number>) {
      state.deviceExist = state.deviceExist.filter(
        (id) => id !== action.payload
      );
    },
    setDeviceSwap(
      state,
      action: PayloadAction<AddNewOAddExist["deviceSwap"][0]>
    ) {
      state.deviceSwap.push(action.payload);
    },
    setDefaultAddNewOAddExist() {
      return initialState;
    },
    setVehicleRemarkNew(state, action: PayloadAction<VehicleRemark2>) {
      state.vehicleRemarkNew.push(action.payload)
    },
    removeVehicleRemarkNew(state, action: PayloadAction<string>) {
      state.vehicleRemarkNew = state.vehicleRemarkNew.filter(
        (data) => data.vehicle_remark_id !== action.payload
      )
    }
  },
});

export const {
  setDefaultVehicleExist,
  setDefaultCustomerExist,
  setAddressExist,
  setAddressNew,
  setContactNew,
  setCustomerExist,
  setCustomerNew,
  setFleetExist,
  setFleetNew,
  setPersonExist,
  setPersonNew,
  setVehicleExist,
  setVehicleNew,
  removeAddressExist,
  removeAddressNew,
  removeContactNew,
  removeCustomerExist,
  removeCustomerNew,
  removeFleetExist,
  removeFleetNew,
  removePersonExist,
  removePersonNew,
  removeVehicleExist,
  removeVehicleNew,
  removeContactExist,
  setContactExist,
  removeCardNew,
  removeDocumentCodeNew,
  setCardNew,
  setDocumentCodeNew,
  removeDeviceNew,
  setDeviceNew,
  removeDeviceExist,
  setDeviceExist,
  setDefaultAddNewOAddExist,
  setDeviceSwap,
  removeCustomerRentExist,
  removeCustomerRentNew,
  setCustomerRentExist,
  setCustomerRentNew,
  setVehicleRemarkNew,
  removeVehicleRemarkNew,
} = addNewOAddExistSlice.actions;

export const addNewOAddExistState = (state: RootState) => state.addNewOAddExist;

export default addNewOAddExistSlice.reducer;
