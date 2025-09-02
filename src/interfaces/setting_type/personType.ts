import { ApiStatus } from "./apiStatus";

export interface DriverWithFleet extends ApiStatus {
  response: {
    fleet_id: number;
    fleet_name: string;
    person_id: number;
    fullname: string;
  }[];
}

export interface PersonSelector extends ApiStatus {
  response: {
    persons: {
      person_id: number;
      fullname: string;
      mobile: string;
      email: string;
      role: string;
    }[];
  };
}

export interface SendPerson {
  person: {
    person_id: number | string;
    firstname: string;
    lastname: string;
    nickname: string;
    title_code_id: number | null;
    title: string;
    description: string;
    mobile: string;
    email: string;
    line: string;
    roleDelete: number[];
    role: number[];
  };
}

export interface Person extends ApiStatus {
  response: {
    person: {
      RowNum: number | null;
      person_id: number | string;
      fullname: string;
      email: string;
      mobile: string;
      role: string;
    }[];
    count_data: number;
  };
}

export interface IndividualPerson extends ApiStatus {
  response: {
    person: {
      person_id: number;
      firstname: string;
      lastname: string;
      nickname: string;
      title_code_id: number;
      title_type: string;
      description: string;
      role: [{ role_code_id: number; role_type: string }];
    };
  };
}

export interface RemovePerson {
  personExist: number[];
  fleetSrc: number;
}

export interface MovePerson extends RemovePerson {
  fleetDest: number;
}

export interface CopyPerson extends Omit<MovePerson, "fleetSrc"> {}
