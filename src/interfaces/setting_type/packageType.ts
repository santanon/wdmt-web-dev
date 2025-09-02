import { ApiStatus } from "./apiStatus";

export interface SendPackage {
  package: {
    package_id: number;
    package_name_code_id: number | null;
    package_type_code_id: number | null;
    package_price: number;
    package_start_date: string;
    package_end_date: string;
    package_name: string;
    package_type: string;
    package_cancel_date: string;
  };
  vehicleCurrent: number[];
  deviceCurrent: number[];
}

export interface Package extends ApiStatus {
  response: {
    package: {
      RowNum: number;
      package_id: number;
      package_name: string;
      package_type: string;
      license_plate: string;
      device_id: string;
      package_price: number;
    }[];
    count_data: number;
  };
}

export interface IndividualPackage extends ApiStatus {
  response: {
    package: {
      package_id: number;
      package_name_code_id: number;
      package_name: string;
      package_type_code_id: number;
      package_type: string;
      package_price: number;
      package_start_date: string;
      package_end_date: string;
      package_cancel_date: string;
    };
    vehicle: {
      vehicle_id: number;
      license_plate: string;
      frame_no: string;
      vehicle_type: string;
      model_type: string;
    }[];
    installation: {
      package_history_id: number;
      device_id: string;
      license_plate: string;
      frame_no: string;
      install_date: string;
      uninstall_date: string;
    }[];
  };
}
