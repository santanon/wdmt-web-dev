import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { DisplayData, Installation } from "interfaces/setting_type/reduxType";
import { Person } from "interfaces/setting_type/personType";
import { Contact } from "interfaces/setting_type/contactType";
import { Address } from "interfaces/setting_type/addressType";
import { Customer, Renter } from "interfaces/setting_type/customerType";
import { Fleet } from "interfaces/setting_type/fleetType";
import { Vehicle, VehicleRemark } from "interfaces/setting_type/vehicleType";
import { Device } from "interfaces/setting_type/deviceType";
import { Card } from "interfaces/setting_type/cardType";
import { RootState } from "store/store";
import { Document } from "interfaces/setting_type/documentType";

const initialState: DisplayData = {
  customer: [],
  person: [],
  contact: [],
  address: [],
  vehicle: [],
  fleet: [],
  device: [],
  deviceSerial: [],
  card: [],
  document: [],
  installation: [],
  count_data: 0,
  customer_lessee: [],
  vehicle_remark: [],
};

const displaySlice = createSlice({
  name: "display",
  initialState,
  reducers: {
    setDefaultDisplayRenter(state) {
      state.customer_lessee = initialState.customer_lessee;
    },
    setDisplayRenterInteract(
      state,
      action: PayloadAction<Renter["response"]["customer_lessee"][0]>
    ) {
      state.customer_lessee.push(action.payload);
    },
    setDisplayRenterFetch(
      state,
      action: PayloadAction<Renter["response"]["customer_lessee"]>
    ) {
      state.customer_lessee = action.payload;
    },
    setDisplayRenterDelete(state, action: PayloadAction<number | string>) {
      state.customer_lessee = state.customer_lessee.filter(
        (c) => c.customer_id !== action.payload
      );
    },
    setDefaultDisplayCustomer(state) {
      state.customer = initialState.customer;
    },
    setDisplayPersonFetch: (
      state,
      action: PayloadAction<Person["response"]["person"]>
    ) => {
      state.person = action.payload;
    },

    setDisplayPersonInteract(
      state,
      action: PayloadAction<Person["response"]["person"][0]>
    ) {
      state.person.push(action.payload);
    },

    setDisplayPersonDelete(state, action: PayloadAction<number | string>) {
      console.log(action.payload);
      state.person = state.person.filter(
        (data) => data.person_id !== action.payload
      );
    },

    setDisplayContactFetch(
      state,
      action: PayloadAction<Contact["response"]["contact"]>
    ) {
      state.contact = action.payload;
    },

    setDisplayContactInteract(
      state,
      action: PayloadAction<Contact["response"]["contact"][0]>
    ) {
      state.contact.push(action.payload);
    },

    setDisplayContactDelete(state, action: PayloadAction<number | string>) {
      state.contact = state.contact.filter(
        (data) => data.contact_id !== action.payload
      );
    },

    setDisplayAddressFetch(
      state,
      action: PayloadAction<Address["response"]["address"]>
    ) {
      state.address = action.payload;
    },

    setDisplayAddressInteract(
      state,
      action: PayloadAction<Address["response"]["address"][0]>
    ) {
      state.address.push(action.payload);
    },

    setDisplayAddressDelete(state, action: PayloadAction<number | string>) {
      state.address = state.address.filter(
        (data) => data.address_id !== action.payload
      );
    },

    setDisplayCustomerFetch(
      state,
      action: PayloadAction<Customer["response"]["customer"]>
    ) {
      state.customer = action.payload;
    },

    setDisplayCustomerInteract(
      state,
      action: PayloadAction<Customer["response"]["customer"][0]>
    ) {
      state.customer.push(action.payload);
    },

    setDisplayCustomerDelete(state, action: PayloadAction<number | string>) {
      state.customer = state.customer.filter(
        (data) => data.customer_id !== action.payload
      );
    },

    setDisplayFleetFetch(
      state,
      action: PayloadAction<Fleet["response"]["fleet"]>
    ) {
      state.fleet = action.payload;
    },

    setDisplayFleetInteract(
      state,
      action: PayloadAction<Fleet["response"]["fleet"][0]>
    ) {
      state.fleet.push(action.payload);
    },

    setDisplayFleetDelete(state, action: PayloadAction<number | string>) {
      state.fleet = state.fleet.filter(
        (data) => data.fleet_id !== action.payload
      );
    },
    setDisplayVehicleDefault(state) {
      state.vehicle = [];
    },
    setDisplayVehicleFetch(
      state,
      action: PayloadAction<Vehicle["response"]["vehicle"]>
    ) {
      state.vehicle = action.payload;
    },

    setDisplayVehicleInteract(
      state,
      action: PayloadAction<Vehicle["response"]["vehicle"][0]>
    ) {
      state.vehicle.push(action.payload);
    },

    setDisplayVehicleDelete(state, action: PayloadAction<number | string>) {
      state.vehicle = state.vehicle.filter(
        (data) => data.vehicle_id !== action.payload
      );
    },

    setDisplayDeviceFetch(
      state,
      action: PayloadAction<Device["response"]["device"]>
    ) {
      state.device = action.payload;
    },

    setDisplayDeviceInteract(
      state,
      action: PayloadAction<Device["response"]["device"][0]>
    ) {
      state.device.push(action.payload);
    },

    setDisplayDeviceDelete(state, action: PayloadAction<number | string>) {
      state.device = state.device.filter(
        (data) => data.device_id !== action.payload
      );
    },

    setDisplayCardFetch(
      state,
      action: PayloadAction<Card["response"]["card"]>
    ) {
      state.card = action.payload;
    },
    setDisplayCardInteract(
      state,
      action: PayloadAction<Card["response"]["card"][0]>
    ) {
      state.card.push(action.payload);
    },
    setDisplayCardDelete(state, action: PayloadAction<number | string>) {
      state.card = state.card.filter((data) => data.card_id !== action.payload);
    },
    setDisplayDocumentFetch(
      state,
      action: PayloadAction<Document["response"]["document"]>
    ) {
      state.document = action.payload;
    },
    setDisplayDocumentIntereact(
      state,
      action: PayloadAction<Document["response"]["document"][0]>
    ) {
      state.document.push(action.payload);
    },
    setDisplayDocumentDelete(state, action: PayloadAction<number | string>) {
      state.document = state.document.filter(
        (data) => data.document_id !== action.payload
      );
    },
    setDisplayInstallationFetch(
      state,
      action: PayloadAction<Installation["response"]["installation"]>
    ) {
      state.installation = action.payload;
    },

    setDisplayDefaultFetch() {
      return initialState;
    },

    setDisplayVehicleRemarkFetch(
      state,
      action: PayloadAction<VehicleRemark["response"]["vehicle_remark"]>
    ) {
      state.vehicle_remark = action.payload;
    },
    setDisplayVehicleRemarkDelete(state, action: PayloadAction<number | string>) {
      state.vehicle_remark = state.vehicle_remark.filter(
        (data) => data.vehicle_remark_id !== action.payload
      )
    },
    setDisplayVehicleRemarkInteract(state, action: PayloadAction<any>) {
      state.vehicle_remark.push(action.payload);
    },
  },
});

export const {
  setDisplayVehicleDefault,
  setDefaultDisplayCustomer,
  setDisplayAddressFetch,
  setDisplayContactFetch,
  setDisplayDefaultFetch,
  setDisplayPersonFetch,
  setDisplayAddressDelete,
  setDisplayAddressInteract,
  setDisplayContactDelete,
  setDisplayContactInteract,
  setDisplayCustomerDelete,
  setDisplayCustomerFetch,
  setDisplayCustomerInteract,
  setDisplayDeviceDelete,
  setDisplayDeviceFetch,
  setDisplayDeviceInteract,
  setDisplayFleetDelete,
  setDisplayFleetFetch,
  setDisplayFleetInteract,
  setDisplayPersonDelete,
  setDisplayPersonInteract,
  setDisplayVehicleDelete,
  setDisplayVehicleFetch,
  setDisplayVehicleInteract,
  setDisplayCardDelete,
  setDisplayCardFetch,
  setDisplayCardInteract,
  setDisplayDocumentDelete,
  setDisplayDocumentFetch,
  setDisplayDocumentIntereact,
  setDisplayInstallationFetch,
  setDefaultDisplayRenter,
  setDisplayRenterDelete,
  setDisplayRenterFetch,
  setDisplayRenterInteract,
  setDisplayVehicleRemarkFetch,
  setDisplayVehicleRemarkDelete,
  setDisplayVehicleRemarkInteract,
} = displaySlice.actions;

export const displayState = (state: RootState) => state.display;

export default displaySlice.reducer;
