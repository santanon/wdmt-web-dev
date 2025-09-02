import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ColumnArrangement } from "interfaces/setting_type/reduxType";
import { RootState } from "store/store";

const initialState: ColumnArrangement = {
  column: "",
  filter: "",
  sort: "",
};

const columnArrangementSlice = createSlice({
  name: "columnArrangement",
  initialState,
  reducers: {
    setColumn(state, action: PayloadAction<string>) {
      state.column = action.payload;
    },
    setSort(state, action: PayloadAction<ColumnArrangement["sort"]>) {
      state.sort = action.payload;
    },
    setFilter(state, action: PayloadAction<ColumnArrangement["filter"]>) {
      state.filter = action.payload;
    },
  },
});

export const { setColumn, setSort, setFilter } = columnArrangementSlice.actions;

export const columnArrangementState = (state: RootState) =>
  state.columnArrangement;

export default columnArrangementSlice.reducer;
