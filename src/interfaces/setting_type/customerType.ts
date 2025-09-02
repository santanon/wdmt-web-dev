import { ApiStatus } from "./apiStatus";

export interface CustomerSelector extends ApiStatus {
    response: { customers: { customer_id: number; customer_name: string }[] };
}

export interface SendRenter {
    customer: SendCustomer["customer"];
}

export interface Renter {
    response: {
        customer_lessee: Customer["response"]["customer"];
    };
}

export interface SendCustomer {
    customer: {
        customer_id: number | string;
        customer_name: string;
        customer_type_code_id: number | null;
        customer_type: string;
        sales_type_code_id: number | null;
        sales_type: string;
        mobile: string;
        email: string;
        tin: string;
        erp_code: string;
    };
}

export interface Customer extends ApiStatus {
    response: {
        count_data: number;
        customer: {
            RowNum: number | null;
            customer_id: number | string;
            customer_name: string;
            email: string;
            telephone: string;
        }[];
    };
}

export interface IndividualCustomer extends ApiStatus {
    response: {
        customer: {
            customer_id: number;
            customer_name: string;
            customer_type: string;
            customer_type_code_id: number;
            sales_type: string;
            sales_type_code_id: number;
            tin: string;
            erp_code: string;
        };
    };
}
