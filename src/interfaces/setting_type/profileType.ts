import { NavigationConfig } from "shared/util/navigation";
import { ApiStatus } from "./apiStatus";

export interface ProfileSelector extends ApiStatus {
  response: {
    profiles: {
      profile_id: number;
      profile_name: string;
    }[];
  };
}

export interface SendProfile {
  profile: IndividualProfile["response"]["profile"] & {
    ableIds: string[];
    checkedIds: string[];
    featureJson: NavigationConfig[];
    eta_code_id: number | null;
    eta_type: string;
  };
}
export interface Profile extends ApiStatus {
  response: {
    profile: {
      RowNum: number;
      profile_id: number;
      profile_name: string;
    }[];
    count_data: number;
  };
}

export interface IndividualProfile extends ApiStatus {
  response: {
    profile: {
      profile_id: number;
      profile_name: string;
      featureJson: NavigationConfig[] | null;
      specificFleetVisible: boolean;
    };
    fleet: {
      fleet_id: number;
      fleet_name: string;
      vehicle_count: number;
    }[];
  };
}
