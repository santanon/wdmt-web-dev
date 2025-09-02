// import zoomPlugin from "chartjs-plugin-zoom";
import {
    type ChartOptions,
    type ScriptableTooltipContext,
    type TooltipItem
} from "chart.js";
import { useTranslation } from "react-i18next";
import { formatDateTime3 } from "shared/util/format";

// options for the stacked bar chart
const useOptions = () => {
    const { i18n } = useTranslation();
    const options: ChartOptions<"bar"> = {
        plugins: {
            title: {
                display: false
            },
            legend: {
                display: true,
                position: "bottom",
                align: "center",
                labels: {
                    boxWidth: 21,
                    boxHeight: 21,
                    font: {
                        size: 14,
                        family: "Prompt"
                    },
                    useBorderRadius: true,
                    borderRadius: 2
                }
            },
            zoom: {
                pan: {
                    enabled: true,
                    mode: "x"
                },
                zoom: {
                    wheel: {
                        enabled: true
                    },
                    pinch: {
                        enabled: true
                    },
                    mode: "x"
                }
            },
            datalabels: {
                anchor: "center",
                align: "center",
                formatter: (value) => {
                    return typeof value === "object" && value !== null
                        ? value.y
                        : value;
                },
                color: "#fff",
                font: {
                    size: 14,
                    family: "Prompt"
                }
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
                    title: formatTitleCallback
                }
            }
        },
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            x: {
                alignToPixels: true,
                offset: true,
                stacked: true,
                type: "time",
                time: {
                    unit: "hour",
                    displayFormats: {
                        hour: "HH:mm"
                    },
                    parser: "HH:mm"
                },
                grid: {
                    display: true
                },
                ticks: {
                    color: "rgba(170, 170, 170, 1)",
                    font: {
                        size: 13,
                        family: "Prompt"
                    }
                }
            },
            y: {
                stacked: true,
                ticks: {
                    color: "rgba(170, 170, 170, 1)",
                    font: {
                        size: 13,
                        family: "Prompt"
                    }
                },
                grid: {
                    display: true,
                    drawOnChartArea: true,
                    drawTicks: true
                }
            }
        },
        elements: {
            bar: {
                borderRadius: 8,
                inflateAmount: "auto"
            }
        },
        datasets: {
            bar: {
                barPercentage: 1,
                barThickness: 20
            }
        }
    };
    return { options };

    function getTooltipColor(context: ScriptableTooltipContext<"bar">) {
        const tooltipBackgroundColor =
            context.tooltip.labelColors[0].backgroundColor;
        return tooltipBackgroundColor;
    }

    function formatTitleCallback(context: TooltipItem<"bar">[]) {
        const label = formatDateTime3(context[0]?.label, true, i18n.language);
        const time =
            i18n.language === "th"
                ? label.split(" ")[3] + " " + label.split(" ")[4]
                : label.split(" ")[4].replace("at", "At") +
                  " " +
                  label.split(" ")[5];
        return time;
    }
};

export default useOptions;

