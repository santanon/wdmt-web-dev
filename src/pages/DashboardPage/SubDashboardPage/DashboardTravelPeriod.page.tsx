import { Stack, Box } from "@mui/material";

import DashboardTable from "../DashboardComponents/Table/DashboardTable.component";
import ChartDisplayTravelPlan from "../DashboardComponents/Chart/ChartDisplayTravelPlan.chart";
import { useState } from "react";
import { format } from "date-fns";

/**
 * * Dashboard#2: Travel Period Page include:
 * * 1. Travel Period Chart for actual planned and predicted plan -- API 2.1
 * * 2. Table for the detail of the travel period -- API 2.2
 */

export default function DashboardTravelPeriod() {
    const [startDate, setStartDate] = useState<Date | null>(new Date());
    const [formattedDate, setFormattedDate] = useState<string>(
        format(new Date(), "yyyy-MM-dd")
    );
    return (
        <section className="dashboardContainer">
            <Stack
                direction="column"
                spacing={1}
                sx={{ width: "100%", height: "100%", margin: 0, flexGrow: 1 }}
            >
                <Box sx={{ width: "100%" }}>
                    <ChartDisplayTravelPlan
                        startDate={startDate}
                        setStartDate={setStartDate}
                        formattedDate={formattedDate}
                        setFormattedDate={setFormattedDate}
                    />
                </Box>
                <Box sx={{ width: "100%" }}>
                    <DashboardTable date={formattedDate} />
                </Box>
            </Stack>
        </section>
    );
}
