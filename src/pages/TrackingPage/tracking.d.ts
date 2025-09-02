export interface ITrackingVehicle {
  id: number;
  text: string;
  details: VehicleDetail[];
}

export interface ITrackingVehicleDetail {
  vehicleType: string | undefined;
  isEngineOn: boolean;
  fuel: string;
  distance: number;
  driver: string;
  evtDesc: string;
  evtId: number;
  fleetId: number;
  location: string;
  registration: string;
  temperature: number;
  vehId: number;
  timestamp: string;
}

export interface IFilterValue {
  display: string;
  fleet: { text: string; id: any };
  status: { text: string; id: any };
  vehicle: any[];
  customer: { text: string; id: any };
}
