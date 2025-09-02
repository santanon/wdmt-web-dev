import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { SendMasterCode } from "interfaces/setting_type/mastercodeType";
import { RootState } from "store/store";

const initialState: SendMasterCode = {
  masterCode: {
    code_id: 0,
    category: "",
    class: "",
    value: "",
  },
};

const addNewOEditMasterCodeSlice = createSlice({
  name: "addNewOEditMasterCode",
  initialState,
  reducers: {
    setMasterCodeId(state, action: PayloadAction<number>) {
      state.masterCode.code_id = action.payload;
    },
    setCategory(state, action: PayloadAction<string>) {
      state.masterCode.category = action.payload;
    },
    setClass(state, action: PayloadAction<string>) {
      state.masterCode.class = action.payload;
    },
    setMasterCodeValue(state, action: PayloadAction<string>) {
      state.masterCode.value = action.payload;
    },
    setDefaultMasterCode() {
      return initialState;
    },
  },
});

export const {
  setCategory,
  setClass,
  setMasterCodeValue,
  setMasterCodeId,
  setDefaultMasterCode,
} = addNewOEditMasterCodeSlice.actions;

export const addNewOEditMasterCodeState = (state: RootState) =>
  state.addNewOEditMasterCode;

export default addNewOEditMasterCodeSlice.reducer;
