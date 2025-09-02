import ChartSkeleton from "../Skeleton/ChartSkeleton.component";
import ChartCardBody from "./ChartCardBody.component";
import ChartCardContainer from "./ChartCardContainer.component";

import { type IVehicleStatusResponse } from "pages/DashboardPage/dashboard";
import { ROAD_TRIP_VEHICLE_STATUS_API } from "pages/DashboardPage/dashboard.constant";
import { useData } from "pages/DashboardPage/dashboard.service";
import useOptions from "pages/DashboardPage/options/eventDoughnutChart.option";
import useOverviewDashboardStore from "store/dashboard/overview.store";
import ChartDoughnutRisk from "./ChartDoughnutRisk.component";

interface IChartRiskSummaryProps {
    endpoint?: string;
}

export default function ChartRiskSummary({
    endpoint = ROAD_TRIP_VEHICLE_STATUS_API
}: IChartRiskSummaryProps) {
    const { options } = useOptions({ color: "#fff" });
    const { selectedFleets, selectedEventsSummary } =
        useOverviewDashboardStore();

    const { data, isLoading, isError, error } = useData<IVehicleStatusResponse>(
        endpoint,
        false,
        { fleetList: selectedFleets, eventList: selectedEventsSummary },
        [selectedFleets, selectedEventsSummary] // Add selectedFleets as a dependency
    );

    if (isLoading || isError) {
        return (
            <ChartCardContainer minWidth="10rem" className="flex flex-col">
                <ChartCardBody>
                    <div className="flex-grow flex items-center justify-center">
                        {isLoading ? (
                            <ChartSkeleton width={250} height={470} />
                        ) : (
                            <div className="text-red-500">{error?.message}</div>
                        )}
                    </div>
                </ChartCardBody>
            </ChartCardContainer>
        );
    }

    return (
        <ChartCardContainer minWidth="10rem" className="flex flex-col">
            <ChartCardBody>
                <div className="flex-grow">
                    {data && (
                        <ChartDoughnutRisk
                            chartData={data.result?.chartData}
                            customOptions={options}
                        />
                    )}
                </div>
            </ChartCardBody>
        </ChartCardContainer>
    );
}
