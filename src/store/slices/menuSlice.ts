/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable no-async-promise-executor */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { RootState } from "../store";

// reducer + action

// create state type
type MenuState = {
    isShowRightMenu: boolean;
    loading: boolean;
    filter: any;
    cnt: number;
    refreshCnt: number;
};

// setup default value
const initialValues: MenuState = {
    isShowRightMenu: false,
    loading: false,
    filter: null,
    cnt: 0,
    refreshCnt: 0
};

const menuSlice = createSlice({
    name: "menu",
    initialState: initialValues,
    reducers: {
        showRightMenu: (state: MenuState, _action: PayloadAction<void>) => {
            state.isShowRightMenu = true;
        },
        hideRightMenu: (state: MenuState, _action: PayloadAction<void>) => {
            state.isShowRightMenu = false;
        },
        setFilterPayload: (state: MenuState, _action: PayloadAction<any>) => {
            console.log(_action.payload);
            state.filter = _action.payload;
            state.cnt = state.cnt + 1;
        },
        setRefreshCount: (state: MenuState, _action: PayloadAction<void>) => {
            state.refreshCnt = state.refreshCnt + 1;
        }
    }
});

export const {
    showRightMenu,
    hideRightMenu,
    setFilterPayload,
    setRefreshCount
} = menuSlice.actions;
export const menuSelector = (store: RootState) => store.menuReducer;
export default menuSlice.reducer;

