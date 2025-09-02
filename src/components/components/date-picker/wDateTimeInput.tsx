/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import {
    LocalizationProvider,
    DatePicker,
    TimePicker
} from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs, { Dayjs } from "dayjs";
import { Box } from "@mui/material";

type Props = {
    label?: string;
    labelTime?: string;
    error?: any;
    disabled?: boolean;
    disableFuture?: boolean;
    value?: Dayjs | null;
    minDateTime?: Dayjs | null;
    maxDateTime?: Dayjs | null;
    dateFormat?: string;
    timeFormat?: string;
    defaultTime?: string;
    onChange?: (newDateTime: Dayjs | null) => void;
};

const DateTimeInput = ({
    label,
    labelTime,
    error,
    disabled = false,
    disableFuture = false,
    value = null,
    minDateTime,
    maxDateTime,
    dateFormat = "DD/MM/YYYY",
    timeFormat = "HH:mm",
    defaultTime = "00:00",
    onChange
}: Props) => {
    const [selectedDate, setSelectedDate] = useState<Dayjs | null>(value);
    const [selectedTime, setSelectedTime] = useState<Dayjs | null>(
        value || dayjs(defaultTime, timeFormat)
    );

    // Sync state with value prop
    useEffect(() => {
        if (value) {
            setSelectedDate(value);
            setSelectedTime(value);
        } else {
            setSelectedDate(null);
            setSelectedTime(null); // Allow time to be null when date is cleared
        }
    }, [value, defaultTime, timeFormat]);

    // Extract minDate and minTime from minDateTime
    const minDate = minDateTime ? minDateTime.startOf("day") : undefined;
    const minTime =
        selectedDate && minDateTime?.isSame(selectedDate, "day")
            ? minDateTime
            : undefined;

    // Extract maxDate and maxTime from maxDateTime
    const maxDate = maxDateTime ? maxDateTime.startOf("day") : undefined;
    const maxTime = maxDateTime ? maxDateTime : undefined;

    const handleDateChange = (newDate: Dayjs | null) => {
        if (!newDate || !newDate.isValid()) return; // Only set date if valid

        setSelectedDate(newDate);

        // Check if the selected time is valid, otherwise default to 00:00
        const time =
            selectedTime &&
            selectedTime.isValid() &&
            !isNaN(selectedTime.hour()) &&
            !isNaN(selectedTime.minute())
                ? selectedTime
                : dayjs(defaultTime, timeFormat);

        if (onChange) {
            // Ensure the time is valid before setting it
            const updatedDateTime = newDate
                .hour(time.hour())
                .minute(time.minute());
            onChange(updatedDateTime);
        }
    };

    const handleTimeChange = (newTime: Dayjs | null) => {
        // Ensure there is a valid selectedDate before handling the time change
        const effectiveDate = selectedDate?.isValid() ? selectedDate : dayjs(); // Default to today if no date is selected

        // Allow clearing of time
        if (!newTime) {
            setSelectedTime(null);
            if (onChange) {
                // When time is cleared, set date to midnight (00:00)
                const updatedDateTime = effectiveDate.hour(0).minute(0); // Default to 00:00
                onChange(updatedDateTime);
            }
            return;
        }

        // If a valid newTime and effectiveDate are present, update the state and call onChange
        setSelectedTime(newTime);
        if (onChange) {
            const updatedDateTime = effectiveDate
                .hour(newTime.hour())
                .minute(newTime.minute());
            onChange(updatedDateTime);
        }
    };

    // Handle when the time picker loses focus
    const handleTimeBlur = () => {
        // Ensure that time is valid when blur happens
        if (selectedTime && !isNaN(selectedTime.hour())) {
            return; // Time is valid, no need to reset
        }

        // If time is invalid or null, reset it to default time
        const defaultTimeValue = dayjs(defaultTime, timeFormat); // Default to 00:00
        setSelectedTime(defaultTimeValue);

        if (onChange && selectedDate) {
            const updatedDateTime = selectedDate
                .hour(defaultTimeValue.hour())
                .minute(defaultTimeValue.minute());
            onChange(updatedDateTime);
        }
    };

    return (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
            <Box
                display="flex"
                gap={1}
                alignItems="center"
                sx={{ marginTop: "5px" }}
            >
                <Box sx={{ width: "60%" }}>
                    <DatePicker
                        disabled={disabled}
                        disableFuture={disableFuture}
                        value={selectedDate}
                        minDate={minDate}
                        maxDate={maxDate}
                        onChange={handleDateChange}
                        format={dateFormat}
                        label={""}
                        slotProps={{
                            textField: {
                                error: error,
                                placeholder: label ?? "",
                                sx: {
                                    borderRadius: 2.75,
                                    "& .MuiOutlinedInput-root": {
                                        borderRadius: 2.75
                                    },
                                    "& .MuiInputLabel-root": {
                                        display: "none"
                                    },
                                    "& .MuiInputBase-input": {
                                        padding: "13px 17px"
                                    }
                                }
                            }
                        }}
                    />
                </Box>

                <Box sx={{ width: "40%" }}>
                    <TimePicker
                        disabled={disabled}
                        value={selectedTime}
                        ampm={false}
                        minTime={minTime}
                        maxTime={maxTime}
                        onChange={handleTimeChange}
                        slotProps={{
                            textField: {
                                onBlur: handleTimeBlur, // Attach onBlur to the TextField
                                error: error,
                                placeholder: labelTime ?? "",
                                sx: {
                                    borderRadius: 2.75,
                                    "& .MuiOutlinedInput-root": {
                                        borderRadius: 2.75
                                    },
                                    "& .MuiInputLabel-root": {
                                        display: "none"
                                    },
                                    "& .MuiInputBase-input": {
                                        padding: "13px 17px"
                                    }
                                }
                            }
                        }}
                        format={timeFormat}
                        label={""}
                    />
                </Box>
            </Box>
        </LocalizationProvider>
    );
};

export default DateTimeInput;

