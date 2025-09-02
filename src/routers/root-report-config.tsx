import DailyReportPage from "pages/ReportPage/DailyReportPage";
import DaytoDayReportPage from "pages/ReportPage/DaytoDayReportPage";
import DisobedientReportPage from "pages/ReportPage/DisobedientReportPage";
import EngineOffReportPage from "pages/ReportPage/EngineOffReportPage";
import EngineTemperatureReportPage from "pages/ReportPage/EngineTemperatureReportPage";
import ETAPlanReportPage from "pages/ReportPage/ETAPlanReportPage";
import HistoryReportPage from "pages/ReportPage/HistoryReportPage";
import IdleReportPage from "pages/ReportPage/IdleReportPage";
import LoseReportPage from "pages/ReportPage/LoseReportPage";
import OilReport from "pages/ReportPage/OilReport";
import OverSpeedTimeReportPage from "pages/ReportPage/OverSpeedTimeReportPage";
import SwipingDriverLicenseReportPage from "pages/ReportPage/SwipingDriverLicenseReportPage";

export interface RouteConfigElement {
    element: JSX.Element;
    path: string;
}

export const routeReport: RouteConfigElement[] = [
    {
        path: "/report/daily",
        element: <DailyReportPage />
    },
    {
        path: "/report/lose",
        element: <LoseReportPage />
    },
    {
        path: "/report/history",
        element: <HistoryReportPage />
    },
    {
        path: "/report/disobedient",
        element: <DisobedientReportPage />
    },
    {
        path: "/report/swiping-driver-license",
        element: <SwipingDriverLicenseReportPage />
    },
    {
        path: "/report/engine-temperature",
        element: <EngineTemperatureReportPage />
    },
    {
        path: "/report/oil",
        element: <OilReport />
    },
    {
        path: "/report/engine-off",
        element: <EngineOffReportPage />
    },
    {
        path: "/report/over-speedtime",
        element: <OverSpeedTimeReportPage />
    },
    {
        path: "/report/idle",
        element: <IdleReportPage />
    },
    {
        path: "/report/daytoday",
        element: <DaytoDayReportPage />
    },
    {
        path: "/report/eta-plan",
        element: <ETAPlanReportPage />
    }
];

