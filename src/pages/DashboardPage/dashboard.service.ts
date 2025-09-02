import { useQuery, type UseQueryResult } from "react-query";
import { axiosBaseInstance } from "shared/services/axiosService";

export const fetchData = async <T>(endpoint: string): Promise<T> => {
    try {
        const response = await axiosBaseInstance.get<T>(endpoint);
        if (response?.status === 200) {
            return response?.data;
        } else {
            if (response?.status === 401) {
                throw new Error("Unauthorized");
            } else if (response?.status === 404) {
                throw new Error("Data not Found");
            } else {
                throw new Error("Failed to fetch data");
            }
        }
    } catch (error) {
        throw new Error("Something went wrong. Please try again later.");
    }
};
export const fetchDataWithBody = async <T>(
    endpoint: string,
    body: any
): Promise<T> => {
    try {
        const response = await axiosBaseInstance.post<T>(endpoint, body);
        if (response?.status === 200) {
            return response?.data;
        } else {
            throw new Error("Failed to fetch data");
        }
    } catch (error) {
        throw new Error("Something went wrong. Please try again later.");
    }
};

export const useData = <T>(
    endpoint: string,
    isRefetch: boolean = true,
    body?: any,
    dependencies: any[] = []
): UseQueryResult<T, Error> => {
    return useQuery<T, Error>(
        [endpoint, ...dependencies],
        () =>
            body
                ? fetchDataWithBody<T>(endpoint, body)
                : fetchData<T>(endpoint),
        {
            staleTime: 1 * 60 * 1000,
            cacheTime: 5 * 60 * 1000,
            retry: 3,
            retryDelay: 1000,
            refetchOnWindowFocus: false,
            refetchOnMount: false,
            refetchOnReconnect: false,
            refetchInterval: isRefetch ? 1 * 60 * 1000 : false
        }
    );
};
