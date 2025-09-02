import { type ISummaryItemProps } from "pages/DashboardPage/dashboard";

export default function ChartSummaryItem({
    value,
    suffix,
    children
}: ISummaryItemProps) {
    return (
        <div className="border-l border-[#AAAAAA] px-1">
            <span className="flex items-center">
                <h4 className="text-xl">{value?.toLocaleString()}</h4>
                {children}
            </span>
            <p className="text-base">{suffix}</p>
        </div>
    );
}

