import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "store/store";
import { SendFleet } from "interfaces/setting_type/fleetType";

const initialState: SendFleet = {
  fleet: {
    fleet_id: 0,
    fleet_name: "",
    parent_fleet_id: null,
    parent_fleet_name: "",
  },
};

const addOEditFleetSlice = createSlice({
  name: "addOEditFleet",
  initialState,
  reducers: {
    setFleetId(state, actions: PayloadAction<number>) {
      state.fleet.fleet_id = actions.payload;
    },
    setFleetName(state, actions: PayloadAction<string>) {
      state.fleet.fleet_name = actions.payload;
    },
    setParentFleetId(state, actions: PayloadAction<number | null>) {
      state.fleet.parent_fleet_id = actions.payload ? actions.payload : null;
    },
    setParentFleetName(state, action: PayloadAction<string>) {
      state.fleet.parent_fleet_name = action.payload;
    },
    setDefaultFleet() {
      return initialState;
    },
  },
});

export const {
  setFleetId,
  setFleetName,
  setParentFleetId,
  setDefaultFleet,
  setParentFleetName,
} = addOEditFleetSlice.actions;

export const addOEditFleetState = (state: RootState) => state.addOEditFleet;

export default addOEditFleetSlice.reducer;
