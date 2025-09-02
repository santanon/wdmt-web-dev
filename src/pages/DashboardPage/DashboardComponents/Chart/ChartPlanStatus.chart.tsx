import { Skeleton } from "@mui/material";

import ChartSkeleton from "../Skeleton/ChartSkeleton.component";
import ChartCardBody from "./ChartCardBody.component";
import ChartCardContainer from "./ChartCardContainer.component";
import ChartCardHeader from "./ChartCardHeader.component";
import ChartDoughnut from "./ChartDoughnut.component";
import ChartSummaryItem from "./ChartSummaryItem.component";

import { useData } from "pages/DashboardPage/dashboard.service";

import { type IRoadTripStatusResponse } from "pages/DashboardPage/dashboard";
import { ROAD_TRIP_PLAN_STATUS_API } from "pages/DashboardPage/dashboard.constant";
import { useTranslation } from "react-i18next";
import { formatDateTime3 } from "shared/util/format";

export default function ChartPlanStatus() {
    const queryResult = useData<IRoadTripStatusResponse>(
        ROAD_TRIP_PLAN_STATUS_API
    );
    const { data, isLoading, isError, error } = queryResult;

    const { t, i18n } = useTranslation();

    if (isLoading) {
        return (
            <ChartCardContainer minWidth="15.875rem">
                <ChartCardHeader>
                    <h3 className="text-xl">{t("dashboard-plan-status")}</h3>
                    <p className="text-base  leading-6">
                        <Skeleton variant="text" width={100} />
                    </p>
                </ChartCardHeader>
                <ChartCardBody>
                    <div className="flex items-center justify-center h-full w-full pb-4">
                        <ChartSkeleton width={450} height={400} />
                    </div>
                </ChartCardBody>
            </ChartCardContainer>
        );
    }
    if (isError) {
        return (
            <ChartCardContainer minWidth="15.875rem">
                <ChartCardHeader>
                    <h3 className="text-xl">{t("dashboard-plan-status")}</h3>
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

    console.log(
        "data?.result?.summary?.dateTime",
        data?.result?.summary?.dateTime
    );
    return (
        <ChartCardContainer minWidth="15.875rem">
            <ChartCardHeader>
                <h3 className="text-xl">{t("dashboard-plan-status")}</h3>
                <div>
                    {data && (
                        <p className="text-base  leading-6">
                            {formatDateTime3(
                                data?.result?.summary?.dateTime,
                                true,
                                i18n.language
                            )}
                        </p>
                    )}
                </div>
            </ChartCardHeader>
            <ChartCardBody>
                <div className="card-body-header flex justify-between">
                    {data && (
                        <ChartSummaryItem
                            value={data?.result?.summary?.totalPlans}
                            suffix={t("dashboard-all-plans")}
                        />
                    )}
                    {data && (
                        <ChartSummaryItem
                            value={data?.result?.summary?.totalActivePlans}
                            suffix={t("dashboard-active-plans")}
                        >
                            <div
                                className="box-color-label"
                                style={{ background: "rgba(24, 178, 146, 1)" }}
                            />
                        </ChartSummaryItem>
                    )}
                    {data && (
                        <ChartSummaryItem
                            value={data?.result?.summary?.pendingPlans}
                            suffix={t("dashboard-pending-plans")}
                        >
                            <div
                                className="box-color-label"
                                style={{ background: "rgba(215, 215, 215, 1)" }}
                            />
                        </ChartSummaryItem>
                    )}
                </div>
                <div className="card-body-content flex items-center">
                    {data && (
                        <ChartDoughnut
                            chartData={data?.result?.chartData}
                            isLegendRight
                        />
                    )}
                </div>
            </ChartCardBody>
        </ChartCardContainer>
    );
}
