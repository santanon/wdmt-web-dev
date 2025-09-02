import { createSlice } from "@reduxjs/toolkit";
import { RootState } from "store/store";

const initialState: { active: boolean } = {
  active: false,
};

const toggleNavSlice = createSlice({
  name: "toggleNav",
  initialState,
  reducers: {
    setToggleNav(state) {
      state.active = !state.active;
    },
  },
});

export const { setToggleNav } = toggleNavSlice.actions;

export const toggleNavState = (state: RootState) => state.toggleNav;

export default toggleNavSlice.reducer;
