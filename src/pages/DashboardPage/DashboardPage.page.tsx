import "./DashboardPage.style.css";
import { QueryClient, QueryClientProvider } from "react-query";
import { useParams } from "react-router-dom";
import { DashboardOutlined } from "@mui/icons-material";
import HeaderSection from "components/components/header-section/HeaderSection";

// ChartJS setup
import {
    ArcElement,
    BarElement,
    CategoryScale,
    Chart as ChartJS,
    Filler,
    Legend,
    LineElement,
    LinearScale,
    PointElement,
    TimeScale,
    TimeSeriesScale,
    Tooltip
} from "chart.js";
import ChartDataLabels from "chartjs-plugin-datalabels";
import zoomPlugin from "chartjs-plugin-zoom";
import "chartjs-adapter-moment";

import DashboardRoadTripPlanPage from "./SubDashboardPage/DashboardRoadTripPlanPage.page";
import DashboardTransportActivityPage from "./SubDashboardPage/DashboardTransportActivityPage.page";
import DashboardTravelPeriod from "./SubDashboardPage/DashboardTravelPeriod.page";
import DashboardOverviewPage from "./SubDashboardPage/DashboardOverviewPage.page";
import DashboardRiskPage from "./SubDashboardPage/DashboardRiskPage.page";
ChartJS.register(
    ArcElement,
    Tooltip,
    Legend,
    ChartDataLabels,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Filler,
    BarElement,
    TimeScale,
    TimeSeriesScale,
    zoomPlugin
);

const queryClient = new QueryClient();

const subPageComponents: Record<
    string,
    { component: React.FC; title: string }
> = {
    overview: {
        component: DashboardOverviewPage,
        title: "dashboard-overview-title"
    },
    risk: {
        component: DashboardRiskPage,
        title: "dashboard-risk-title"
    },
    roadTripPlan: {
        component: DashboardRoadTripPlanPage,
        title: "dashboard-road-trip-plan-title"
    },
    travelPeriod: {
        component: DashboardTravelPeriod,
        title: "dashboard-travel-period-title"
    },
    transportActivity: {
        component: DashboardTransportActivityPage,
        title: "dashboard-transport-activity-title"
    }
};

export default function DashboardPage() {
    const { subPage } = useParams<{ subPage: string | undefined }>();
    const { component: SubPageComponent, title } =
        subPageComponents[subPage || ""];

    return (
        <QueryClientProvider client={queryClient}>
            <section className="relative">
                <div className="flex items-center">
                    <HeaderSection
                        icon={<DashboardOutlined />}
                        title="dashboard"
                        mainTitle={title}
                    />
                </div>
                <div className="mt-4">
                    <SubPageComponent />
                </div>
            </section>
        </QueryClientProvider>
    );
}
