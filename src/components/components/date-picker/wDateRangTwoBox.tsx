/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/exhaustive-deps */
import * as React from "react";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { LocalizationProvider } from "@mui/x-date-pickers-pro/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers-pro/AdapterDayjs";
import dayjs, { Dayjs } from "dayjs";
import { DateRange } from "@mui/x-date-pickers-pro/models";
import { DateTimePicker } from "@mui/x-date-pickers";
import { t } from "i18next";
interface IWDateRange {
    label?: string;
    disabled?: boolean;
    error?: any;
    format?: string;
    date?: DateRange<Dayjs>;
    onChange: (val: DateRange<Dayjs>) => void;
}

const DateRangeTwoBoxPickerComponent = ({
    date,
    label,
    disabled,
    error,
    format = "DD/MM/YYYY HH:mm",
    onChange
}: // onChange
IWDateRange) => {
    const [valueStart, setValueStart] = React.useState<Dayjs>(dayjs());
    const [valueEnd, setValueEnd] = React.useState<Dayjs>(dayjs());

    const updateStartDate = (val: Dayjs) => {
        if (val) {
            setValueStart(val);
            onChange([valueStart, valueEnd]);
        }
    };
    const updateEndDate = (val: Dayjs) => {
        if (val) {
            setValueEnd(val);
            onChange([valueStart, valueEnd]);
        }
    };

    React.useEffect(() => {
        if (date) {
            // updateDate(date);
        }
    }, [date]);

    return (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
            {/* <DemoContainer components={["SingleInputDateTimeRangeField"]}>
                <DateTimeRangePicker
                    ampm={false}
                    slots={{ field: SingleInputDateTimeRangeField }}
                    localeText={{ start: "เริ่มต้น", end: "สิ้นสุด" }}
                    value={value}
                    onChange={(newValue) => updateDate(newValue)}
                    format="DD/MM/YYYY hh:mm"
                />
            </DemoContainer> */}
            <DemoContainer components={["DateTimePicker"]}>
                <DateTimePicker
                    disabled={disabled}
                    ampm={false}
                    value={valueStart}
                    disableFuture
                    slotProps={{
                        textField: {
                            error: error,
                            sx: {
                                borderRadius: 2.75, // Adjust the value as needed
                                "& .MuiOutlinedInput-root": {
                                    borderRadius: 2.75 // Apply border radius to the input field
                                },
                                "& .MuiInputBase-input": {
                                    padding: "13px 17px" // Adjust the padding as needed
                                }
                            }
                        }
                    }}
                    onChange={(newValue: any) => updateStartDate(newValue)}
                    label={t(label ?? "")}
                    format={format}
                />
            </DemoContainer>
            <DemoContainer components={["DateTimePicker"]}>
                <DateTimePicker
                    disabled={disabled}
                    ampm={false}
                    value={valueEnd}
                    disableFuture
                    slotProps={{
                        textField: {
                            error: error,
                            sx: {
                                borderRadius: 2.75, // Adjust the value as needed
                                "& .MuiOutlinedInput-root": {
                                    borderRadius: 2.75 // Apply border radius to the input field
                                },
                                "& .MuiInputBase-input": {
                                    padding: "13px 17px" // Adjust the padding as needed
                                }
                            }
                        }
                    }}
                    onChange={(newValue: any) => updateEndDate(newValue)}
                    label={t(label ?? "")}
                    format={format}
                />
            </DemoContainer>
        </LocalizationProvider>
    );
};

export default DateRangeTwoBoxPickerComponent;

