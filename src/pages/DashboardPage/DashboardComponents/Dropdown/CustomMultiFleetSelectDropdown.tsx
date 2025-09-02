import React, { useState, useMemo, useCallback } from "react";
import {
    Checkbox,
    FormControl,
    InputLabel,
    ListItemText,
    MenuItem,
    Select,
    Typography,
    TextField,
    Box,
    SelectChangeEvent,
    Popover
} from "@mui/material";
import { IFleet } from "pages/DashboardPage/dashboard";

interface CustomMultiFleetSelectDropdownProps {
    options: IFleet[];
    width?: string;
    placeholder?: string;
    allSelectedText?: string;
    selectAllText?: string;
    selectedFleet: IFleet[];
    setSelectedFleet: (selectedFleet: IFleet[]) => void;
    height?: string;
    setSearch: (search: string) => void;
    search: string;
    isHideValue?: boolean;
}

const CustomMultiFleetSelectDropdown: React.FC<
    CustomMultiFleetSelectDropdownProps
> = ({
    options,
    width = "400px",
    placeholder = "กลุ่มยานยนต์",
    allSelectedText = "ทั้งหมด",
    selectAllText = "กลุ่มยานยนต์ทั้งหมด",
    selectedFleet,
    setSelectedFleet,
    height = "56px",
    setSearch,
    search,
    isHideValue = false
}) => {
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

    const handleSearchFleet = useCallback(
        (event: React.ChangeEvent<HTMLInputElement>) => {
            setSearch(event.target.value);
        },
        [setSearch]
    );

    const filteredOptions = useMemo(
        () =>
            options?.filter((option) =>
                option.label.toLowerCase().includes(search.toLowerCase())
            ),
        [search, options]
    );

    const handleChange = useCallback(
        (event: SelectChangeEvent<IFleet[]>) => {
            const value = event.target.value as IFleet[];
            setSelectedFleet(value);
        },
        [setSelectedFleet]
    );

    const handleOpen = useCallback(
        (event: React.MouseEvent<HTMLDivElement>) => {
            setAnchorEl(event.currentTarget);
        },
        []
    );

    const handleClose = useCallback(() => {
        setAnchorEl(null);
    }, []);

    const handleSelectAll = useCallback(() => {
        if (selectedFleet.length === options.length) {
            setSelectedFleet([]);
        } else {
            setSelectedFleet([...options]);
        }
    }, [selectedFleet, options, setSelectedFleet]);

    const handleSelectOption = useCallback(
        (option: IFleet) => {
            if (selectedFleet.some((fleet) => fleet.label === option.label)) {
                const updatedSelectedFleet = selectedFleet?.filter(
                    (item) => item.label !== option.label
                );
                setSelectedFleet(updatedSelectedFleet);
            } else {
                setSelectedFleet([...selectedFleet, option]);
            }
        },
        [selectedFleet, setSelectedFleet]
    );

    const renderValue = (selected: IFleet[]) => {
        if (selected.length === 0) {
            return placeholder;
        }
        if (selected.length === options.length) {
            return allSelectedText;
        }
        return selected.map((fleet) => fleet.label).join(", ");
    };

    const open = Boolean(anchorEl);
    const id = open ? "simple-popover" : undefined;

    return (
        <FormControl sx={{ width }}>
            <InputLabel id={placeholder} className="text-sm">
                {placeholder}
            </InputLabel>
            <Select
                sx={{ height }}
                labelId={placeholder}
                label={placeholder}
                multiple
                value={selectedFleet}
                onChange={handleChange}
                renderValue={renderValue}
                onClick={handleOpen}
                open={false}
            />
            <Popover
                id={id}
                open={open}
                anchorEl={anchorEl}
                onClose={handleClose}
                anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "left"
                }}
            >
                <Box sx={{ p: 2, width: width }}>
                    <TextField
                        autoFocus
                        placeholder="Search..."
                        fullWidth
                        InputProps={{
                            sx: { height: 40 }
                        }}
                        value={search}
                        onChange={handleSearchFleet}
                        onClick={(e) => e.stopPropagation()}
                    />
                    <Box sx={{ mt: 2 }}>
                        <MenuItem sx={{ p: 1.5 }} onClick={handleSelectAll}>
                            <Checkbox
                                sx={{ p: 0, mr: 1 }}
                                checked={
                                    selectedFleet.length === options.length
                                }
                                indeterminate={
                                    selectedFleet.length > 0 &&
                                    selectedFleet.length < options.length
                                }
                            />
                            <ListItemText
                                primary={selectAllText}
                                primaryTypographyProps={{
                                    fontSize: "0.875rem",
                                    maxWidth: "100%",
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                    whiteSpace: "nowrap"
                                }}
                                className="text-sm"
                            />
                        </MenuItem>
                        {filteredOptions.map((option) => (
                            <MenuItem
                                sx={{ p: 1.5 }}
                                key={option.label}
                                onClick={() => handleSelectOption(option)}
                            >
                                <Checkbox
                                    sx={{ p: 0, mr: 1 }}
                                    checked={selectedFleet.some(
                                        (fleet) => fleet.label === option.label
                                    )}
                                />
                                <ListItemText
                                    primary={option.label}
                                    primaryTypographyProps={{
                                        fontSize: "0.875rem",
                                        maxWidth: "100%",
                                        overflow: "hidden",
                                        textOverflow: "ellipsis",
                                        whiteSpace: "nowrap"
                                    }}
                                />
                                <Typography
                                    sx={{ fontSize: "0.875rem", ml: 2 }}
                                    visibility={
                                        isHideValue ? "hidden" : "visible"
                                    }
                                >
                                    {option.value}
                                </Typography>
                            </MenuItem>
                        ))}
                    </Box>
                </Box>
            </Popover>
        </FormControl>
    );
};

export default CustomMultiFleetSelectDropdown;

