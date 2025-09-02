/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { ThemeProvider, createTheme, styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";
import ErrorPage from "pages/ErrorPage";
import LoginPage from "pages/LoginPage/LoginPage";
import {
    Routes,
    Route,
    useLocation,
    useNavigate,
    Navigate
} from "react-router-dom";

import Header from "components/layout/header/Header";
import Sidebar from "components/layout/side-bar/Sidebar";
// import AddNewMasterCode from "pages/SettingPage/AddNewMasterCode";
// import ReportPage from "pages/ReportPage/ReportPage";
import MonitorPage from "pages/MonitorPage/MonitorPage";
import TrackingPage from "pages/TrackingPage/TrackingPage";

import { useEffect, useState } from "react";

import { routeConfig } from "./route-config";
// import { routerDashboard } from "components/layout/side-bar/SidebarConfig";
// import Test from "pages/SettingPage/Test";
import "./root.css";

import { useGetPermissionQuery } from "store/setting_slice/settingApiSlice";

import LoadingDialog from "components/components/loading-dialog/LoadingDialog";
import DashboardPage from "pages/DashboardPage/DashboardPage.page";

import SidebarBook from "components/layout/side-bar/SidebarBook";
import SidebarRight from "components/layout/side-bar/SidebarRight";
import ETAList from "pages/ETAPage/ETAList/ETAList";
import ETASetting from "pages/ETAPage/ETASetting/ETASetting";
import { routeReport } from "./root-report-config";
import { routeBook } from "./root-book-config";
import { AutoRefreshProvider } from "shared/context/auto-refresh";
import { routeBookList } from "./route-book-list";
import ResetPasswordPage from "pages/ResetPasswordPage";

import { requestFcmToken, resetFcmToken, getDeviceId, listenFcmAndAutoDownload } from "../fcm";

// import { Test } from "pages/test";

const DrawerHeader = styled("div")(({ theme }) => ({
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    pb: theme.spacing(0, 1),
    // necessary for content to be below app bar
    ...theme.mixins.toolbar
}));

export default function Root() {
    const location = useLocation();
    const navigate = useNavigate();

    const [showSideBar, setShowSideBar] = useState(false);
    const { isLoading, data } = useGetPermissionQuery();

    const usePathIncludes = (path: string): boolean => {
        const keywords = ["/report/", "/dashboard/", "/setting/", "/eta/"];
        return keywords.some((keyword) => path.includes(keyword));
    };


    useEffect(() => {
        setShowSideBar(usePathIncludes(location.pathname.toString()));
    }, [location]);

    useEffect(() => {
        const guestPaths = ["/set-password"];
        const isGuestPath = guestPaths.some((p) =>
            location.pathname.startsWith(p)
        );
        if (
            !localStorage.getItem("token") &&
            localStorage.is_log_in_page == "false" &&
            !isGuestPath
        ) {
            localStorage.is_log_in_page = "true";
            navigate("/login");
        }
    }, [location, navigate]);

    useEffect(() => {
        (async () => {
            const params = new URLSearchParams(location.search);
            const shouldReset = params.get("resetFcm") === "true";
            if (shouldReset) resetFcmToken();
            
            const t = await requestFcmToken();
            const deviceId = await getDeviceId();
            localStorage.fcm = t;
            localStorage.deviceId = deviceId;
            console.log("FCM token:", t);
            listenFcmAndAutoDownload();
        })();
    }, []);

    const theme = createTheme({
        typography: {
            fontFamily: ["Prompt"].join(",")
        },
        palette: {
            primary: {
                light: "#757ce8",
                main: "#003E51",
                dark: "#002884",
                contrastText: "#fff"
            },
            secondary: {
                light: "#ff7961",
                main: "#f44336",
                dark: "#ba000d",
                contrastText: "#000"
            }
        },
        components: {
            MuiList: {
                styleOverrides: {
                    root: {
                        "&.MuiMultiSectionDigitalClock-root": {
                            width: "100px",
                            ".MuiMenuItem-root": {
                                width: "80px"
                            }
                        }
                    }
                }
            },
            MuiDialog: {
                styleOverrides: {
                    root: {
                        zIndex: 1
                    }
                }
            }
        }
    });

    const styles = {
        main: {
            padding: location.pathname.includes("login") ? 0 : 18
        }
    };

    return (
        <>
            <AutoRefreshProvider>
                <ThemeProvider theme={theme}>
                    <Box sx={{ display: "flex" }}>
                        <CssBaseline />
                        {location.pathname.includes("login") ||
                        location.pathname.includes("set-password") ? null : (
                            <Header />
                        )}
                        {showSideBar && !location.pathname.includes("login") ? (
                            <Sidebar />
                        ) : null}

                        {showSideBar && !location.pathname.includes("login") ? (
                            <SidebarRight />
                        ) : null}

                        {location.pathname.includes("book") ? (
                            <SidebarBook />
                        ) : null}

                        <Box
                            component="main"
                            sx={{ flexGrow: 1, p: 3 }}
                            style={styles.main}
                        >
                            {location.pathname.includes("login") ? null : (
                                <DrawerHeader />
                            )}

                            <Routes key={"main-route-page-seeting"}>
                                <Route
                                    path="/set-password/:token"
                                    element={<ResetPasswordPage />}
                                ></Route>
                                <Route
                                    key={"login-page-route"}
                                    path="/login"
                                    element={<LoginPage />}
                                ></Route>
                                {data && data.mapPermission.group101 ? (
                                    <Route
                                        key={"tracking-page-route"}
                                        path="/tracking"
                                        element={<TrackingPage />}
                                    ></Route>
                                ) : null}
                                {/* monitor */}
                                {data && data.mapPermission.group201 ? (
                                    <Route
                                        key={"monitor-page-route"}
                                        path="/monitor"
                                        element={<MonitorPage />}
                                    ></Route>
                                ) : null}
                                {/* report */}
                                {data && data.mapPermission.group301 ? (
                                    <>
                                        {routeReport?.map((e, i) => {
                                            return (
                                                <Route
                                                    key={`route-page-report-${i}-${e.path}`}
                                                    path={e.path}
                                                    element={e.element}
                                                ></Route>
                                            );
                                        })}
                                    </>
                                ) : null}
                                {routeConfig.map((obj, i) =>
                                    data && data.mapPermission[obj.id!] ? (
                                        <Route
                                            key={`perm-page-path-${obj?.path}-${
                                                obj?.id || obj?.path || i
                                            }`}
                                            path={obj.path}
                                            element={obj.element}
                                        ></Route>
                                    ) : null
                                )}
                                {data && data.mapPermission.menu501 ? (
                                    <Route
                                        key={"eta-list-page-route"}
                                        path="/eta/list"
                                        element={<ETAList />}
                                    ></Route>
                                ) : null}
                                {data && data.mapPermission.menu502 ? (
                                    <Route
                                        key={"eta-setting-page-route"}
                                        path="/eta/setplan"
                                        element={<ETASetting />}
                                    ></Route>
                                ) : null}

                                {routeBook?.map((e, i) => (
                                    <Route
                                        key={`route-page-book-${i}-${e.path}`}
                                        path={e.path}
                                        element={e.element}
                                    ></Route>
                                ))}

                                {routeBookList?.map((e, i) => (
                                    <Route
                                        key={`route-page-book-child-${i}-${e.path}`}
                                        path={e.path}
                                        element={e.element}
                                    ></Route>
                                ))}

                                {data ? (
                                    <Route
                                        path="*"
                                        element={
                                            <Navigate
                                                to={
                                                    localStorage.getItem(
                                                        "token"
                                                    )
                                                        ? data.mapPermission
                                                              .group101
                                                            ? "/tracking"
                                                            : data.mapPermission
                                                                  .group001
                                                            ? "/dashboard"
                                                            : data.mapPermission
                                                                  .group201
                                                            ? "/monitor"
                                                            : data.mapPermission
                                                                  .group501
                                                            ? "/eta/list"
                                                            : data.mapPermission
                                                                  .group301
                                                            ? "/report/daily"
                                                            : data.mapPermission
                                                                  .group401
                                                            ? "/setting"
                                                            : "/"
                                                        : "/login"
                                                }
                                            />
                                        }
                                    ></Route>
                                ) : null}

                                {/* Test */}
                                <Route
                                    key={"dashboard-page-route"}
                                    path="/dashboard/page/:subPage"
                                    element={<DashboardPage />}
                                />
                                <Route
                                    path="/error"
                                    element={<ErrorPage />}
                                ></Route>

                                {/* <Route path="/test" element={<Test />} /> */}
                            </Routes>
                        </Box>
                    </Box>
                </ThemeProvider>
            </AutoRefreshProvider>
            <LoadingDialog open={isLoading} />
        </>
    );
}
