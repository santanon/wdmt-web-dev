import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";

import logo from "assets/images/Logo.png";

import "./LoadingDialog.css";
import { Box } from "@mui/material";
import Label from "../label/Label";

type LoadingDialogProps = {
    open: boolean;
};

const LoadingDialog: React.FC<LoadingDialogProps> = ({
    open
}: LoadingDialogProps) => {
    return (
        <Dialog
            open={open}
            aria-labelledby="loading-dialog-title"
            sx={{ zIndex: 2000 }}
        >
            <DialogContent sx={{ backgroundColor: "transparent" }}>
                <Box sx={{ display: "flex", flexDirection: "column" }}>
                    <img
                        src={logo} // Specify the path to your image
                        alt="Loading"
                        width={150}
                    />
                    <Box
                        sx={{
                            mt: 3,
                            width: "100%",
                            display: "flex",
                            justifyContent: "start"
                        }}
                    >
                        <Label
                            sx={{ mt: 0, mr: 1, ml: 2 }}
                            text="Loading "
                            type="subtitle"
                        />
                        <div
                            style={{ marginTop: "10px" }}
                            className="loader-dot"
                        ></div>
                    </Box>
                </Box>
            </DialogContent>
        </Dialog>
    );
};

export default LoadingDialog;

