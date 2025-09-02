import { Skeleton } from "@mui/material";

import ChartCardContainer from "./ChartCardContainer.component";
import ChartCardHeader from "./ChartCardHeader.component";
import ChartCardBody from "./ChartCardBody.component";
import ChartLine from "./ChartLine.component";
import ChartSkeleton from "../Skeleton/ChartSkeleton.component";

import { useData } from "pages/DashboardPage/dashboard.service";

import { type IRoadTripComparisonResponse } from "pages/DashboardPage/dashboard";
import { ROAD_TRIP_DISTANCE_COMPARISON_API } from "pages/DashboardPage/dashboard.constant";
import { useTranslation } from "react-i18next";

export default function ChartDistanceComparison() {
    const queryResult = useData<IRoadTripComparisonResponse>(
        ROAD_TRIP_DISTANCE_COMPARISON_API
    );
    const { data, isLoading, isError, error } = queryResult;
    const { t } = useTranslation();
    if (isLoading) {
        return (
            <ChartCardContainer minWidth="44.125rem">
                <ChartCardHeader>
                    <h3 className="text-xl">
                        {t("dashboard-distance-comparison")}
                    </h3>
                    <p className="text-base  leading-6">
                        <Skeleton variant="text" width={100} />
                    </p>
                </ChartCardHeader>
                <ChartCardBody>
                    <div className="flex items-center justify-center h-full w-full">
                        <ChartSkeleton width={984} height={450} />
                    </div>
                </ChartCardBody>
            </ChartCardContainer>
        );
    }
    if (isError) {
        return (
            <ChartCardContainer minWidth="44.125rem">
                <ChartCardHeader>
                    <h3 className="text-xl">
                        {t("dashboard-distance-comparison")}
                    </h3>
                </ChartCardHeader>
                <ChartCardBody>
                    <div className="flex items-center justify-center h-full w-full pb-4">
                        <div className="w-[450px] h-[400px] flex items-center justify-center text-red-500">
                            {error?.message}
                        </div>
                    </div>
                </ChartCardBody>
            </ChartCardContainer>
        );
    }

    return (
        <ChartCardContainer minWidth="44.125rem">
            <ChartCardHeader>
                <h3 className="text-xl">
                    {t("dashboard-distance-comparison")}
                </h3>
                <p className="text-base  leading-6">
                    ({t("dashboard-seven-days-back")})
                </p>
            </ChartCardHeader>
            <ChartCardBody>
                <div className="card-body-content flex items-center justify-center mt-4">
                    {data && <ChartLine chartData={data?.result?.data} />}
                </div>
            </ChartCardBody>
        </ChartCardContainer>
    );
}
