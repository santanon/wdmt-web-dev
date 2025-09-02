import { Box } from "@mui/material";
import { Chart } from "chart.js";
import { Line } from "react-chartjs-2";

// Custom plugin to draw vertical line
const verticalLinePlugin = {
    id: "verticalLine",
    afterDraw: (chart: Chart) => {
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

const LineChartMultiple = () => {
    const data = {
        labels: [
            "Nov 07 2023",
            "Nov 08 2023",
            "Nov 09 2023",
            "Nov 10 2023",
            "Nov 11 2023",
            "Nov 12 2023",
            "Nov 13 2023"
        ],
        datasets: [
            {
                label: "Dataset 1",
                data: [1000, 1200, 1500, 1300, 1700, 1800, 2000],
                borderColor: "orange",
                backgroundColor: "orange",
                tension: 0.4, // for smooth curves
                fill: false,
                pointRadius: 5,
                pointHoverRadius: 8,
                pointBorderColor: "orange"
            },
            {
                label: "Dataset 2",
                data: [800, 900, 1000, 1100, 1000, 1200, 1300],
                borderColor: "red",
                backgroundColor: "red",
                tension: 0.4,
                fill: false,
                pointRadius: 5,
                pointHoverRadius: 8,
                pointBorderColor: "red"
            },
            {
                label: "Dataset 3",
                data: [700, 800, 850, 900, 950, 980, 1000],
                borderColor: "goldenrod",
                backgroundColor: "goldenrod",
                tension: 0.4,
                fill: false,
                pointRadius: 5,
                pointHoverRadius: 8,
                pointBorderColor: "goldenrod"
            }
        ]
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            title: {
                display: false
            },
            legend: {
                display: true,
                position: "top" as const,
                align: "start" as const,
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
            tooltip: {
                mode: "index" as const,
                intersect: false,
                enabled: true,
                padding: 10,
                borderWidth: 0,
                cornerRadius: 4,
                displayColors: true,
                titleFont: {
                    size: 16,
                    family: "Prompt"
                },
                bodyFont: {
                    size: 15,
                    family: "Prompt"
                }
            },
            zoom: {
                zoom: {
                    wheel: {
                        enabled: false
                    },
                    pinch: {
                        enabled: false
                    }
                }
            },
            datalabels: {
                display: false
            }
        },
        scales: {
            x: {
                grid: {
                    display: true
                }
            },
            y: {
                beginAtZero: true
            }
        },
        hover: {
            mode: "index" as const, // Ensures hover behavior for vertical line
            intersect: false
        }
    };
    return (
        <Box
            sx={{
                width: "100%",
                height: "100%",
                minHeight: "500px",
                maxWidth: "calc(100% - 50px)"
            }}
        >
            <Line
                data={data}
                options={options}
                plugins={[verticalLinePlugin]}
            />
        </Box>
    );
};

export default LineChartMultiple;

