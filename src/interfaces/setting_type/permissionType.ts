import { NavigationConfig } from "shared/util/navigation";

export interface Permission {
  success: boolean;
  message: string;
  result: {
    profileId: number;
    profileNumber: string;
    permission: NavigationConfig[];
    eta: ETASetting;
  };
}

export interface ETASetting {
  adv: boolean;
  alert1: number;
  alert2: number;
  alert3: number;
}

export interface ReduxPermission {
  mapPermission: {
    [id: string]: NavigationConfig;
  };
  treePermission: NavigationConfig[];
}
