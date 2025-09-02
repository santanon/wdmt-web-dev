import { ApiStatus } from "interfaces/setting_type/apiStatus";

export interface SearchVal {
  customerId: string;
  endDate: string;
  fleetId: string;
  startDate: string;
  vehId: number[];
}

export interface Oil extends ApiStatus {
  response: {
    oil_data: {
      veh_id: number;
      license_plate: string;
      time: string;
      oil_lite: number;
      status: string;
      location: string;
      speed: number;
      distance_km: number;
      max_fuel: number;
    }[][];
  };
}
