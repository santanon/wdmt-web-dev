import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "store/store";
import { SendDeviceSerial } from "interfaces/setting_type/deviceSerialType";

const initialState: SendDeviceSerial = {
  deviceSerial: {
    device_serial_id: 0,
    serial_id: "",
    device_type_code_id: null,
    imei_serial: "",
    create_date: "",
    device_type: "",
  },
};

const addOEditDeviceSerialSlice = createSlice({
  name: "addOEditDeviceSerial",
  initialState,
  reducers: {
    setDeviceSerialIdDeviceSerial(
      state,
      action: PayloadAction<number | string>
    ) {
      state.deviceSerial.device_serial_id = action.payload;
    },
    setSerialId(state, action: PayloadAction<string>) {
      state.deviceSerial.serial_id = action.payload;
    },
    setDeviceTypeCodeId(state, action: PayloadAction<number>) {
      state.deviceSerial.device_type_code_id = action.payload
        ? action.payload
        : null;
    },
    setImeiSerial(state, action: PayloadAction<string>) {
      state.deviceSerial.imei_serial = action.payload;
    },
    setDeviceSerialCreateDate(state, action: PayloadAction<string>) {
      state.deviceSerial.create_date =
        action.payload[action.payload.length - 1] == "Z"
          ? action.payload.slice(0, -1)
          : action.payload;
    },
    setDeviceType(state, action: PayloadAction<string>) {
      state.deviceSerial.device_type = action.payload;
    },
    setDefaultDeviceSerial() {
      return initialState;
    },
  },
});

export const {
  setDefaultDeviceSerial,
  setDeviceSerialIdDeviceSerial,
  setDeviceTypeCodeId,
  setImeiSerial,
  setSerialId,
  setDeviceSerialCreateDate,
  setDeviceType,
} = addOEditDeviceSerialSlice.actions;

export const addOEditDeviceSerialState = (state: RootState) =>
  state.addOEditDeviceSerial;

export default addOEditDeviceSerialSlice.reducer;
