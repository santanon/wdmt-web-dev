/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
// import "components/components/gantt-task-react-custom/dist/index.css";
import "./ETAList.css";
import Box from "@mui/material/Box";
import Label from "components/components/label/Label";
import Divider from "@mui/material/Divider";

import Tab from "@mui/material/Tab";
import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";
import { TableContainer, Paper, Button } from "@mui/material";

import React from "react";
import ETATable from "./ETATable";
// import ETAListMap from "./ETAListMap";
import ETATimeLine from "./ETATimeLine";
import {
    hideRightMenu,
    menuSelector,
    showRightMenu
} from "store/slices/menuSlice";
import { useAppDispatch } from "store/store";
import { Refresh, Search } from "@mui/icons-material";
import { useSelector } from "react-redux";
import { axiosBaseInstance } from "shared/services/axiosService";
import { getUserInfoKey } from "shared/util/localstorageUtil";
import ETAListMapNew from "./ETAListMapNew";

const ETAList = () => {
    const dispatch = useAppDispatch();
    const [value, setValue] = useState("1");
    const [cnt, setCnt] = useState(0);
    const menuReducer = useSelector(menuSelector);

    const [isDisabled, setIsDisabled] = useState(false);
    const [countdown, setCountdown] = useState(0);

    const handleChange = (_event: React.SyntheticEvent, newValue: string) => {
        setValue(newValue);
    };

    const onRefreshClick = async () => {
        setIsDisabled(true);
        try {
            const res = await axiosBaseInstance.post(
                `${
                    import.meta.env.VITE_BASE_URL
                }/api/v1/eta/directions/status/${getUserInfoKey("profileId")}`,
                { vehId: [] }
            );

            const { status, data } = res;
            if (status === 200) {
                console.log(data);
            }
        } catch (e) {
            console.log(e);
        }
        setCnt((preVal) => preVal + 1);
    };

    useEffect(() => {
        dispatch(showRightMenu());

        return () => {
            dispatch(hideRightMenu());
        };
    }, [dispatch]);

    useEffect(() => {
        let timer: any;
        if (isDisabled) {
            // Set the countdown to 5 minutes (300 seconds)
            setCountdown(300);

            // Start the countdown
            timer = setInterval(() => {
                setCountdown((prevCountdown) => {
                    if (prevCountdown > 0) {
                        return prevCountdown - 1;
                    } else {
                        // Re-enable the button when countdown reaches 0
                        setIsDisabled(false);
                        clearInterval(timer);
                        return 0;
                    }
                });
            }, 1000);
        }

        // Cleanup the interval on component unmount
        return () => clearInterval(timer);
    }, [isDisabled]);

    return (
        <>
            <div>
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: "row",
                        justifyContent: "space-between"
                    }}
                >
                    <Label text={"รายการเดินรถ"} type="header" />
                    <Button
                        startIcon={<Search />}
                        variant="outlined"
                        onClick={() => {
                            menuReducer.isShowRightMenu
                                ? dispatch(hideRightMenu())
                                : dispatch(showRightMenu());
                        }}
                    >
                        ค้นหา
                    </Button>
                </Box>
                <Divider className="mt-2 mb-2"></Divider>
            </div>

            <Box sx={{ width: "100%", typography: "body1" }}>
                <TabContext value={value}>
                    <Box
                        sx={{
                            marginTop: 0.6,
                            borderBottom: 1,
                            borderColor: "divider",
                            display: "flex",
                            flexDirection: "row",
                            justifyContent: "space-between"
                        }}
                    >
                        <TabList onChange={handleChange}>
                            <Tab label="แสดงแบบเส้นเวลา" value="1" />
                            <Tab label="แสดงตารางรายการ" value="2" />
                            <Tab label="ตรวจสอบเส้นทางบนแผนที่" value="3" />
                        </TabList>
                        <Box
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                paddingRight: "10px"
                            }}
                        >
                            <Button
                                startIcon={<Refresh />}
                                variant="contained"
                                disabled={isDisabled}
                                onClick={(e) => {
                                    e.preventDefault();
                                    onRefreshClick();
                                }}
                            >
                                รีเฟรชรายการ{" "}
                                {isDisabled
                                    ? `(${Math.floor(countdown / 60)}:${String(
                                          countdown % 60
                                      ).padStart(2, "0")})`
                                    : ""}
                            </Button>
                        </Box>
                    </Box>
                    <TabPanel value="1">
                        {value === "1" && <ETATimeLine cntRefresh={cnt} />}
                    </TabPanel>
                    <TabPanel value="2">
                        <TableContainer
                            component={Paper}
                            sx={{
                                maxHeight: "75vh",
                                overflow: "auto",
                                mt: 4
                            }}
                        >
                            {value === "2" && <ETATable cntRefresh={cnt} />}
                        </TableContainer>
                    </TabPanel>
                    <TabPanel value="3">
                        {value === "3" && <ETAListMapNew cntRefresh={cnt} />}
                    </TabPanel>
                </TabContext>
            </Box>
        </>
    );
};

export default ETAList;

