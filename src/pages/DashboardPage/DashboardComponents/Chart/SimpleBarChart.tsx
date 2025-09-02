import React, { useEffect, useMemo, useRef } from "react";
import ChartCardContainer from "./ChartCardContainer.component";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, ChartData } from "chart.js";
import { useData } from "pages/DashboardPage/dashboard.service";
import ChartCardBody from "./ChartCardBody.component";
import moment from "moment-timezone";
import { useTranslation } from "react-i18next";
import { IBodyTravelPlan } from "pages/DashboardPage/dashboard";
import { SUB_TRAVEL_PLAN_API } from "pages/DashboardPage/dashboard.constant";
import useOptions from "pages/DashboardPage/options/SimpleStackBarChart.options";

interface ISimpleBarChartProps {
    title: string;
    target: string;
    datasetIndex: number;
    setDatasetIndex: React.Dispatch<React.SetStateAction<number>>;
    index: number;
    setIndex: React.Dispatch<React.SetStateAction<number>>;
    date: string;
    setSelectedTime: React.Dispatch<React.SetStateAction<string>>;
}

const SimpleBarChart: React.FC<ISimpleBarChartProps> = ({
    title,
    target,
    datasetIndex,
    setDatasetIndex,
    index,
    setIndex,
    date,
    setSelectedTime
}) => {
    const chartRef = useRef<ChartJS<"bar">>(null);
    const { t } = useTranslation();
    const { options } = useOptions();

    const formattedDate = moment(date).format("YYYY-MM-DD");

    const queryResult = useData<IBodyTravelPlan>(
        `${SUB_TRAVEL_PLAN_API}?date=${formattedDate}&target=${target}`
    );
    const { data, isLoading, isError, error } = queryResult;

    useEffect(() => {
        if (data && datasetIndex !== -1 && index !== -1) {
            const selectedData =
                data.result.data.datasets[datasetIndex]?.data[index];
            setSelectedTime(selectedData?.x || "");
        } else {
            setSelectedTime("");
        }
    }, [data, datasetIndex, index, setSelectedTime]);

    const handleClick = (event: React.MouseEvent<HTMLCanvasElement>) => {
        const chart = chartRef?.current;
        if (chart) {
            const elements = chart.getElementsAtEventForMode(
                event.nativeEvent as unknown as Event,
                "nearest",
                { intersect: true },
                true
            );
            if (elements.length) {
                setDatasetIndex(elements[0]?.datasetIndex ?? -1);
                setIndex(elements[0]?.index ?? -1);
            }
        }
    };

    const handleResetZoom = () => {
        chartRef?.current?.resetZoom();
    };

    const chartData = useMemo<ChartData<"bar"> | null>(() => {
        if (data) {
            const datasets = data.result.data.datasets;
            return {
                ...data,
                datasets: datasets.map((item) => ({
                    ...item,
                    label: t(item.label || "")
                }))
            } as ChartData<"bar">;
        }
        return null;
    }, [data, t]);

    if (isLoading) {
        return (
            <ChartCardContainer minWidth="15.875rem">
                <ChartCardBody>
                    <div className="flex items-center justify-center h-full w-full">
                        <div className="w-[450px] h-[400px] flex items-center justify-center">
                            Loading...
                        </div>
                    </div>
                </ChartCardBody>
            </ChartCardContainer>
        );
    }

    if (isError) {
        return (
            <ChartCardContainer minWidth="15.875rem">
                <ChartCardBody>
                    <div className="flex items-center justify-center h-full w-full">
                        <div className="w-[450px] h-[400px] flex items-center justify-center text-red-500">
                            {error?.message}
                        </div>
                    </div>
                </ChartCardBody>
            </ChartCardContainer>
        );
    }

    return (
        <ChartCardContainer minWidth="100%">
            <div className="flex justify-between items-center">
                <p className="text-sm">{title}</p>
                <button
                    className="bg-blue-500 text-white px-2 py-1 rounded-md"
                    onClick={handleResetZoom}
                >
                    {t("reset-zoom")}
                </button>
            </div>
            <div className="w-full h-full flex items-center pb-6">
                {chartData?.datasets?.length === 0 ? (
                    <div className="w-full h-[400px] flex items-center justify-center">
                        No data
                    </div>
                ) : (
                    chartData && (
                        <Bar
                            data={chartData}
                            options={options}
                            ref={chartRef}
                            onClick={handleClick}
                        />
                    )
                )}
            </div>
        </ChartCardContainer>
    );
};

export default SimpleBarChart;

