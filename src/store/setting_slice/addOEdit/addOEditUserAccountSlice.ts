import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  IndividualUserAccount,
  SendUserAccount,
} from "interfaces/setting_type/userAccountType";
import { RootState } from "store/store";

const initialState: SendUserAccount = {
  userAccount: {
    user_id: 0,
    password: "",
    password2: "",
    profile_id: 0,
    username: "",
    profile_name: "",
    email: "",
    name: "",
    user_type: "",
    user_type_code_id: null,
    eta_code_id: null,
    eta_type: "",
  },
};

const addOEditUserAccountSlice = createSlice({
  name: "addOEditUserAccount",
  initialState,
  reducers: {
    setEtaCodeId(state, action: PayloadAction<number>) {
      state.userAccount.eta_code_id = action.payload;
    },
    setEtaType(state, action: PayloadAction<string>) {
      state.userAccount.eta_type = action.payload;
    },
    setUserAccount(
      state,
      action: PayloadAction<IndividualUserAccount["response"]["userAccount"]>
    ) {
      return {
        ...state,
        userAccount: { ...state.userAccount, ...action.payload },
      };
    },
    setUserTypeCodeId(state, action: PayloadAction<number>) {
      state.userAccount.user_type_code_id = action.payload;
    },
    setUserType(state, action: PayloadAction<string>) {
      state.userAccount.user_type = action.payload;
    },
    setUserAccountEmail(state, action: PayloadAction<string>) {
      state.userAccount.email = action.payload;
    },
    setUserId(state, action: PayloadAction<number>) {
      state.userAccount.user_id = action.payload;
    },
    setUserPassword(state, action: PayloadAction<string>) {
      state.userAccount.password = action.payload;
    },
    setUserPassword2(state, action: PayloadAction<string>) {
      state.userAccount.password2 = action.payload;
    },
    setUserProfileId(state, action: PayloadAction<number>) {
      state.userAccount.profile_id = action.payload;
    },
    setUserUsername(state, action: PayloadAction<string>) {
      state.userAccount.username = action.payload;
    },
    setUserProfile(state, action: PayloadAction<string>) {
      state.userAccount.profile_name = action.payload;
    },
    setUserFullName(state, action: PayloadAction<string>) {
      state.userAccount.name = action.payload;
    },
    setDefaultUserAccount() {
      return initialState;
    },
  },
});

export const {
  setUserId,
  setUserPassword,
  setUserPassword2,
  setUserProfileId,
  setUserAccountEmail,
  setUserType,
  setUserTypeCodeId,
  setUserUsername,
  setUserProfile,
  setUserFullName,
  setDefaultUserAccount,
  setUserAccount,
  setEtaCodeId,
  setEtaType,
} = addOEditUserAccountSlice.actions;

export const addOEditUserAccountState = (state: RootState) =>
  state.addOEditUserAccount;

export default addOEditUserAccountSlice.reducer;
