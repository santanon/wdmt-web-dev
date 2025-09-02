/* eslint-disable @typescript-eslint/no-explicit-any */
import {
    Box,
    FormControl,
    FormControlLabel,
    Radio,
    RadioGroup
} from "@mui/material";
import { useTranslation } from "react-i18next";

type MapMarkerDisplayProp = {
    markerDisplay: any;
    handleMarkerDisplayChange: any;
};

const MapMarkerDisplay = ({
    markerDisplay,
    handleMarkerDisplayChange
}: MapMarkerDisplayProp) => {
    const { t } = useTranslation();

    return (
        <div
            style={{
                position: "absolute",
                // width: "40%",
                top: 10,
                display: "flex",
                right: "5rem",
                justifyContent: "end"
            }}
        >
            <Box
                className="flex justify-center"
                sx={{
                    background: "white",
                    paddingLeft: "10px",
                    borderRadius: "10px",
                    opacity: 0.9
                }}
            >
                <FormControl>
                    <RadioGroup
                        row
                        aria-labelledby="demo-row-radio-buttons-group-label"
                        name="row-radio-buttons-group"
                        value={markerDisplay}
                        onChange={handleMarkerDisplayChange}
                    >
                        <FormControlLabel
                            value={0}
                            control={<Radio />}
                            label={t("monitor-history-route")}
                        />
                        <FormControlLabel
                            value={1}
                            control={<Radio />}
                            label={t("speed")}
                        />
                        <FormControlLabel
                            value={2}
                            control={<Radio />}
                            label={t("monitor-history-temperature")}
                        />
                    </RadioGroup>
                </FormControl>
            </Box>
        </div>
    );
};

export default MapMarkerDisplay;

