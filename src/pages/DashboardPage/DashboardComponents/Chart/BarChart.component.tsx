import { Stack } from "@mui/material";
import { ChartOptions } from "chart.js";
import { FC, useMemo } from "react";
import { Bar } from "react-chartjs-2";

interface IBarChartProps {
    color: string;
}

const BarChart: FC<IBarChartProps> = ({ color }) => {
    const data = useMemo(
        () => ({
            labels: ["11", "12", "13", "14"],
            datasets: [
                {
                    label: "Data Set",
                    data: [1000, 1550, 2540, 950],
                    backgroundColor: color,
                    borderColor: color,
                    borderWidth: 1
                }
            ]
        }),
        [color]
    );

    const options: ChartOptions<"bar"> = useMemo(
        () => ({
            plugins: {
                title: { display: false },
                legend: { display: false },
                zoom: {
                    pan: { enabled: true, mode: "x" },
                    zoom: {
                        wheel: { enabled: true },
                        pinch: { enabled: true },
                        mode: "x"
                    }
                },
                datalabels: { display: false },
                tooltip: {
                    enabled: true,
                    padding: 10,
                    borderWidth: 0,
                    cornerRadius: 4,
                    displayColors: false,
                    titleFont: { size: 16, family: "Prompt" },
                    bodyFont: { size: 15, family: "Prompt" }
                }
            },
            responsive: true,
            maintainAspectRatio: true,
            scales: {
                x: {
                    alignToPixels: true,
                    offset: true,
                    stacked: true,
                    grid: { display: true },
                    ticks: {
                        color: "rgba(170, 170, 170, 1)",
                        font: { size: 13, family: "Prompt" }
                    }
                },
                y: {
                    stacked: true,
                    ticks: {
                        color: "rgba(170, 170, 170, 1)",
                        font: { size: 13, family: "Prompt" }
                    },
                    grid: {
                        display: true,
                        drawOnChartArea: true,
                        drawTicks: true
                    }
                }
            }
        }),
        []
    );

    return (
        <Stack
            direction="row"
            justifyContent="center"
            alignItems="center"
            height="400px"
            maxWidth="calc(100% - 1px)"
        >
            <Bar data={data} options={options} />
        </Stack>
    );
};

export default BarChart;

