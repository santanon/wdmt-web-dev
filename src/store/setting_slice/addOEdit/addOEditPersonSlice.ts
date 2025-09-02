import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "store/store";
import { SendPerson } from "interfaces/setting_type/personType";

const initialState: SendPerson = {
  person: {
    person_id: 0,
    firstname: "",
    lastname: "",
    nickname: "",
    title_code_id: null,
    description: "",
    roleDelete: [],
    role: [],
    email: "",
    line: "",
    mobile: "",
    title: "",
  },
};

const addOEditPersonSlice = createSlice({
  name: "addOEditPerson",
  initialState,
  reducers: {
    setPersonId(state, action: PayloadAction<number>) {
      state.person.person_id = action.payload;
    },
    setFirstName(state, action: PayloadAction<string>) {
      state.person.firstname = action.payload;
    },
    setLastName(state, action: PayloadAction<string>) {
      state.person.lastname = action.payload;
    },
    setNickName(state, action: PayloadAction<string>) {
      state.person.nickname = action.payload;
    },
    setTitleCodeId(state, action: PayloadAction<number>) {
      state.person.title_code_id = action.payload ? action.payload : null;
    },
    setDescription(state, action: PayloadAction<string>) {
      state.person.description = action.payload;
    },
    setRoleDelete(state, action: PayloadAction<number>) {
      state.person.roleDelete.push(action.payload);
    },
    removeRoleDelete(state, action: PayloadAction<number>) {
      state.person.roleDelete = state.person.roleDelete.filter(
        (id) => id !== action.payload
      );
    },
    setRole(state, action: PayloadAction<number>) {
      state.person.role.push(action.payload);
    },
    removeRole(state, action: PayloadAction<number>) {
      state.person.role = state.person.role.filter(
        (id) => id !== action.payload
      );
    },
    setEmail(state, action: PayloadAction<string>) {
      state.person.email = action.payload;
    },
    setMobile(state, action: PayloadAction<string>) {
      state.person.mobile = action.payload;
    },
    setLine(state, action: PayloadAction<string>) {
      state.person.line = action.payload;
    },
    setTitle(state, action: PayloadAction<string>) {
      state.person.title = action.payload;
    },
    setDefaultPerson() {
      return initialState;
    },
  },
});

export const {
  setDescription,
  setFirstName,
  setLastName,
  setNickName,
  setRole,
  setRoleDelete,
  setTitleCodeId,
  setEmail,
  setLine,
  setMobile,
  setDefaultPerson,
  removeRole,
  removeRoleDelete,
  setPersonId,
  setTitle,
} = addOEditPersonSlice.actions;

export const addOEditPersonState = (state: RootState) => state.addOEditPerson;

export default addOEditPersonSlice.reducer;
