import { Box, Divider, Stack } from "@mui/material";
import { OVERVIEW_VEHICLE_SUMMARY_API } from "pages/DashboardPage/dashboard.constant";
import { useTranslation } from "react-i18next";
import DashboardOverviewTable from "../Table/DashboardOverviewTable.component";
import ChartRiskSummary from "./ChartRiskSummary.chart ";
import RetroRiskChart from "./RetroRiskChart.chart";

const RiskDashboard = () => {
    const { t, i18n } = useTranslation();
    const language = i18n.language;

    return (
        <div className="bg-white p-6 rounded-lg shadow-md flex flex-col space-y-4">
            <h2 className="text-xl font-bold mb-4">{t("risk")}</h2>
            <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                spacing={4}
                sx={{ width: "100%", height: "100%" }}
            >
                <Box sx={{ width: "70%", height: "100%" }}>
                    <RetroRiskChart />
                </Box>
                <Box sx={{ width: "30%", height: "100%" }}>
                    <ChartRiskSummary
                        endpoint={`${OVERVIEW_VEHICLE_SUMMARY_API}?eventType=risk&language=${language}`}
                    />
                </Box>
            </Stack>
            <Divider />
            <Box>
                <h2 className="text-xl font-bold mb-4 mt-2">
                    {t("risk-dashboard-table-title")}
                </h2>
                <DashboardOverviewTable
                    endpoint={`${OVERVIEW_VEHICLE_SUMMARY_API}?eventType=risk&language=${language}&isTable=true`}
                />
            </Box>
        </div>
    );
};

export default RiskDashboard;

