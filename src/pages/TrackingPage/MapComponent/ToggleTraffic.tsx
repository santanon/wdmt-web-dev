import { Box, Switch } from "@mui/material";
import { TrafficLayer } from "@react-google-maps/api";
import Label from "components/components/label/Label";
import { t } from "i18next";
import { useState } from "react";

type ToggleTraffic = {
  top?: number;
  bottom?: number;
  right?: number;
  left?: number;
  width?: string | number;
};

const ToggleTraffic = ({ top, bottom, right, left, width }: ToggleTraffic) => {
  const [showTraffic, setShowTraffic] = useState(false);
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setShowTraffic(event.target.checked);
  };
  return (
    <>
      <div
        style={{
          position: "absolute",
          top: top,
          bottom: bottom,
          right: right,
          left: left,
          width,
          minWidth: "max-content",
          maxWidth: width,
        }}
      >
        <Box
          className="flex justify-start"
          sx={{
            background: "white",
            padding: "5px",
            paddingRight: "12px",
            paddingLeft: "12px",
            borderRadius: "10px",
            width,
            minWidth: "max-content",
            maxWidth: width,
            opacity: 0.9,
          }}
        >
          <Switch
            checked={showTraffic}
            onChange={handleChange}
            inputProps={{ "aria-label": "controlled" }}
          />
          <Label
            sx={{ mt: 0.5, fontSize: "1rem" }}
            text={t("traffic")}
            type="subtitle"
          />
        </Box>
      </div>

      {showTraffic ? <TrafficLayer /> : <></>}
    </>
  );
};

export default ToggleTraffic;
