import { Skeleton } from "@mui/material";
import { type ISkeletonChartProps } from "pages/DashboardPage/dashboard";

export default function ChartSkeleton({ width, height }: ISkeletonChartProps) {
    return (
        <div className="mt-4">
            <Skeleton variant="rectangular" width={width} height={height} />
        </div>
    );
}

