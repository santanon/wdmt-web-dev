import { IChartCardBodyProps } from "pages/DashboardPage/dashboard";

export default function ChartCardBody({ children }: IChartCardBodyProps) {
    return <div className="card-body flex-grow flex flex-col">{children}</div>;
}

