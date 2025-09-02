import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";
import { ITypeSelectDropdownProps } from "pages/DashboardPage/dashboard";
import { useTranslation } from "react-i18next";

const TypeSelectDropdown: React.FC<ITypeSelectDropdownProps> = ({
    dataType,
    handleChangeType
}) => {
    const { t } = useTranslation();
    return (
        <FormControl sx={{ width: "100%" }} size="small">
            <InputLabel id="type-select-label">
                {t("dashboard-plan-type")}
            </InputLabel>
            <Select
                labelId="type-select-label"
                id="type-select"
                value={dataType}
                label={t("dashboard-plan-type")}
                onChange={handleChangeType}
                sx={{ borderRadius: "4px", background: "white" }}
            >
                <MenuItem value={"all"}>{t("all")}</MenuItem>
                <MenuItem value={"dc"}>{t("DC")}</MenuItem>
                <MenuItem value={"store"}>{t("Store")}</MenuItem>
            </Select>
        </FormControl>
    );
};

export default TypeSelectDropdown;
