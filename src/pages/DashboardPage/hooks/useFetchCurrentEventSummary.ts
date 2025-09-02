import { useState, useEffect } from "react";
import { axiosBaseInstance } from "../../../shared/services/axiosService";
import { OVERVIEW_EVENT_SUMMARY_API } from "../dashboard.constant";
import { ICurrentEventSummary } from "../dashboard";
import useOverviewDashboardStore from "store/dashboard/overview.store";
import { useTranslation } from "react-i18next";

export const useFetchCurrentEventSummary = () => {
    const [currentEventSummary, setCurrentEventSummary] =
        useState<ICurrentEventSummary | null>(null);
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
                    setCurrentEventSummary(null);
                    return;
                }
                const response = await axiosBaseInstance.post(
                    `${OVERVIEW_EVENT_SUMMARY_API}?language=${language}`,
                    {
                        fleetList: selectedFleets
                    }
                );
                setCurrentEventSummary(response.data);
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

    return {
        currentEventSummary,
        isLoading,
        error
    };
};

