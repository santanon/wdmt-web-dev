/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import {
    useAutocomplete,
    AutocompleteGetTagProps
} from "@mui/base/useAutocomplete";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import { styled } from "@mui/material/styles";
import { autocompleteClasses } from "@mui/material/Autocomplete";
import { Box, Typography } from "@mui/material";
import clx from "classnames";

const RootBox = styled("div")(
    ({ theme }) => `
  color: ${
      theme.palette.mode === "dark"
          ? "rgba(255,255,255,0.65)"
          : "rgba(0,0,0,.85)"
  };
  font-size: 14px;
`
);

const Label = styled("label")`
    padding: 0 0 4px;
    line-height: 1.5;
    display: block;
`;

const InputWrapper = styled("div")(
    ({ theme }) => `
  width: 100%;
  border: 1px solid ${theme.palette.mode === "dark" ? "#434343" : "#d9d9d9"};
  background-color: ${theme.palette.mode === "dark" ? "#141414" : "#fff"};
  border-radius: 10px;
  padding: 8px;
  display: flex;
  flex-wrap: wrap;

  &:hover {
    border-color: ${theme.palette.mode === "dark" ? "#177ddc" : "#40a9ff"};
  }

  &.focused {
    border-color: ${theme.palette.mode === "dark" ? "#177ddc" : "#40a9ff"};
    box-shadow: 0 0 0 2px rgba(24, 144, 255, 0.2);
  }

  &.error {
    border-color: #d32f2f;
  }

  & input {
    background-color: ${theme.palette.mode === "dark" ? "#141414" : "#fff"};
    color: ${
        theme.palette.mode === "dark"
            ? "rgba(255,255,255,0.65)"
            : "rgba(0,0,0,.85)"
    };
    height: 30px;
    box-sizing: border-box;
    padding: 4px 6px;
    width: 0;
    min-width: 30px;
    flex-grow: 1;
    border: 0;
    margin: 0;
    outline: 0;
  }
`
);

interface TagProps extends ReturnType<AutocompleteGetTagProps> {
    label: string;
    disabled: boolean;
}

const Tag = React.memo(({ label, disabled, onDelete, ...other }: TagProps) => (
    <div {...other}>
        <span>{label}</span>
        {!disabled && <CloseIcon onClick={onDelete} />}
    </div>
));

const Option = React.memo(
    ({ option, getOptionProps, index, disabled }: any) => {
        const optionProps = getOptionProps({ option, index });
        return (
            <li
                {...optionProps}
                onClick={(event) => {
                    if (disabled) {
                        event.preventDefault();
                        event.stopPropagation();
                    } else {
                        optionProps.onClick(event);
                    }
                }}
                style={{ pointerEvents: disabled ? "none" : "auto" }}
            >
                <span>{option?.text ?? ""}</span>
                {!disabled && <CheckIcon fontSize="small" />}
            </li>
        );
    }
);

const StyledTag = styled(Tag)<TagProps>(
    ({ theme }) => `
  display: flex;
  align-items: center;
  height: 24px;
  margin: 2px;
  line-height: 22px;
  background-color: ${
      theme.palette.mode === "dark" ? "rgba(255,255,255,0.08)" : "#fafafa"
  };
  border: 1px solid ${theme.palette.mode === "dark" ? "#303030" : "#e8e8e8"};
  border-radius: 2px;
  box-sizing: content-box;
  padding: 0 4px 0 10px;
  outline: 0;
  overflow: hidden;

  &:focus {
    border-color: ${theme.palette.mode === "dark" ? "#177ddc" : "#40a9ff"};
    background-color: ${theme.palette.mode === "dark" ? "#003b57" : "#e6f7ff"};
  }

  & span {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  & svg {
    font-size: 12px;
    cursor: pointer;
    padding: 4px;
  }
`
);

const Listbox = styled("ul")(
    ({ theme }) => `
  width: 100%;
  margin: 2px 0 0;
  padding: 0;
  position: relative;
  list-style: none;
  background-color: ${theme.palette.mode === "dark" ? "#141414" : "#fff"};
  overflow: auto;
  max-height: 250px;
  border-radius: 4px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  z-index: 1050;

  & li {
    padding: 5px 12px;
    display: flex;

    & span {
      flex-grow: 1;
    }

    & svg {
      color: transparent;
    }
  }

  & li[aria-selected='true'] {
    background-color: ${theme.palette.mode === "dark" ? "#2b2b2b" : "#fafafa"};
    font-weight: 600;

    & svg {
      color: #1890ff;
    }
  }

  & li.${autocompleteClasses.focused} {
    background-color: ${theme.palette.mode === "dark" ? "#003b57" : "#e6f7ff"};
    cursor: pointer;

    & svg {
      color: currentColor;
    }
  }
`
);

type AutoCompleteMultiProp = {
    label: string;
    options: any[];
    width?: string;
    value?: any;
    onChange: (e: any, val: any) => void;
    onClearValues: () => void;
    required?: boolean;
    error?: boolean;
    multiple?: boolean;
    disabled?: boolean;
    showLabel?: boolean;
};

export default function AutoCompleteMulti({
    label,
    options = [], // Ensure options are never null
    value = [], // Ensure value is never null
    onChange,
    onClearValues,
    required,
    error,
    multiple = true,
    showLabel = true,
    disabled = false
}: AutoCompleteMultiProp) {
    const {
        getRootProps,
        getInputLabelProps,
        getInputProps,
        getTagProps,
        getListboxProps,
        getOptionProps,
        groupedOptions,
        focused,
        setAnchorEl
    } = useAutocomplete({
        id: "customized-hook-demo",
        defaultValue: multiple ? [] : null,
        multiple: multiple,
        options: options ?? [], // Ensure options is never null
        value: value ?? [], // Ensure value is never null
        onChange: (event: any, newValue: any) => {
            if (multiple && newValue.length <= 10) {
                onChange(event, newValue);
            } else if (!multiple) {
                onChange(event, newValue);
            }
        },
        getOptionLabel: (option) => option?.text ?? "",
        disableCloseOnSelect: multiple,
        disabled: disabled
    });

    return (
        <RootBox>
            <div {...getRootProps()} style={{ position: "relative" }}>
                <div className="flex flex-row">
                    {showLabel ? (
                        <Box
                            sx={{
                                display: "flex",
                                flexDirection: "row",
                                gap: "5px"
                            }}
                        >
                            <Label {...getInputLabelProps()}>{label}</Label>
                            {required ? (
                                <Typography
                                    className="ml-2 text-red-600"
                                    sx={{ color: "red" }}
                                >
                                    *
                                </Typography>
                            ) : null}
                        </Box>
                    ) : null}
                </div>
                <InputWrapper
                    ref={setAnchorEl}
                    className={clx({ focused, error })}
                    sx={{
                        display: "flex",
                        flexWrap: "nowrap",
                        overflow: "auto"
                    }}
                >
                    <Box
                        sx={{
                            display: "flex",
                            flexWrap: "nowrap",
                            overflow: "auto"
                        }}
                    >
                        {value !== null && value?.length
                            ? value.map((option: OptionType, index: number) => (
                                  <StyledTag
                                      label={option.text}
                                      {...getTagProps({ index })} // This already provides 'key'
                                      sx={{ flexShrink: "0" }}
                                      disabled={disabled}
                                  />
                              ))
                            : null}
                    </Box>
                    <input {...getInputProps()} disabled={disabled} />
                    {value?.length && !disabled ? (
                        <button
                            type="button"
                            onClick={(e: any) => {
                                e.preventDefault();
                                onClearValues();
                            }}
                            style={{ marginLeft: "auto" }}
                            disabled={disabled}
                        >
                            <CloseIcon />
                        </button>
                    ) : null}
                </InputWrapper>
                {groupedOptions.length > 0 ? (
                    <Listbox {...getListboxProps()}>
                        {(groupedOptions as typeof options).map(
                            (option, index) => {
                                return (
                                    <Option
                                        option={option}
                                        getOptionProps={getOptionProps}
                                        index={index}
                                        key={`option-${option.id}-${index}`} // Ensure unique keys
                                        disabled={disabled}
                                    />
                                );
                            }
                        )}
                    </Listbox>
                ) : null}
            </div>
        </RootBox>
    );
}

interface OptionType {
    text: string;
    id: number;
}

