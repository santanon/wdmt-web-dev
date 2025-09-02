import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Memo } from "interfaces/setting_type/reduxType";
import { RootState } from "store/store";

const initialState: Memo = {
  customer_id: [],
  person_id: [],
  address_id: [],
  device_id: [],
  fleet_id: [],
  vehicle_id: [],
  parent_fleet_id: 0,
  renter_id: [],
  vehicle_remark_id: [],
};

const memoSlice = createSlice({
  name: "memo",
  initialState,
  reducers: {
    memoRenterId(state, action: PayloadAction<number>) {
      state.renter_id.push(action.payload);
    },
    memoCustomerId(state, action: PayloadAction<number>) {
      state.customer_id.push(action.payload);
    },
    memoPersonId(state, action: PayloadAction<number>) {
      state.person_id.push(action.payload);
    },
    memoAddressId(state, action: PayloadAction<number>) {
      state.address_id.push(action.payload);
    },
    memoDeviceId(state, action: PayloadAction<Memo["device_id"][0]>) {
      state.device_id.push(action.payload);
    },
    memoFleetId(state, action: PayloadAction<number>) {
      state.fleet_id.push(action.payload);
    },
    memoVehicleId(state, action: PayloadAction<number>) {
      state.vehicle_id.push(action.payload);
    },

    memoParentFleetId(state, action: PayloadAction<number>) {
      state.parent_fleet_id = action.payload;
    },

    setDefaultMemo() {
      return initialState;
    },
  },
});

export const {
  memoRenterId,
  memoParentFleetId,
  memoAddressId,
  memoCustomerId,
  memoDeviceId,
  memoFleetId,
  memoPersonId,
  memoVehicleId,
  setDefaultMemo,
} = memoSlice.actions;

export const memoState = (state: RootState) => state.memo;

export default memoSlice.reducer;
