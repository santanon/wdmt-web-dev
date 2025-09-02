import { useState, useEffect } from "react";
import { IOverviewFleetListResponse } from "../dashboard";
import { axiosBaseInstance } from "../../../shared/services/axiosService";
import useOverviewDashboardStore from "store/dashboard/overview.store";
import { OVERVIEW_FLEET_LIST_API } from "../dashboard.constant";

export const useFetchFleetList = () => {
    const { setSelectedFleets, setFleetList } = useOverviewDashboardStore();
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchFleetList = async () => {
            try {
                setIsLoading(true);
                const response =
                    await axiosBaseInstance.get<IOverviewFleetListResponse>(
                        OVERVIEW_FLEET_LIST_API
                    );
                const fetchedFleetList = response.data.result.fleetList;
                setFleetList(fetchedFleetList);
                setSelectedFleets(fetchedFleetList);
                setError(null);
            } catch (error) {
                console.error("Error fetching fleet list:", error);
                setError("Failed to fetch fleet list");
            } finally {
                setIsLoading(false);
            }
        };

        fetchFleetList();
    }, []);

    return { isLoading, error };
};

