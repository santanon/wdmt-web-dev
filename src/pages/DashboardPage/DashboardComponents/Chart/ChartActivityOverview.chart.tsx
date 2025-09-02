import { Skeleton } from "@mui/material";

import ChartCardContainer from "./ChartCardContainer.component";
import ChartCardHeader from "./ChartCardHeader.component";
import ChartCardBody from "./ChartCardBody.component";
import ChartSummaryItem from "./ChartSummaryItem.component";

import ChartSkeleton from "../Skeleton/ChartSkeleton.component";

import { useData } from "pages/DashboardPage/dashboard.service";

import ChartDoughnut from "./ChartDoughnut.component";

import { ACTIVITY_OVERVIEW_API } from "pages/DashboardPage/dashboard.constant";
import { useTranslation } from "react-i18next";
import { formatDateTime3 } from "shared/util/format";
import { IActivityOverviewResponse } from "pages/DashboardPage/dashboard";
interface IChartActivityOverviewProps {
    date: string;
}
export default function ChartActivityOverview({
    date
}: IChartActivityOverviewProps) {
    const queryResult = useData<IActivityOverviewResponse>(
        `${ACTIVITY_OVERVIEW_API}?date=${date}`,
        false
    );
    const { data, isLoading, isError, error } = queryResult;
    const { t, i18n } = useTranslation();

    if (isLoading) {
        return (
            <ChartCardContainer minWidth="15.875rem">
                <ChartCardHeader>
                    <h3 className="text-xl">
                        {t("dashbard-vehicle-location-title")}
                    </h3>
                    <p className="text-base  leading-6">
                        <Skeleton variant="text" width={100} />
                    </p>
                </ChartCardHeader>
                <ChartCardBody>
                    <div className="flex items-center justify-center h-full w-full">
                        <ChartSkeleton width={800} height={450} />
                    </div>
                </ChartCardBody>
            </ChartCardContainer>
        );
    }
    if (isError) {
        return (
            <ChartCardContainer minWidth="15.875rem">
                <ChartCardHeader>
                    <h3 className="text-xl">
                        {t("dashbard-vehicle-location-title")}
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
        <ChartCardContainer minWidth="15.875rem">
            <ChartCardHeader>
                <h3 className="text-xl">
                    {t("dashbard-vehicle-location-title")}
                </h3>
                {data && (
                    <p className="text-base  leading-6">
                        {t("dashboard-activity-latest-update")}{" "}
                        {formatDateTime3(
                            data?.result?.summary?.dateTime,
                            true,
                            i18n.language
                        )}
                    </p>
                )}
            </ChartCardHeader>
            <ChartCardBody>
                <div className="card-body-header flex justify-between">
                    {data && (
                        <ChartSummaryItem
                            value={data?.result?.summary?.totalCars}
                            suffix={t("dashboard-all-vehicles")}
                        />
                    )}
                    {data && (
                        <ChartSummaryItem
                            value={data?.result?.summary?.totalPlannedCars}
                            suffix={t("dashboard-all-vehicles-in-plan")}
                        />
                    )}
                    {data && (
                        <ChartSummaryItem
                            value={data?.result?.summary?.totalDisplayCars}
                            suffix={t("dashboard-number-of-cars-in-graph")}
                        >
                            <div
                                className="box-color-label"
                                style={{ background: "rgba(0, 127, 164, 1)" }}
                            />
                            <div
                                className="box-color-label"
                                style={{ background: "rgba(24, 178, 146, 1)" }}
                            />
                            <div
                                className="box-color-label"
                                style={{ background: "rgba(45, 198, 117, 1)" }}
                            />
                            <div
                                className="box-color-label"
                                style={{ background: "rgba(215, 215, 215, 1)" }}
                            />
                        </ChartSummaryItem>
                    )}
                </div>
                <div className="card-body-content flex items-center justify-center">
                    {data && (
                        <ChartDoughnut
                            chartData={data?.result?.chartData}
                            isCentered
                            gap={10}
                        />
                    )}
                </div>
            </ChartCardBody>
        </ChartCardContainer>
    );
}
