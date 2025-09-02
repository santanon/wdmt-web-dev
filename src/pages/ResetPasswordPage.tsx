import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
    Box,
    Button,
    Container,
    TextField,
    Typography,
    Alert,
    Paper,
    CssBaseline,
    GlobalStyles,
    IconButton,
    InputAdornment
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";

import bgLogin from "assets/images/bgLogin.jpg"; // ✅ import รูป background

const ResetPasswordPage: React.FC = () => {
    const { token } = useParams<{ token: string }>();
    const navigate = useNavigate();

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const containsThai = (text: string) => /[ก-๙]/.test(text);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            setError("รหัสผ่านไม่ตรงกัน");
            setSuccess(false);
            return;
        }

        if (password.length < 6) {
            setError("รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร");
            setSuccess(false);
            return;
        }

        if (containsThai(password)) {
            setError("ห้ามใช้ตัวอักษรภาษาไทยในรหัสผ่าน");
            setSuccess(false);
            return;
        }

        try {
            const response = await fetch(
                `${import.meta.env.VITE_BASE_URL}
                /api/v1/useraccount/set-password`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        token: token,
                        password: password
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                const message =
                    typeof data.message === "string"
                        ? data.message
                        : JSON.stringify(data.message, null, 2);
                throw new Error(message);
            }

            setError("");
            setSuccess(true);
        } catch (err: any) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError(JSON.stringify(err, null, 2));
            }
            setSuccess(false);
        }
    };

    useEffect(() => {
        if (success) {
            const timer = setTimeout(() => {
                navigate("/login");
            }, 2000);

            return () => clearTimeout(timer);
        }
    }, [success, navigate]);

    const filterOutThai = (text: string) => text.replace(/[ก-๙]/g, "");

    return (
        <>
            <CssBaseline />
            <GlobalStyles
                styles={{
                    html: {
                        height: "100%",
                        overflow: "hidden"
                    },
                    body: {
                        margin: 0,
                        padding: 0,
                        height: "100%",
                        overflow: "hidden",
                        backgroundImage: `url(${bgLogin})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        backgroundRepeat: "no-repeat"
                    },
                    "#root": {
                        height: "100%"
                    }
                }}
            />

            <Container
                maxWidth="sm"
                disableGutters
                sx={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)"
                }}
            >
                <Paper
                    elevation={6}
                    lang="th"
                    translate="no"
                    sx={{
                        p: 4,
                        width: "100%",
                        maxWidth: 480,
                        borderRadius: 2,
                        backgroundColor: "rgba(255, 255, 255, 1)"
                    }}
                >
                    <Typography
                        variant="h5"
                        align="center"
                        gutterBottom
                        translate="no"
                    >
                        รีเซ็ตรหัสผ่าน
                    </Typography>

                    <Box
                        component="form"
                        onSubmit={handleSubmit}
                        sx={{ mt: 2 }}
                    >
                        <TextField
                            label="รหัสผ่านใหม่"
                            type={showPassword ? "text" : "password"}
                            fullWidth
                            margin="normal"
                            value={password}
                            onChange={(e) =>
                                setPassword(filterOutThai(e.target.value))
                            }
                            required
                            inputProps={{ lang: "th" }}
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton
                                            onClick={() =>
                                                setShowPassword(!showPassword)
                                            }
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
                        <TextField
                            label="ยืนยันรหัสผ่าน"
                            type={showPassword ? "text" : "password"}
                            fullWidth
                            margin="normal"
                            value={confirmPassword}
                            onChange={(e) =>
                                setConfirmPassword(
                                    filterOutThai(e.target.value)
                                )
                            }
                            required
                            helperText="*รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร"
                            inputProps={{ lang: "th" }}
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton
                                            onClick={() =>
                                                setShowPassword(!showPassword)
                                            }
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

                        {error && (
                            <Alert
                                severity="error"
                                sx={{ mt: 2, whiteSpace: "pre-wrap" }}
                            >
                                {error}
                            </Alert>
                        )}

                        {success && (
                            <Alert severity="success" sx={{ mt: 2 }}>
                                รีเซ็ตรหัสผ่านเรียบร้อยแล้ว!
                            </Alert>
                        )}

                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            color="primary"
                            sx={{ mt: 3 }}
                        >
                            ยืนยันการเปลี่ยนรหัสผ่าน
                        </Button>
                    </Box>
                </Paper>
            </Container>
        </>
    );
};

export default ResetPasswordPage;
