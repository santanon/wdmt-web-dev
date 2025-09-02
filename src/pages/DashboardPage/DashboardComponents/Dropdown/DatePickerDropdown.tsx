import React, { useEffect, useState } from "react";
import DatePicker from "react-datepicker";
import { IDatePickerDropdownProps } from "pages/DashboardPage/dashboard";
import { useTranslation } from "react-i18next";
import { enUS, th } from "date-fns/locale";
import "react-datepicker/dist/react-datepicker.css";

const DatePickerDropdown: React.FC<IDatePickerDropdownProps> = ({
    startDate,
    handleChangeDate,
    showTimeSelect
}) => {
    const { i18n } = useTranslation();
    const locale = i18n.language === "th" ? th : enUS;
    const [displayDate, setDisplayDate] = useState<Date | null>(startDate);

    useEffect(() => {
        if (startDate) {
            const adjustedDate = new Date(startDate);
            if (i18n.language === "th") {
                adjustedDate.setFullYear(adjustedDate.getFullYear() + 543);
            }
            setDisplayDate(adjustedDate);
        }
    }, [startDate, i18n.language]);

    const handleDateChange = (date: Date) => {
        if (date) {
            const adjustedDate = new Date(date);
            if (i18n.language === "th") {
                adjustedDate.setFullYear(adjustedDate.getFullYear() - 543);
            }
            handleChangeDate(adjustedDate);
        }
    };

    return (
        <DatePicker
            selected={displayDate}
            onChange={handleDateChange}
            showIcon
            showTimeSelect={showTimeSelect}
            dateFormat={
                showTimeSelect
                    ? i18n.language === "th"
                        ? "dd MMMM yyyy เวลา HH:mm" // Thai format
                        : "dd MMMM yyyy 'at' HH:mm" // English format
                    : i18n.language === "th"
                    ? "dd MMMM yyyy" // Thai format
                    : "dd MMMM yyyy" // English format
            }
            wrapperClassName="date-picker"
            locale={locale}
        />
    );
};

export default DatePickerDropdown;

