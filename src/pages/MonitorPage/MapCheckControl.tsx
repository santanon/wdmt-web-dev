/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box, Switch } from "@mui/material";
import Label from "components/components/label/Label";

type MapCheckControlProps = {
    label: string;
    checkValue: boolean;
    onCheckChange: any;
    positionRight: number | string;
    positionBottom: number | string;
    width: number | string;
};

const MapCheckControl = ({
    label,
    checkValue,
    onCheckChange,
    positionRight = 5,
    positionBottom = 60,
    width = "260px"
}: MapCheckControlProps) => {
    return (
        <>
            <div
                style={{
                    position: "absolute",
                    right: positionRight,
                    bottom: positionBottom,
                    width,
                    minWidth: "max-content",
                    maxWidth: width
                }}
            >
                <Box
                    className="flex justify-start"
                    sx={{
                        background: "white",
                        padding: "5px",
                        paddingLeft: "12px",
                        paddingRight: "12px",
                        borderRadius: "10px",
                        width,
                        minWidth: "max-content",
                        maxWidth: width,
                        opacity: 0.9
                    }}
                >
                    {/* <FormControlLabel
            control={
              <Checkbox
                color="primary"
                checked={checkValue}
                onChange={onCheckChange}
              />
            }
            label={label}
          /> */}
                    <Switch
                        checked={checkValue}
                        onChange={onCheckChange}
                        inputProps={{ "aria-label": "controlled" }}
                    />
                    <Label
                        sx={{ mt: 0.5, fontSize: "1rem" }}
                        text={label}
                        type="subtitle"
                    />
                </Box>
            </div>
        </>
    );
};

export default MapCheckControl;

