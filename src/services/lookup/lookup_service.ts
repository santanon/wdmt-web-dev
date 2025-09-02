/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable no-async-promise-executor */
import { AxiosResponse } from "axios";
// import { useNavigate } from "react-router-dom";
import { axiosBaseInstance } from "shared/services/axiosService";
import { getLang, getUserInfoKey } from "shared/util/localstorageUtil";

// const navigate = useNavigate();

const url = import.meta.env.VITE_BASE_URL;

const forceLogout = (callForm = "") => {
    if (callForm) console.log("forceLogout callForm ", callForm);
    localStorage.removeItem("token");
    localStorage.removeItem("userInfo");
    window.location.href = "/login";
};

const lookupFleet = (
    fleetId: string | number,
    options: { noCount?: boolean } = { noCount: false }
): Promise<AxiosResponse> => {
    return new Promise(async (resolve, reject) => {
        try {
            const profileId = getUserInfoKey("profileId");
            const fleetCount = options.noCount ? "&fleetCount=false" : "";
            const res: AxiosResponse = await axiosBaseInstance.get(
                `${url}/api/v1/lookup/fleet/${profileId}?lan=${getLang()}&fleetId=${fleetId}${fleetCount}`
            );
            if (res.status === 401) {
                forceLogout("lookupFleet");
            } else {
                resolve(res);
            }
        } catch (error: any) {
            if (error?.response?.status === 401) {
                forceLogout("lookupFleet error");
            }
            reject(error);
        }
    });
};

const lookupVehicle = (
    fleetId: string | number,
    status: string | number
): Promise<AxiosResponse> => {
    return new Promise(async (resolve, reject) => {
        try {
            const profileId = getUserInfoKey("profileId");
            const res: AxiosResponse = await axiosBaseInstance.get(
                `${url}/api/v1/lookup/vehicle/${profileId}?lan=${getLang()}&fleetId=${fleetId}&status=${status}`
            );
            if (res.status === 401) {
                forceLogout("lookupVehicle");
            } else {
                resolve(res);
            }
        } catch (error: any) {
            if (error?.response?.status === 401) {
                forceLogout("lookupVehicle error");
            }
            reject(error);
        }
    });
};

const lookupVehicleStatus = (): Promise<AxiosResponse> => {
    return new Promise(async (resolve, reject) => {
        try {
            const res: AxiosResponse = await axiosBaseInstance.get(
                `${url}/api/v1/lookup/vehicle-status?lan=${getLang()}`
            );
            if (res.status === 401) {
                forceLogout("lookupVehicleStatus ");
            } else {
                resolve(res);
            }
        } catch (error: any) {
            if (error?.response?.status === 401) {
                forceLogout("lookupVehicleStatus error");
            }
            reject(error);
        }
    });
};

export { forceLogout, lookupFleet, lookupVehicleStatus, lookupVehicle };

