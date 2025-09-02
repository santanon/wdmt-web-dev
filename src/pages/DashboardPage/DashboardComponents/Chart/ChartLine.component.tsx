import { ChartData } from "chart.js";
import { Line } from "react-chartjs-2";

import {
    type ILineChartDataSetup,
    type IChartLineProps
} from "pages/DashboardPage/dashboard";
import { useTranslation } from "react-i18next";
import useOptions from "pages/DashboardPage/options/lineChart.option";

export default function ChartLine({ chartData }: IChartLineProps) {
    const { t } = useTranslation();
    const { options } = useOptions();
    const dataSetup: ILineChartDataSetup = {
        totalDistance: {
            backgroundColor: "rgba(131, 168, 98, 0.35)",
            borderColor: "rgba(131, 168, 98, 1)",
            pointBackgroundColor: "rgba(131, 168, 98, 1)",
            pointBorderColor: "rgba(131, 168, 98, 1)",
            pointHoverBackgroundColor: "rgba(131, 168, 98, 1)",
            pointHoverBorderColor: "rgba(131, 168, 98, 1)",
            legend: t("dashboard-total-travel-distance")
        },
        totalPlanDistance: {
            backgroundColor: "rgba(255, 169, 39, 0.35)",
            borderColor: "rgba(255, 169, 39, 1)",
            pointBackgroundColor: "rgba(255, 169, 39, 1)",
            pointBorderColor: "rgba(255, 169, 39, 1)",
            pointHoverBackgroundColor: "rgba(255, 169, 39, 1)",
            pointHoverBorderColor: "rgba(255, 169, 39, 1)",
            legend: t("dashboard-total-plan-distance")
        }
    };
    const data: ChartData<"line"> = {
        labels: chartData.labels,
        datasets: chartData.datasets.map((dataset) => {
            const label = dataset.label as keyof ILineChartDataSetup;
            return {
                label: dataSetup[label].legend,
                data: dataset.data,
                backgroundColor: dataSetup[label].backgroundColor,
                borderColor: dataSetup[label].borderColor,
                pointBorderColor: dataSetup[label].pointBorderColor,
                pointHoverBackgroundColor:
                    dataSetup[label].pointHoverBackgroundColor,
                pointHoverBorderColor: dataSetup[label].pointHoverBorderColor
            };
        })
    };
    return (
        <div className="flex items-center justify-center w-full h-full">
            <div className="flex items-center justify-center w-full h-full max-h-[450px]">
                <Line data={data} options={options} />
            </div>
        </div>
    );
}
