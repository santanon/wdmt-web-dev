import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "store/store";
import { SendCard } from "interfaces/setting_type/cardType";

const initialState: SendCard = {
  card: {
    card_id: 0,
    card_code_id: null,
    person_id: 0,
    value: "",
    owner_type_code_id: null,
    card_type: "",
    owner_name: "",
    owner_type: "",
  },
};

const addOEditCardSlice = createSlice({
  name: "addOEditCard",
  initialState,
  reducers: {
    setCardId(state, action: PayloadAction<number | string>) {
      state.card.card_id = action.payload;
    },
    setCardCodeId(state, action: PayloadAction<number>) {
      state.card.card_code_id = action.payload ? action.payload : null;
    },
    setCardPersonId(state, action: PayloadAction<number>) {
      state.card.person_id = action.payload;
    },
    setCardValue(state, action: PayloadAction<string>) {
      state.card.value = action.payload;
    },
    setCardOwnerTypeCodeId(state, action: PayloadAction<number>) {
      state.card.owner_type_code_id = action.payload ? action.payload : null;
    },
    setCardOwnerName(state, action: PayloadAction<string>) {
      state.card.owner_name = action.payload;
    },
    setCardOwnerType(state, action: PayloadAction<string>) {
      state.card.owner_type = action.payload;
    },
    setCardType(state, action: PayloadAction<string>) {
      state.card.card_type = action.payload;
    },
    setDefaultCard() {
      return initialState;
    },
  },
});

export const {
  setCardCodeId,
  setCardId,
  setCardPersonId,
  setCardValue,
  setDefaultCard,
  setCardOwnerTypeCodeId,
  setCardOwnerName,
  setCardOwnerType,
  setCardType,
} = addOEditCardSlice.actions;

export const addOEditCardState = (state: RootState) => state.addOEditCard;

export default addOEditCardSlice.reducer;
