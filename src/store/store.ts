import { configureStore } from "@reduxjs/toolkit";
import { useDispatch } from "react-redux";

import loginReducer from "./slices/loginSlice";
import actionBySlice from "./setting_slice/actionBySlice";
import popUpAddExistSlice from "./setting_slice/popUpAddExistSlice";
import displaySlice from "./setting_slice/displaySlice";
import addNewOAddExistSlice from "./setting_slice/addNewOAddExistSlice";
import addOEditCustomerSlice from "./setting_slice/addOEdit/addOEditCustomerSlice";
import memoSlice from "./setting_slice/memoSlice";
import addOEditPersonSlice from "./setting_slice/addOEdit/addOEditPersonSlice";
import addOEditAddressSlice from "./setting_slice/addOEdit/addOEditAddressSlice";
import addOEditContactSlice from "./setting_slice/addOEdit/addOEditContactSlice";
import addOEditFleetSlice from "./setting_slice/addOEdit/addOEditFleetSlice";
import addOEditDeviceSerialSlice from "./setting_slice/addOEdit/addOEditDeviceSerialSlice";
import addOEditDeviceSlice from "./setting_slice/addOEdit/addOEditDeviceSlice";
import deleteSlice from "./setting_slice/deleteSlice";
import addOEditVehicleState from "./setting_slice/addOEdit/addOEditVehicleSlice";
import addOEditDocumentSlice from "./setting_slice/addOEdit/addOEditDocumentSlice";
import addOEditCardSlice from "./setting_slice/addOEdit/addOEditCardSlice";
import fileSlice from "./setting_slice/fileSlice";
import errorPopUpSlice from "./setting_slice/errorPopUpSlice";
import togglePropsPopUpSlice from "./setting_slice/togglePropsPopUpSlice";
import addNewOEditMasterCodeSlice from "./setting_slice/addOEdit/addNewOEditMasterCodeSlice";
import addNewOEditVehicleModelSlice from "./setting_slice/addOEdit/addNewOEditVehicleModelSlice";
import toggleNavSlice from "./setting_slice/toggleNavSlice";
import addOEditPackageSlice from "./setting_slice/addOEdit/addOEditPackageSlice";
import addOEditProfileSlice from "./setting_slice/addOEdit/addOEditProfileSlice";
import addOEditUserAccountSlice from "./setting_slice/addOEdit/addOEditUserAccountSlice";
import addOEditNotificationSlice from "./setting_slice/addOEdit/addOEditNotificationSlice";
import columnArrangementSlice from "./setting_slice/columnArrangementSlice";
import { settingApi } from "./setting_slice/settingApiSlice";
import menuReducer from "./slices/menuSlice";

const reducer = {
    menuReducer,
    loginReducer,
    errorPopUp: errorPopUpSlice,
    togglePropsPopUp: togglePropsPopUpSlice,
    popUpAddExist: popUpAddExistSlice,
    actionBy: actionBySlice,
    memo: memoSlice,
    addNewOAddExist: addNewOAddExistSlice,
    delete: deleteSlice,
    files: fileSlice,
    addOEditCustomer: addOEditCustomerSlice,
    addOEditPerson: addOEditPersonSlice,
    addOEditAddress: addOEditAddressSlice,
    addOEditContact: addOEditContactSlice,
    addOEditVehicle: addOEditVehicleState,
    addOEditFleet: addOEditFleetSlice,
    addOEditDevice: addOEditDeviceSlice,
    addOEditDeviceSerial: addOEditDeviceSerialSlice,
    addOEditCard: addOEditCardSlice,
    addOEditDocument: addOEditDocumentSlice,
    display: displaySlice,
    addNewOEditMasterCode: addNewOEditMasterCodeSlice,
    addNewOEditVehicleModel: addNewOEditVehicleModelSlice,
    toggleNav: toggleNavSlice,
    addOEditPackage: addOEditPackageSlice,
    addOEditUserAccount: addOEditUserAccountSlice,
    addOEditProfile: addOEditProfileSlice,
    addOEditNotification: addOEditNotificationSlice,
    columnArrangement: columnArrangementSlice,
    [settingApi.reducerPath]: settingApi.reducer
};

export const store = configureStore({
    reducer,
    devTools: process.env.NODE_ENV === "development",
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false
        }).concat(settingApi.middleware)
});

// export type of root state from reducers
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const useAppDispatch = () => useDispatch<AppDispatch>();
