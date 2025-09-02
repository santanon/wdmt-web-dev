import { createSlice } from "@reduxjs/toolkit";
import { AddExistPopUp } from "interfaces/setting_type/reduxType";
import { RootState } from "store/store";

const initialState: AddExistPopUp = {
  backdrop: false,
  type: "",
};

const popUpAddExistSlice = createSlice({
  name: "popUpAddExist",
  initialState,
  reducers: {
    setPopUpAddExistCustomer(state) {
      state.backdrop = true;
      state.type = "customer";
    },

    setPopUpAddExistCustomerRent(state) {
      state.backdrop = true;
      state.type = "customer_lessee";
    },

    setPopUpAddExistPerson(state) {
      state.backdrop = true;
      state.type = "person";
    },

    setPopUpAddExistContact(state) {
      state.backdrop = true;
      state.type = "contact";
    },

    setPopUpAddExistAddress(state) {
      state.backdrop = true;
      state.type = "address";
    },

    setPopUpAddExistFleet(state) {
      state.backdrop = true;
      state.type = "fleet";
    },

    setPopUpAddExistVehicle(state) {
      state.backdrop = true;
      state.type = "vehicle";
    },
    setPopUpAddExistDevice(state) {
      state.backdrop = true;
      state.type = "device";
    },

    setPopUpAddExistDefault() {
      return initialState;
    },
  },
});

export const {
  setPopUpAddExistAddress,
  setPopUpAddExistContact,
  setPopUpAddExistPerson,
  setPopUpAddExistDefault,
  setPopUpAddExistCustomer,
  setPopUpAddExistFleet,
  setPopUpAddExistVehicle,
  setPopUpAddExistDevice,
  setPopUpAddExistCustomerRent,
} = popUpAddExistSlice.actions;

export const popUpAddExistState = (state: RootState) => state.popUpAddExist;

export default popUpAddExistSlice.reducer;
