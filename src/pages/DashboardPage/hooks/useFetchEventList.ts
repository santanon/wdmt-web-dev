import { useState, useEffect } from "react";
import { IOverviewFleetListResponse } from "../dashboard";
import { axiosBaseInstance } from "../../../shared/services/axiosService";
import useOverviewDashboardStore from "store/dashboard/overview.store";
import { useTranslation } from "react-i18next";
import { OVERVIEW_EVENT_LIST_API } from "../dashboard.constant";

export const useEventList = () => {
    const { i18n } = useTranslation();
    const { setSelectedEvents, setEventList } = useOverviewDashboardStore();
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const initialEventList_en = [
        { label: "SPEEDING", value: 1, fleetId: "1" },
        { label: "IN ZONE", value: 1, fleetId: "1" },
        { label: "OUT ZONE", value: 1, fleetId: "1" },
        { label: "TEMPERATURE LOWER", value: 1, fleetId: "1" },
        { label: "TEMPERATURE HIGHER", value: 1, fleetId: "1" }
    ];

    const initialEventList_th = [
        { label: "ความเร็วเกินกำหนด", value: 1, fleetId: "1" },
        { label: "เข้าโซน", value: 1, fleetId: "1" },
        { label: "ออกโซน", value: 1, fleetId: "1" },
        { label: "อุณหภูมิต่ำกว่าที่กำหนด", value: 1, fleetId: "1" },
        { label: "อุณหภูมิสูงกว่าที่กำหนด", value: 1, fleetId: "1" }
    ];

    useEffect(() => {
        const fetchEventList = async () => {
            const lang = i18n.language;
            const url = `${OVERVIEW_EVENT_LIST_API}?language=${lang}`;
            try {
                setIsLoading(true);
                const response =
                    await axiosBaseInstance.get<IOverviewFleetListResponse>(
                        url
                    );
                const fetchedEventList = response.data.result.fleetList;
                setEventList(fetchedEventList);
                const initialEventList =
                    lang === "en" ? initialEventList_en : initialEventList_th;
                setSelectedEvents(initialEventList);
                setError(null);
            } catch (error) {
                console.error("Error fetching fleet list:", error);
                setError("Failed to fetch fleet list");
            } finally {
                setIsLoading(false);
            }
        };

        fetchEventList();
    }, [i18n.language]);

    return { isLoading, error };
};

