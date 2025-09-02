/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import * as React from "react";
import Avatar from "@mui/material/Avatar";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Popover from "@mui/material/Popover";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Divider from "@mui/material/Divider";
import Badge from "@mui/material/Badge";
// import Chip from "@mui/material/Chip";
import {
    NotificationsOutlined,
    Settings,
    Logout,
    Mail,
    MenuBook,
    LockReset
} from "@mui/icons-material";
import { useTranslation } from "react-i18next";

import {
    Box,
    Chip,
    IconButton,
    ListItemAvatar,
    ListItemIcon,
    Typography
} from "@mui/material";

import { useNavigate } from "react-router-dom";
import LangControl from "./LangControl";

import { getLang, getUserInfoKey } from "shared/util/localstorageUtil";
import { formatDateTime } from "shared/util/format";
import ProfileControl from "./Profile";
import { axiosBaseInstance } from "shared/services/axiosService";
import ResetPassword from "./ResetPassword";
import { useGetPermissionQuery } from "store/setting_slice/settingApiSlice";

interface Props {
    toggleOffDrawer?:
    | ((
        anchor: "top",
        open: boolean
    ) => (event: React.KeyboardEvent | React.MouseEvent) => void)
    | null;
}

const UserControl = ({ toggleOffDrawer }: Props) => {
    const navigate = useNavigate();

    const permission = useGetPermissionQuery();

    const [avatarEl, setAvatarEl] = React.useState<HTMLButtonElement | null>(
        null
    );

    const [notifyEl, setNotifyEl] = React.useState<HTMLButtonElement | null>(
        null
    );

    const [invisible, setInvisible] = React.useState(false);
    const [isOpenDialog, setIsOpenDialog] = React.useState(false);
    const [isOpenResetPassword, setIsOpenResetPassword] = React.useState(false);
    const [notis, setNotis] = React.useState<any[]>([]);

    const { t } = useTranslation();

    // User

    const handleAvatarClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        setAvatarEl(e.currentTarget);
    };

    const handleAvatarClose = () => {
        setAvatarEl(null);
    };

    // noti

    const handleBadgeVisibility = () => {
        setInvisible(!invisible);
    };

    const handleNotifyOpen = (e: React.MouseEvent<HTMLButtonElement>) => {
        setNotifyEl(e.currentTarget);
        if (!invisible) {
            handleBadgeVisibility();
        }
    };

    const handleNotifyClose = () => {
        setNotifyEl(null);
    };

    const logoutClicked = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("userInfo");
        navigate("/login");
    };

    const handleProfileClick = () => {
        setIsOpenDialog(true);
        handleAvatarClose();
    };

    const handleResetPasswordClick = () => {
        setIsOpenResetPassword(true);
        handleAvatarClose();
    }

    const getNoti = async () => {
        const profileId = getUserInfoKey("profileId");
        const res = await axiosBaseInstance.get(
            `${
                import.meta.env.VITE_BASE_URL
            }/api/v1/main/noti/${profileId}?lan=${getLang()}`
        );
        const { status, data } = res;
        if (status === 200) {
            const list = data?.result ?? [];
            setNotis(list);
        }
    };

    const handleBookClick = () => {
        navigate("/book/signin");
    };

    React.useEffect(() => {
        getNoti();
    }, []);

    // set show hide element

    const open = Boolean(avatarEl);
    const id = open ? "simpe-popover" : undefined;

    const notifyOpen = Boolean(notifyEl);
    const notifyId = notifyOpen ? "simpe-notify" : undefined;

    return (
        <div>
            <Stack direction="row" spacing={0} justifyContent="center">
                <Box sx={{ mt: 1 }}>
                    <Chip
                        sx={{ fontWeight: 400, fontSize: 16 }}
                        label={getUserInfoKey("profileName")}
                    />
                </Box>
                <LangControl />
                <Button
                    sx={{ pl: 0, pr: 0 }}
                    aria-describedby={id}
                    onClick={(e: any) => {
                        if (toggleOffDrawer) {
                            toggleOffDrawer("top", false);
                        }
                        notis?.length ? handleNotifyOpen(e) : null;
                    }}
                >
                    <Badge
                        color="warning"
                        overlap="circular"
                        badgeContent={
                            notis?.length === 0
                                ? ""
                                : notis?.length < 99
                                    ? `${notis?.length}`
                                    : "99+"
                        }
                        invisible={notis?.length === 0}
                    // showZero={true}
                    >
                        <NotificationsOutlined
                            sx={{ width: 32, height: 32 }}
                            color="action"
                        />
                    </Badge>
                </Button>
                <IconButton
                    onClick={() => {
                        if (toggleOffDrawer) {
                            toggleOffDrawer("top", false);
                        }
                        handleBookClick();
                    }}
                    aria-label="book"
                >
                    <MenuBook />
                </IconButton>
                <Button
                    sx={{ pl: 0, pr: 0 }}
                    aria-describedby={id}
                    onClick={handleAvatarClick}
                >
                    <Avatar sx={{ width: 32, height: 32 }}>H</Avatar>
                </Button>
            </Stack>

            <Popover
                id={id}
                open={open}
                anchorEl={avatarEl}
                onClose={handleAvatarClose}
                anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "left"
                }}
            >
                <List disablePadding>
                    <ListItem disablePadding>
                        <ListItemButton
                            onClick={() => {
                                handleProfileClick();
                            }}
                        >
                            <ListItemIcon>
                                <Settings />
                            </ListItemIcon>
                            <ListItemText primary={t("setting")} />
                        </ListItemButton>
                    </ListItem>
                    {/* reset password button */}
                    {permission.data?.mapPermission["menu601"] &&
                        <>
                            <Divider />
                            <ListItem disablePadding>
                                <ListItemButton
                                    onClick={() => {
                                        handleResetPasswordClick();
                                    }}
                                >
                                    <ListItemIcon>
                                        <LockReset />
                                    </ListItemIcon>
                                    <ListItemText primary={t("reset-password")} />
                                </ListItemButton>
                            </ListItem>
                        </>
                    }
                    <Divider />
                    <ListItem disablePadding>
                        <ListItemButton onClick={logoutClicked}>
                            <ListItemIcon>
                                <Logout />
                            </ListItemIcon>
                            <ListItemText primary={t("logout")} />
                        </ListItemButton>
                    </ListItem>
                </List>
            </Popover>

            <Popover
                id={notifyId}
                open={notifyOpen}
                anchorEl={notifyEl}
                onClose={handleNotifyClose}
                anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "left"
                }}
            >
                <List disablePadding>
                    {notis?.length
                        ? notis?.map((o, i) => (
                            <ListItem key={"noti" + i}>
                                <ListItemAvatar>
                                    <Avatar>
                                        <Mail />
                                    </Avatar>
                                </ListItemAvatar>
                                <ListItemText
                                    primary={o?.registration ?? ""}
                                    secondary={
                                        <React.Fragment>
                                            <Typography
                                                sx={{ display: "inline" }}
                                                component="span"
                                                variant="body2"
                                                color="text.primary"
                                            >
                                                {o?.evtDesc ?? ""}
                                            </Typography>
                                            {` - ${
                                                o?.timestamp
                                                ? formatDateTime(
                                                    o?.timestamp
                                                )
                                                : ""
                                                }`}
                                        </React.Fragment>
                                    }
                                />
                            </ListItem>
                        ))
                        : null}
                </List>
            </Popover>
            <ProfileControl
                isOpen={isOpenDialog}
                onClose={() => setIsOpenDialog(false)}
            />
            <ResetPassword
                isOpen={isOpenResetPassword}
                onClose={() => setIsOpenResetPassword(false)}
            />
        </div>
    );
};

export default UserControl;
