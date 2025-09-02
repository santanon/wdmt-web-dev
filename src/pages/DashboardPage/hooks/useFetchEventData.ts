import { useState, useEffect } from "react";
import { axiosBaseInstance } from "../../../shared/services/axiosService";
import { OVERVIEW_EVENT_API } from "../dashboard.constant";
import { IEventData } from "../dashboard";
import useOverviewDashboardStore from "store/dashboard/overview.store";
import { useTranslation } from "react-i18next";

export const useFetchEventData = () => {
    const [eventData, setEventData] = useState<IEventData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const { selectedFleets, setSelectedFleets } = useOverviewDashboardStore();
    const { i18n } = useTranslation();
    const language = i18n.language;

    useEffect(() => {
        console.log("fetching event data");
        const fetchDataAsync = async () => {
            try {
                setIsLoading(true);
                if (selectedFleets.length === 0) {
                    setEventData(null);
                    return;
                }
                const response = await axiosBaseInstance.post(
                    `${OVERVIEW_EVENT_API}?language=${language}`,
                    {
                        fleetList: selectedFleets
                    }
                );
                setEventData(response.data);
                setError(null);
            } catch (error) {
                console.error("Error fetching event data:", error);
                setError("Failed to fetch event data");
            } finally {
                setIsLoading(false);
            }
        };

        fetchDataAsync();
    }, [selectedFleets, language, setSelectedFleets]);

    return { eventData, isLoading, error };
};

