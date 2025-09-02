/* eslint-disable @typescript-eslint/no-explicit-any */
import { Close, ContentCopy } from "@mui/icons-material";
import { Box, IconButton, Stack, Snackbar } from "@mui/material";
import { CarCardDetail } from "components/components/carcard/CarCard";
import { useState } from "react";
import {
    formatDateTime2,
    formatInteger,
    formatSalary
} from "shared/util/format";

import Grid from "@mui/material/Unstable_Grid2";

import carType1 from "assets/icons/CarType1.png";

import time from "assets/icons/time.png";
import driverI from "assets/icons/driver.png";
import temp from "assets/icons/temp.png";
import locationI from "assets/icons/location.png";
import oil from "assets/icons/oil.png";
import mile from "assets/icons/mile.png";
import Label from "components/components/label/Label";
import { useTranslation } from "react-i18next";

type MapCardDetailProp = {
    isShowDetail: boolean;
    markers: any[];
    playIndex: number;
    detail: any;
    setDetail: any;
    setIsShowDetail: any;
};

const MapCardDetail = ({
    isShowDetail,
    markers,
    playIndex,
    detail,
    setDetail,
    setIsShowDetail
}: MapCardDetailProp) => {
    const { t } = useTranslation();
    const [openSnackbar, setOpenSnackbar] = useState(false);

    const handleCloseSnackbar = () => {
        setOpenSnackbar(false);
    };

    const handleCloseButtonClick = (e: any) => {
        e.preventDefault();
        setDetail("");
        setIsShowDetail(false);
    };

    return (
        <>
            <div
                style={{
                    display: isShowDetail ? "" : "none",
                    position: "absolute",
                    bottom: 5,
                    width: "75%",
                    // paddingRight: "20rem",
                    paddingLeft: "4rem"
                }}
            >
                <Box
                    className="flex justify-center"
                    sx={{
                        background: "white",
                        paddingTop: "20px",
                        paddingLeft: "15px",
                        opacity: 0.9
                    }}
                >
                    <Grid container spacing={2} sx={{ width: "100%" }}>
                        <Grid xs={12} sx={{ p: 1 }}>
                            <Box
                                sx={{
                                    display: "flex",
                                    flexDirection: "row",
                                    justifyContent: "space-between"
                                }}
                            >
                                <Label
                                    text={
                                        markers?.length && playIndex > -1
                                            ? `${t("tracking-display1")} ( ${
                                                  playIndex + 1
                                              } / ${markers?.length} ) `
                                            : `${t("tracking-display1")}`
                                    }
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
                                        onClick={handleCloseButtonClick}
                                    >
                                        <Close />
                                    </IconButton>
                                </Box>
                            </Box>
                        </Grid>
                        <Grid xs={4}>
                            <CarCardDetail
                                title={t("licensePlate")}
                                content={
                                    detail?.text ?? detail?.registration ?? `-`
                                }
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
                        <Grid xs={4} sx={{ paddingLeft: 0 }}>
                            <CarCardDetail
                                title={t("mobileNumber")}
                                content={detail?.driverMobile ?? "-"}
                                icon={driverI}
                                disableLi={true}
                            />
                        </Grid>

                        <Grid xs={4} sx={{ marginTop: "-1.2rem" }}>
                            <CarCardDetail
                                title={t("monitor-history-mile")}
                                content={
                                    detail?.distance && detail?.distance !== "-"
                                        ? `${formatInteger(
                                              detail?.distance
                                          )} กม.`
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
                                    detail?.speed
                                        ? `${formatInteger(detail?.speed)} ${t(
                                              "monitor-history-km-hr"
                                          )}`
                                        : `-`
                                }
                                icon={mile}
                                disableLi={true}
                            />
                        </Grid>
                        <Grid
                            xs={4}
                            sx={{ marginTop: "-1.2rem", paddingLeft: 0 }}
                        >
                            <CarCardDetail
                                title={t("monitor-history-avg-speed")}
                                content={
                                    detail?.avgSpeed
                                        ? `${formatSalary(
                                              detail?.avgSpeed
                                          )} ${t("monitor-history-km-hr")}`
                                        : `-`
                                }
                                icon={time}
                                disableLi={true}
                            />
                        </Grid>
                        <Grid xs={4} sx={{ marginTop: "-1.2rem" }}>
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
                            xs={4}
                            sx={{ marginTop: "-1.2rem", paddingLeft: 0 }}
                        >
                            <CarCardDetail
                                title={t("monitor-history-temperature")}
                                content={
                                    detail?.temperature &&
                                    detail?.temperature !== "-"
                                        ? `${formatSalary(
                                              detail?.temperature
                                          )} ${t("")}`
                                        : `-`
                                }
                                icon={temp}
                                disableLi={true}
                            />
                        </Grid>
                        <Grid xs={12} sx={{ marginTop: "-1rem" }}>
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
        </>
    );
};

export default MapCardDetail;

