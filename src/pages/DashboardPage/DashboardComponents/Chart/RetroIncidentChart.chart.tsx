import { Box, Button, Skeleton, Stack } from "@mui/material";
import StackedLineChart from "./StackLineChart.component";
import CustomMultiFleetSelectDropdown from "../Dropdown/CustomMultiFleetSelectDropdown";
import useOverviewDashboardStore from "store/dashboard/overview.store";
import { useEventList } from "pages/DashboardPage/hooks/useFetchEventList";
import { useTranslation } from "react-i18next";
import { format, subHours } from "date-fns";

const RetroIncidentChart = () => {
    const { t } = useTranslation();
    const { isLoading: isLoadingEventList, error: errorEventList } =
        useEventList();
    const {
        eventList,
        selectedEvents,
        setSelectedEvents,
        setSearchEvent,
        searchEvent,
        selectedTimeOverview,
        setSelectedTimeOverview
    } = useOverviewDashboardStore();

    console.log("errorEventList", errorEventList);

    const times = [
        { label: "1", value: "1" },
        { label: "3", value: "3" },
        { label: "6", value: "6" },
        { label: "12", value: "12" },
        { label: "24", value: "24" }
    ];

    const now = new Date();
    const twentyFourHoursAgo = subHours(now, 24);
    const formattedTimeRange = `${format(
        twentyFourHoursAgo,
        "dd/MM/yyyy HH:mm"
    )} - ${format(now, "dd/MM/yyyy HH:mm")}`;

    const renderSelectEvent = () => {
        if (isLoadingEventList) {
            return (
                <Skeleton
                    variant="rectangular"
                    width="300px"
                    height="46px"
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                    }}
                />
            );
        }

        return (
            <Box
                width="300px"
                height="46px"
                sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                }}
            >
                <CustomMultiFleetSelectDropdown
                    height="46px"
                    options={eventList}
                    selectedFleet={selectedEvents}
                    setSelectedFleet={setSelectedEvents}
                    setSearch={setSearchEvent}
                    search={searchEvent}
                    placeholder={t("event")}
                    allSelectedText={t("all")}
                    selectAllText={t("event-all")}
                    isHideValue={true}
                />
            </Box>
        );
    };

    return (
        <section className="w-full">
            <h2 className="text-xl font-bold mb-4">
                {t("dashboard-incident-title")}
            </h2>
            <p className="text-sm text-gray-600 mb-4">
                {t("report-export-header-timestamp")} {formattedTimeRange}
            </p>
            <Stack direction="row" spacing={2} marginBottom={2}>
                {renderSelectEvent()}
                <Stack direction="row" spacing={1}>
                    {times.map((time) => (
                        <Button
                            key={time.value}
                            variant={
                                selectedTimeOverview === time.value
                                    ? "contained"
                                    : "outlined"
                            }
                            onClick={() => setSelectedTimeOverview(time.value)}
                        >
                            {time.label} {t("hour-abbreviation")}
                        </Button>
                    ))}
                </Stack>
            </Stack>
            <div className="rounded-lg overflow-clip flex items-center justify-center  w-full h-full">
                <StackedLineChart />
            </div>
        </section>
    );
};

export default RetroIncidentChart;

