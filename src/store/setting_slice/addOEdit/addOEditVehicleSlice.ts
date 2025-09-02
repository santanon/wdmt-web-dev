import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "store/store";
import { SendVehicle } from "interfaces/setting_type/vehicleType";

const initialState: SendVehicle = {
    vehicle: {
        registration_province_code_id: null,
        registration_type_code_id: null,
        vehicle_model_id: null,
        vehicle_id: 0,
        frame_no: "",
        license_plate: "",
        number_of_axles: 0,
        number_of_tires: 0,
        number_of_wheels: 0,
        brand_name: "",
        model_name: "",
        registration_province: "",
        registration_type: "",
        vehicle_name: ""
    },
    vehiclePermit: {
        diw: false,
        dlt: false,
        scgl: false,
        tls: false,
        ol: false
    },
    vehicleRemark: [],
};

const addOEditVehicleSlice = createSlice({
    name: "addOEditVehicle",
    initialState,
    reducers: {
        setVehicleName(state, action: PayloadAction<string>) {
            state.vehicle.vehicle_name = action.payload;
        },
        setOl(state, action: PayloadAction<boolean>) {
            state.vehiclePermit.ol = action.payload;
        },
        setVehicleId(state, actions: PayloadAction<number>) {
            state.vehicle.vehicle_id = actions.payload;
        },
        setFrameNo(state, actions: PayloadAction<string>) {
            state.vehicle.frame_no = actions.payload;
        },
        setLicensePlate(state, actions: PayloadAction<string>) {
            state.vehicle.license_plate = actions.payload;
        },
        setNumberOfAxles(state, actions: PayloadAction<number>) {
            state.vehicle.number_of_axles = actions.payload;
        },
        setNumberOfTires(state, actions: PayloadAction<number>) {
            state.vehicle.number_of_tires = actions.payload;
        },
        setNumberOfWheels(state, actions: PayloadAction<number>) {
            state.vehicle.number_of_wheels = actions.payload;
        },
        setRegistrationProvinceCodeId(
            state,
            actions: PayloadAction<number | null>
        ) {
            state.vehicle.registration_province_code_id = actions.payload
                ? actions.payload
                : null;
        },
        setRegistrationTypeCodeId(
            state,
            actions: PayloadAction<number | null>
        ) {
            state.vehicle.registration_type_code_id = actions.payload
                ? actions.payload
                : null;
        },

        setVehicleModelId(state, actions: PayloadAction<number | null>) {
            state.vehicle.vehicle_model_id = actions.payload
                ? actions.payload
                : null;
        },

        setBrandName(state, action: PayloadAction<string>) {
            state.vehicle.brand_name = action.payload;
            state.vehicle.model_name = "";
            state.vehicle.vehicle_model_id = null;
        },
        setModelName(state, action: PayloadAction<string>) {
            state.vehicle.model_name = action.payload;
        },
        setDIW(state, action: PayloadAction<boolean>) {
            state.vehiclePermit.diw = action.payload;
        },
        setDLT(state, action: PayloadAction<boolean>) {
            state.vehiclePermit.dlt = action.payload;
        },
        setSCGL(state, action: PayloadAction<boolean>) {
            state.vehiclePermit.scgl = action.payload;
        },
        setTLS(state, action: PayloadAction<boolean>) {
            state.vehiclePermit.tls = action.payload;
        },
        setRegistrationProvince(state, action: PayloadAction<string>) {
            state.vehicle.registration_province = action.payload;
        },

        setRegistrationType(state, action: PayloadAction<string>) {
            state.vehicle.registration_type = action.payload;
        },

        setDefaultVehicle() {
            return initialState;
        },

        setVehicle(state, action: PayloadAction<SendVehicle["vehicle"]>) {
            state.vehicle = action.payload;
        },

        setVehiclePermit(
            state,
            action: PayloadAction<SendVehicle["vehiclePermit"]>
        ) {
            state.vehiclePermit = action.payload;
        }
    }
});

export const {
    setVehicleName,
    setFrameNo,
    setLicensePlate,
    setNumberOfAxles,
    setNumberOfTires,
    setNumberOfWheels,
    setRegistrationProvinceCodeId,
    setRegistrationTypeCodeId,
    setVehicleId,
    setVehicleModelId,
    setDefaultVehicle,
    setBrandName,
    setModelName,
    setDIW,
    setDLT,
    setSCGL,
    setTLS,
    setRegistrationProvince,
    setRegistrationType,
    setOl,
    setVehicle,
    setVehiclePermit
} = addOEditVehicleSlice.actions;

export const addOEditVehicleState = (state: RootState) => state.addOEditVehicle;

export default addOEditVehicleSlice.reducer;
