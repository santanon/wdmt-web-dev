import { Divider, styled } from "@mui/material";
import MuiDrawer from "@mui/material/Drawer";
import ETAFilter from "pages/ETAPage/ETAFilter";
import { useSelector } from "react-redux";
import { menuSelector } from "store/slices/menuSlice";

const drawerWidth = 420;

const DrawerHeader = styled("div")(({ theme }) => ({
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    pb: theme.spacing(0, 1),
    // necessary for content to be below app bar
    ...theme.mixins.toolbar
}));

const Drawer = styled(MuiDrawer)(({ theme, open }) => ({
    "& .MuiDrawer-paper": {
        width: drawerWidth,
        ...(open && {
            width: drawerWidth,
            transition: theme.transitions.create("width", {
                easing: theme.transitions.easing.sharp,
                duration: theme.transitions.duration.enteringScreen
            })
        }),
        ...(!open && {
            transition: theme.transitions.create("width", {
                easing: theme.transitions.easing.sharp,
                duration: theme.transitions.duration.leavingScreen
            }),
            overflowX: "hidden",
            width: 0,
            [theme.breakpoints.up("sm")]: {
                width: 0,
                minWidth: 0
            }
        })
    },
    "&.MuiDrawer-docked": {
        ...(open && {
            minWidth: 0
        }),
        ...(!open && {
            minWidth: 0
        })
    }
}));

const SidebarRight = () => {
    const menuReducer = useSelector(menuSelector);

    return (
        <Drawer
            variant="permanent"
            open={menuReducer.isShowRightMenu}
            anchor="right"
            sx={{
                minWidth: 280
            }}
        >
            <DrawerHeader></DrawerHeader>
            <Divider />
            <ETAFilter
                isFetchingData={false}
                isShowCancel={true}
                filterWidth={12}
            />
        </Drawer>
    );
};

export default SidebarRight;

