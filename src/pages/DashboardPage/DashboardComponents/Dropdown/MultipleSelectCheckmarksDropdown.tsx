import { useState } from "react";
import { MultiSelect, Option } from "react-multi-select-component";

const defaultOptions = [
    { label: "Grapes 🍇", value: 5 },
    { label: "Mango 🥭", value: 4 },
    { label: "Strawberry 🍓", value: 3 },
    { label: "Watermelon 🍉", value: 2 },
    { label: "Pear 🍐", value: 1 },
    { label: "Apple 🍎", value: 1 },
    { label: "Tangerine 🍊", value: 1 },
    { label: "Pineapple 🍍", value: 1 },
    { label: "Peach 🍑", value: 1 }
];

interface MultipleSelectCheckmarksDropdownProps {
    options?: Option[];
    initialSelected?: Option[];
    width?: string;
    placeholder?: string;
    allSelectedText?: string;
    selectAllText?: string;
    onChange?: (selected: Option[]) => void;
}

export default function MultipleSelectCheckmarksDropdown({
    options = defaultOptions,
    initialSelected = defaultOptions,
    width = "300px",
    placeholder = "กลุ่มยานยนต์",
    allSelectedText = "ทั้งหมด",
    selectAllText = "กลุ่มยานยนต์ทั้งหมด",
    onChange
}: MultipleSelectCheckmarksDropdownProps) {
    const [selected, setSelected] = useState<Option[]>(initialSelected);

    const handleChange = (newSelected: Option[]) => {
        setSelected(newSelected);
        if (onChange) {
            onChange(newSelected);
        }
    };

    const customValueRenderer = (selected: Option[], _options: Option[]) => {
        return selected.length
            ? selected.length === _options.length
                ? selectAllText
                : selected
                      .map(({ label, value }) => `${label} (${value})`)
                      .join(", ")
            : placeholder;
    };

    const customOptionRenderer = ({ label, value }: Option) => (
        <div
            style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                width: "100%"
            }}
        >
            <span>{label}</span>
            <span style={{ marginLeft: "10px", color: "#666" }}>({value})</span>
        </div>
    );

    console.log("options", options);

    return (
        <div style={{ width }}>
            <MultiSelect
                options={options}
                value={selected}
                onChange={handleChange}
                isCreatable={false}
                labelledBy="Select"
                hasSelectAll={true}
                overrideStrings={{
                    selectSomeItems: placeholder,
                    allItemsAreSelected: allSelectedText,
                    selectAll: selectAllText
                }}
                valueRenderer={customValueRenderer}
                ItemRenderer={customOptionRenderer}
            />
        </div>
    );
}

