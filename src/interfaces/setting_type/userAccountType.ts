import { ApiStatus } from "./apiStatus";

export interface SendUserAccount {
  userAccount: {
    user_id: number;
    username: string;
    password: string;
    password2: string;
    user_type_code_id: number | null;
    user_type: string;
    profile_id: number;
    profile_name: string;
    name: string;
    email: string;
    eta_code_id: number | null;
    eta_type: string;
  };
}

export interface UserAccount extends ApiStatus {
  response: {
    userAccount: {
      RowNum: number;
      user_id: number;
      name: string;
      username: string;
      profile_name: string;
    }[];
    count_data: number;
  };
}

export interface IndividualUserAccount extends ApiStatus {
  response: {
    userAccount: {
      user_id: number;
      username: string;
      user_type_code_id: number | null;
      user_type: string;
      profile_id: number;
      profile_name: string;
      name: string;
      email: string;
    };
  };
}
