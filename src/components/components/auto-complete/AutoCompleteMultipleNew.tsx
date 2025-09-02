/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";
import Checkbox from "@mui/material/Checkbox";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import CheckBoxOutlineBlankIcon from "@mui/icons-material/CheckBoxOutlineBlank";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import Radio from "@mui/material/Radio";

const icon = <CheckBoxOutlineBlankIcon fontSize="small" />;
const checkedIcon = <CheckBoxIcon fontSize="small" />;

type OptionAutoComplete = {
    text: string | number | boolean;
    id: string | number | boolean;
    [key: string]: any;
};

type AutoCompleteMultipleNewProp = {
    options: OptionAutoComplete[];
    value?: OptionAutoComplete | OptionAutoComplete[];
    onSelectionChange: (
        selectedValues: OptionAutoComplete | OptionAutoComplete[]
    ) => void; // Adjusted to allow for both single and multiple
    onClearAll?: () => void;
    isMultiple: boolean;
    disabled?: boolean;
    isShowId?: boolean;
    customShowId?: string;
    maxSelections?: number;
};

const MyOptionComponent = React.memo(function MyOptionComponent({
    option,
    selected,
    isMultiple,
    props,
    isShowId,
    customShowId,
    disabled
}: {
    option: OptionAutoComplete;
    selected: boolean;
    isMultiple: boolean;
    props: any;
    isShowId: boolean;
    customShowId: string;
    disabled: boolean;
}) {
    return (
        <li key={`li-${option?.id}-${option.text}`} {...props}>
            {isMultiple ? (
                <Checkbox
                    key={`check-list-${option?.id}`}
                    icon={icon}
                    checkedIcon={checkedIcon}
                    style={{ marginRight: 8 }}
                    checked={selected}
                    disabled={disabled}
                />
            ) : (
                <Radio
                    key={`radio-list-${option?.id}`}
                    style={{ marginRight: 8 }}
                    checked={selected}
                    disabled={disabled}
                />
            )}

            {isShowId ? (
                <span style={{ display: "flex", flexDirection: "column" }}>
                    <span style={{ fontWeight: 400, fontSize: "14px" }}>
                        {option.text}
                    </span>
                    <span
                        style={{
                            fontSize: "12px",
                            color: "gray",
                            marginTop: "4px"
                        }}
                    >
                        {customShowId &&
                        option[customShowId as keyof typeof option]
                            ? option[customShowId as keyof typeof option]
                            : option.id}
                    </span>
                </span>
            ) : (
                <>{option.text}</>
            )}
        </li>
    );
});

export default function AutoCompleteMultipleNew({
    options = [],
    value,
    onSelectionChange,
    onClearAll,
    isMultiple = true,
    disabled = false,
    isShowId = false,
    maxSelections = Infinity,
    customShowId = "id"
}: AutoCompleteMultipleNewProp) {
    const selectedValue = value ?? (isMultiple ? [] : null);

    const [list, setList] = useState<any[]>([]);

    const handleChange = (_event: any, newValue: any) => {
        // Prevent default action to avoid form submissions
        _event?.preventDefault();

        if (isMultiple && newValue.length > maxSelections) {
            return;
        }

        // Update selected value(s)
        if (isMultiple) {
            onSelectionChange(newValue);
            if (newValue?.length === 0 && onClearAll) {
                onClearAll();
            }
        } else {
            onSelectionChange(newValue);
        }
    };

    useEffect(() => {
        const uniqueItems = options.filter(
            (item, index, self) =>
                index === self.findIndex((t) => t.id === item.id)
        );
        setList(uniqueItems);
    }, [options]);

    return (
        <Autocomplete
            multiple={isMultiple}
            disabled={disabled}
            value={selectedValue} // Ensure that the correct value is passed down
            id="checkboxes-tags-demo"
            options={list}
            limitTags={2}
            disableCloseOnSelect={isMultiple} // Disable close on multiple selections
            getOptionLabel={(option) => `${option?.text}`} // Use the correct label for options
            isOptionEqualToValue={
                (option, selectedValue) =>
                    Array.isArray(selectedValue)
                        ? selectedValue.some((val) => val.id === option.id) // For multiple selection
                        : option.id === selectedValue?.id // For single selection
            }
            filterOptions={(options, { inputValue }) => {
                const lowercasedInput = inputValue.toLowerCase();

                return options.filter((option) => {
                    const textMatch = option.text
                        .toString()
                        .toLowerCase()
                        .includes(lowercasedInput);
                    const customShowIdMatch = option[customShowId]
                        ?.toString()
                        .toLowerCase()
                        .includes(lowercasedInput);

                    return textMatch || customShowIdMatch;
                });
            }}
            renderOption={(props, option, { selected }) => (
                <MyOptionComponent
                    key={`my-option-${option?.id}-${option?.text}`}
                    option={option}
                    selected={selected}
                    isMultiple={isMultiple}
                    props={props}
                    isShowId={isShowId}
                    customShowId={customShowId ?? "id"}
                    disabled={
                        isMultiple
                            ? selected
                                ? false
                                : Array.isArray(selectedValue) &&
                                  selectedValue.length === maxSelections
                            : false
                    }
                />
            )}
            renderInput={(params) => (
                <TextField {...params} label="" placeholder="" />
            )}
            sx={{
                width: "100%",
                "& .MuiInputBase-root": {
                    borderRadius: "10px",
                    paddingTop: "4px",
                    paddingBottom: "4px"
                }
            }}
            onChange={handleChange}
        />
    );
}

