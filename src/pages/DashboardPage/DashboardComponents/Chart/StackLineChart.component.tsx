import React, { useMemo } from "react";
import { Line } from "react-chartjs-2";
import { Box, Skeleton } from "@mui/material";
import useOverviewDashboardStore from "store/dashboard/overview.store";
import useStackLineChartOptions from "../../options/StackLineChart.options";
import { useFetchEventData } from "../../hooks/useFetchEventData";

const StackedLineChart: React.FC = () => {
    const { selectedTimeOverview, selectedEvents } =
        useOverviewDashboardStore();
    const { eventData, isLoading, error } = useFetchEventData();
    const { getUpdatedOptions, verticalLinePlugin, getLineProperties } =
        useStackLineChartOptions();

    const filteredData = useMemo(() => {
        if (!eventData?.result?.datasets) return { datasets: [] };

        return {
            datasets: eventData.result.datasets.filter((dataset) =>
                selectedEvents.some((event) => event.label === dataset.label)
            )
        };
    }, [eventData, selectedEvents]);

    const options = useMemo(
        () => getUpdatedOptions(filteredData, selectedTimeOverview),
        [filteredData, selectedTimeOverview, getUpdatedOptions]
    );

    const { lineWidth, pointRadius, pointHoverRadius } = useMemo(
        () => getLineProperties(selectedTimeOverview),
        [getLineProperties, selectedTimeOverview]
    );

    const adjustedData = useMemo(
        () => ({
            datasets: filteredData.datasets.map((dataset) => ({
                ...dataset,
                borderWidth: lineWidth,
                pointRadius,
                pointHoverRadius
            }))
        }),
        [filteredData, lineWidth, pointRadius, pointHoverRadius]
    );

    if (isLoading) {
        return <Skeleton variant="rectangular" width="100%" height="550px" />;
    }

    if (error) {
        return (
            <Box
                sx={{
                    width: "100%",
                    height: "100%",
                    minHeight: "550px",
                    maxWidth: "calc(100% - 50px)",
                    color: "red",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center"
                }}
            >
                Error loading data: {error}
            </Box>
        );
    }

    return (
        <Box
            sx={{
                width: "100%",
                height: "100%",
                minHeight: "550px",
                maxWidth: "calc(100% - 50px)"
            }}
        >
            <Line
                data={adjustedData}
                options={options}
                plugins={[verticalLinePlugin]}
            />
        </Box>
    );
};

export default StackedLineChart;

