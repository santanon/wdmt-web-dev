import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "store/store";
import { SendCustomer } from "interfaces/setting_type/customerType";

const initialState: SendCustomer = {
    customer: {
        customer_id: 0,
        customer_name: "",
        customer_type_code_id: null,
        sales_type_code_id: null,
        email: "",
        mobile: "",
        customer_type: "",
        sales_type: "",
        tin: "",
        erp_code: ""
    }
};

const addOEditCustomerSlice = createSlice({
    name: "addOEditCustomer",
    initialState,
    reducers: {
        setCustomerErpCode: (state, action: PayloadAction<string>) => {
            state.customer.erp_code = action.payload;
        },
        setCustomerTin: (state, action: PayloadAction<string>) => {
            state.customer.tin = action.payload;
        },
        setCustomerId: (state, action: PayloadAction<number>) => {
            state.customer.customer_id = action.payload;
        },

        setCustomerName: (state, action: PayloadAction<string>) => {
            state.customer.customer_name = action.payload;
        },

        setCustomerTypeCodeId: (state, action: PayloadAction<number>) => {
            state.customer.customer_type_code_id = action.payload
                ? action.payload
                : null;
        },

        setSalesTypeCodeId: (state, action: PayloadAction<number>) => {
            state.customer.sales_type_code_id = action.payload
                ? action.payload
                : null;
        },

        setCustomerMobile(state, action: PayloadAction<string>) {
            state.customer.mobile = action.payload;
        },

        setCustomerEmail(state, action: PayloadAction<string>) {
            state.customer.email = action.payload;
        },
        setCustomerType(state, action: PayloadAction<string>) {
            state.customer.customer_type = action.payload;
        },
        setSalesType(state, action: PayloadAction<string>) {
            state.customer.sales_type = action.payload;
        },
        setDefaultCustomer: () => {
            return initialState;
        }
    }
});

export const {
    setCustomerId,
    setCustomerName,
    setCustomerTypeCodeId,
    setSalesTypeCodeId,
    setDefaultCustomer,
    setCustomerEmail,
    setCustomerMobile,
    setCustomerType,
    setSalesType,
    setCustomerTin,
    setCustomerErpCode
} = addOEditCustomerSlice.actions;

export const addOEditCustomerState = (state: RootState) =>
    state.addOEditCustomer;

export default addOEditCustomerSlice.reducer;
