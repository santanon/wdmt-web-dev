import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ToggleProps } from "interfaces/setting_type/componentType";
import { RootState } from "store/store";

const initialState: ToggleProps = {
  active: false,
  name: "",
  title: "",
  id: 0,
  type: "",
};

const togglePropsPopUpSlice = createSlice({
  name: "togglePropsPopUp",
  initialState,
  reducers: {
    setTogglePropsState(state, action: PayloadAction<ToggleProps>) {
      state.active = action.payload.active;
      state.name = action.payload.name;
      state.title = action.payload.title;
      state.id = action.payload.id;
      state.type = action.payload.type;
    },
    setTogglePropsDefault() {
      return initialState;
    },
  },
});

export const { setTogglePropsState, setTogglePropsDefault } =
  togglePropsPopUpSlice.actions;

export const togglePropsPopUpState = (state: RootState) =>
  state.togglePropsPopUp;

export default togglePropsPopUpSlice.reducer;
