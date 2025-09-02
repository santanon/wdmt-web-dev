/* eslint-disable @typescript-eslint/no-unused-vars */
import { ExpandLess, ExpandMore } from "@mui/icons-material";
import {
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Collapse,
    List
} from "@mui/material";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { RouterItem } from "./SidebarConfig";
import { useTranslation } from "react-i18next";
import { useGetPermissionQuery } from "store/setting_slice/settingApiSlice";

type SidebarItemProp = {
    router: RouterItem[];
    drawerActive: boolean;
};

const SidebarItem = ({ router, drawerActive }: SidebarItemProp) => {
    const navigate = useNavigate();

    const [selectedIndex, setSelectedIndex] = useState(
        Number(localStorage.selectedIndex)
    );
    const [selectedChildIndex, setSelectedChildIndex] = useState(
        Number(localStorage.selectedChildIndex)
    );

    const handleListItemClick = (event: string, index: number) => {
        setSelectedIndex(index);
        setSelectedChildIndex(0);
        localStorage.selectedIndex = index;
        localStorage.selectedChildIndex = 0;
        navigate(event);
    };

    const handleChildItemClick = (c: RouterItem, i: number, j: number) => {
        setSelectedIndex(i);
        setSelectedChildIndex(j);
        localStorage.selectedIndex = i;
        localStorage.selectedChildIndex = j;
        navigate(c.path);
    };

    useEffect(() => {
        const index = router.findIndex((e) =>
            e.path?.includes(window.location.pathname)
        );
        if (index > -1 && localStorage.selectedIndex != index) {
            setSelectedIndex(index);
        }
    }, [router, drawerActive]);

    return (
        <>
            {(router ?? []).map((row: RouterItem, i) => (
                <SidebarItemChild
                    key={`side-bar-item-child-${i}`} // Unique key for each SidebarItemChild
                    row={row}
                    rowIndex={i}
                    selectedIndex={selectedIndex}
                    selectedChildIndex={selectedChildIndex}
                    onParentClick={(p) => handleListItemClick(p.path, i)}
                    onChildClick={(c, j) => handleChildItemClick(c, i, j)}
                    drawerActive={drawerActive}
                />
            ))}
        </>
    );
};

export default SidebarItem;

type SidebarItemChildProp = {
    row: RouterItem;
    rowIndex: number;
    selectedIndex: number;
    selectedChildIndex: number;
    onParentClick: (parent: RouterItem) => void;
    onChildClick: (child: RouterItem, index: number) => void;
    drawerActive: boolean;
};

const SidebarItemChild = ({
    row,
    rowIndex,
    selectedIndex,
    selectedChildIndex,
    onParentClick,
    onChildClick,
    drawerActive
}: SidebarItemChildProp) => {
    const [open, setOpen] = useState(true);

    const headerMenu = location.pathname.split("/")[1];

    const { data } = useGetPermissionQuery();

    const { t } = useTranslation();

    const handleClick = () => {
        setOpen(!open);
    };

    const handleParentClick = () => {
        onParentClick(row);
    };

    const handleChildClick = (child: RouterItem, index: number) => {
        onChildClick(child, index + 1);
    };

    return (
        <>
            {data?.mapPermission ? (
                <>
                    {headerMenu == "setting" ? (
                        <>
                            {(row.text == "manage-customer-and-personnel" &&
                                (data.mapPermission.menu401 ||
                                    data.mapPermission.menu402 ||
                                    data.mapPermission.menu403 ||
                                    data.mapPermission.menu404 ||
                                    data.mapPermission.menu405 ||
                                    data.mapPermission.menu406)) ||
                            (row.text == "manage-fleet-and-vehicle" &&
                                (data.mapPermission.menu407 ||
                                    data.mapPermission.menu408 ||
                                    data.mapPermission.menu415 ||
                                    data.mapPermission.menu416 ||
                                    data.mapPermission.menu417)) ||
                            row.text == "finance-and-accounting" ||
                            (row.text == "wareHouse" &&
                                (data.mapPermission.menu409 ||
                                    data.mapPermission.menu410)) ||
                            (row.text == "system-configuration" &&
                                (data.mapPermission.menu411 ||
                                    data.mapPermission.menu412)) ||
                            (row.text == "system-user" &&
                                (data.mapPermission.menu413 ||
                                    data.mapPermission.menu414)) ? (
                                <ListItemButton
                                    key={`side-bar-item-${rowIndex}`}
                                    selected={
                                        rowIndex === selectedIndex &&
                                        selectedChildIndex === 0
                                    }
                                    onClick={() =>
                                        !row?.child
                                            ? handleParentClick()
                                            : handleClick()
                                    }
                                >
                                    <ListItemIcon>{row.icon}</ListItemIcon>
                                    <ListItemText
                                        primary={
                                            <div
                                                className={`${
                                                    drawerActive
                                                        ? "whitespace-normal"
                                                        : "whitespace-nowrap"
                                                }`}
                                            >
                                                {t(row.text)}
                                            </div>
                                        }
                                    />
                                    {row?.child?.length ? (
                                        open ? (
                                            <ExpandLess />
                                        ) : (
                                            <ExpandMore />
                                        )
                                    ) : null}
                                </ListItemButton>
                            ) : (
                                <></>
                            )}
                        </>
                    ) : ["dashboard", "eta", "report"].includes(headerMenu) ? (
                        <>
                            {data.mapPermission[row.id] ? (
                                <ListItemButton
                                    key={`side-bar-item-child-report-${rowIndex}`}
                                    selected={
                                        rowIndex === selectedIndex &&
                                        selectedChildIndex === 0
                                    }
                                    onClick={() =>
                                        !row?.child
                                            ? handleParentClick()
                                            : handleClick()
                                    }
                                >
                                    <ListItemIcon>{row.icon}</ListItemIcon>
                                    <ListItemText primary={t(row.text)} />
                                    {row?.child?.length ? (
                                        open ? (
                                            <ExpandLess />
                                        ) : (
                                            <ExpandMore />
                                        )
                                    ) : null}
                                </ListItemButton>
                            ) : null}
                        </>
                    ) : (
                        <ListItemButton
                            key={`side-bar-item-child-default-${rowIndex}`}
                            selected={
                                rowIndex === selectedIndex &&
                                selectedChildIndex === 0
                            }
                            onClick={() =>
                                !row?.child
                                    ? handleParentClick()
                                    : handleClick()
                            }
                        >
                            <ListItemIcon>{row.icon}</ListItemIcon>
                            <ListItemText primary={t(row.text)} />
                            {row?.child?.length ? (
                                open ? (
                                    <ExpandLess />
                                ) : (
                                    <ExpandMore />
                                )
                            ) : null}
                        </ListItemButton>
                    )}
                    {row?.child?.length ? (
                        <Collapse
                            key={`side-bar-item-child-collapse-${rowIndex + 1}`}
                            in={open}
                            timeout="auto"
                            unmountOnExit
                        >
                            <List
                                key={`side-bar-item-child-default-${
                                    rowIndex + 1
                                }`}
                                component="div"
                                disablePadding
                            >
                                {(row?.child ?? []).map((c, i) => (
                                    <>
                                        {data.mapPermission[c.id] ? (
                                            <ListItemButton
                                                key={`side-bar-item-child-list-item-button-${
                                                    rowIndex + 1
                                                }`}
                                                sx={{
                                                    pl: drawerActive ? 4 : 2,
                                                    transition:
                                                        "padding 0.1s ease-in-out"
                                                }}
                                                selected={
                                                    rowIndex ===
                                                        selectedIndex &&
                                                    selectedChildIndex === i + 1
                                                }
                                                onClick={() =>
                                                    handleChildClick(c, i)
                                                }
                                            >
                                                <ListItemIcon>
                                                    {c.icon}
                                                </ListItemIcon>
                                                <ListItemText
                                                    primary={t(c.text)}
                                                />
                                            </ListItemButton>
                                        ) : (
                                            <></>
                                        )}
                                    </>
                                ))}
                            </List>
                        </Collapse>
                    ) : null}
                </>
            ) : null}
        </>
    );
};
