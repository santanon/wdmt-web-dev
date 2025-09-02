import { ApiStatus } from "./apiStatus";

export interface FleetSelector extends ApiStatus {
  response: {
    fleets: {
      fleet_id: number;
      fleet_name: string;
      vehicle_count: number;
      total_vehicle_count: number;
    }[];
  };
}

export interface ChildFleets extends ApiStatus {
  response: {
    fleet: {
      RowNum: number | null | string;
      fleet_id: number;
      parent_fleet_id: number;
      fleet_name: string;
      vehicle_count: number;
      have_child: boolean;
      accessible: boolean;
    }[];
  };
}

export interface SendFleet {
  fleet: {
    fleet_id: number | string;
    fleet_name: string;
    parent_fleet_id: number | null;
    parent_fleet_name: string;
  };
}

export interface Fleet extends ApiStatus {
  response: {
    fleet: {
      RowNum: number | null | string;
      fleet_id: number | string;
      fleet_name: string;
      parent_fleet_id: number | null;
      vehicle_count: number;
      total_vehicle_count: number;
      children: Fleet["response"]["fleet"];
    }[];
    count_data: number;
  };
}

export interface FleetTree extends ApiStatus {
  response: {
    fleets: {
      fleet_id: number;
      fleet_name: string;
      parent_fleet_id: number;
      children: [FleetTree["response"]["fleets"][0]];
      vehicle_count: number;
      total_vehicle_count: number;
    }[];
  };
}

export interface IndividualFleet extends ApiStatus {
  response: {
    fleet: {
      fleet_id: number;
      fleet_name: string;
      parent_fleet_id: number;
      parent_fleet_name: string;
    };
  };
}

export interface VehicleInFleet extends ApiStatus {
  response: {
    fleet_id: number;
    fleet_name: string;
    veh_id: number;
    license_plate: string;
    frame_no: string;
  }[];
}

export interface RemoveFleet {
  vehicleExist: number[];
  fleetSrc: number;
}

export interface MoveFleet extends RemoveFleet {
  withDriver: boolean;
  fleetDest: number;
}

export interface CopyFleet extends MoveFleet {}
