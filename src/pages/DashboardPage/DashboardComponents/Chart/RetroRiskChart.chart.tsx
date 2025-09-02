import React from "react";
import { Box } from "@mui/material";
import RiskLineChart from "./RiskLineChart.component";

const RetroRiskChart: React.FC = () => {
    return (
        <Box sx={{ width: "100%", height: "100%", maxHeight: "550px" }}>
            <RiskLineChart />
        </Box>
    );
};

export default RetroRiskChart;

