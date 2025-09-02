import { createSlice } from "@reduxjs/toolkit";
import { RootState } from "store/store";
import { ActionBy } from "interfaces/setting_type/reduxType";

const initialState: ActionBy = {
  action_by: 1,
};

const actionBySlice = createSlice({
  name: "actionBy",
  initialState,
  reducers: {
    set(state) {
      state.action_by = 0;
    },
  },
});

export const { set } = actionBySlice.actions;

export const actionByState = (state: RootState) => state.actionBy;

export default actionBySlice.reducer;
