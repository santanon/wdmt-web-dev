import { Box, Stack } from "@mui/material";

import DashboardSimpleTable from "../Table/DashboardSimpleTable.component";
import { useState } from "react";
import SimpleBarChart from "./SimpleBarChart";

interface IChartAndTableProps {
    date: string;
}

const ChartAndTable: React.FC<IChartAndTableProps> = ({ date }) => {
    return (
        <Stack width="100%" direction="column" gap={3}>
            <EachChartTable
                title="เวลาเข้าศูนย์กระจายสินค้า จุด 1"
                date={date}
                target="inFirstDC"
            />
            <EachChartTable
                title="เวลาออกจากศูนย์กระจายสินค้า จุด 1"
                date={date}
                target="outFirstDC"
            />
            <EachChartTable
                title="เวลาเข้าร้านค้า (ทุกจุด)"
                date={date}
                target="inAllStore"
            />
            <EachChartTable
                title="เวลาออกจากร้านค้า (ทุกจุด)"
                date={date}
                target="outAllStore"
            />
            <EachChartTable
                title="เวลากลับเข้าพื้นที่ศูนย์กระจายสินค้า (ปิดงานในจุดสุดท้าย)"
                date={date}
                target="inLastDC"
            />
        </Stack>
    );
};

export default ChartAndTable;

interface IEachChartTableProps {
    title: string;
    date: string;
    target: string;
}

const EachChartTable: React.FC<IEachChartTableProps> = ({
    title,
    date,
    target
}) => {
    const [datasetIndex, setDatasetIndex] = useState<number>(-1);
    const [index, setIndex] = useState<number>(-1);
    const [selectedTime, setSelectedTime] = useState<string>("");

    return (
        <Stack
            direction="row"
            height={550}
            justifyContent="space-between"
            alignItems="center"
            width="100%"
        >
            <Box sx={{ width: "calc(50% - 8px)", height: "100%" }}>
                <SimpleBarChart
                    title={title}
                    target={target}
                    datasetIndex={datasetIndex}
                    setDatasetIndex={setDatasetIndex}
                    index={index}
                    setIndex={setIndex}
                    date={date}
                    setSelectedTime={setSelectedTime}
                />
            </Box>
            <Box sx={{ width: "calc(50% - 8px)", height: "100%" }}>
                <DashboardSimpleTable
                    title={title}
                    time={selectedTime}
                    date={date}
                    target={target}
                />
            </Box>
        </Stack>
    );
};
