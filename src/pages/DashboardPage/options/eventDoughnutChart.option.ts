import type {
    ChartOptions,
    ScriptableTooltipContext,
    TooltipItem
} from "chart.js";
import { ICustomDoughnutDataset } from "../dashboard";
import { useTranslation } from "react-i18next";

interface IEventDoughnutChartOptionsProps {
    color?: string;
}
const useOptions = ({
    color = "#353935"
}: IEventDoughnutChartOptionsProps = {}) => {
    const { t } = useTranslation();
    const options: ChartOptions<"doughnut"> = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            datalabels: {
                color: color,
                font: {
                    size: 14,
                    family: "Prompt"
                },
                formatter: dataLabelsFormatter
            },
            legend: {
                display: true,
                position: "bottom",
                align: "center",
                labels: {
                    boxWidth: 15,
                    padding: 10,
                    usePointStyle: true,
                    pointStyle: "circle",
                    font: {
                        size: 12,
                        family: "Prompt"
                    }
                }
            },
            tooltip: {
                enabled: true,
                padding: 10,
                borderWidth: 0,
                cornerRadius: 4,
                displayColors: false,
                titleColor: color,
                bodyColor: color,
                titleFont: {
                    size: 14,
                    family: "Prompt"
                },
                bodyFont: {
                    size: 12,
                    family: "Prompt"
                },
                backgroundColor: getTooltipColor,
                callbacks: {
                    label: formatLabelCallback
                }
            }
        },
        layout: {
            padding: {
                bottom: 8 // Add some padding at the bottom for legends
            }
        }
    };

    function getTooltipColor(context: ScriptableTooltipContext<"doughnut">) {
        const tooltipBackgroundColor =
            context.tooltip.labelColors[0].backgroundColor;
        return tooltipBackgroundColor;
    }

    function formatLabelCallback(
        context: TooltipItem<"doughnut"> & { dataset: ICustomDoughnutDataset }
    ) {
        const label = context?.label || "";
        const value = context?.parsed || 0;
        const dataset = context?.dataset;
        const carsInfo = dataset?.cars ? dataset?.cars[context.dataIndex] : 0;
        return `${t(label)}: ${value}% - ${carsInfo.toLocaleString()} ${t(
            "dashboard-suffix-car"
        )}`;
    }

    function dataLabelsFormatter(value: number | string) {
        // Don't display the label if the value is 0
        return Number(value) !== 0 ? `${value}%` : null;
    }

    return {
        options
    };
};

export default useOptions;
