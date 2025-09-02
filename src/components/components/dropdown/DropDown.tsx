import {
  Select,
  MenuItem,
  SelectChangeEvent,
  SxProps,
  FormControl,
  InputLabel,
} from "@mui/material";
import { useTranslation } from "react-i18next";

export interface IDropdown {
  label: string | number;
  value: string | number;
}

type DropdownProps = {
  options: Array<IDropdown>;
  disabled?: boolean;
  value: string | undefined;
  sx?: SxProps;
  mainKey?: string;
  className?: string;
  placeholder?: string;
  change: (val: string | number) => void;
};

export default function Dropdown({
  options,
  value,
  disabled,
  sx,
  mainKey,
  className,
  placeholder,
  change,
}: DropdownProps) {
  const { t } = useTranslation();
  const handleChange = (event: SelectChangeEvent) => {
    event.preventDefault();
    change(event.target.value);
  };
  return (
    <>
      <FormControl sx={{ width: "100%" }}>
        <InputLabel sx={{ display: value ? "none" : "" }}>
          {placeholder}
        </InputLabel>
        <Select
          sx={sx}
          value={value}
          onChange={handleChange}
          inputProps={{ "aria-label": "Without label" }}
          className={
            className
              ? `${className} font-prompt rounded-lg h-11`
              : " w-full font-prompt rounded-lg h-11"
          }
          disabled={(options ?? []).length === 0 || disabled}
        >
          {(options ?? []).map((l: IDropdown) => (
            <MenuItem
              sx={{ fontFamily: "Prompt" }}
              key={mainKey ? `${mainKey}${l.value}` : l.value}
              value={l.value}
            >
              {t(l?.label?.toString())}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </>
  );
}
