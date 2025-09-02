import { Alert, Box, Skeleton, Stack, Typography } from "@mui/material";
import CustomMultiFleetSelectDropdown from "../DashboardComponents/Dropdown/CustomMultiFleetSelectDropdown";
import { useFetchFleetList } from "../hooks/useFetchFleetList";
import useOverviewDashboardStore from "store/dashboard/overview.store";
import { useTranslation } from "react-i18next";
import RiskDashboard from "../DashboardComponents/Chart/RiskDashboard.chart";

export default function DashboardRiskPage() {
    const { isLoading, error } = useFetchFleetList();
    const { t } = useTranslation();
    const {
        fleetList,
        selectedFleets,
        setSelectedFleets,
        searchFleet,
        setSearchFleet
    } = useOverviewDashboardStore();

    if (isLoading) {
        return (
            <>
                <Skeleton
                    variant="rectangular"
                    width="300px"
                    height="64px"
                    sx={{
                        position: "absolute",
                        top: 0,
                        right: 0,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                    }}
                />
                <Skeleton variant="rectangular" width="100%" height="550px" />
                <Box sx={{ width: "100%", mt: 2 }}>
                    <Skeleton
                        variant="rectangular"
                        width="100%"
                        height="550px"
                    />
                </Box>
            </>
        );
    }
    if (error) {
        return (
            <Alert
                severity="error"
                className="w-full h-[300px] flex flex-row items-center justify-center"
            >
                <Typography variant="h6" className="text-2xl">
                    {t("error-occur")}
                </Typography>
                <Typography className="text-md">{t("system-error")}</Typography>
            </Alert>
        );
    }

    return (
        <section className="dashboardContainer">
            <Stack
                direction="column"
                spacing={1}
                sx={{
                    width: "100%",
                    height: "100%",
                    margin: 0
                }}
            >
                <Stack
                    direction="row"
                    justifyContent="space-between"
                    spacing={1}
                    sx={{ width: "100%", flexGrow: 1 }}
                >
                    <Box
                        width="300px"
                        height="64px"
                        position="absolute"
                        top={0}
                        right={0}
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center"
                        }}
                    >
                        <CustomMultiFleetSelectDropdown
                            options={fleetList}
                            selectedFleet={selectedFleets}
                            setSelectedFleet={setSelectedFleets}
                            setSearch={setSearchFleet}
                            search={searchFleet}
                            placeholder={t("fleet")}
                            allSelectedText={t("all")}
                            selectAllText={t("fleet-all")}
                        />
                    </Box>
                </Stack>
                <Stack
                    direction="column"
                    spacing={4}
                    sx={{ width: "100%", my: 2 }}
                >
                    <RiskDashboard />
                </Stack>
            </Stack>
        </section>
    );
}
