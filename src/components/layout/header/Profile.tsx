/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import React from "react";
import { TransitionProps } from "@mui/material/transitions";
import {
    Avatar,
    Box,
    Divider,
    FormLabel,
    IconButton,
    Slide,
    Slider,
    TextField,
    Typography
} from "@mui/material";
import { CloseOutlined } from "@mui/icons-material";
import { getUserInfo, getUserInfoKey } from "shared/util/localstorageUtil";
import { useAutoRefresh } from "shared/context/auto-refresh";

type ProfileControlProps = {
    isOpen: boolean;
    onClose: () => void;
};

const profileName = getUserInfoKey("profileName");
const MAX = 600;
const MIN = profileName === "User-Demo GPS" ? 5 : 30;
const marks = [
    {
        value: MIN,
        label: ""
    },
    {
        value: MAX,
        label: ""
    }
];

const Transition = React.forwardRef(function Transition(
    props: TransitionProps & {
        children: React.ReactElement<any, any>;
    },
    ref: React.Ref<unknown>
) {
    return <Slide direction="up" ref={ref} {...props} />;
});

function ProfileControl({ isOpen, onClose }: ProfileControlProps) {
    const [open, setOpen] = useState(false);
    const [profile, setProfile] = useState<any>();
    // const [valAutoRefresh, setValAutoRefresh] = React.useState<number>(0);
    const { autoRefresh, setAutoRefresh } = useAutoRefresh();

    const handleClose = () => {
        setOpen(false);
        onClose();
    };

    const handleChange = (_event: any, newValue: number | number[]) => {
        const resultVal: number = Array.isArray(newValue)
            ? newValue[0]
            : newValue;
        setAutoRefresh(resultVal);
    };

    useEffect(() => {
        setOpen(isOpen);
        const userInfo = getUserInfo();
        setProfile(userInfo);
    }, [isOpen]);

    return (
        <div>
            <Dialog
                open={open}
                onClose={handleClose}
                TransitionComponent={Transition}
                keepMounted
                sx={{
                    "& .MuiDialog-paper": {
                        width: "90%",
                        maxWidth: "600px"
                    },
                    zIndex: 10000
                }}
            >
                <DialogTitle>
                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: "row",
                            justifyContent: "space-between",
                            minWidth: "500px"
                        }}
                    >
                        <Typography
                            sx={{
                                mt: 1.5,
                                fontSize: "1.4rem",
                                fontWeight: 500
                            }}
                        >
                            การตั้งค่า
                        </Typography>
                        <IconButton onClick={handleClose}>
                            <CloseOutlined />
                        </IconButton>
                    </Box>
                </DialogTitle>
                <DialogContent>
                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: "row"
                            // justifyContent: "space-between",
                        }}
                    >
                        <Box>
                            <Avatar sx={{ width: 72, height: 72 }}>H</Avatar>
                        </Box>
                        <Divider
                            sx={{ mx: 2 }}
                            orientation="vertical"
                            flexItem
                        />
                        <Box
                            sx={{
                                display: "flex",
                                flexDirection: "column",
                                width: "80%"
                            }}
                        >
                            {profile ? (
                                <Box>
                                    <Box>
                                        <FormLabel key={"lb2"}>
                                            Profile Name
                                        </FormLabel>
                                        <TextField
                                            disabled
                                            key={"txt1"}
                                            margin="normal"
                                            fullWidth
                                            value={profile?.profileName}
                                            InputProps={{
                                                sx: { borderRadius: 2 }
                                            }}
                                            className="mt-[0]"
                                        />
                                    </Box>
                                </Box>
                            ) : null}
                            <Box
                                sx={{
                                    width: "100%",
                                    marginTop: "20px",
                                    overflow: "visible"
                                }}
                            >
                                <Box
                                    sx={{
                                        display: "flex",
                                        justifyContent: "space-between",
                                        minHeight: "1.8rem"
                                    }}
                                >
                                    <FormLabel key={"lb3"}>
                                        Auto Refresh
                                    </FormLabel>

                                    <FormLabel key={"lb4"}>
                                        {autoRefresh} second
                                    </FormLabel>
                                </Box>
                                <Box
                                    sx={{
                                        paddingLeft: "15px",
                                        paddingRight: "20px",
                                        boxSizing: "border-box",
                                        overflow: "visible"
                                    }}
                                >
                                    <Slider
                                        marks={marks}
                                        step={1}
                                        value={autoRefresh}
                                        valueLabelDisplay="auto"
                                        sx={{ width: "100%" }}
                                        min={MIN}
                                        max={MAX}
                                        onChange={(e, val) =>
                                            handleChange(e, val)
                                        }
                                    />
                                </Box>
                                <Box
                                    sx={{
                                        display: "flex",
                                        justifyContent: "space-between"
                                    }}
                                >
                                    <Typography
                                        variant="body2"
                                        onClick={() => setAutoRefresh(MIN)}
                                        sx={{ cursor: "pointer" }}
                                    >
                                        {MIN} second
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        onClick={() => setAutoRefresh(MAX)}
                                        sx={{ cursor: "pointer" }}
                                    >
                                        {MAX} second
                                    </Typography>
                                </Box>
                            </Box>
                        </Box>
                    </Box>
                </DialogContent>
                <DialogActions>
                    {/* <Button onClick={handleClose}>Close</Button> */}
                </DialogActions>
            </Dialog>
        </div>
    );
}

export default ProfileControl;
