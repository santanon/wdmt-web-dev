import { ApiStatus } from "./apiStatus";

export interface EventSelector extends ApiStatus {
  response: {
    events: {
      evt_id: number;
      evt_name_th: string;
      evt_name_en: string;
    }[];
  };
}

export interface LineCheckbox extends ApiStatus {
  response: {
    lines: {
      group_id: number;
      group_name: string;
      abbrev: string;
    }[];
  };
}

export interface SendNotification {
  notification: IndividualNotification["response"]["notification"] & {
    notification_id: number;
  };
}

export interface Notification extends ApiStatus {
  response: {
    notification: {
      RowNum: number;
      id: number;
      license_plate: string;
      no_day: string;
      start_time: string;
      stop_time: string;
      line: string;
      email: string;
      sms: string;
      sms_broadcast: string;
    }[];
    count_data: number;
  };
}

export interface IndividualNotification extends ApiStatus {
  response: {
    notification: {
      fleet_id: number;
      fleet_name: string;
      evt_id: number;
      evt_name_th: string;
      use_line: boolean;
      use_email: boolean;
      use_sms: boolean;
      use_sms_broadcast: boolean;
      bulk_sms_msg: string;
      group_id: number | number[];
      no_day: number | number[];
      start_time: string;
      stop_time: string;
      delay_time: number;
      minimum_temp: number;
      maximum_temp: number;
      zone_id: number | null;
      zone_name: string;
    };
  };
}

export interface Zone extends ApiStatus {
  response: {
    zone: {
      zone_id: number;
      zone_name: string;
    }[];
  };
}
