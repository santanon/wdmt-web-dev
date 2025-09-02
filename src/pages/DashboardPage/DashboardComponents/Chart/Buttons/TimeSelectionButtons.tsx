import React from "react";
import { Button, Stack } from "@mui/material";

interface TimeOption {
    label: string;
    value: string;
}

interface TimeSelectionButtonsProps {
    times: TimeOption[];
    selectedTime: string;
    onTimeSelect: (value: string) => void;
}

const TimeSelectionButtons: React.FC<TimeSelectionButtonsProps> = ({
    times,
    selectedTime,
    onTimeSelect
}) => {
    return (
        <Stack direction="row" spacing={1}>
            {times.map((time) => (
                <Button
                    key={time.value}
                    variant={
                        selectedTime === time.value ? "contained" : "outlined"
                    }
                    onClick={() => onTimeSelect(time.value)}
                >
                    {time.label} ชม.
                </Button>
            ))}
        </Stack>
    );
};

export default TimeSelectionButtons;
