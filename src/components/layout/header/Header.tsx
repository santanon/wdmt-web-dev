/* eslint-disable react-hooks/exhaustive-deps */
import { styled } from "@mui/material/styles";
import MuiAppBar, { AppBarProps as MuiAppBarProps } from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import { Tabs, Tab, Divider, Box } from "@mui/material";
import { useEffect, useMemo, useState } from "react";

import {
    PlaceOutlined,
    MonitorHeartOutlined,
    AssignmentOutlined,
    SettingsOutlined,
    DashboardOutlined,
    CalendarMonth
} from "@mui/icons-material";

import { useLocation, useNavigate } from "react-router-dom";

import imageLogo from "assets/Logo.png";

import { useTranslation } from "react-i18next";
import UserControl from "./UserControl";
import { routerDashboard, routerSetting } from "../side-bar/SidebarConfig";
import { appConfig } from "shared/setting/appConfig";
import { useGetPermissionQuery } from "store/setting_slice/settingApiSlice";
import AnchorTemporaryDrawer from "./AnchorTemporaryDrawer";

const drawerWidth = 280;

interface AppBarProps extends MuiAppBarProps {
    open?: boolean;
}

const AppBar = styled(MuiAppBar, {
    shouldForwardProp: (prop) => prop !== "open"
})<AppBarProps>(({ theme, open }) => ({
    zIndex: 2,
    transition: theme.transitions.create(["width", "margin"], {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen
    }),
    ...(open && {
        marginLeft: drawerWidth,
        width: `calc(100% - ${drawerWidth}px)`,
        transition: theme.transitions.create(["width", "margin"], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.enteringScreen
        })
    })
}));

export default function Header() {
    const defaultPath = appConfig.defaultPath;

    const { t } = useTranslation();

    const navigate = useNavigate();
    const location = useLocation();

    const [value, setValue] = useState("");
    const [toggleOffDrawer, setToggleOffDrawer] = useState<
        | ((
            anchor: "top",
            open: boolean
        ) => (event: React.KeyboardEvent | React.MouseEvent) => void)
        | null
    >(null);

    const { data } = useGetPermissionQuery();

    const filterTabs = useMemo(() => {
        const firstEndPoint = (module: "/setting") => {
            let isFound = false;

            switch (module) {
                case "/setting":
                    for (const groupEp of routerSetting) {
                        if (isFound) break;
                        if (groupEp.child)
                            for (const ep of groupEp.child)
                                if (data?.mapPermission[ep.id]) {
                                    isFound = true;
                                    return ep.path;
                                }
                    }
                    break;
            }

            return module;
        };

        const tabs: {
            label: string;
            value: string;
            icon: JSX.Element;
        }[] = [];

        if (data && data!.mapPermission.group001)
            tabs.push({
                label: "dashboard",
                value: routerDashboard[0].path,
                icon: <DashboardOutlined />
            });
        if (data && data!.mapPermission.group101)
            tabs.push({
                label: "tracking",
                value: "/tracking",
                icon: <PlaceOutlined />
            });
        if (data && data!.mapPermission.group201)
            tabs.push({
                label: "monitor",
                value: "/monitor",
                icon: <MonitorHeartOutlined />
            });
        if (data && data!.mapPermission.group501)
            tabs.push({
                label: "eta",
                value: "/eta/list",
                icon: <CalendarMonth />
            });
        if (data && data!.mapPermission.group301)
            tabs.push({
                label: "report",
                value: "/report/daily",
                icon: <AssignmentOutlined />
            });
        if (data && data!.mapPermission.group401)
            tabs.push({
                label: "setting",
                value: firstEndPoint("/setting"),
                icon: <SettingsOutlined />
            });
        return tabs;
    }, [data]);

    const handleChange = (_event: React.SyntheticEvent, newValue: string) => {
        setValue(newValue);
        navigate(newValue);
    };

    useEffect(() => {
        if (data) {
            const path = window.location.pathname;
            console.log("#### path is ", path);

            if (path.includes("book") && path !== value) {
                setValue(path);
                navigate(path);
            } else if (
                ["", "/"].indexOf(location.pathname) > -1 &&
                value !== defaultPath
            ) {
                if (data?.mapPermission.group101) {
                    setValue(defaultPath);
                    navigate("/tracking");
                } else {
                    const firstTab =
                        filterTabs.find((tab) => tab.value !== undefined)
                            ?.value ?? "";
                    setValue(firstTab);
                    navigate(firstTab);
                }
            } else {
                const obj = filterTabs.find(({ value }) =>
                    location.pathname.match(value)
                );
                if (obj && obj.value !== value) setValue(obj?.value);
            }
        }
    }, [filterTabs, data, location]);

    useEffect(() => {
        localStorage.is_log_in_page = false;
    }, []);

    return (
        <AppBar position="fixed">
            <Toolbar
                sx={(theme) => ({
                    backgroundColor: "white",
                    [theme.breakpoints.down(1201)]: {
                        justifyContent: "space-between",
                        display: "flex"
                    }
                })}
            >
                <div className="cursor-pointer">
                    <img
                        src={imageLogo}
                        width={90}
                        onClick={() => navigate(defaultPath)}
                    />
                </div>
                <div className="w-full flex flex-row justify-center max-[1200px]:hidden">
                    <div>
                        <Tabs
                            value={value}
                            onChange={handleChange}
                            textColor="primary"
                            indicatorColor="primary"
                        >
                            {filterTabs.map((row, index) => (
                                <Tab
                                    key={index}
                                    className="font-normal text-sm leading-5"
                                    value={row.value}
                                    label={t(row.label)}
                                    icon={row.icon}
                                    iconPosition="start"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        if (value === row.value) navigate(0);
                                    }}
                                />
                            ))}
                        </Tabs>
                    </div>
                </div>
                <div className=" flex items-center ">
                    <div className="min-[1201px]:hidden ">
                        <AnchorTemporaryDrawer
                            setToggleOffDrawer={setToggleOffDrawer}
                        >
                            <Box
                                sx={(theme) => ({
                                    [theme.breakpoints.up(601)]: {
                                        display: "none"
                                    }
                                })}
                            >
                                <UserControl
                                    toggleOffDrawer={toggleOffDrawer}
                                />
                            </Box>
                            <Divider />
                            <Tabs
                                value={value}
                                onChange={handleChange}
                                textColor="primary"
                                indicatorColor="primary"
                                orientation="vertical"
                            >
                                {filterTabs.map((row, index) => (
                                    <Tab
                                        key={index}
                                        className="font-normal text-sm leading-5"
                                        value={row.value}
                                        label={t(row.label)}
                                        icon={row.icon}
                                        iconPosition="start"
                                        onClick={(e) => {
                                            if (toggleOffDrawer)
                                                toggleOffDrawer("top", false);
                                            e.preventDefault();
                                            if (value === row.value)
                                                navigate(0);
                                        }}
                                        sx={{ margin: "auto", width: "100%" }}
                                    />
                                ))}
                            </Tabs>
                        </AnchorTemporaryDrawer>
                    </div>
                    <div className="max-[600px]:hidden">
                        <UserControl />
                    </div>
                </div>
            </Toolbar>
        </AppBar>
    );
}
