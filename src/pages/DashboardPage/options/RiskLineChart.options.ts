import { ChartOptions, Chart as ChartJS } from "chart.js";
import { useTranslation } from "react-i18next";

const useRiskLineChartOptions = () => {
    const { t } = useTranslation();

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
                grid: {
                    display: true
                },
                ticks: {
                    display: true,
                    color: "rgba(170, 170, 170, 1)",
                    font: {
                        size: 12,
                        family: "Prompt"
                    }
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
                    stepSize: 2
                },
                title: {
                    display: true,
                    text: t("number-of-vehicle-history"),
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
                tension: 0.1,
                borderWidth: 1,
                fill: true
            },
            point: {
                radius: 0,
                hitRadius: 10
            }
        },
        animation: {
            duration: 0
        }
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
            }
        }
    };

    return {
        baseOptions,
        verticalLinePlugin
    };
};

export default useRiskLineChartOptions;

