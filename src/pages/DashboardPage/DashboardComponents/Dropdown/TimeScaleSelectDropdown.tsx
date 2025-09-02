import {
    FormControl,
    InputLabel,
    MenuItem,
    Select,
    SelectChangeEvent
} from "@mui/material";
import { useTranslation } from "react-i18next";

interface ITimeScaleSelectDropdownProps {
    timeScale: number | string;
    onChange: (event: SelectChangeEvent<string>) => void;
    timeScaleOptions: number[];
    timeUnit: "hour" | "minute";
}
const TimeScaleSelectDropdown: React.FC<ITimeScaleSelectDropdownProps> = ({
    timeScale,
    onChange,
    timeScaleOptions,
    timeUnit
}) => {
    const { t } = useTranslation();
    return (
        <FormControl
            size="small"
            sx={{
                borderRadius: "4px",
                background: "white",
                minWidth: "140px",
                width: "100%"
            }}
        >
            <InputLabel id="time-scale-select-label">
                {t("dashboard-plan-time-scale")}
            </InputLabel>
            <Select
                labelId="time-scale-select-label"
                value={timeScale.toString()}
                label={t("dashboard-plan-time-scale")}
                onChange={onChange}
                disabled={!timeUnit}
            >
                {timeScaleOptions.map((scale) => (
                    <MenuItem key={scale} value={scale}>
                        {`${scale} ${t(
                            timeUnit === "hour" ? "hour" : "minute"
                        )}`}
                    </MenuItem>
                ))}
            </Select>
        </FormControl>
    );
};

export default TimeScaleSelectDropdown;

