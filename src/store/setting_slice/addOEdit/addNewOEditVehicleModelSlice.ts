import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { SendVehicleModel } from "interfaces/setting_type/vehicleModelType";
import { RootState } from "store/store";

const initialState: SendVehicleModel = {
  vehicleModel: {
    vehicle_model_id: 0,
    brand: "",
    model: "",
    cc: 0,
    max_empty_voltage_1: null,
    max_empty_voltage_2: null,
    max_empty_voltage_3: null,
    max_fuel_1: null,
    max_fuel_2: null,
    max_fuel_3: null,
    max_fuel_voltage_1: null,
    max_fuel_voltage_2: null,
    max_fuel_voltage_3: null,
    oil_1: false,
    oil_2: false,
    oil_3: false,
    vehicle_type: "",
    vehicle_type_code_id: null,
    voltage_status: "",
    voltage_status_code_id: null,
  },
};

const addNewOEditVehicleModelSlice = createSlice({
  name: "addNewOEditVehicleModel",
  initialState,
  reducers: {
    setVehicleModel(state, action: PayloadAction<SendVehicleModel>) {
      state.vehicleModel = { ...action.payload.vehicleModel };
    },
    setVoltageStatusCodeId(state, action: PayloadAction<number | null>) {
      state.vehicleModel.voltage_status_code_id = action.payload;
    },
    setVoltageStatus(state, action: PayloadAction<string>) {
      state.vehicleModel.voltage_status = action.payload;
    },
    setVehicleTypeCodeId(state, action: PayloadAction<number | null>) {
      state.vehicleModel.vehicle_type_code_id = action.payload
        ? action.payload
        : null;
    },
    setVehicleType(state, action: PayloadAction<string>) {
      state.vehicleModel.vehicle_type = action.payload;
    },
    setOil1(state, action: PayloadAction<boolean>) {
      state.vehicleModel.oil_1 = action.payload;
      if (!action.payload) {
        state.vehicleModel.max_fuel_1 = null;
        state.vehicleModel.max_fuel_voltage_1 = null;
        state.vehicleModel.max_empty_voltage_1 = null;
      }
    },
    setOil2(state, action: PayloadAction<boolean>) {
      state.vehicleModel.oil_2 = action.payload;
      if (!action.payload) {
        state.vehicleModel.max_fuel_2 = null;
        state.vehicleModel.max_fuel_voltage_2 = null;
        state.vehicleModel.max_empty_voltage_2 = null;
      }
    },
    setOil3(state, action: PayloadAction<boolean>) {
      state.vehicleModel.oil_3 = action.payload;
      if (!action.payload) {
        state.vehicleModel.max_fuel_3 = null;
        state.vehicleModel.max_fuel_voltage_3 = null;
        state.vehicleModel.max_empty_voltage_3 = null;
      }
    },
    setMaxFuelVoltage1(state, action: PayloadAction<number>) {
      state.vehicleModel.max_fuel_voltage_1 = action.payload;
    },
    setMaxFuelVoltage2(state, action: PayloadAction<number>) {
      state.vehicleModel.max_fuel_voltage_2 = action.payload;
    },
    setMaxFuelVoltage3(state, action: PayloadAction<number>) {
      state.vehicleModel.max_fuel_voltage_3 = action.payload;
    },
    setMaxFuel1(state, action: PayloadAction<number>) {
      state.vehicleModel.max_fuel_1 = action.payload;
    },
    setMaxFuel2(state, action: PayloadAction<number>) {
      state.vehicleModel.max_fuel_2 = action.payload;
    },
    setMaxFuel3(state, action: PayloadAction<number>) {
      state.vehicleModel.max_fuel_3 = action.payload;
    },
    setMaxEmptyVoltage1(state, action: PayloadAction<number>) {
      state.vehicleModel.max_empty_voltage_1 = action.payload;
    },
    setMaxEmptyVoltage2(state, action: PayloadAction<number>) {
      state.vehicleModel.max_empty_voltage_2 = action.payload;
    },
    setMaxEmptyVoltage3(state, action: PayloadAction<number>) {
      state.vehicleModel.max_empty_voltage_3 = action.payload;
    },
    setCc(state, action: PayloadAction<number>) {
      state.vehicleModel.cc = action.payload;
    },
    setVehicleModelVehicleModelId(state, action: PayloadAction<number>) {
      state.vehicleModel.vehicle_model_id = action.payload;
    },
    setVehicleModelBrand(state, action: PayloadAction<string>) {
      state.vehicleModel.brand = action.payload;
    },
    setVehicleModelModel(state, action: PayloadAction<string>) {
      state.vehicleModel.model = action.payload;
    },
    setDefaultVehicleModel() {
      return initialState;
    },
  },
});

export const {
  setVehicleModel,
  setVehicleModelVehicleModelId,
  setVehicleModelBrand,
  setVehicleModelModel,
  setDefaultVehicleModel,
  setCc,
  setMaxEmptyVoltage1,
  setMaxEmptyVoltage2,
  setMaxEmptyVoltage3,
  setMaxFuel1,
  setMaxFuel2,
  setMaxFuel3,
  setMaxFuelVoltage1,
  setMaxFuelVoltage2,
  setMaxFuelVoltage3,
  setOil1,
  setOil2,
  setOil3,
  setVehicleType,
  setVehicleTypeCodeId,
  setVoltageStatus,
  setVoltageStatusCodeId,
} = addNewOEditVehicleModelSlice.actions;

export const addNewOEditVehicleModelState = (state: RootState) =>
  state.addNewOEditVehicleModel;

export default addNewOEditVehicleModelSlice.reducer;
