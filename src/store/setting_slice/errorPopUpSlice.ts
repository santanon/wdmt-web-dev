import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "store/store";
import { ErrorPopUpType } from "interfaces/setting_type/componentType";

const initialState: ErrorPopUpType = {
  active: false,
  message: "",
};

const errorPopUpSlice = createSlice({
  name: "errorPopUp",
  initialState,
  reducers: {
    setErrorPopUpState(state, action: PayloadAction<ErrorPopUpType>) {
      state.active = action.payload.active;
      state.message = action.payload.message;
    },
    setDefaultErrorPopUp() {
      return initialState;
    },
  },
});

export const { setErrorPopUpState, setDefaultErrorPopUp } =
  errorPopUpSlice.actions;

export const errorPopUpState = (state: RootState) => state.errorPopUp;

export default errorPopUpSlice.reducer;
