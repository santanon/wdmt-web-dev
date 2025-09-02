import type {
    ChartOptions,
    ScriptableTooltipContext,
    TooltipItem
} from "chart.js";
import { ICustomDoughnutDataset } from "../dashboard";
import { useTranslation } from "react-i18next";

const useOptions = () => {
    const { t } = useTranslation();
    const options: ChartOptions<"doughnut"> = {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
            datalabels: {
                color: "#fff",
                font: {
                    size: 16,
                    family: "Prompt"
                },
                formatter: dataLabelsFormatter
            },
            legend: {
                display: false
            },
            tooltip: {
                enabled: true,
                padding: 10,
                borderWidth: 0,
                cornerRadius: 4,
                displayColors: false,
                titleFont: {
                    size: 16,
                    family: "Prompt"
                },
                bodyFont: {
                    size: 15,
                    family: "Prompt"
                },
                backgroundColor: getTooltipColor,
                callbacks: {
                    label: formatLabelCallback
                }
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
