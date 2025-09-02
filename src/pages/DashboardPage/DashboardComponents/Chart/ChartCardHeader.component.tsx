import { type IChartCardHeaderProps } from "pages/DashboardPage/dashboard";

export default function ChartCardHeader({
    otherClassName,
    children
}: IChartCardHeaderProps) {
    return (
        <header
            className={`card-header flex justify-between h-[40px] border-b border-[#AAAAAA] ${otherClassName}`}
        >
            {children}
        </header>
    );
}

