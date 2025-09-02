/* eslint-disable @typescript-eslint/no-explicit-any */
import {
    formatDateTime2,
    formatInteger,
    formatSalary
} from "shared/util/format";

import Grid from "@mui/material/Unstable_Grid2";
import { CarCardDetail } from "./CarCard";
import { Box, IconButton, Snackbar, Stack } from "@mui/material";

import carType1 from "assets/icons/CarType1.png";

import time from "assets/icons/time.png";
import driverI from "assets/icons/driver.png";
import temp from "assets/icons/temp.png";
import locationI from "assets/icons/location.png";
import oil from "assets/icons/oil.png";
import mile from "assets/icons/mile.png";
import Label from "../label/Label";
import { CloseOutlined, ContentCopy } from "@mui/icons-material";
import { useState } from "react";
import { useTranslation } from "react-i18next";

type CarDetailProps = {
    openDetail: boolean;
    detail: any;
    width?: string;
    onClose: () => void;
};

const CarDetail = ({ openDetail, detail, width, onClose }: CarDetailProps) => {
    const { t } = useTranslation();
    const [openSnackbar, setOpenSnackbar] = useState(false);

    const handleCloseSnackbar = () => {
        setOpenSnackbar(false);
    };

    const onCloseDetail = (_e: any) => {
        _e?.preventDefault();
        onClose();
    };
    return (
        <div>
            <div
                style={{
                    display: openDetail ? "" : "none",
                    position: "absolute",
                    bottom: 5,
                    right: 70,
                    left: 20,
                    width: width ?? "calc(75vw - 200px)"
                }}
            >
                <Box
                    className="flex justify-center"
                    sx={{
                        background: "white",
                        padding: "10px",
                        opacity: 0.9
                    }}
                >
                    <Grid container spacing={2} sx={{ width: "100%" }}>
                        <Box className="flex flex-row w-full justify-between ">
                            <Label
                                className="mt-2 ml-2"
                                text={t("tracking-display1")}
                                type="title"
                            ></Label>

                            <Box className="flex flex-row gap-2">
                                <Box sx={{ mt: 0.5, mr: 2 }}>
                                    {detail?.timestamp
                                        ? formatDateTime2(detail?.timestamp)
                                        : ""}
                                </Box>
                                <IconButton
                                    sx={{ mt: -1 }}
                                    onClick={onCloseDetail}
                                >
                                    <CloseOutlined />
                                </IconButton>
                            </Box>
                        </Box>
                        <Grid xs={5}>
                            <CarCardDetail
                                title={t("licensePlate")}
                                content={detail?.registration ?? `-`}
                                icon={carType1}
                                disableLi={true}
                            />
                        </Grid>
                        <Grid xs={4}>
                            <CarCardDetail
                                title={t("monitor-history-driver")}
                                content={detail?.driver ?? "-"}
                                icon={driverI}
                                disableLi={true}
                            />
                        </Grid>
                        <Grid xs={3} sx={{ paddingLeft: 0 }}>
                            <CarCardDetail
                                title={t("mobileNumber")}
                                content={detail?.driverMobile ?? "-"}
                                icon={driverI}
                                disableLi={true}
                            />
                        </Grid>
                        <Grid xs={5} sx={{ marginTop: "-1.2rem" }}>
                            <CarCardDetail
                                title={t("monitor-history-mile")}
                                content={
                                    detail?.distance && detail?.distance !== "-"
                                        ? `${formatInteger(
                                              detail?.distance
                                          )} ${t("monitor-history-km")}`
                                        : `-`
                                }
                                icon={mile}
                                disableLi={true}
                            />
                        </Grid>
                        <Grid xs={4} sx={{ marginTop: "-1.2rem" }}>
                            <CarCardDetail
                                title={t("speed")}
                                content={
                                    detail?.speed +
                                    ` ${t("monitor-history-km")}`
                                }
                                icon={mile}
                                disableLi={true}
                            />
                        </Grid>
                        <Grid
                            xs={3}
                            sx={{ marginTop: "-1.2rem", paddingLeft: 0 }}
                        >
                            <CarCardDetail
                                title={t("monitor-history-avg-speed")}
                                content={
                                    detail?.avgSpeed
                                        ? `${detail?.avgSpeed} ${t(
                                              "monitor-history-km-hr"
                                          )}`
                                        : `-`
                                }
                                icon={time}
                                disableLi={true}
                            />
                        </Grid>
                        <Grid xs={5} sx={{ marginTop: "-1.2rem" }}>
                            <CarCardDetail
                                title={t("event")}
                                content={detail?.evtDesc ?? `-`}
                                icon={carType1}
                                disableLi={true}
                            />
                        </Grid>
                        <Grid xs={4} sx={{ marginTop: "-1.2rem" }}>
                            <CarCardDetail
                                title={t("monitor-history-fuel")}
                                content={
                                    detail?.fuel && detail?.fuel !== "-"
                                        ? `${formatSalary(detail?.fuel)} ${t(
                                              "monitor-history-liter"
                                          )}`
                                        : `-`
                                }
                                icon={oil}
                                disableLi={true}
                            />
                        </Grid>
                        <Grid
                            xs={3}
                            sx={{ marginTop: "-1.2rem", paddingLeft: 0 }}
                        >
                            <CarCardDetail
                                title={t("monitor-history-temperature")}
                                content={
                                    // detail?.temperature && detail?.temperature !== "-"
                                    //   ? `${formatSalary(detail?.temperature)} ${t(
                                    //       "monitor-history-celsius"
                                    //     )}`
                                    //   : `-`
                                    `${detail?.temperature} ${t(
                                        "monitor-history-celsius"
                                    )}`
                                }
                                icon={temp}
                                disableLi={true}
                            />
                        </Grid>{" "}
                        <Grid xs={12} sx={{ marginTop: "-1.2rem" }}>
                            <Stack direction={"row"}>
                                <CarCardDetail
                                    title={t("place")}
                                    content={detail?.location ?? "-"}
                                    icon={locationI}
                                    disableLi={true}
                                />
                                <IconButton
                                    sx={{
                                        display:
                                            detail && detail?.lat && detail?.lon
                                                ? ""
                                                : "none"
                                    }}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        navigator.clipboard
                                            .writeText(
                                                detail?.lat + "," + detail?.lon
                                            )
                                            .then(() => {
                                                setOpenSnackbar(true);
                                            });
                                    }}
                                >
                                    <ContentCopy />
                                </IconButton>
                                <Snackbar
                                    open={openSnackbar}
                                    anchorOrigin={{
                                        vertical: "bottom",
                                        horizontal: "center"
                                    }}
                                    autoHideDuration={6000}
                                    onClose={handleCloseSnackbar}
                                    message="คัดลอกตำแหน่งสำเร็จ"
                                />
                            </Stack>
                        </Grid>
                    </Grid>
                </Box>
            </div>
        </div>
    );
};

export default CarDetail;

