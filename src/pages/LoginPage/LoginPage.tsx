/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import {
    Box,
    Button,
    Checkbox,
    CircularProgress,
    CssBaseline,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControlLabel,
    Grid,
    IconButton,
    InputAdornment,
    Link,
    Paper,
    TextField,
    Typography
} from "@mui/material";

import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import axios from "axios";
import { Base64 } from "js-base64";
import { Visibility, VisibilityOff } from "@mui/icons-material";

import bgLogin from "assets/images/bgLogin.jpg";
import Logo from "assets/images/Logo.png";
//import Label from "components/components/label/Label";
import LangControl from "components/layout/header/LangControl";
import {
    AlertError,
    AlertWarning,
    AlertSuccess
} from "shared/services/alertService";

// ประกาศชนิดข้อมูลสำหรับผู้ใช้
interface IUserLogin {
    username: string | number | undefined | null;
    password: string | number | undefined | null;
}

export default function LoginPage() {
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();

    const [userInput, setUserInput] = useState<IUserLogin>({
        username: "",
        password: ""
    });
    const [checked, setChecked] = useState(false);
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [isSending, setIsSending] = useState(false);

    // Forgot password dialog
    const [openForgotDialog, setOpenForgotDialog] = useState(false);
    const [email, setEmail] = useState("");

    // ใช้กับ toggle password
    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    // ดึงข้อมูล remembered user
    useEffect(() => {
        const isRemember = localStorage.getItem("isRemember");
        if (isRemember) {
            const data = Base64.decode(isRemember);
            const username = data.split(",")[1];
            const password = data.split(",")[0];

            setUserInput({ username, password });
            setChecked(true);
        }
    }, []);

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setChecked(event.target.checked);
    };

    const handleInputChange = (val: IUserLogin) => {
        setUserInput(val);
    };

    const handleForgotPassword = () => {
        if (!userInput.username) {
            AlertWarning("ไม่สามารถดำเนินการได้", "กรุณาติดต่อผู้ดูแลระบบ");
            return;
        }
        setOpenForgotDialog(true);
    };

    const handleCloseForgotDialog = () => {
        setOpenForgotDialog(false);
        setEmail("");
    };

    // ✅ ฟังก์ชันนี้เชื่อม API ที่กำหนดไว้: /useraccount/get-password
    const handleSendPasswordEmail = async () => {
        if (!userInput.username || !email) {
            AlertWarning("ข้อมูลไม่ครบ", "กรุณากรอกชื่อผู้ใช้และอีเมลให้ครบ");
            return;
        }

        try {
            setIsSending(true);
            const payload = {
                username: userInput.username,
                email: email
            };

            const res = await axios.post(
                `${
                    import.meta.env.VITE_BASE_URL
                    // import.meta.env.VITE_ERP_BASE_URL
                }/api/v1/useraccount/forget-password`,
                payload
            );

            const { status, match, message } = res.data;

            if (status === 1 && match) {
                AlertSuccess("สำเร็จ", "รหัสผ่านถูกส่งไปที่อีเมลของคุณ");
                handleCloseForgotDialog();
            } else if (status === 1 && !match) {
                AlertWarning("ไม่พบข้อมูล", "ชื่อผู้ใช้หรืออีเมลไม่ตรงกับระบบ");
            } else {
                AlertError("ผิดพลาด", message || "ไม่สามารถส่งอีเมลได้");
            }
        } catch (err: any) {
            AlertError(
                "เกิดข้อผิดพลาด",
                err?.message || "ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้"
            );
        } finally {
            setIsSending(false);
        }
    };

    // reset password
    const handleSendForgotLink = async () => {
        if (!userInput.username || !email) {
            AlertWarning("ข้อมูลไม่ครบ", "กรุณากรอกชื่อผู้ใช้และอีเมลให้ครบ");
            return;
        }

        try {
            setIsSending(true);
            const payload = {
                username: userInput.username,
                email: email
            };

            const res = await axios.post(
                `${
                    import.meta.env.VITE_BASE_URL
                    // import.meta.env.VITE_ERP_BASE_URL
                }/api/v1/useraccount/request-reset-password`,
                payload
            );

            const { status, match, message } = res.data;

            if (status === 1 && match) {
                AlertSuccess("สำเร็จ", "ส่งลิงก์ไปที่อีเมลของคุณแล้ว");
                handleCloseForgotDialog();
            } else if (status === 1 && !match) {
                AlertWarning("ไม่พบข้อมูล", "ชื่อผู้ใช้หรืออีเมลไม่ตรงกับระบบ");
            } else {
                AlertError("ผิดพลาด", message || "ไม่สามารถส่งอีเมลได้");
            }
        } catch (err: any) {
            AlertError(
                "เกิดข้อผิดพลาด",
                err?.message || "ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้"
            );
        } finally {
            setIsSending(false);
        }
    };

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!userInput.username && !userInput.password) {
            AlertWarning(
                t("message-required-info"),
                t("login-message-require-input")
            );
            return;
        }

        try {
            setLoading(true);
            const encodedString = Base64.btoa(
                `${userInput.username}:${userInput.password}`
            );

            const payload = {
                encrypted: encodedString,
                language: i18n.language.toUpperCase()
            };

            const res = await axios.post(
                `${import.meta.env.VITE_BASE_URL}/api/v1/authorization/authen`,
                payload
            );

            const { status, data } = res;
            const { success, result, message } = data;

            setLoading(false);

            if (status === 200 && success) {
                localStorage.setItem("token", Base64.encode(result.token));
                localStorage.setItem(
                    "userInfo",
                    Base64.btoa(encodeURIComponent(JSON.stringify(result)))
                );

                if (checked) {
                    localStorage.setItem(
                        "isRemember",
                        Base64.encode(
                            `${userInput.password},${userInput.username}`
                        )
                    );
                } else {
                    localStorage.removeItem("isRemember");
                }
                navigate("/");
            } else {
                AlertWarning("เกิดข้อผิดพลาด", message);
            }
        } catch (e: any) {
            setLoading(false);
            if (e?.response?.status === 401) {
                AlertWarning(
                    t("login-message-signin-fall"),
                    t("login-message-signin-fall-detail")
                );
            } else if (e?.code === "ERR_NETWORK") {
                AlertError("เกิดข้อผิดพลาด", "ไม่สามารถติดต่อเซิร์ฟเวอร์ได้");
            } else {
                AlertError("เกิดข้อผิดพลาด", `${e}`);
            }
        }
    };

    useEffect(() => {
        if (localStorage.is_log_in_page) {
            localStorage.removeItem("is_log_in_page");
            window.location.reload();
        }
    });

    return (
        <Grid container component="main" sx={{ height: "100vh" }}>
            <CssBaseline />
            <Grid
                item
                xs={12}
                sm={8}
                md={5}
                component={Paper}
                elevation={6}
                square
            >
                <Box className="w-full flex flex-row justify-end p-4">
                    <LangControl />
                </Box>
                <Box
                    sx={{
                        mx: 4,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        height: "100%",
                        marginTop: "-6rem"
                    }}
                >
                    <img src={Logo} width={230} />
                    <Box
                        sx={{
                            mt: 4,
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            textAlign: "center"
                        }}
                    >
                        <Typography variant="h5" fontWeight="bold">
                            ยินดีต้อนรับ
                        </Typography>
                        <Typography variant="body1">
                            กรุณาระบุรายละเอียดการเข้าใช้งานของคุณ
                        </Typography>
                    </Box>

                    <Box
                        component="form"
                        noValidate
                        onSubmit={handleSubmit}
                        sx={{ mt: 1, px: 7 }}
                    >
                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            id="username"
                            label={t("login-username-title")}
                            name="username"
                            autoComplete="username"
                            autoFocus
                            value={userInput.username}
                            disabled={loading}
                            onChange={(e) =>
                                handleInputChange({
                                    ...userInput,
                                    username: e.target.value
                                })
                            }
                            InputProps={{ sx: { borderRadius: 2 } }}
                        />
                        <TextField
                            type={showPassword ? "text" : "password"}
                            margin="normal"
                            required
                            fullWidth
                            name="password"
                            label={t("login-password-title")}
                            value={userInput.password}
                            disabled={loading}
                            onChange={(e) =>
                                handleInputChange({
                                    ...userInput,
                                    password: e.target.value
                                })
                            }
                            InputProps={{
                                sx: { borderRadius: 2 },
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton
                                            onClick={togglePasswordVisibility}
                                            edge="end"
                                        >
                                            {showPassword ? (
                                                <VisibilityOff />
                                            ) : (
                                                <Visibility />
                                            )}
                                        </IconButton>
                                    </InputAdornment>
                                )
                            }}
                        />
                        <Grid
                            container
                            spacing={2}
                            justifyContent="space-between"
                        >
                            <Grid item>
                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            disabled={loading}
                                            checked={checked}
                                            onChange={handleChange}
                                            color="primary"
                                        />
                                    }
                                    label={t("login-remember")}
                                />
                            </Grid>
                            <Grid item sx={{ mt: 1 }}>
                                <Link
                                    onClick={handleForgotPassword}
                                    variant="body2"
                                    sx={{ cursor: "pointer" }}
                                >
                                    {t("login-forgot-password")}
                                </Link>
                            </Grid>
                        </Grid>
                        {loading ? (
                            <Button
                                fullWidth
                                variant="contained"
                                sx={{ mt: 3, mb: 2 }}
                            >
                                <CircularProgress
                                    style={{
                                        color: "white",
                                        marginRight: "20px"
                                    }}
                                    size={20}
                                />
                                <Typography style={{ color: "white" }}>
                                    Loading...
                                </Typography>
                            </Button>
                        ) : (
                            <Button
                                type="submit"
                                fullWidth
                                variant="contained"
                                sx={{ mt: 3, mb: 2 }}
                            >
                                {t("login-btn-login")}
                            </Button>
                        )}
                    </Box>
                </Box>
            </Grid>

            <Grid
                item
                xs={false}
                sm={4}
                md={7}
                sx={{
                    backgroundImage: `url(${bgLogin})`,
                    backgroundRepeat: "round",
                    backgroundSize: "cover",
                    backgroundPosition: "unset"
                }}
            ></Grid>

            {/* 🔐 Forgot Password Dialog */}
            <Dialog
                open={openForgotDialog}
                onClose={handleCloseForgotDialog}
                maxWidth="xs"
                fullWidth
            >
                <DialogTitle>ลืมรหัสผ่าน</DialogTitle>
                <DialogContent>
                    <Typography variant="body2" sx={{ mb: 2 }}>
                        กรุณากรอกอีเมลที่ลงทะเบียนไว้ เพื่อรับรหัสผ่านทางอีเมล
                    </Typography>
                    <TextField
                        autoFocus
                        margin="dense"
                        label="อีเมล"
                        type="email"
                        fullWidth
                        variant="outlined"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </DialogContent>
                <DialogActions>
                    <Button
                        onClick={handleSendPasswordEmail}
                        variant="contained"
                        color="primary"
                        disabled={isSending}
                    >
                        ส่งรหัสผ่าน
                    </Button>
                    <Button
                        onClick={handleSendForgotLink}
                        variant="contained"
                        color="primary"
                        disabled={isSending}
                    >
                        ส่งลิงก์รีเซ็ตรหัสผ่าน
                    </Button>
                    <Button
                        onClick={handleCloseForgotDialog}
                        disabled={isSending}
                    >
                        ยกเลิก
                    </Button>
                </DialogActions>
            </Dialog>
        </Grid>
    );
}
