import { ApiStatus } from "./apiStatus";

export interface SendVehicleModel {
  vehicleModel: IndividualVehicleModel["response"]["vehicleModel"] & {
    oil_1: boolean;
    oil_2: boolean;
    oil_3: boolean;
  };
}

export interface VehicleModel extends ApiStatus {
  response: {
    vehicleModel: {
      RowNum: number;
      vehicle_model_id: number;
      brand: string;
      model: string;
      vehicle_type: string;
    }[];
  };
}

export interface IndividualVehicleModel extends ApiStatus {
  response: {
    vehicleModel: {
      vehicle_model_id: number | null;
      brand: string;
      model: string;
      vehicle_type_code_id: number | null;
      vehicle_type: string;
      cc: number;
      voltage_status_code_id: number | null;
      voltage_status: string;
      max_fuel_voltage_1: number | null;
      max_empty_voltage_1: number | null;
      max_fuel_1: number | null;
      max_fuel_voltage_2: number | null;
      max_empty_voltage_2: number | null;
      max_fuel_2: number | null;
      max_fuel_voltage_3: number | null;
      max_empty_voltage_3: number | null;
      max_fuel_3: number | null;
    };
  };
}
