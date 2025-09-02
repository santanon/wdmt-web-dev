import * as React from "react";
import Drawer from "@mui/material/Drawer";
import { IconButton } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

type Anchor = "top" | "left" | "bottom" | "right";

interface Props {
    children: JSX.Element[];
    setToggleOffDrawer: React.Dispatch<
        React.SetStateAction<
            | ((
                  anchor: "top",
                  open: boolean
              ) => (event: React.KeyboardEvent | React.MouseEvent) => void)
            | null
        >
    >;
}

export default function AnchorTemporaryDrawer({
    children,
    setToggleOffDrawer
}: Props) {
    const [state, setState] = React.useState({
        top: false
    });

    const toggleDrawer =
        (anchor: Anchor, open: boolean) =>
        (event: React.KeyboardEvent | React.MouseEvent) => {
            if (
                event.type === "keydown" &&
                ((event as React.KeyboardEvent).key === "Tab" ||
                    (event as React.KeyboardEvent).key === "Shift")
            ) {
                return;
            }

            setState({ ...state, [anchor]: open });
        };

    React.useEffect(() => {
        setToggleOffDrawer(toggleDrawer);
    }, [setToggleOffDrawer]);

    return (
        <div>
            {(["top"] as const).map((anchor) => (
                <React.Fragment key={anchor}>
                    <IconButton
                        onClick={toggleDrawer(anchor, true)}
                        aria-label="menu-bar"
                    >
                        <MenuIcon fontSize="large" />
                    </IconButton>
                    <Drawer
                        anchor={anchor}
                        open={state[anchor]}
                        onClose={toggleDrawer(anchor, false)}
                    >
                        {children}
                    </Drawer>
                </React.Fragment>
            ))}
        </div>
    );
}
