import { Stack, Box, Divider } from "@mui/material";
import DashboardTable from "../DashboardComponents/Table/DashboardTable.component";
import ChartActivityOverview from "../DashboardComponents/Chart/ChartActivityOverview.chart";
import ChartAndTable from "../DashboardComponents/Chart/ChartAndTable.chart";
import { useCallback, useState } from "react";
import DatePickerDropdown from "../DashboardComponents/Dropdown/DatePickerDropdown";
import moment from "moment-timezone";

/**
 * * Dashboard#3: Transport Activity Page include:
 * * 1. Doughnut Chart for overview of the transport activity
 * * 2. Bar Chart and Table for the detail of the transport activity
 * * 3. Table for Transport Activity
 */
const DashboardTransportActivityPage = () => {
    const currentDateTime = moment().tz("Asia/Bangkok").toDate();
    const [startDate, setStartDate] = useState<Date | null>(currentDateTime);
    const [formattedDate, setFormattedDate] = useState<string>(
        moment(currentDateTime)
            .tz("Asia/Bangkok")
            .format("YYYY-MM-DD HH:mm:ss.SSS")
    );

    const handleChangeDate = useCallback((date: Date | null) => {
        setStartDate(date);
        if (date) {
            setFormattedDate(
                moment(date)
                    .tz("Asia/Bangkok")
                    .format("YYYY-MM-DD HH:mm:ss.SSS")
            );
        } else {
            setFormattedDate("");
        }
    }, []);

    return (
        <section className="dashboardContainer">
            <Box
                sx={{
                    width: "100%",
                    height: "100%",
                    margin: 0,
                    float: "right"
                }}
            >
                <DatePickerDropdown
                    startDate={startDate}
                    handleChangeDate={handleChangeDate}
                    showTimeSelect
                />
            </Box>
            <Stack
                direction="column"
                spacing={3}
                sx={{ width: "100%", height: "100%", margin: 0, flexGrow: 1 }}
            >
                <Box sx={{ width: "100%" }}>
                    {/* ChartDisplayTransportActivity */}
                    <ChartActivityOverview date={formattedDate} />
                </Box>
                <Divider />
                <Box sx={{ width: "100%" }}>
                    {/* Dashboard + Table */}
                    <ChartAndTable date={formattedDate} />
                </Box>
                <Divider />
                <Box sx={{ width: "100%" }}>
                    <DashboardTable
                        date={moment(formattedDate).format("YYYY-MM-DD")}
                    />
                </Box>
            </Stack>
        </section>
    );
};

export default DashboardTransportActivityPage;
