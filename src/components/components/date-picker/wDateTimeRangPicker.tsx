/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";
import { Dayjs } from "dayjs";
import { Paper, Stack, styled } from "@mui/material";
import WDatePicker from "./wDatePicker.tsx";

const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.mode === "dark" ? "#1A2027" : "#fff",
    ...theme.typography.body2,
    padding: theme.spacing(1),
    textAlign: "center",
    color: theme.palette.text.secondary
}));

type DateRangePickerCustomProp = {
    label?: string;
    disabled?: boolean;
    value?: any;
    error?: any;
    format?: string;
    onChange?: (newValue: any) => void;
};

const DateRangePickerCustom: React.FC = ({
    onChange
}: DateRangePickerCustomProp) => {
    const [startDate, setStartDate] = useState<Dayjs | null>(null);
    const [endDate, setEndDate] = useState<Dayjs | null>(null);

    const onStartDateChange = (newValue: any) => {
        onChange ? onChange(newValue) : null;
        setStartDate(newValue);
    };
    const onEndDateChange = (newValue: any) => {
        onChange ? onChange(newValue) : null;
        setEndDate(newValue);
    };

    return (
        <Stack direction={"row"}>
            <Item>
                <WDatePicker
                    label="เริ่มต้น"
                    value={startDate}
                    onChange={(val) => onStartDateChange(val)}
                />
            </Item>
            <Item>
                <WDatePicker
                    label="สิ้นสุด"
                    value={endDate}
                    onChange={(val) => onEndDateChange(val)}
                />
            </Item>
        </Stack>
    );
};

export default DateRangePickerCustom;

