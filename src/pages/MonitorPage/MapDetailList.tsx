/* eslint-disable @typescript-eslint/no-explicit-any */
import { Close } from "@mui/icons-material";
import { Box, IconButton, List, Stack } from "@mui/material";
import Label from "components/components/label/Label";

import status1 from "assets/icons/status-1.png";
import status2 from "assets/icons/status-2.png";
import status3 from "assets/icons/status-3.png";
import status4 from "assets/icons/status-4.png";
import { useEffect, useState } from "react";
import { formatDateTime, formatSalary } from "shared/util/format";

type MapDetailListProps = {
    vehicleList: any[];
    playIndex: number;
    detailClick: (index: number) => void;
};

const MapDetailList = ({
    vehicleList,
    detailClick,
    playIndex
}: MapDetailListProps) => {
    const [list, setList] = useState<any[]>([]);
    const [isOpen, setIsOpen] = useState(false);

    const setShowIcon = (o: any) => {
        switch (true) {
            case o?.evtId === 23 && !o?.isEngineOn:
                return status3;
            case o?.evtId === 22:
                return status2;
            case o?.speedStatus !== "N":
            case o?.tempStatus === "H":
                return status4;
            default:
                return o?.evtColor === "#ff0000" ? status4 : status1;
        }
    };

    const getColor = (o: any) => {
        return o?.evtId === 22
            ? "#029C11"
            : o?.evtId === 23
            ? "#B3B3B3"
            : o?.evtColor;
    };

    const handleCloseClick = (e: any) => {
        e.preventDefault();
        setIsOpen(false);
    };

    const textColor = "#007FA4";

    useEffect(() => {
        setList(vehicleList);

        if (vehicleList?.length) {
            setIsOpen(true);
        } else {
            setIsOpen(false);
        }

        return () => {
            setList([]);
        };
    }, [vehicleList]);

    return (
        <>
            <div
                style={{
                    position: "absolute",
                    // width: "100%",
                    top: "1rem",
                    display: isOpen ? "flex" : "none",
                    left: "1rem"
                }}
            >
                <Box
                    sx={{
                        background: "white",
                        paddingLeft: "10px",
                        paddingRight: "10px",
                        borderRadius: "10px",
                        opacity: 0.9,
                        width: "25rem"
                    }}
                >
                    <Stack
                        direction={"row"}
                        sx={{ mt: 2 }}
                        className="justify-between"
                    >
                        <div>
                            <Label
                                sx={{ mt: 0.75 }}
                                type="title"
                                text={`รายละเอียด ${
                                    list?.length
                                        ? `( ระยะทางรวม ${formatSalary(
                                              list[0].totalDistance
                                          )} กม. )`
                                        : ""
                                }`}
                                className="font-medium"
                            />
                        </div>
                        <IconButton onClick={(e) => handleCloseClick(e)}>
                            <Close />
                        </IconButton>
                    </Stack>
                    <List
                        key={"list555"}
                        style={{
                            maxHeight: "35vh",
                            height: "35vh",
                            overflow: "auto"
                        }}
                    >
                        {list?.length ? (
                            list?.map((o: any, i: number) => (
                                <Box
                                    key={"veh-" + i}
                                    sx={{
                                        pt: 0.25,
                                        pb: 1,
                                        pl: o?.dataPadding ? 2 : 0,
                                        cursor: "pointer",
                                        padding:
                                            playIndex === i
                                                ? "4px !important"
                                                : "",
                                        border:
                                            playIndex === i
                                                ? "2px solid red"
                                                : ""
                                    }}
                                    className="flex flex-row"
                                    onClick={() => detailClick(i)}
                                >
                                    <img
                                        src={setShowIcon(o)}
                                        style={{ width: 22, height: 22 }}
                                        className="mr-3"
                                    />
                                    <Box
                                        className="flex flex-col"
                                        style={{ minWidth: "18.45rem" }}
                                    >
                                        <Box
                                            key={"veh-row-" + i}
                                            className="flex flex-row"
                                            style={{
                                                minWidth:
                                                    "-webkit-fill-available"
                                            }}
                                        >
                                            <div
                                                className="text-sm font-semibold"
                                                style={{
                                                    color: getColor(o)
                                                }}
                                            >
                                                {o?.evtDesc}
                                            </div>
                                            <div
                                                className="text-xs font-normal"
                                                style={{
                                                    color: textColor,
                                                    marginTop: "0.15rem",
                                                    marginLeft: "auto"
                                                }}
                                            >
                                                {o?.timestamp
                                                    ? formatDateTime(
                                                          o?.timestamp,
                                                          false
                                                      )
                                                    : ""}
                                            </div>
                                        </Box>
                                        <Box
                                            className="text-xs font-normal"
                                            style={{ color: textColor }}
                                        >
                                            {o?.location}
                                        </Box>
                                    </Box>
                                </Box>
                            ))
                        ) : (
                            <></>
                        )}
                    </List>
                </Box>
            </div>
        </>
    );
};

export default MapDetailList;

