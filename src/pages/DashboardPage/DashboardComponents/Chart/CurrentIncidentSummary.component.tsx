import { Box, Checkbox, Skeleton } from "@mui/material";
import ChartCardContainer from "./ChartCardContainer.component";
import ChartCardHeader from "./ChartCardHeader.component";
import ChartEventSummary from "./ChartEventSummary.chart";
import { useTranslation } from "react-i18next";
import { useEffect } from "react";
import useOverviewDashboardStore from "store/dashboard/overview.store";
import { useFetchCurrentEventSummary } from "pages/DashboardPage/hooks/useFetchCurrentEventSummary";
import { OVERVIEW_VEHICLE_SUMMARY_API } from "pages/DashboardPage/dashboard.constant";

const CurrentIncidentSummary = () => {
    const { t, i18n } = useTranslation();
    const language = i18n.language;
    const { currentEventSummary, isLoading, error } =
        useFetchCurrentEventSummary();

    const { selectedEventsSummary, setSelectedEventsSummary } =
        useOverviewDashboardStore();

    useEffect(() => {
        if (currentEventSummary?.result?.events) {
            setSelectedEventsSummary(
                currentEventSummary.result.events.map((event) => event.event_id)
            );
        }
    }, [currentEventSummary, setSelectedEventsSummary]);

    const handleCheckboxChange = (eventName: string) => {
        setSelectedEventsSummary((prev) => {
            const currentSelected = Array.isArray(prev) ? prev : [];
            const isEventSelected = currentSelected.includes(eventName);
            return isEventSelected
                ? currentSelected.filter((name) => name !== eventName)
                : [...currentSelected, eventName];
        });
    };

    const renderSkeletonLoading = () => (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, index) => (
                <Box key={index} sx={{ width: "100%", height: "550px" }}>
                    <ChartCardContainer minWidth="15.875rem">
                        {index === 0 ? (
                            <div className="w-full pr-4">
                                <Skeleton
                                    variant="text"
                                    width="60%"
                                    height={40}
                                />
                                <Skeleton
                                    variant="text"
                                    width="100%"
                                    height={24}
                                />
                                <div className="space-y-2 mt-4">
                                    {[...Array(8)].map((_, itemIndex) => (
                                        <div
                                            key={itemIndex}
                                            className="flex items-center justify-between"
                                        >
                                            <Skeleton
                                                variant="rectangular"
                                                width={20}
                                                height={20}
                                            />
                                            <Skeleton
                                                variant="text"
                                                width="70%"
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <Skeleton
                                variant="rectangular"
                                width="100%"
                                height="100%"
                            />
                        )}
                    </ChartCardContainer>
                </Box>
            ))}
        </div>
    );

    const renderError = () => (
        <Box sx={{ width: "100%", height: "550px" }}>
            <ChartCardContainer minWidth="15.875rem">
                <div className="w-full pr-4">
                    <p className="text-red-500">{t("error-loading-data")}</p>
                </div>
            </ChartCardContainer>
        </Box>
    );

    const renderCurrentIncidentSummary = () => {
        if (isLoading) {
            return renderSkeletonLoading();
        }

        if (error) {
            return renderError();
        }

        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <Box sx={{ width: "100%", height: "550px" }}>
                    <ChartCardContainer minWidth="15.875rem">
                        <div className="w-full pr-4">
                            <ChartCardHeader otherClassName="border-b-0">
                                <h2 className="text-xl font-bold mb-4">
                                    {t("current-incident-summary")}
                                </h2>
                            </ChartCardHeader>
                            <div className="flex justify-between mb-2">
                                <span className="text-gray-600">
                                    {t("event")}
                                </span>
                                <span className="text-gray-600">
                                    {t("numberOfVehicle")}{" "}
                                    {currentEventSummary?.result?.total_vehicle}{" "}
                                    {t("vehicles-unit")}
                                </span>
                            </div>
                            <div className="space-y-2 max-h-[445px] overflow-y-auto hide-scroll-bar relative">
                                <div className="absolute bottom-0 w-full h-6 pointer-events-none" />
                                {currentEventSummary?.result?.events?.map(
                                    (item, index) => (
                                        <div
                                            key={index}
                                            className="flex items-center justify-between"
                                        >
                                            <div className="flex items-center">
                                                <Checkbox
                                                    className={`w-4 h-4 rounded-full mr-2`}
                                                    sx={{
                                                        "&.Mui-checked": {
                                                            color: item.color
                                                        },
                                                        color: item.color
                                                    }}
                                                    checked={selectedEventsSummary.includes(
                                                        item?.event_id
                                                    )}
                                                    onChange={() =>
                                                        handleCheckboxChange(
                                                            item?.event_id
                                                        )
                                                    }
                                                />
                                                <span>{item?.event_name}</span>
                                            </div>
                                            <span className="font-normal">
                                                {item?.vehicle_count}
                                            </span>
                                        </div>
                                    )
                                )}
                            </div>
                        </div>
                    </ChartCardContainer>
                </Box>

                <ChartEventSummary
                    title={t("dashbard-vehicle-status-title")}
                    endpoint={`${OVERVIEW_VEHICLE_SUMMARY_API}?eventType=vehicle&language=${language}`}
                />
                <ChartEventSummary
                    title={t("dashboard-zone-stop-title")}
                    endpoint={`${OVERVIEW_VEHICLE_SUMMARY_API}?eventType=zone&language=${language}`}
                />
                <ChartEventSummary
                    title={t("dashboard-speed-title")}
                    endpoint={`${OVERVIEW_VEHICLE_SUMMARY_API}?eventType=speed&language=${language}`}
                />
                <ChartEventSummary
                    title={t("dashboard-temperature-title")}
                    endpoint={`${OVERVIEW_VEHICLE_SUMMARY_API}?eventType=temperature&language=${language}`}
                />
                <ChartEventSummary
                    title={t("dashboard-car-usage-title")}
                    endpoint={`${OVERVIEW_VEHICLE_SUMMARY_API}?eventType=availability&language=${language}`}
                />
            </div>
        );
    };

    return renderCurrentIncidentSummary();
};

export default CurrentIncidentSummary;

