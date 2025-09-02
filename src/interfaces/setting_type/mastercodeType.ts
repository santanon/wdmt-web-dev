import { ApiStatus } from "./apiStatus";
export interface ClassSelector extends ApiStatus {
  response: {
    classes: {
      class: string;
    }[];
  };
}

export interface CategorySelector extends ApiStatus {
  response: {
    categories: {
      category: "string";
    }[];
  };
}

export interface MasterCodeSelector extends ApiStatus {
  response: {
    code_id: number;
    category: string;
    class: string;
    value: string;
  }[][];
}

export interface SendMasterCode {
  masterCode: {
    code_id: number;
    category: string;
    class: string;
    value: string;
  };
}

export interface MasterCodeData extends ApiStatus {
  response: {
    masterCode: {
      RowNum: number | null;
      code_id: number;
      category: string;
      class: string;
      value: string;
    }[];
    count_data: number;
  };
}

export interface IndividualMasterCodeData extends ApiStatus {
  response: {
    masterCode: {
      code_id: number;
      category: string;
      class: string;
      value: string;
    };
  };
}
