import type {
    // Chart,
    ChartOptions,
    // LegendItem,
    ScriptableTooltipContext,
    TooltipItem
} from "chart.js";
import { useTranslation } from "react-i18next";

const useOptions = () => {
    const { t } = useTranslation();
    const options: ChartOptions<"line"> = {
        responsive: true,
        maintainAspectRatio: true,
        elements: {
            line: {
                tension: 0.1,
                borderWidth: 4,
                fill: true
            },
            point: {
                radius: 2,
                pointStyle: "circle",
                borderWidth: 5
            }
        },
        scales: {
            y: {
                title: {
                    display: true,
                    text: t("distance"),
                    color: "rgba(170, 170, 170, 1)",
                    font: {
                        size: 15,
                        family: "Prompt"
                    },
                    align: "center"
                },
                beginAtZero: true,
                grid: {
                    display: true,
                    drawOnChartArea: true,
                    drawTicks: true
                },
                ticks: {
                    color: "rgba(170, 170, 170, 1)",
                    font: {
                        size: 14,
                        family: "Prompt"
                    }
                }
            },
            x: {
                grid: {
                    display: true,
                    drawOnChartArea: false,
                    drawTicks: true
                },
                ticks: {
                    maxRotation: 45,
                    minRotation: 45,
                    color: "rgba(170, 170, 170, 1)",
                    font: {
                        size: 14,
                        family: "Prompt"
                    }
                }
            }
        },
        plugins: {
            datalabels: {
                display: false
            },
            legend: {
                display: true,
                position: "bottom",
                align: "center",
                labels: {
                    boxHeight: 21,
                    boxWidth: 21,
                    padding: 15,
                    color: "rgba(170, 170, 170, 1)",
                    borderRadius: 4,
                    font: {
                        size: 15,
                        family: "Prompt"
                    }
                    // generateLabels: generateLabels,
                }
            },
            tooltip: {
                enabled: true,
                padding: 10,
                borderWidth: 0,
                cornerRadius: 4,
                displayColors: false,
                titleFont: {
                    size: 17,
                    family: "Prompt"
                },
                bodyFont: {
                    size: 16,
                    family: "Prompt"
                },
                backgroundColor: getTooltipColor,
                callbacks: {
                    label: formatLabelCallback
                }
            }
        }
    };

    function getTooltipColor(context: ScriptableTooltipContext<"line">) {
        const tooltipBackgroundColor =
            context.tooltip.labelColors[0].borderColor;
        return tooltipBackgroundColor;
    }

    function formatLabelCallback(context: TooltipItem<"line">) {
        const value = context.parsed.y || 0;
        return `${value} ${t("kilometers")}`;
    }
    // function generateLabels(chart: Chart): LegendItem[] {
    // 	const datasets = chart.data.datasets;
    // 	return datasets.map((dataset, i) => {
    // 		const labelText: string = dataset.label || 'Default label';
    // 		return {
    // 			text: labelText,
    // 			borderRadius: 2,
    // 			fontColor: 'rgba(170, 170, 170, 1)',
    // 			fillStyle: dataset.backgroundColor,
    // 			strokeStyle: 'none',
    // 			lineWidth: 0,
    // 			hidden: !chart.isDatasetVisible(i),
    // 			datasetIndex: i,
    // 		} as LegendItem;
    // 	});
    // }

    return {
        options
    };
};

export default useOptions;
