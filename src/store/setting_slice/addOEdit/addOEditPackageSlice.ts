import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { SendPackage } from "interfaces/setting_type/packageType";
import { RootState } from "store/store";

const initialState: SendPackage = {
  package: {
    package_id: 0,
    package_end_date: "",
    package_name_code_id: null,
    package_price: 0,
    package_start_date: "",
    package_type_code_id: null,
    package_cancel_date: "",
    package_name: "",
    package_type: "",
  },
  vehicleCurrent: [],
  deviceCurrent: [],
};

const addOEditPackageSlice = createSlice({
  name: "addOEditPackage",
  initialState,
  reducers: {
    setPackageId(state, action: PayloadAction<number>) {
      state.package.package_id = action.payload;
    },
    setPackageEndDate(state, action: PayloadAction<string>) {
      state.package.package_end_date =
        action.payload[action.payload.length - 1] == "Z"
          ? action.payload.slice(0, -1)
          : action.payload;
    },
    setPackageNameCodeId(state, action: PayloadAction<number>) {
      state.package.package_name_code_id = action.payload
        ? action.payload
        : null;
    },
    setPackagePrice(state, action: PayloadAction<number>) {
      state.package.package_price = action.payload;
    },
    setPackageStartDate(state, action: PayloadAction<string>) {
      state.package.package_start_date =
        action.payload[action.payload.length - 1] == "Z"
          ? action.payload.slice(0, -1)
          : action.payload;
    },
    setPackageTypeCodeId(state, action: PayloadAction<number>) {
      state.package.package_type_code_id = action.payload
        ? action.payload
        : null;
    },
    setPackageCancelDate(state, action: PayloadAction<string>) {
      state.package.package_cancel_date =
        action.payload[action.payload.length - 1] == "Z"
          ? action.payload.slice(0, -1)
          : action.payload;
    },
    setPackageName(state, action: PayloadAction<string>) {
      state.package.package_name = action.payload;
    },
    setPackageType(state, action: PayloadAction<string>) {
      state.package.package_type = action.payload;
    },
    setDeviceCurrent(state, action: PayloadAction<number>) {
      state.deviceCurrent.push(action.payload);
    },
    removeDeviceCurrent(state, action: PayloadAction<number>) {
      state.deviceCurrent = state.deviceCurrent.filter(
        (id) => id !== action.payload
      );
    },
    setVehicleCurrent(state, action: PayloadAction<number>) {
      state.vehicleCurrent.push(action.payload);
    },
    removeVehicleCurrent(state, action: PayloadAction<number>) {
      state.vehicleCurrent = state.vehicleCurrent.filter(
        (id) => id !== action.payload
      );
    },
  },
});

export const {
  removeDeviceCurrent,
  removeVehicleCurrent,
  setDeviceCurrent,
  setPackageEndDate,
  setPackageId,
  setPackageNameCodeId,
  setPackagePrice,
  setPackageStartDate,
  setPackageTypeCodeId,
  setVehicleCurrent,
  setPackageCancelDate,
  setPackageName,
  setPackageType,
} = addOEditPackageSlice.actions;

export const addOEditPackageState = (state: RootState) => state.addOEditPackage;

export default addOEditPackageSlice.reducer;
