import { ApiStatus } from "./apiStatus";

export interface VehicleSelector extends ApiStatus {
    response: {
        vehicle: {
            vehicle_id: number;
            veh_id: number;
            license_plate: string;
            frame_no: string;
            driver_name: string;
            count_data: number;
            person_id: number | null;
        }[];
    };
}

export interface BrandSelector extends ApiStatus {
    response: {
        brands: { brand: string }[];
    };
}

export interface ModelSelector extends ApiStatus {
    response: {
        models: { vehicle_model_id: number; model: string }[];
    };
}
export interface SendVehicle {
    vehicle: IndividualVehicle["response"]["vehicle"];
    vehiclePermit: IndividualVehicle["response"]["vehiclePermit"];
    vehicleRemark: VehicleRemark2[];
}
export interface Vehicle extends ApiStatus {
    response: {
        vehicle: {
            RowNum: number | null;
            vehicle_id: number | string;
            license_plate: string;
            frame_no: string;
            vehicle_type: string;
            model_type: string;
            owner: 0 | 1;
        }[];
        count_data: number;
    };
}

export interface VehicleRemark {
    response: {
        vehicle_remark: IndividualVehicle["response"]["vehicleRemark"];
    };
}

export interface VehicleRemark2 {
    vehicle_remark_id: string | number,
    remark: string,
    remark_date: string,
}

export interface IndividualVehicle extends ApiStatus {
    response: {
        vehicle: {
            vehicle_id: number | string;
            frame_no: string;
            license_plate: string;
            vehicle_model_id: null | number;
            registration_province_code_id: null | number;
            registration_type_code_id: null | number;
            number_of_axles: number;
            number_of_wheels: number;
            number_of_tires: number;
            brand_name: string;
            model_name: string;
            registration_province: string;
            registration_type: string;
            vehicle_name: string;
        };
        vehiclePermit: {
            dlt: boolean;
            tls: boolean;
            scgl: boolean;
            diw: boolean;
            ol: boolean;
        };
        vehicleRemark: VehicleRemark2[]
    };
}
