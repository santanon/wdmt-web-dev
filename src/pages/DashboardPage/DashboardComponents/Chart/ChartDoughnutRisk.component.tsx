import { ChartData } from "chart.js";
import { Doughnut } from "react-chartjs-2";
import {
    IChartDoughnutProps,
    ICustomDoughnutDataset
} from "pages/DashboardPage/dashboard";
import useOptions from "pages/DashboardPage/options/doughnutChart.option";
import { useTranslation } from "react-i18next";
import { useMemo } from "react";

export default function ChartDoughnutRisk({
    chartData,
    customOptions
}: IChartDoughnutProps) {
    const { t } = useTranslation();
    const { options: defaultOptions } = useOptions();

    const data: ChartData<"doughnut"> = useMemo(
        () => ({
            labels: chartData.map(({ label }) => t(label)),
            datasets: [
                {
                    label: t("dashboard-number-of-cars"),
                    data: chartData.map(({ value }) => value),
                    backgroundColor: chartData.map(({ color }) => color),
                    cars: chartData.map(({ point }) => point)
                } as ICustomDoughnutDataset
            ]
        }),
        [chartData, t]
    );

    const chartOptions = customOptions || defaultOptions;

    return (
        <div className="w-full h-full flex flex-col items-center justify-center">
            <div className="w-full max-w-[250px] h-[470px] relative">
                <Doughnut data={data} options={chartOptions} />
            </div>
        </div>
    );
}
