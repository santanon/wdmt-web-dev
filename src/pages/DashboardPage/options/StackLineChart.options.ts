import {
    ChartOptions,
    Chart as ChartJS,
    ScaleOptionsByType,
    TimeScale
} from "chart.js";
import { useCallback } from "react";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

interface DataPoint {
    x: string;
    y: number;
}

interface Dataset {
    data: DataPoint[];
    [key: string]: unknown;
}

interface ChartData {
    datasets: Dataset[];
}

interface ExtendedTimeScale extends TimeScale {
    ticks: TimeScale["ticks"] & {
        maxTicksLimit?: number;
        stepSize?: number;
    };
}

const useStackLineChartOptions = () => {
    const baseOptions: ChartOptions<"line"> = {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
            mode: "x",
            intersect: false
        },
        scales: {
            x: {
                type: "time",
                time: {
                    unit: "minute",
                    displayFormats: {
                        minute: "HH:mm"
                    }
                },
                min: "00:00",
                max: "23:59",
                grid: {
                    display: true
                },
                ticks: {
                    display: true,
                    color: "rgba(170, 170, 170, 1)",
                    font: {
                        size: 12,
                        family: "Prompt"
                    },
                    maxTicksLimit: 24
                }
            },
            y: {
                beginAtZero: true,
                grid: {
                    display: true
                },
                ticks: {
                    color: "rgba(0, 0, 0, 0.6)",
                    font: {
                        size: 12,
                        family: "Prompt"
                    },
                    stepSize: 1
                }
            }
        },
        plugins: {
            datalabels: {
                display: false
            },
            legend: {
                display: true,
                position: "top",
                align: "start",
                labels: {
                    usePointStyle: true,
                    pointStyle: "rect",
                    padding: 20,
                    font: {
                        size: 13,
                        family: "Prompt"
                    }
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
            tooltip: {
                callbacks: {
                    title: (context) => {
                        if (context[0]) {
                            const date = new Date(context[0].parsed.x);
                            return date
                                .toLocaleString("en-GB", {
                                    day: "2-digit",
                                    month: "2-digit",
                                    year: "numeric",
                                    hour: "2-digit",
                                    minute: "2-digit",
                                    hour12: false
                                })
                                .replace(",", "");
                        }
                        return "";
                    }
                }
            }
        },
        elements: {
            line: {
                tension: 0.1
            }
        }
    };

    const getEarliestTime = (data: ChartData): Date | null => {
        let earliestTime: Date | null = null;

        data.datasets.forEach((dataset: Dataset) => {
            dataset.data.forEach((entry: DataPoint) => {
                if (entry.y > 0) {
                    const time = new Date(entry.x);
                    if (!earliestTime || time < earliestTime) {
                        earliestTime = time;
                    }
                }
            });
        });

        return earliestTime;
    };

    const getUpdatedOptions = (
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        data: any,
        selectedTimeOverview: string
    ): ChartOptions<"line"> => {
        dayjs.extend(utc);
        dayjs.extend(timezone);

        const options: ChartOptions<"line"> = { ...baseOptions };
        const earliestTime = getEarliestTime(data);

        if (earliestTime) {
            options.scales = options.scales ?? {};
            options.scales.x = options.scales.x ?? {};

            const localEarliestTime = dayjs(earliestTime).local();
            options.scales.x.min = localEarliestTime.format(
                "YYYY-MM-DDTHH:mm:ss"
            );
            console.log("earliestTime", options.scales.x.min);

            const max1 = localEarliestTime
                .add(1, "hour")
                .format("YYYY-MM-DD HH:mm:ss");
            console.log("max1", max1);

            let maxTicksLimit = 24;
            let stepSize: number | undefined;

            switch (selectedTimeOverview) {
                case "1":
                    options.scales.x.max = localEarliestTime
                        .add(1, "hour")
                        .format("YYYY-MM-DDTHH:mm:ss");
                    maxTicksLimit = 6;
                    stepSize = 10;
                    break;
                case "3":
                    options.scales.x.max = localEarliestTime
                        .add(3, "hour")
                        .format("YYYY-MM-DDTHH:mm:ss");
                    maxTicksLimit = 15;
                    stepSize = 15;
                    break;
                case "6":
                    options.scales.x.max = localEarliestTime
                        .add(6, "hour")
                        .format("YYYY-MM-DDTHH:mm:ss");
                    maxTicksLimit = 32;
                    stepSize = 30;
                    break;
                case "12":
                    options.scales.x.max = localEarliestTime
                        .add(12, "hour")
                        .format("YYYY-MM-DDTHH:mm:ss");
                    maxTicksLimit = 32;
                    stepSize = 30;
                    break;
                default:
                    options.scales.x.max = localEarliestTime
                        .add(24, "hour")
                        .format("YYYY-MM-DDTHH:mm:ss");
            }

            // Apply the new maxTicksLimit and stepSize to the x-axis ticks
            if (options.scales?.x) {
                const xScale = options.scales.x as ScaleOptionsByType<"time"> &
                    ExtendedTimeScale;
                xScale.ticks.maxTicksLimit = maxTicksLimit;
                xScale.ticks.stepSize = stepSize ?? 1; // Provide a default value of 1
            }
        }

        return options;
    };

    const verticalLinePlugin = {
        id: "verticalLine",
        afterDraw: (chart: ChartJS) => {
            const activeElements = chart.tooltip?.getActiveElements();
            if (activeElements && activeElements.length) {
                const ctx = chart.ctx;
                const activePoint = activeElements[0].element;
                const x = activePoint.x;
                const topY = chart.scales.y.top;
                const bottomY = chart.scales.y.bottom;

                // Set line style
                ctx.save();
                ctx.beginPath();
                ctx.moveTo(x, topY);
                ctx.lineTo(x, bottomY);
                ctx.lineWidth = 2;
                ctx.strokeStyle = "rgba(0,0,0,0.1)"; // Vertical line color
                ctx.stroke();
                ctx.restore();

                // Position tooltip to the right
                const tooltip = chart.tooltip;
                if (tooltip) {
                    tooltip.setActiveElements(activeElements, {
                        x: x + 10, // Offset to the right
                        y: activePoint.y
                    });
                }
            }
        }
    };

    const processData = useCallback((data: DataPoint[]) => {
        const processedData = data.map((point: DataPoint) => ({
            x: new Date(point.x).getTime(),
            y: point.y
        }));

        // Add zero points at the start and end
        if (processedData.length > 0) {
            const firstPoint = processedData[0];
            const lastPoint = processedData[processedData.length - 1];

            processedData.unshift({ x: firstPoint.x, y: 0 });
            processedData.push({ x: lastPoint.x, y: 0 });
        }

        return processedData;
    }, []);

    const getLineProperties = (selectedTimeOverview: string) => {
        if (selectedTimeOverview === "1") {
            return {
                lineWidth: 2,
                pointRadius: 2,
                pointHoverRadius: 6
            };
        }
        if (selectedTimeOverview === "3") {
            return {
                lineWidth: 2,
                pointRadius: 2,
                pointHoverRadius: 6
            };
        }
        if (selectedTimeOverview === "6") {
            return {
                lineWidth: 1,
                pointRadius: 1,
                pointHoverRadius: 6
            };
        }
        return {
            lineWidth: 1,
            pointRadius: 1,
            pointHoverRadius: 6
        };
    };

    return {
        baseOptions,
        getUpdatedOptions,
        verticalLinePlugin,
        processData,
        getLineProperties
    };
};

export default useStackLineChartOptions;

