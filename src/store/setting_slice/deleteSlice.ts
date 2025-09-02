import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "store/store";
import { Delete } from "interfaces/setting_type/reduxType";

const initialState: Delete = {
  customerDelete: [],
  personDelete: [],
  addressDelete: [],
  vehicleDelete: [],
  fleetDelete: [],
  contactDelete: [],
  documentDelete: [],
  cardDelete: [],
  deviceDelete: [],
  customerRentDelete: [],
  vehicleRemarkDelete: [],
};

const deleteSlice = createSlice({
  name: "delete",
  initialState,
  reducers: {
    setCustomerRentDelete(state, action: PayloadAction<number>) {
      state.customerRentDelete.push(action.payload);
    },
    removeCustomerRentDelete(state, action: PayloadAction<number>) {
      state.customerRentDelete = state.customerRentDelete.filter(
        (id) => id !== action.payload
      );
    },
    //
    setDefaultCustomerDelete(state) {
      state.customerDelete = initialState.customerDelete;
    },
    setCustomerDelete(state, action: PayloadAction<number>) {
      state.customerDelete.push(action.payload);
    },
    removeCustomerDelete(state, action: PayloadAction<number>) {
      state.customerDelete = state.customerDelete.filter(
        (id) => id !== action.payload
      );
    },
    //
    setPersonDelete(state, action: PayloadAction<number>) {
      state.personDelete.push(action.payload);
    },
    removePersonDelete(state, action: PayloadAction<number>) {
      state.personDelete = state.personDelete.filter(
        (id) => id !== action.payload
      );
    },
    //
    setAddressDelete(state, action: PayloadAction<number>) {
      state.addressDelete.push(action.payload);
    },
    removeAddressDelete(state, action: PayloadAction<number>) {
      state.addressDelete = state.addressDelete.filter(
        (id) => id !== action.payload
      );
    },
    setVehicleDelete(state, action: PayloadAction<number>) {
      state.vehicleDelete.push(action.payload);
    },
    removeVehicleDelete(state, action: PayloadAction<number>) {
      state.vehicleDelete = state.vehicleDelete.filter(
        (id) => id !== action.payload
      );
    },
    //
    setVehicleRemarkDelete(state, action: PayloadAction<number>) {
      state.vehicleRemarkDelete.push(action.payload);
    },
    //
    setFleetDelete(state, action: PayloadAction<number>) {
      state.fleetDelete.push(action.payload);
    },
    removeFleetDelete(state, action: PayloadAction<number>) {
      state.fleetDelete = state.fleetDelete.filter(
        (id) => id !== action.payload
      );
    },
    setContactDelete(state, action: PayloadAction<number>) {
      state.contactDelete.push(action.payload);
    },
    removeContactDelete(state, action: PayloadAction<number>) {
      state.contactDelete = state.contactDelete.filter(
        (id) => id !== action.payload
      );
    },
    setCardDelete(state, action: PayloadAction<number>) {
      state.cardDelete.push(action.payload);
    },
    removeCardDelete(state, action: PayloadAction<number>) {
      state.cardDelete = state.cardDelete.filter((id) => id !== action.payload);
    },
    setDeviceDelete(state, action: PayloadAction<number>) {
      state.deviceDelete.push(action.payload);
    },
    removeDeviceDelete(state, action: PayloadAction<number>) {
      state.deviceDelete = state.deviceDelete.filter(
        (id) => id !== action.payload
      );
    },
    setDocumentDelete(state, action: PayloadAction<number>) {
      state.documentDelete.push(action.payload);
    },
    setDefaultDelete() {
      return initialState;
    },
  },
});

export const {
  setAddressDelete,
  setCustomerDelete,
  setFleetDelete,
  setPersonDelete,
  setVehicleDelete,
  setContactDelete,
  removeAddressDelete,
  removeContactDelete,
  removeCustomerDelete,
  removeFleetDelete,
  removePersonDelete,
  removeVehicleDelete,
  removeCardDelete,
  removeDeviceDelete,
  setCardDelete,
  setDeviceDelete,
  setDocumentDelete,
  setDefaultDelete,
  setDefaultCustomerDelete,
  removeCustomerRentDelete,
  setCustomerRentDelete,
  setVehicleRemarkDelete,
} = deleteSlice.actions;

export const deleteState = (state: RootState) => state.delete;

export default deleteSlice.reducer;
