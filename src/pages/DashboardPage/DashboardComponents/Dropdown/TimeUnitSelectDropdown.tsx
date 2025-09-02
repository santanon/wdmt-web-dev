import {
    FormControl,
    InputLabel,
    MenuItem,
    Select,
    SelectChangeEvent
} from "@mui/material";
import { useTranslation } from "react-i18next";

interface ITimeUnitSelectDropdownProps {
    value: "hour" | "minute";
    onChange: (event: SelectChangeEvent<"hour" | "minute">) => void;
}

const TimeUnitSelectDropdown: React.FC<ITimeUnitSelectDropdownProps> = ({
    value,
    onChange
}) => {
    const { t } = useTranslation();
    return (
        <FormControl
            size="small"
            sx={{
                borderRadius: "4px",
                background: "white",
                minWidth: "100px",
                width: "100%"
            }}
        >
            <InputLabel id="time-unit-select-label">
                {t("dashboard-plan-time-unit")}
            </InputLabel>
            <Select
                labelId="time-unit-select-label"
                value={value}
                label={t("dashboard-plan-time-unit")}
                onChange={onChange}
            >
                <MenuItem value={"hour"}>{t("hour")}</MenuItem>
                <MenuItem value={"minute"}>{t("minute")}</MenuItem>
            </Select>
        </FormControl>
    );
};

export default TimeUnitSelectDropdown;
