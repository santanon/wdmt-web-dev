/* eslint-disable react-hooks/exhaustive-deps */
import * as React from "react";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { LocalizationProvider } from "@mui/x-date-pickers-pro/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers-pro/AdapterDayjs";
import { DateRangePicker } from "@mui/x-date-pickers-pro/DateRangePicker";
import { Dayjs } from "dayjs";
import { DateRange } from "@mui/x-date-pickers-pro/models";
import { SingleInputDateRangeField } from "@mui/x-date-pickers-pro/SingleInputDateRangeField";
interface IWDateRange {
    date?: DateRange<Dayjs>;
    onChange: (val: DateRange<Dayjs>) => void;
}

const DateRangePickerComponent = ({ date, onChange }: IWDateRange) => {
    const [value, setValue] = React.useState<DateRange<Dayjs>>([null, null]);

    const updateDate = (val: DateRange<Dayjs>) => {
        if (val) {
            setValue(val);
            onChange(val);
        }
    };

    React.useEffect(() => {
        if (date) {
            updateDate(date);
        }
    }, [date]);

    return (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DemoContainer components={["DateRangePicker"]}>
                <DateRangePicker
                    slots={{ field: SingleInputDateRangeField }}
                    localeText={{ start: "เริ่มต้น", end: "สิ้นสุด" }}
                    value={value}
                    onChange={(newValue) => updateDate(newValue)}
                    format="DD/MM/YYYY"
                />
            </DemoContainer>
        </LocalizationProvider>
    );
};

export default DateRangePickerComponent;

