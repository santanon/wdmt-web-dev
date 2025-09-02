import { Card, CardContent } from "@mui/material";

import { type IChartCardContainerProps } from "pages/DashboardPage/dashboard";

export default function ChartCardContainer({
    minWidth,
    noTopBorder,
    children,
    className
}: IChartCardContainerProps) {
    return (
        <Card
            className={`shadow-lg h-full flex flex-col ${
                noTopBorder ? "rounded-b-lg rounded-none" : "rounded-lg"
            } ${className || ""}`}
            sx={{ minWidth: minWidth }}
        >
            <CardContent className="pb-4 h-full flex flex-col">
                {children}
            </CardContent>
        </Card>
    );
}

