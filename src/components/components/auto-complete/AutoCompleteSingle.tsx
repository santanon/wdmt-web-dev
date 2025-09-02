/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Autocomplete, Popper, TextField } from "@mui/material";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

type AutoCompleteSingleProps = {
    option: any[];
    value: any;
    onChange: (val: any) => void;
    onClear?: () => void;
    placeholder?: string;
    defaultValue?: any;
    error?: boolean;
    disabled?: boolean;
    keyCompare?: string;
    isLogging?: boolean;
};

function CustomPopper(props: any) {
    return <Popper {...props} placement="bottom" />;
}

const AutoCompleteSingle = ({
    option,
    value,
    onChange,
    onClear,
    placeholder,
    defaultValue,
    error,
    disabled,
    keyCompare = "id",
    isLogging = false
}: AutoCompleteSingleProps) => {
    const { t } = useTranslation();
    const [list, setList] = useState<any[]>([]);
    const [inputKey, setInputKey] = useState(0);

    useEffect(() => {
        setInputKey(inputKey + 1);
    }, [value]);

    useEffect(() => {
        const uniqueOptions = option.filter(
            (item, index, self) =>
                index ===
                self.findIndex((t) =>
                    t[keyCompare] !== undefined
                        ? t[keyCompare] === item[keyCompare]
                        : t["value"] === item["value"]
                )
        );
        if (isLogging) {
            console.log("keyCompare ", keyCompare);
            console.log(">>>>>>   uniqueOptions ", uniqueOptions);
        }
        setList(uniqueOptions);
    }, [option, keyCompare]);

    const handleChange = (_event: any, newValue: any) => {
        if (newValue === null) {
            if (onClear) {
                onClear();
            }
            if (defaultValue) {
                onChange(defaultValue);
            } else {
                onChange(null);
            }
        } else {
            onChange(newValue);
        }
    };

    return (
        <>
            <Autocomplete
                key={inputKey}
                id={"customized-hook-demo"}
                multiple={false}
                disabled={disabled}
                getOptionLabel={(option) =>
                    t(option?.label || option?.text || "")
                }
                onChange={handleChange}
                value={value === null ? null : value}
                options={list}
                disablePortal={false}
                PopperComponent={CustomPopper}
                sx={{
                    width: "100%",
                    "& .MuiInputBase-root": {
                        borderRadius: "10px",
                        paddingTop: "4px",
                        paddingBottom: "4px"
                    }
                }}
                renderOption={(props, option) => {
                    return (
                        <li {...props} key={option[keyCompare]}>
                            {t(option?.label || option?.text || "")}
                        </li>
                    );
                }}
                renderInput={(params) => (
                    <TextField
                        {...params}
                        placeholder={placeholder}
                        InputLabelProps={{
                            ...params.InputLabelProps,
                            shrink: true
                        }}
                        variant="outlined"
                        error={error}
                    />
                )}
            />
        </>
    );
};

export default AutoCompleteSingle;

