import { type Chart as ChartJS } from "chart.js";
import { ITravelPlanResponse } from "pages/DashboardPage/dashboard";
import { TRAVEL_PLAN_API } from "pages/DashboardPage/dashboard.constant";
import { useData } from "pages/DashboardPage/dashboard.service";
import useOptions from "pages/DashboardPage/options/StackBarChart.options";
import React, { useCallback, useMemo } from "react";
import { Bar } from "react-chartjs-2";
import { useTranslation } from "react-i18next";

interface IStackedBarChartProps {
    date: string;
    type: string;
    chartRef: React.RefObject<ChartJS<"bar">>;
    timeUnit: "hour" | "minute";
    timeScale: number;
}

export default function StackedBarChart({
    date,
    type,
    chartRef,
    timeUnit,
    timeScale
}: IStackedBarChartProps) {
    const { t } = useTranslation();
    const { options, getUpdatedOptions, getEarliestTime } = useOptions();
    const queryResult = useData<ITravelPlanResponse>(
        `${TRAVEL_PLAN_API}?date=${date}`
    );
    const { data, isLoading, isError, error } = queryResult;

    const memoizedGetEarliestTime = useCallback(getEarliestTime, [
        getEarliestTime
    ]);
    const memoizedGetUpdatedOptions = useCallback(getUpdatedOptions, [
        options,
        getUpdatedOptions
    ]);

    const chartOptions = useMemo(() => {
        if (data) {
            const earliestTime = memoizedGetEarliestTime(data);
            return memoizedGetUpdatedOptions(
                earliestTime || "00:00",
                timeUnit,
                timeScale
            );
        }
        return options;
    }, [
        data,
        timeUnit,
        timeScale,
        memoizedGetEarliestTime,
        memoizedGetUpdatedOptions,
        options
    ]);

    const chartData = useMemo(() => {
        if (data) {
            let datasets = data?.result?.data?.datasets;

            if (type !== "all") {
                datasets = datasets?.filter((item) =>
                    item.label?.includes(type.toLowerCase())
                );
            }

            const translatedData = datasets?.map((item) => ({
                ...item,
                label: t(item.label ?? "")
            }));

            return {
                ...data?.result?.data,
                datasets: translatedData
            };
        }
        return null;
    }, [data, type, t]);

    if (isLoading) {
        return <div>{t("Loading...")}</div>;
    }
    if (isError) {
        return (
            <div className="flex items-center justify-center h-full w-full pb-4">
                <div className="w-[450px] h-[400px] flex items-center justify-center text-red-500">
                    {error?.message}
                </div>
            </div>
        );
    }

    return (
        <React.Fragment>
            {chartData && (
                <Bar
                    ref={chartRef}
                    data={chartData}
                    options={chartOptions}
                    plugins={[]}
                />
            )}
        </React.Fragment>
    );
}
