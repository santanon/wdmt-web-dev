import { Alert, Box, Divider, Grid, Skeleton, Typography } from "@mui/material";
import { useFetchCurrentEventSummary } from "pages/DashboardPage/hooks/useFetchCurrentEventSummary";
import { useEventList } from "pages/DashboardPage/hooks/useFetchEventList";
import { useTranslation } from "react-i18next";
import CurrentIncidentSummary from "./CurrentIncidentSummary.component";
import RetroIncidentChart from "./RetroIncidentChart.chart";

const IncidentDashboard = () => {
    const { t } = useTranslation();
    const { isLoading: isLoadingEventList, error: errorEventList } =
        useEventList();
    const {
        isLoading: isLoadingCurrentEventSummary,
        error: errorCurrentEventSummary
    } = useFetchCurrentEventSummary();

    if (isLoadingEventList) {
        return <Skeleton variant="rectangular" width="100%" height="550px" />;
    }

    if (errorEventList) {
        return (
            <Alert
                severity="error"
                className="w-full h-[300px] flex flex-row items-center justify-center"
            >
                <Typography variant="h6" className="text-2xl">
                    {t("error-occur")}
                </Typography>
                <Typography className="text-md">{errorEventList}</Typography>
            </Alert>
        );
    }

    return (
        <div className="bg-white p-6 rounded-lg shadow-md flex-row space-y-4">
            <Box width="100%">
                <RetroIncidentChart />
            </Box>

            <Divider />

            {isLoadingCurrentEventSummary ? (
                <Box sx={{ width: "100%", mt: 2 }}>
                    <Grid container spacing={2}>
                        {[...Array(6)].map((_, index) => (
                            <Grid item xs={12} sm={6} md={4} key={index}>
                                <Skeleton
                                    variant="rectangular"
                                    width="100%"
                                    height={550}
                                />
                            </Grid>
                        ))}
                    </Grid>
                </Box>
            ) : errorCurrentEventSummary ? (
                <Alert
                    severity="error"
                    className="w-full h-[300px] flex flex-row items-center justify-center"
                >
                    <Typography variant="h6" className="text-2xl">
                        {t("error-occur")}
                    </Typography>
                    <Typography className="text-md">
                        {errorCurrentEventSummary}
                    </Typography>
                </Alert>
            ) : (
                <CurrentIncidentSummary />
            )}
        </div>
    );
};

export default IncidentDashboard;

