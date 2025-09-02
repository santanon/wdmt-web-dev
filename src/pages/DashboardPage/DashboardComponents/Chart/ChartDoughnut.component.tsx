import { useState } from "react";

import { ChartData } from "chart.js";
import { Doughnut } from "react-chartjs-2";

import ChartCustomLegends from "./ChartCustomLegends.component";

import {
    IChartDoughnutProps,
    ICustomDoughnutDataset
} from "pages/DashboardPage/dashboard";
import { useTranslation } from "react-i18next";
import useOptions from "pages/DashboardPage/options/doughnutChart.option";

export default function ChartDoughnut({
    chartData,
    isLegendRight,
    maxWidth,
    gap,
    isCentered
}: IChartDoughnutProps) {
    const [visibility, setVisibility] = useState(chartData.map(() => true));
    const { t } = useTranslation();
    const { options } = useOptions();

    function toggleVisibility(index: number) {
        setVisibility((currentVisibility) => {
            const newVisibility = currentVisibility.slice();
            newVisibility[index] = !newVisibility[index];
            return newVisibility;
        });
    }

    const data: ChartData<"doughnut"> = {
        labels: chartData.map((data) => t(data?.label)),
        datasets: [
            {
                label: t("dashboard-number-of-cars"),
                data: chartData.map((data, index) =>
                    visibility[index] ? data?.value : 0
                ),
                backgroundColor: chartData.map((data) => data?.color),
                cars: chartData.map((data) => data?.point)
            } as ICustomDoughnutDataset
        ]
    };

    let wrapperClass = "";
    if (isLegendRight) {
        wrapperClass = `h-full w-full max-w-[${maxWidth}] flex lg:flex-row flex-col items-center justify-between`;
    } else if (isCentered) {
        wrapperClass = `h-full flex w-[600px] flex-row items-center justify-around`;
    } else {
        wrapperClass = "h-full flex flex-col items-center justify-around";
    }

    return (
        <div className={wrapperClass}>
            <div className={`flex items-center max-w-[350px] mr-${gap}`}>
                <Doughnut data={data} options={options} />
            </div>
            <ChartCustomLegends
                labels={data?.labels}
                datasets={data?.datasets}
                toggleVisibility={toggleVisibility}
                isLegendRight={isLegendRight}
            />
        </div>
    );
}
