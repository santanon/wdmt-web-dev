import {
    Box,
    Button,
    SelectChangeEvent,
    Stack,
    Typography
} from "@mui/material";
import { Chart as ChartJS } from "chart.js";
import { format } from "date-fns";

import React, { useRef, useState } from "react";

import "react-datepicker/dist/react-datepicker.css";
import { useTranslation } from "react-i18next";
import ChartCardBody from "./ChartCardBody.component";
import ChartCardContainer from "./ChartCardContainer.component";
import StackedBarChart from "./StackedBarChart.component";
import DatePickerDropdown from "../Dropdown/DatePickerDropdown";
import TypeSelectDropdown from "../Dropdown/TypeSelectDropdown";
import TimeUnitSelectDropdown from "../Dropdown/TimeUnitSelectDropdown";
import TimeScaleSelectDropdown from "../Dropdown/TimeScaleSelectDropdown";

interface IChartDisplayTravelPlanProps {
    startDate: Date | null;
    setStartDate: React.Dispatch<React.SetStateAction<Date | null>>;
    formattedDate: string;
    setFormattedDate: React.Dispatch<React.SetStateAction<string>>;
}
const ChartDisplayTravelPlan = ({
    startDate,
    setStartDate,
    formattedDate,
    setFormattedDate
}: IChartDisplayTravelPlanProps) => {
    const chartRef = useRef<ChartJS<"bar">>(null);

    const [dataType, setDataType] = useState("all");
    const [timeUnit, setTimeUnit] = useState<"hour" | "minute">("hour");
    const [timeScale, setTimeScale] = useState<number>(24);

    const { t } = useTranslation();

    const handleChangeDate = (date: Date | null) => {
        setStartDate(date);
        setFormattedDate(date ? format(date, "yyyy-MM-dd") : "");
    };

    const handleChangeType = (event: SelectChangeEvent<string>) => {
        setDataType(event?.target?.value);
    };

    const handleResetZoom = () => {
        if (chartRef?.current) {
            chartRef?.current.resetZoom();
        }
    };

    const handleChangeTimeUnit = (
        event: SelectChangeEvent<"hour" | "minute">
    ) => {
        setTimeUnit(event?.target?.value as "hour" | "minute");
        if (event?.target?.value === "minute") {
            setTimeScale(5);
        } else {
            setTimeScale(24);
        }
    };

    const handleChangeTimeScale = (event: SelectChangeEvent<string>) => {
        setTimeScale(parseInt(event?.target?.value, 10));
    };

    const timeScaleOptions = timeUnit === "hour" ? [1, 3, 6, 12, 24] : [5, 10];

    return (
        <React.Fragment>
            <Stack
                direction="row"
                spacing={1}
                sx={{
                    width: "100%",
                    height: "50px",
                    margin: 0,
                    justifyContent: "center",
                    alignItems: "center",
                    borderTopLeftRadius: 4,
                    borderTopRightRadius: 4
                }}
                px={4}
                py={4}
                bgcolor={"rgba(242, 242, 242, 1)"}
            >
                <Box sx={{ flex: 1, width: "30%" }}>
                    <Typography
                        color={"rgba(0, 62, 81, 1)"}
                        fontSize={16}
                        alignItems="center"
                    >
                        {t("dashboard-in-out-time")}
                    </Typography>
                </Box>
                <Stack
                    direction={"row"}
                    alignItems="center"
                    sx={{ flex: 3 }}
                    gap={3}
                >
                    <Box sx={{ flexGrow: 1 }}>
                        <DatePickerDropdown
                            startDate={startDate}
                            handleChangeDate={handleChangeDate}
                        />
                    </Box>
                    <Box sx={{ flexGrow: 1 }}>
                        <TypeSelectDropdown
                            dataType={dataType}
                            handleChangeType={handleChangeType}
                        />
                    </Box>
                    <Box sx={{ flexGrow: 1 }}>
                        <TimeUnitSelectDropdown
                            value={timeUnit}
                            onChange={handleChangeTimeUnit}
                        />
                    </Box>
                    <Box sx={{ flexGrow: 1 }}>
                        <TimeScaleSelectDropdown
                            timeUnit={timeUnit}
                            timeScale={timeScale}
                            onChange={handleChangeTimeScale}
                            timeScaleOptions={timeScaleOptions}
                        />
                    </Box>
                    <Box sx={{ flexGrow: 0 }}>
                        <Button variant="outlined" onClick={handleResetZoom}>
                            {t("Reset")}
                        </Button>
                    </Box>
                </Stack>
            </Stack>
            <ChartCardContainer minWidth="44.125rem" noTopBorder>
                <ChartCardBody>
                    <div className="card-body-content flex items-center justify-center">
                        <StackedBarChart
                            chartRef={chartRef}
                            date={formattedDate}
                            type={dataType}
                            timeUnit={timeUnit}
                            timeScale={timeScale}
                        />
                    </div>
                </ChartCardBody>
            </ChartCardContainer>
        </React.Fragment>
    );
};

export default ChartDisplayTravelPlan;
