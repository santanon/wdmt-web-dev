import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "store/store";
import { SendContact } from "interfaces/setting_type/contactType";

const initialState: SendContact = {
  contact: {
    contact_id: 0,
    contact_code_id: null,
    value: "",
    customer_id: null,
    person_id: null,
    owner_type_code_id: null,
    contact_type: "",
    owner_name: "",
    owner_type: "",
  },
};

const addOEditContactSlice = createSlice({
  name: "addOEditContact",
  initialState,
  reducers: {
    setContactId(state, action: PayloadAction<number | string>) {
      state.contact.contact_id = action.payload;
    },
    setContactCodeId(state, action: PayloadAction<number | null>) {
      state.contact.contact_code_id = action.payload ? action.payload : null;
    },
    setValue(state, action: PayloadAction<string>) {
      state.contact.value = action.payload;
    },
    setContactCustomerId(state, action: PayloadAction<number>) {
      state.contact.customer_id = action.payload ? action.payload : null;
    },
    setContactPersonId(state, action: PayloadAction<number>) {
      state.contact.person_id = action.payload ? action.payload : null;
    },
    setOwnerTypeCodeId(state, action: PayloadAction<number>) {
      state.contact.owner_type_code_id = action.payload ? action.payload : null;
    },
    setContactType(state, action: PayloadAction<string>) {
      state.contact.contact_type = action.payload;
    },
    setOwnerType(state, action: PayloadAction<string>) {
      state.contact.owner_type = action.payload;
    },
    setOwnerName(state, action: PayloadAction<string>) {
      state.contact.owner_name = action.payload;
    },
    setDefaultContact() {
      return initialState;
    },
  },
});

export const {
  setContactCodeId,
  setContactId,
  setValue,
  setDefaultContact,
  setContactCustomerId,
  setContactPersonId,
  setOwnerTypeCodeId,
  setContactType,
  setOwnerName,
  setOwnerType,
} = addOEditContactSlice.actions;

export const addOEditContactState = (state: RootState) => state.addOEditContact;

export default addOEditContactSlice.reducer;
