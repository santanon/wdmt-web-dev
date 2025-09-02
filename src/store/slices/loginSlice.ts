/* eslint-disable no-empty-pattern */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { createSlice } from "@reduxjs/toolkit";
import { RootState } from "store/store";

const loginSlice = createSlice({
  name: "counter1",
  initialState: {},
  reducers: {
    // async function
  },
  extraReducers: () => {
    // sync function
  },
});

export const {} = loginSlice.actions;
export const loginSelector = (store: RootState) => store.loginReducer;
export default loginSlice.reducer;
