import {
    type ChartOptions,
    type ScriptableTooltipContext,
    type TooltipItem
} from "chart.js";
import { addMinutes, format, parse } from "date-fns";
import { useTranslation } from "react-i18next";
import { formatDateTime3 } from "shared/util/format";
import { ITravelPlanResponse } from "../dashboard";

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
                min: "00:00",
                max: "23:59",
                bounds: "ticks",
                alignToPixels: true,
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
                    display: true,
                    color: "rgba(170, 170, 170, 1)",
                    font: {
                        size: 13,
                        family: "Prompt"
                    },
                    autoSkip: false,
                    maxTicksLimit: 24,
                    maxRotation: 0,
                    minRotation: 0,
                    stepSize: 2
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
                inflateAmount: 4
            }
        }
    };

    // Helper function to calculate max time based on unit and scale
    const calculateMaxTime = (
        startTime: string,
        timeUnit: "hour" | "minute",
        timeScale: number
    ): string => {
        const parsedTime = parse(startTime, "HH:mm", new Date());
        const maxTime = addMinutes(
            parsedTime,
            timeUnit === "hour" ? 60 * timeScale : timeScale
        );
        return format(maxTime, "HH:mm");
    };

    // Function to get updated options based on time unit and scale
    const getUpdatedOptions = (
        startTime: string,
        timeUnit: "hour" | "minute",
        timeScale: number
    ): ChartOptions<"bar"> => {
        if (timeUnit === "hour" && timeScale === 24) {
            return options;
        }
        const maxTime = calculateMaxTime(startTime, timeUnit, timeScale);
        let stepSize = 30;
        let maxTicksLimit = 10;
        if (timeUnit === "hour") {
            if (timeScale === 12) {
                maxTicksLimit = 32;
                stepSize = 0.5;
            } else if (timeScale === 6) {
                maxTicksLimit = 32;
                stepSize = 0.5;
            } else if (timeScale === 3) {
                maxTicksLimit = 15;
                stepSize = 0.25;
            } else if (timeScale === 1) {
                maxTicksLimit = 6;
                stepSize = 0.167;
            }
        } else if (timeUnit === "minute") {
            if (timeScale === 5) {
                maxTicksLimit = 6;
                stepSize = 0.0167;
            } else if (timeScale === 10) {
                maxTicksLimit = 11;
                stepSize = 0.0167;
            }
        }
        return {
            ...options,
            scales: {
                x: {
                    type: "time",
                    time: {
                        unit: "hour",
                        displayFormats: {
                            hour: "HH:mm"
                        },
                        parser: "HH:mm"
                    },
                    min: startTime,
                    max: maxTime,
                    bounds: "ticks",
                    alignToPixels: true,
                    stacked: true,
                    grid: {
                        display: true
                    },
                    ticks: {
                        display: true,
                        color: "rgba(170, 170, 170, 1)",
                        font: {
                            size: 13,
                            family: "Prompt"
                        },
                        autoSkip: false,
                        maxRotation: 0,
                        minRotation: 0,
                        maxTicksLimit: maxTicksLimit,
                        stepSize: stepSize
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
            }
        };
    };

    // Function to extract the earliest startTime
    const getEarliestTime = (data: ITravelPlanResponse) => {
        let earliestTime: Date | null = null;

        data?.result?.data?.datasets.forEach((dataset) => {
            dataset.data.forEach((entry) => {
                const time = parse(entry?.x, "HH:mm", new Date());
                if (!earliestTime || time < earliestTime) {
                    earliestTime = time;
                }
            });
        });

        return earliestTime ? format(earliestTime, "HH:mm") : null;
    };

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

    return { options, getUpdatedOptions, getEarliestTime };
};

export default useOptions;
