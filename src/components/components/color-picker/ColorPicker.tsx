import React, { useState, useEffect, useRef, useCallback } from "react";
import { Box, Popover } from "@mui/material";
import { SketchPicker, ColorResult } from "react-color";

interface ColorPickerProps {
  defaultColor: string;
  onChange: (colorHex: string) => void;
}

const ColorPicker: React.FC<ColorPickerProps> = React.memo(
  ({ defaultColor, onChange }) => {
    const [color, setColor] = useState(defaultColor);
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const debounceTimer = useRef<NodeJS.Timeout | null>(null);

    const open = Boolean(anchorEl);

    const handleColorChange = useCallback(
      (color: ColorResult) => {
        if (debounceTimer.current) clearTimeout(debounceTimer.current);
        debounceTimer.current = setTimeout(() => {
          setColor(color.hex);
          onChange(color.hex);
        }, 300);
      },
      [onChange]
    );

    const handleClick = (event: React.MouseEvent<HTMLElement>) => {
      setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
      setAnchorEl(null);
    };

    useEffect(() => {
      setColor(defaultColor);
    }, [defaultColor]);

    return (
      <>
        <Box>
          <Box
            style={{
              width: "25px",
              height: "25px",
              marginTop: "5px",
              backgroundColor: color,
              border: "1px solid #ddd",
              cursor: "pointer",
            }}
            onClick={handleClick}
          />
          <Popover
            id="color-picker-popover"
            open={open}
            anchorEl={anchorEl}
            onClose={handleClose}
            anchorOrigin={{
              vertical: "bottom",
              horizontal: "left",
            }}
            transformOrigin={{
              vertical: "top",
              horizontal: "left",
            }}
          >
            <SketchPicker color={color} onChangeComplete={handleColorChange} />
          </Popover>
        </Box>
      </>
    );
  }
);

export default ColorPicker;
