import { Box, CircularProgress } from "@mui/material";
import Label from "components/components/label/Label";

const MapLoading = () => {
  return (
    <>
      <div
        style={{
          position: "absolute",
          top: 5,
          right: 5,
          bottom: 1,
          width: "10rem",
        }}
      >
        <Box
          sx={{
            background: "white",
            padding: "10px 15px 10px 15px",
            opacity: 0.8,
            borderRadius: "20px",
          }}
          className="flex flex-row"
        >
          <CircularProgress sx={{ mr: 1, mt: 0.2 }} size={20} />
          <Label text="Loading  .  .  .  .  . "></Label>
        </Box>
      </div>
    </>
  );
};

export default MapLoading;
