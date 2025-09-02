/* eslint-disable @typescript-eslint/no-explicit-any */
import { LocalizationProvider, DateTimePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import dayjs from "dayjs";
import { t } from "i18next";

type Props = {
    label?: string;
    disabled?: boolean;
    disableFuture?: boolean;
    value?: any;
    error?: any;
    minDateTime?: any;
    maxDateTime?: any;
    format?: string;
    onChange?: (newValue: any) => void;
};

const WDatePicker = ({
    label,
    disabled,
    disableFuture = false,
    value = new Date(),
    error,
    minDateTime,
    maxDateTime,
    format = "DD/MM/YYYY HH:mm",
    onChange
}: Props) => {
    const now = dayjs();
    const validMinDateTime = minDateTime ? dayjs(minDateTime) : now;

    return (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DemoContainer components={["DateTimePicker"]}>
                <DateTimePicker
                    disabled={disabled}
                    ampm={false}
                    disableFuture={disableFuture}
                    value={value}
                    minDateTime={validMinDateTime}
                    maxDateTime={maxDateTime}
                    format={format}
                    onChange={(newValue) =>
                        onChange ? onChange(newValue) : null
                    }
                    label={""}
                    componentsProps={{
                        actionBar: { hidden: true }
                    }}
                    slotProps={{
                        textField: {
                            error: error,
                            placeholder: t(label ?? ""),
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
                        },
                        desktopPaper: {
                            sx: {
                                "& .MuiClockPicker-root, & .MuiClockPicker-root + div":
                                    {
                                        display: "none" // Hide both the clock picker and its toolbar
                                    },
                                "& .MuiCalendarOrClockPicker-root": {
                                    display: "none" // Ensures the time section in calendar mode is hidden
                                },
                                "& .MuiPickersToolbar-root": {
                                    display: "none" // Hide the time selection toolbar at the top of the dialog
                                },
                                "& .MuiCalendarPicker-root": {
                                    width: "100%" // Ensure calendar picker uses full width
                                }
                            }
                        }
                    }}
                />
            </DemoContainer>
        </LocalizationProvider>
    );
};

export default WDatePicker;

