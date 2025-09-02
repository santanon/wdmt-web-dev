import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import i18next from "i18next";

import { CloseOutlined } from "@mui/icons-material";
import { Box, Dialog, DialogActions, DialogContent, DialogTitle, FormLabel, IconButton, Slide, TextField, Typography, Button } from "@mui/material";
import { TransitionProps } from "@mui/material/transitions";
import { resetPasswordAPI } from "services/setting_services/accountAPI";

const Transition = React.forwardRef(function Transition(
    props: TransitionProps & {
        children: React.ReactElement<any, any>;
    },
    ref: React.Ref<unknown>
) {
    return <Slide direction="up" ref={ref} {...props} />;
});

type ResetPasswordProps = {
    isOpen: boolean;
    onClose: () => void;
}

interface defaultDataProp {
    new_password: string,
    confirm_new_password: string,
}
const defaultData: defaultDataProp = {
    new_password: "",
    confirm_new_password: "",
}

function ResetPassword({ isOpen, onClose }: ResetPasswordProps) {

    const [open, setOpen] = useState(false);
    const [data, setData] = useState(defaultData);
    const [helperText, setHelperText] = useState("");

    const { t } = useTranslation();

    useEffect(() => {
        setOpen(isOpen);
    }, [isOpen]);

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { value, name } = event.target;
        setData((prev: defaultDataProp) => ({ ...prev, [name]: value.replace(/\s/g, "") }));
    }

    const handleClose = () => {
        setOpen(false);
        setData(defaultData);
        setHelperText("");
        onClose();
    };

    const handleSave = () => {
        setHelperText("");

        if (data.new_password === "" || data.confirm_new_password === "") {
            setHelperText("password-empty");
            return
        } else if (data.new_password !== data.confirm_new_password) {
            setHelperText("password-not-match");
            return;
        } else {
            resetPasswordAPI(data.new_password, i18next.language);
            handleClose();
        }
    }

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
                            {t("reset-password")}
                        </Typography>
                        <IconButton onClick={handleClose}>
                            <CloseOutlined />
                        </IconButton>
                    </Box>
                </DialogTitle>
                <DialogContent>
                    <Box>
                        <Box sx={{ marginBottom: "16px" }}>
                            <FormLabel>
                                {t("new-password")}
                            </FormLabel>
                            <TextField
                                value={data.new_password}
                                name="new_password"
                                onChange={handleChange}
                                fullWidth
                                type="password"
                                placeholder={t("new-password")}
                                InputProps={{
                                    sx: {
                                        borderRadius: 2,
                                        "& input": {
                                            padding: "0px 12px",
                                            height: "40px",
                                        }
                                    }
                                }}
                            />
                        </Box>
                        <Box>
                            <FormLabel>
                                {t("confirm-new-password")}
                            </FormLabel>
                            <TextField
                                value={data.confirm_new_password}
                                name="confirm_new_password"
                                onChange={handleChange}
                                fullWidth
                                type="password"
                                placeholder={t("confirm-new-password")}
                                InputProps={{
                                    sx: {
                                        borderRadius: 2,
                                        "& input": {
                                            padding: "0px 12px",
                                            height: "40px",
                                        }
                                    }
                                }}
                            />
                        </Box>
                        <Typography
                            sx={{
                                color: "red",
                                fontSize: "0.81rem",
                                marginTop: "16px",
                                textAlign: "center",
                                visibility: helperText ? "visible" : "hidden"
                            }}
                        >
                            {helperText ? t(helperText) : "helperText"}
                        </Typography>
                    </Box>
                </DialogContent>
                <DialogActions sx={{ paddingX: "24px" }}>
                    <Button sx={{ width: "100px" }} variant="contained" onClick={handleSave}>{t("save")}</Button>
                    <Button sx={{ width: "100px" }} variant="outlined" onClick={handleClose} >{t("cancel")}</Button>
                </DialogActions>
            </Dialog>
        </div>
    );
};

export default ResetPassword;