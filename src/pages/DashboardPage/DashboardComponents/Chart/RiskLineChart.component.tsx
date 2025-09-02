import React from "react";
import { Line } from "react-chartjs-2";
import { Alert, Box, Skeleton, Typography } from "@mui/material";
import useRiskLineChartOptions from "../../options/RiskLineChart.options";
import "chartjs-adapter-date-fns";
import { useTranslation } from "react-i18next";
import { Chart as ChartJS } from "chart.js";
import { useFetchRiskData } from "pages/DashboardPage/hooks/useFetchRiskData";

const RiskLineChart: React.FC = () => {
    const { t } = useTranslation();
    const { eventData, isLoading, error } = useFetchRiskData();
    const { baseOptions } = useRiskLineChartOptions();

    const options = baseOptions;
    const verticalHoverLine = {
        id: "verticalHoverLine",
        beforeDatasetsDraw(chart: ChartJS) {
            const {
                ctx,
                chartArea: { top, bottom }
            } = chart;
            ctx.save();
            chart
                .getDatasetMeta(0)
                .data.forEach((dataPoint: { x: number; active: boolean }) => {
                    if (dataPoint.active) {
                        ctx.beginPath();
                        ctx.moveTo(dataPoint.x, top);
                        ctx.lineTo(dataPoint.x, bottom);
                        ctx.strokeStyle = "rgba(0,0,0,0.3)";
                        ctx.stroke();
                    }
                });
        }
    };

    if (isLoading) {
        return <Skeleton variant="rectangular" width="100%" height="500px" />;
    }

    if (error) {
        return (
            <Alert
                severity="error"
                className="w-full h-[300px] flex flex-row items-center justify-center"
            >
                <Typography variant="h6" className="text-2xl">
                    {t("error-occur")}
                </Typography>
                <Typography className="text-md">{t("system-error")}</Typography>
            </Alert>
        );
    }

    return (
        <Box
            sx={{
                width: "100%",
                height: "500px",
                padding: "20px",
                backgroundColor: "white",
                borderRadius: "8px",
                boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)"
            }}
        >
            <Line
                options={options}
                data={eventData?.result || { datasets: [] }}
                plugins={[verticalHoverLine]}
            />
        </Box>
    );
};

export default RiskLineChart;

