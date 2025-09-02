import { ApiStatus } from "./apiStatus";

export interface DeviceTypeSelector {
  device_type_code_id: number;
  device_type: string;
}
[];

export interface DeviceSerialSelector extends ApiStatus {
  response: {
    deviceSerials: {
      device_serial_id: number;
      serial_id: string;
    }[];
  };
}
export interface SendDevice {
  migrate: boolean;
  device: IndividualDevice["response"]["device"];
  deviceConfig: IndividualDevice["response"]["deviceConfig"];
  deviceOption: IndividualDevice["response"]["deviceOption"];
}
export interface Device extends ApiStatus {
  response: {
    device: {
      RowNum: number | null;
      device_id: number | string;
      veh_id: number | string;
      device_serial_id: number | null;
      serial_id: string;
      box_type: string;
      sim_type: string;
    }[];
    count_data: number;
  };
}

export interface IndividualDevice extends ApiStatus {
  response: {
    device: {
      device_id: number | string;
      veh_id: number | null;
      device_serial_id: number;
      serial_id: string;
      create_date: string;
      device_config_type_code_id: number | null;
      device_config_type: string;
    };
    deviceConfig: {
      loop_time_engine_on_code_id: number | null;
      loop_time_engine_off_code_id: number | null;
      software_version_code_id: number | null;
      ip_address_code_id: number | null;
      gateway_port_code_id: number | null;
      sms_server_number_code_id: number | null;
      sms_message_center_code_id: number | null;
      sim_serial: string;
      mobile_number: string;
      sim_type_code_id: number | null;
      description: string;
      sim_type: string;
      loop_time_engine_on: string;
      loop_time_engine_off: string;
      gateway_port: string;
      ip_address: string;
      software_version: string;
      sms_server_number: string;
      sms_message_center: string;
      max_speed: number;
      idle_time: number;
      dvr_system_id: string;
      dvr_device_id: string;
      network: string;
    };
    deviceOption: {
      temp_sensor_1: boolean;
      temp_sensor_2: boolean;
      temp_sensor_3: boolean;
      driving_license_type_code_id: number | null;
      driving_license_type: string;
      sos_type_code_id: number | null;
      sos_type: string;
      speed_alert_type_code_id: number | null;
      speed_alert_type: string;
      max_temp_1: number | null;
      min_temp_1: number | null;
      max_temp_2: number | null;
      min_temp_2: number | null;
      max_temp_3: number | null;
      min_temp_3: number | null;
      oil_sensor: boolean;
      canbus_oil_sensor: boolean;
      engine_shut_off: boolean;
      dvr_cam_type_code_id: number | null;
      dvr_cam_type: string;
      dvr_power_cable: boolean;
      dvr_gpr: boolean;
      dvr_gprs: boolean;
      microphone: boolean;
    };
  };
}
