/* eslint-disable @typescript-eslint/no-explicit-any */
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { ETASetting, Permission } from "interfaces/setting_type/permissionType";
import { forceLogout } from "services/lookup/lookup_service";
import { getUserInfo, getUserInfoKey } from "shared/util/localstorageUtil";
import { NavigationConfig } from "shared/util/navigation";

// Define a custom baseQuery
const customBaseQuery = async (args: any, api: any, extraOptions: any) => {
    const token = getUserInfoKey("token");

    if (!token) {
        console.warn("No token available. Skipping API call.");
        return {
            error: { status: 403, data: "No token available" } // Adjust the error response as needed
        };
    }

    const baseQuery = fetchBaseQuery({
        baseUrl: `${import.meta.env.VITE_BASE_URL}/api/v1/authorization/`,
        prepareHeaders: (headers) => {
            headers.set("Authorization", `Bearer ${localStorage.userInfo}`);
            headers.set("Authorization2", `Bearer ${token}`);
            return headers;
        }
    });

    const result = await baseQuery(args, api, extraOptions);

    if (result.error?.status === 401) {
        // Handle unauthorized response
        console.warn("Unauthorized - Removing token and redirecting to login");
        forceLogout();
    }

    return result;
};

// Define the API service
export const settingApi = createApi({
    reducerPath: "settingApi",
    baseQuery: customBaseQuery,
    tagTypes: ["Get"],
    endpoints: (builder) => ({
        getPermission: builder.query<
            {
                eta: ETASetting;
                treePermission: NavigationConfig[];
                mapPermission: { [key: string]: true };
            },
            void
        >({
            query: () => {
                const profileId = getUserInfo()?.profileId;
                return `permission/${profileId}`;
            },
            transformResponse: (result: Permission) => {
                const mapPermission: { [key: string]: true } = {};
                const dfs = (tree: NavigationConfig[]) => {
                    for (const obj of tree) {
                        mapPermission[obj.id] = true;
                        if (obj.children.length) dfs(obj.children);
                    }
                };
                dfs(result.result.permission);

                return {
                    eta: result.result.eta,
                    treePermission: result.result.permission,
                    mapPermission: mapPermission
                };
            },
            transformErrorResponse: (baseQueryReturnValue) => {
                console.log("Error: ", baseQueryReturnValue);
                if (baseQueryReturnValue.status === 401) {
                    return {
                        isLoading: false,
                        error: "Unauthorized"
                    };
                }
            }
        })
    })
});

// Export hooks for usage in functional components
export const { useGetPermissionQuery } = settingApi;
