import { styled, Theme, CSSObject } from "@mui/material/styles";
import MuiDrawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import ListItemButton from "@mui/material/ListItemButton";

import { Start, KeyboardReturn } from "@mui/icons-material";

import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import {
    routerBook,
    routerDashboard,
    routerETA,
    routerReport,
    routerSetting
} from "./SidebarConfig";
import SidebarItem from "./SidebarItem";
import { Stack, Tab, Tabs } from "@mui/material";
import { useSelector } from "react-redux";
import { menuSelector } from "store/slices/menuSlice";

const drawerWidth = 280;

const openedMixin = (theme: Theme): CSSObject => ({
    width: drawerWidth,
    transition: theme.transitions.create("width", {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.enteringScreen
    }),
    overflowX: "hidden"
});

const closedMixin = (theme: Theme): CSSObject => ({
    transition: theme.transitions.create("width", {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen
    }),
    overflow: "hidden",
    width: `calc(${theme.spacing(7)} + 1px)`,
    [theme.breakpoints.up("sm")]: {
        width: `calc(${theme.spacing(8)} + 1px)`
    }
});

const DrawerHeader = styled("div")(({ theme }) => ({
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    pb: theme.spacing(0, 1),
    // necessary for content to be below app bar
    ...theme.mixins.toolbar
}));

const Drawer = styled(MuiDrawer, {
    shouldForwardProp: (prop) => prop !== "open"
})(({ theme, open }) => ({
    zIndex: 1,
    width: drawerWidth,
    flexShrink: 0,
    whiteSpace: "nowrap",
    boxSizing: "border-box",
    ...(open && {
        ...openedMixin(theme),
        "& .MuiDrawer-paper": openedMixin(theme)
    }),
    ...(!open && {
        ...closedMixin(theme),
        "& .MuiDrawer-paper": closedMixin(theme)
    })
}));

export default function Sidebar() {
    const menuReducer = useSelector(menuSelector);
    const location = useLocation();
    const module = location.pathname.split("/")[1];
    const [open, setOpen] = useState(true);
    const [router, setRouter] = useState(routerDashboard);

    const [isShowMonitor, setIsShowMonitor] = useState(false);

    useEffect(() => {
        setIsShowMonitor(false);
        if (location.pathname.includes("dashboard")) {
            setRouter(routerDashboard);
        } else if (location.pathname.includes("report/")) {
            setRouter(routerReport);
        } else if (location.pathname.includes("setting/")) {
            setRouter(routerSetting);
        } else if (location.pathname.includes("eta/")) {
            setRouter(routerETA);
        } else if (
            location.pathname.includes("book") ||
            location.pathname.includes("book/")
        ) {
            setRouter(routerBook);
        }
        // else if (location.pathname.includes("monitor")) {
        //   setIsShowMonitor(true);
        //   handleDrawer();
        // }

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [location]);

    useEffect(() => {
        if (module !== localStorage.currentModule) {
            localStorage.currentModule = module;
            localStorage.setItem("selectedIndex", "0");
            localStorage.setItem("selectedChildIndex", "0");
        }
    }, [module]);

    const handleDrawer = () => {
        setOpen(!open);
    };

    const [tab, setTab] = useState(1);

    const handleTabChange = (
        _event: React.SyntheticEvent,
        newValue: number
    ) => {
        setTab(newValue);
    };

    return (
        <>
            {!isShowMonitor ||
            (isShowMonitor && !menuReducer.isShowRightMenu) ? (
                <>
                    <Drawer variant="permanent" open={open}>
                        <DrawerHeader></DrawerHeader>
                        <Divider />

                        <List
                            key={"main" + router?.toString()}
                            aria-label="main mailbox folders"
                        >
                            <ListItemButton
                                key={"0A" + router?.toString()}
                                onClick={handleDrawer}
                                className="flex justify-end"
                            >
                                <IconButton>
                                    {!open ? <Start /> : <KeyboardReturn />}
                                </IconButton>
                            </ListItemButton>
                            {isShowMonitor ? (
                                <>
                                    <Tabs
                                        value={tab}
                                        onChange={handleTabChange}
                                        textColor="inherit"
                                        variant="fullWidth"
                                        aria-label="full width tabs example"
                                    >
                                        <Tab label="ทั้งหมด" value={1} />
                                        <Tab label="ใช้งาน" value={2} />
                                        <Tab label="ไม่ใช้งาน" value={3} />
                                    </Tabs>
                                    <Divider sx={{ mt: 1 }}></Divider>
                                    <Stack></Stack>
                                </>
                            ) : (
                                <>
                                    <SidebarItem
                                        key={"1A" + router?.toString()}
                                        router={router}
                                        drawerActive={open}
                                    ></SidebarItem>
                                </>
                            )}
                        </List>
                    </Drawer>
                </>
            ) : null}
        </>
    );
}

