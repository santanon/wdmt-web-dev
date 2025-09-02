import { Stack, Box } from "@mui/material";
import ChartVehicleStatus from "../DashboardComponents/Chart/ChartVehicleStatus.chart";
import ChartPlanStatus from "../DashboardComponents/Chart/ChartPlanStatus.chart";
import ChartDistanceComparison from "../DashboardComponents/Chart/ChartDistanceComparison.chart";

/**
 * * Dashboard#1 - Road Trip Plan Page include:
 * * 1. Vehicle Status Chart -- API 1.1
 * * 2. Road Trip Plan Status Chart -- API 1.2
 * * 3. Round Trip Distance Comparison Chart -- API 1.3
 */

export default function DashboardRoadTripPlanPage() {
    return (
        <section className="dashboardContainer">
            <Stack
                direction="column"
                spacing={1}
                sx={{ width: "100%", height: "100%", margin: 0 }}
            >
                <Stack
                    direction="row"
                    justifyContent="space-between"
                    spacing={1}
                    sx={{ width: "100%", flexGrow: 1 }}
                >
                    <Box sx={{ minWidth: "calc(50% - 8px)" }}>
                        <ChartVehicleStatus />
                    </Box>
                    <Box sx={{ minWidth: "calc(50% - 8px)" }}>
                        <ChartPlanStatus />
                    </Box>
                </Stack>
                <Box sx={{ width: "100%", my: 2 }}>
                    <ChartDistanceComparison />
                </Box>
            </Stack>
        </section>
    );
}
