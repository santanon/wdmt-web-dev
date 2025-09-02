/* eslint-disable no-async-promise-executor */
/* eslint-disable @typescript-eslint/no-explicit-any */
import axios, { CancelToken } from "axios";
// import { getCarColor } from "shared/util/iconMapping";
import { getLang, getUserInfoKey } from "shared/util/localstorageUtil";
import { iconMap, vehicleIconMap } from "./tracking-service-type";
import { axiosBaseInstance } from "shared/services/axiosService";
import { forceLogout } from "services/lookup/lookup_service";

// Vehicle List
export const getCarColor = (color: string, type: string, isSelect = false) => {
    const index = iconMap[type] || 5;
    const finalIndex = `${index}${!isSelect ? "-n" : ""}-${color}`;
    if (finalIndex) {
        const objType = vehicleIconMap[finalIndex];
        return objType;
    }
    return;
};

const url = import.meta.env.VITE_BASE_URL;

export const getAllVehicleList = (
    fleet?: string | number,
    vehId?: any[],
    sta?: string | number,
    customer?: string | number,
    cancelToken?: any
) => {
    return new Promise(async (resolve, reject) => {
        try {
            if (fleet === "0") fleet = "";
            if (sta?.toString() === "0") sta = "";
            const profileId = getUserInfoKey("profileId");
            const res = await axiosBaseInstance.post(
                `${url}/api/v1/tracking/vehicle-status/${profileId}?lan=${getLang()}&fleetId=${
                    fleet ?? ""
                }&status=${sta ?? ""}&customerId=${customer ?? ""}`,
                {
                    veh: vehId?.length
                        ? vehId.map((o: any) => Number(o.id))
                        : []
                },
                cancelToken
                    ? {
                          cancelToken
                      }
                    : {}
            );
            const { status, data } = res;
            resolve({ status, list: data?.result ?? [] });
        } catch (e: any) {
            if (axios.isCancel(e)) {
                console.log("Request canceled", e.message);
            }
            if (e?.response?.status === 401) {
                forceLogout("getVehicleCurrentMap error");
            }
            reject(e);
        }
    });
};

export const getVehicleCurrentMap = (
    rawPayload: IPayloadVehicleCurrentMap,
    customerId?: any,
    sta?: any,
    cancelToken?: CancelToken
) => {
    return new Promise(async (resolve, reject) => {
        try {
            const profileId = getUserInfoKey("profileId");
            const payload = {
                ...rawPayload,
                profileId: profileId
            };
            const res = await axiosBaseInstance.post(
                `${url}/api/v1/tracking/vehicle-current-map/${profileId}?lan=${getLang()}&customerId=${
                    customerId == 0 ? "" : customerId
                }&status=${sta}`,
                payload,
                { cancelToken }
            );

            const { status, data } = res;

            if (status === 200) {
                const list = data?.result?.map((o: any) => {
                    return {
                        ...o,
                        position: {
                            lat: o?.lat,
                            lng: o?.lon
                        },
                        title: `${o?.total}`,
                        label: {
                            text: `${o?.total}`,
                            color: "white"
                        },
                        url: getCarColor(o?.vehColor, o?.vehicleType),
                        urlSelect: getCarColor(
                            o?.vehColor,
                            o?.vehicleType,
                            true
                        ),
                        rotationAngle: o?.course || 0
                    };
                });
                resolve({ status, list });
            } else {
                resolve({ status, list: [] });
            }
        } catch (error: any) {
            if (error?.response?.status === 401) {
                forceLogout("getVehicleCurrentMap error");
            }
            reject(error);
        }
    });
};

// Interface

// Vehicle Current Map
interface IPayloadVehicleCurrentMap {
    profileId?: string | number;
    fleetId: string | number;
    level: number;
    lat: number;
    lon: number;
    veh: (string | number)[];
}

