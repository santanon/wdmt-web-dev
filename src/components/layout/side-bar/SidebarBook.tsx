import {
    ExpandLess,
    ExpandMore,
    Inbox,
    Start,
    KeyboardReturn
} from "@mui/icons-material";
import {
    Divider,
    styled,
    IconButton,
    List,
    ListItemButton,
    Theme,
    CSSObject,
    ListItemText,
    ListItemIcon,
    Collapse
} from "@mui/material";
import { useState } from "react";
import MuiDrawer from "@mui/material/Drawer";
import { useNavigate } from "react-router-dom";

const drawerWidth = 400;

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

const DrawerHeader = styled("div")(({ theme }) => ({
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    pb: theme.spacing(0, 1),
    ...theme.mixins.toolbar
}));

const SidebarBook = () => {
    const navigate = useNavigate();

    const [open, setOpen] = useState(true);
    const [trackingOpen, setTrackingOpen] = useState(false);
    const [mornitorOpen, setMonitorOpen] = useState(false);
    const [reportOpen, setReportOpen] = useState(false);
    const [mapOpen, setMapOpen] = useState(false);

    const [zoneOpen, setZoneOpen] = useState(false);
    const [createZoneOpen, setCreateZoneOpen] = useState(false);
    const [editZoneOpen, setEditZoneOpen] = useState(false);
    const [routeOpen, setRouteOpen] = useState(false);
    const [createRouteOpen, setCreateRouteOpen] = useState(false);
    const [editRouteOpen, setEditRouteOpen] = useState(false);
    const [placeOpen, setPlaceOpen] = useState(false);
    const [editPlaceOpen, setEditPlaceeOpen] = useState(false);

    const handleDrawer = () => {
        setOpen(!open);
    };

    const goto = (path: string) => {
        navigate(path);
    };

    const handleTrackingClick = () => {
        setTrackingOpen(!trackingOpen);
        goto("/book/tracking");
    };
    const handleMonitorClick = () => {
        setMonitorOpen(!mornitorOpen);
    };
    const handleReportClick = () => {
        setReportOpen(!reportOpen);
    };
    const handleMapClick = () => setMapOpen(!mapOpen);

    const handleZoneClick = () => setZoneOpen(!zoneOpen);
    const handleCreateZoneClick = () => setCreateZoneOpen(!createZoneOpen);
    const handleEditZoneClick = () => setEditZoneOpen(!editZoneOpen);

    const handleRouteClick = () => setRouteOpen(!routeOpen);
    const handleCreateRouteClick = () => setCreateRouteOpen(!createRouteOpen);
    const handleEditRouteClick = () => setEditRouteOpen(!editRouteOpen);

    const handlePlaceClick = () => setPlaceOpen(!placeOpen);
    const handleEditPlaceClick = () => setEditPlaceeOpen(!editPlaceOpen);

    const MapSidebarChild = () => {
        return (
            <Collapse in={mapOpen} timeout="auto" unmountOnExit>
                <List component="div" disablePadding>
                    {/* Zone Section */}
                    <ListItemButton
                        sx={{ pl: open ? 6 : "auto" }}
                        onClick={() => {
                            handleZoneClick();
                        }}
                    >
                        <ListItemIcon>
                            <Inbox />
                        </ListItemIcon>
                        <ListItemText primary="โซน" />
                        {zoneOpen ? <ExpandLess /> : <ExpandMore />}
                    </ListItemButton>

                    <Collapse in={zoneOpen} timeout="auto" unmountOnExit>
                        <List component="div" disablePadding>
                            <ListItemButton
                                sx={{ pl: open ? 8 : "auto" }}
                                onClick={() => {
                                    handleCreateZoneClick();
                                }}
                            >
                                <ListItemIcon>
                                    <Inbox />
                                </ListItemIcon>
                                <ListItemText primary="สร้างโซนใหม่" />
                                {createZoneOpen ? (
                                    <ExpandLess />
                                ) : (
                                    <ExpandMore />
                                )}
                            </ListItemButton>
                            <Collapse
                                in={createZoneOpen}
                                timeout="auto"
                                unmountOnExit
                            >
                                <List component="div" disablePadding>
                                    <ListItemButton
                                        sx={{ pl: open ? 12 : "auto" }}
                                        onClick={() => {
                                            goto(
                                                "/book/tracking-zone-create-radius"
                                            );
                                        }}
                                    >
                                        <ListItemIcon>
                                            <Inbox />
                                        </ListItemIcon>
                                        <ListItemText primary="กำหนดรูปแบบ: รัศมี" />
                                    </ListItemButton>
                                    <ListItemButton
                                        sx={{ pl: open ? 12 : "auto" }}
                                        onClick={() => {
                                            goto(
                                                "/book/tracking-zone-create-custom"
                                            );
                                        }}
                                    >
                                        <ListItemIcon>
                                            <Inbox />
                                        </ListItemIcon>
                                        <ListItemText primary="กำหนดรูปแบบ: กำหนดเอง" />
                                    </ListItemButton>
                                </List>
                            </Collapse>

                            <ListItemButton
                                sx={{ pl: open ? 8 : "auto" }}
                                onClick={() => {
                                    handleEditZoneClick();
                                }}
                            >
                                <ListItemIcon>
                                    <Inbox />
                                </ListItemIcon>
                                <ListItemText primary="รายชื่อโซน" />
                                {editZoneOpen ? <ExpandLess /> : <ExpandMore />}
                            </ListItemButton>
                            <Collapse
                                in={editZoneOpen}
                                timeout="auto"
                                unmountOnExit
                            >
                                <List component="div" disablePadding>
                                    <ListItemButton
                                        sx={{ pl: open ? 12 : "auto" }}
                                        onClick={() => {
                                            goto(
                                                "/book/tracking-zone-list-edit"
                                            );
                                        }}
                                    >
                                        <ListItemIcon>
                                            <Inbox />
                                        </ListItemIcon>
                                        <ListItemText primary="แก้ไขโซน" />
                                    </ListItemButton>
                                    <ListItemButton
                                        sx={{ pl: open ? 12 : "auto" }}
                                        onClick={() => {
                                            goto(
                                                "/book/tracking-zone-list-delete"
                                            );
                                        }}
                                    >
                                        <ListItemIcon>
                                            <Inbox />
                                        </ListItemIcon>
                                        <ListItemText primary="ลบโซน" />
                                    </ListItemButton>
                                </List>
                            </Collapse>

                            <ListItemButton
                                sx={{ pl: open ? 8 : "auto" }}
                                onClick={() => {
                                    goto("/book/tracking-zone-vehicle");
                                }}
                            >
                                <ListItemIcon>
                                    <Inbox />
                                </ListItemIcon>
                                <ListItemText primary="กำหนดยานยนต์" />
                            </ListItemButton>
                        </List>
                    </Collapse>
                    {/* Route section */}
                    <ListItemButton
                        sx={{ pl: open ? 6 : "auto" }}
                        onClick={() => {
                            handleRouteClick();
                            goto(`/book/tracking-route`);
                        }}
                    >
                        <ListItemIcon>
                            <Inbox />
                        </ListItemIcon>
                        <ListItemText primary="เส้นทาง" />
                        {routeOpen ? <ExpandLess /> : <ExpandMore />}
                    </ListItemButton>

                    <Collapse in={routeOpen} timeout="auto" unmountOnExit>
                        <List component="div" disablePadding>
                            <ListItemButton
                                sx={{ pl: open ? 8 : "auto" }}
                                onClick={handleCreateRouteClick}
                            >
                                <ListItemIcon>
                                    <Inbox />
                                </ListItemIcon>
                                <ListItemText primary="สร้างเส้นทางใหม่" />
                                {createRouteOpen ? (
                                    <ExpandLess />
                                ) : (
                                    <ExpandMore />
                                )}
                            </ListItemButton>
                            <Collapse
                                in={createRouteOpen}
                                timeout="auto"
                                unmountOnExit
                            >
                                <List component="div" disablePadding>
                                    <ListItemButton
                                        sx={{ pl: open ? 12 : "auto" }}
                                        onClick={() =>
                                            goto(
                                                `/book/tracking-route-create-radius`
                                            )
                                        }
                                    >
                                        <ListItemIcon>
                                            <Inbox />
                                        </ListItemIcon>
                                        <ListItemText primary="กำหนดรูปแบบ: ระบุต้นทาง-ปลายทาง" />
                                    </ListItemButton>
                                    <ListItemButton
                                        sx={{ pl: open ? 12 : "auto" }}
                                        onClick={() =>
                                            goto(
                                                `/book/tracking-route-create-custom`
                                            )
                                        }
                                    >
                                        <ListItemIcon>
                                            <Inbox />
                                        </ListItemIcon>
                                        <ListItemText primary="กำหนดรูปแบบ: กำหนดเอง" />
                                    </ListItemButton>
                                </List>
                            </Collapse>

                            <ListItemButton
                                sx={{ pl: open ? 8 : "auto" }}
                                onClick={handleEditRouteClick}
                            >
                                <ListItemIcon>
                                    <Inbox />
                                </ListItemIcon>
                                <ListItemText primary="รายชื่อเส้นทาง" />
                                {editRouteOpen ? (
                                    <ExpandLess />
                                ) : (
                                    <ExpandMore />
                                )}
                            </ListItemButton>
                            <Collapse
                                in={editRouteOpen}
                                timeout="auto"
                                unmountOnExit
                            >
                                <List component="div" disablePadding>
                                    <ListItemButton
                                        sx={{ pl: open ? 12 : "auto" }}
                                        onClick={() =>
                                            goto(
                                                `/book/tracking-route-list-edit`
                                            )
                                        }
                                    >
                                        <ListItemIcon>
                                            <Inbox />
                                        </ListItemIcon>
                                        <ListItemText primary="แก้ไขเส้นทาง" />
                                    </ListItemButton>
                                    <ListItemButton
                                        sx={{ pl: open ? 12 : "auto" }}
                                        onClick={() =>
                                            goto(
                                                `/book/tracking-route-list-delete`
                                            )
                                        }
                                    >
                                        <ListItemIcon>
                                            <Inbox />
                                        </ListItemIcon>
                                        <ListItemText primary="ลบเส้นทาง" />
                                    </ListItemButton>
                                </List>
                            </Collapse>

                            <ListItemButton
                                sx={{ pl: open ? 8 : "auto" }}
                                onClick={() =>
                                    goto(`/book/tracking-route-vehicle`)
                                }
                            >
                                <ListItemIcon>
                                    <Inbox />
                                </ListItemIcon>
                                <ListItemText primary="กำหนดยานยนต์" />
                            </ListItemButton>
                        </List>
                    </Collapse>
                    {/* Place section */}
                    <ListItemButton
                        sx={{ pl: open ? 6 : "auto" }}
                        onClick={() => {
                            handlePlaceClick();
                            goto(`/book/tracking-place`);
                        }}
                    >
                        <ListItemIcon>
                            <Inbox />
                        </ListItemIcon>
                        <ListItemText primary="สถานที่" />
                        {placeOpen ? <ExpandLess /> : <ExpandMore />}
                    </ListItemButton>

                    <Collapse in={placeOpen} timeout="auto" unmountOnExit>
                        <List component="div" disablePadding>
                            <ListItemButton
                                sx={{ pl: open ? 8 : "auto" }}
                                onClick={() =>
                                    goto(`/book/tracking-place-create`)
                                }
                            >
                                <ListItemIcon>
                                    <Inbox />
                                </ListItemIcon>
                                <ListItemText primary="สร้างสถานที่" />
                            </ListItemButton>

                            <ListItemButton
                                sx={{ pl: open ? 8 : "auto" }}
                                onClick={handleEditPlaceClick}
                            >
                                <ListItemIcon>
                                    <Inbox />
                                </ListItemIcon>
                                <ListItemText primary="รายการสถานที่" />
                                {editPlaceOpen ? (
                                    <ExpandLess />
                                ) : (
                                    <ExpandMore />
                                )}
                            </ListItemButton>
                            <Collapse
                                in={editPlaceOpen}
                                timeout="auto"
                                unmountOnExit
                            >
                                <List component="div" disablePadding>
                                    <ListItemButton
                                        sx={{ pl: open ? 12 : "auto" }}
                                        onClick={() =>
                                            goto(
                                                `/book/tracking-place-list-edit`
                                            )
                                        }
                                    >
                                        <ListItemIcon>
                                            <Inbox />
                                        </ListItemIcon>
                                        <ListItemText primary="แก้ไขสถานที่" />
                                    </ListItemButton>
                                    <ListItemButton
                                        sx={{ pl: open ? 12 : "auto" }}
                                        onClick={() =>
                                            goto(
                                                `/book/tracking-place-list-delete`
                                            )
                                        }
                                    >
                                        <ListItemIcon>
                                            <Inbox />
                                        </ListItemIcon>
                                        <ListItemText primary="ลบสถานที่" />
                                    </ListItemButton>
                                </List>
                            </Collapse>
                        </List>
                    </Collapse>
                </List>
            </Collapse>
        );
    };

    return (
        <>
            <Drawer variant="permanent" open={open}>
                <DrawerHeader></DrawerHeader>
                <Divider />
                <List aria-label="main mailbox folders">
                    <ListItemButton
                        key={"0A"}
                        onClick={handleDrawer}
                        className="flex justify-end"
                    >
                        <IconButton>
                            {!open ? <Start /> : <KeyboardReturn />}
                        </IconButton>
                    </ListItemButton>

                    <ListItemButton onClick={() => goto("/book/signin")}>
                        <ListItemIcon
                            sx={[
                                {
                                    minWidth: 0,
                                    justifyContent: "center"
                                },
                                open
                                    ? {
                                          mr: 3
                                      }
                                    : {
                                          mr: "auto"
                                      }
                            ]}
                        >
                            <Inbox />
                        </ListItemIcon>
                        <ListItemText
                            primary={"Login"}
                            sx={[
                                open
                                    ? {
                                          opacity: 1
                                      }
                                    : {
                                          opacity: 0
                                      }
                            ]}
                        />
                    </ListItemButton>

                    {/* Tracking Section */}
                    <ListItemButton onClick={handleTrackingClick}>
                        <ListItemIcon>
                            <Inbox />
                        </ListItemIcon>
                        <ListItemText primary={"การติดตาม"} />
                        {trackingOpen ? <ExpandLess /> : <ExpandMore />}
                    </ListItemButton>

                    <Collapse in={trackingOpen} timeout="auto" unmountOnExit>
                        <List component="div" disablePadding>
                            <ListItemButton
                                sx={{ pl: open ? 4 : "auto" }}
                                onClick={() => goto("/book/trackinglist")}
                            >
                                <ListItemIcon>
                                    <Inbox />
                                </ListItemIcon>
                                <ListItemText primary="ข้อมูลยานยนต์" />
                            </ListItemButton>
                            <ListItemButton
                                sx={{ pl: open ? 4 : "auto" }}
                                onClick={() => goto("/book/trackinglist-map")}
                            >
                                <ListItemIcon>
                                    <Inbox />
                                </ListItemIcon>
                                <ListItemText primary="ข้อมูลยานยนต์และแผนที่" />
                            </ListItemButton>

                            {/* Map Section */}
                            <ListItemButton
                                sx={{ pl: open ? 4 : "auto" }}
                                onClick={() => {
                                    handleMapClick();
                                    goto("/book/trackingmap");
                                }}
                            >
                                <ListItemIcon>
                                    <Inbox />
                                </ListItemIcon>
                                <ListItemText primary="แผนที่" />
                                {mapOpen ? <ExpandLess /> : <ExpandMore />}
                            </ListItemButton>
                            <MapSidebarChild />
                        </List>
                    </Collapse>

                    <ListItemButton
                        onClick={() => {
                            handleMonitorClick();
                            goto("/book/monitor");
                        }}
                    >
                        <ListItemIcon>
                            <Inbox />
                        </ListItemIcon>
                        <ListItemText primary={"มอนิเตอร์"} />
                        {mornitorOpen ? <ExpandLess /> : <ExpandMore />}
                    </ListItemButton>

                    <Collapse in={mornitorOpen} timeout="auto" unmountOnExit>
                        <List component="div" disablePadding>
                            <ListItemButton
                                sx={{ pl: open ? 4 : "auto" }}
                                onClick={() => goto("/book/monitor-tracking")}
                            >
                                <ListItemIcon>
                                    <Inbox />
                                </ListItemIcon>
                                <ListItemText primary="การติดตาม" />
                            </ListItemButton>
                            <ListItemButton
                                sx={{ pl: open ? 4 : "auto" }}
                                onClick={() => goto("/book/monitor-้history")}
                            >
                                <ListItemIcon>
                                    <Inbox />
                                </ListItemIcon>
                                <ListItemText primary="การดูย้อนหลัง" />
                            </ListItemButton>
                        </List>
                    </Collapse>
                    <ListItemButton onClick={handleReportClick}>
                        <ListItemIcon>
                            <Inbox />
                        </ListItemIcon>
                        <ListItemText primary={"รายงาน"} />
                        {reportOpen ? <ExpandLess /> : <ExpandMore />}
                    </ListItemButton>

                    <Collapse in={reportOpen} timeout="auto" unmountOnExit>
                        <List component="div" disablePadding>
                            <ListItemButton
                                sx={{ pl: open ? 4 : "auto" }}
                                onClick={() => goto("/book/report-activity")}
                            >
                                <ListItemIcon>
                                    <Inbox />
                                </ListItemIcon>
                                <ListItemText primary="กิจกรรมการขับขี่" />
                            </ListItemButton>
                            <ListItemButton
                                sx={{ pl: open ? 4 : "auto" }}
                                onClick={() => goto("/book/report-loss")}
                            >
                                <ListItemIcon>
                                    <Inbox />
                                </ListItemIcon>
                                <ListItemText primary="การขาดหายของสัญญาณ" />
                            </ListItemButton>
                            <ListItemButton
                                sx={{ pl: open ? 4 : "auto" }}
                                onClick={() => goto("/book/report-history")}
                            >
                                <ListItemIcon>
                                    <Inbox />
                                </ListItemIcon>
                                <ListItemText primary="รานการย้อนหลัง" />
                            </ListItemButton>
                            <ListItemButton
                                sx={{ pl: open ? 4 : "auto" }}
                                onClick={() => goto("/book/report-disobedient")}
                            >
                                <ListItemIcon>
                                    <Inbox />
                                </ListItemIcon>
                                <ListItemText primary="พฤติกรรมฝ่าฝืน" />
                            </ListItemButton>
                            <ListItemButton
                                sx={{ pl: open ? 4 : "auto" }}
                                onClick={() =>
                                    goto("/book/report-swiping-driver-license")
                                }
                            >
                                <ListItemIcon>
                                    <Inbox />
                                </ListItemIcon>
                                <ListItemText primary="การรูดใบขับขี่" />
                            </ListItemButton>
                            <ListItemButton
                                sx={{ pl: open ? 4 : "auto" }}
                                onClick={() => goto("/book/report-temperature")}
                            >
                                <ListItemIcon>
                                    <Inbox />
                                </ListItemIcon>
                                <ListItemText primary="อุณหภูมิ" />
                            </ListItemButton>
                        </List>
                    </Collapse>
                </List>
            </Drawer>
        </>
    );
};

export default SidebarBook;

