import "../../DashboardPage.style.css";
import React, { useMemo, useRef, useEffect, useState } from "react";
import { AgGridReact } from "ag-grid-react";
import { type RowClassParams } from "ag-grid-community";
import { ColDef } from "ag-grid-community";
import { Box, Stack } from "@mui/material";
import PrintOutlinedIcon from "@mui/icons-material/PrintOutlined";
import * as XLSX from "xlsx";

import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-quartz.css";

import ChartCardContainer from "../Chart/ChartCardContainer.component";
import ChartCardBody from "../Chart/ChartCardBody.component";
import excelIcon from "assets/icons/m-excel.svg";
import { useData } from "pages/DashboardPage/dashboard.service";
import { SUB_TRAVEL_TABLE_API } from "pages/DashboardPage/dashboard.constant";
import { ISubTravelTableResponse } from "pages/DashboardPage/dashboard";

const paginationPageSize = 25;
const paginationPageSizeSelector = [25, 50, 100];

interface IDashboardRowData {
    time: string;
    totalCars: number;
    onTime: number;
    delay: number;
    inProgress: number;
}

interface IDashboardSimpleTableProps {
    title: string;
    time: string;
    date: string;
    target: string;
}

const DashboardSimpleTable: React.FC<IDashboardSimpleTableProps> = ({
    title,
    time,
    date,
    target
}) => {
    const { data, isLoading, isError, error } =
        useData<ISubTravelTableResponse>(
            `${SUB_TRAVEL_TABLE_API}?date=${date}&target=${target}`
        );

    const [highlightIndex, setHighlightIndex] = useState<number | null>(null);

    useEffect(() => {
        if (data?.result?.data) {
            const index = data.result.data.findIndex(
                (item: IDashboardRowData) => item?.time === time
            );
            setHighlightIndex(index);
        }
    }, [data, time]);

    const colDefs = useMemo<ColDef[]>(
        () => [
            { field: "time", headerName: "เวลา" },
            { field: "totalCars", headerName: "ทั้งหมด" },
            { field: "onTime", headerName: "ตรงเวลา" },
            { field: "delay", headerName: "ดีเลย์" },
            { field: "inProgress", headerName: "อยู่ระหว่างเดินทาง" }
        ],
        []
    );

    const gridRef = useRef<AgGridReact>(null);
    const gridContainerStyle = useMemo(
        () => ({ width: "100%", height: "430px" }),
        []
    );

    const getRowClass = (params: RowClassParams) =>
        params?.node?.rowIndex === highlightIndex ? "highlight-row" : "";

    const onFilterTextChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        gridRef.current!.api.setQuickFilter(event.target.value);
    };

    const onPrintClick = () => {
        window.print();
    };

    const onExportClick = () => {
        const displayedRows: IDashboardRowData[] = [];
        gridRef.current!.api.forEachNodeAfterFilterAndSort((node) => {
            displayedRows.push(node.data);
        });

        const worksheet = XLSX.utils.json_to_sheet(displayedRows);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");

        XLSX.writeFile(workbook, "exported_data.xlsx");
    };

    if (isLoading) {
        return (
            <ChartCardContainer minWidth="15.875rem">
                <ChartCardBody>
                    <div className="flex items-center justify-center h-full w-full">
                        <div className="w-[450px] h-[400px] flex items-center justify-center">
                            Loading...
                        </div>
                    </div>
                </ChartCardBody>
            </ChartCardContainer>
        );
    }

    if (isError) {
        return (
            <ChartCardContainer minWidth="15.875rem">
                <ChartCardBody>
                    <div className="flex items-center justify-center h-full w-full">
                        <div className="w-[450px] h-[400px] flex items-center justify-center text-red-500">
                            {error?.message}
                        </div>
                    </div>
                </ChartCardBody>
            </ChartCardContainer>
        );
    }

    return (
        <ChartCardContainer minWidth="100%">
            <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                spacing={1}
                className="px-4 py-3 text-sm"
                style={{
                    backgroundColor: "rgba(242, 242, 242, 1)",
                    border: "1px solid rgba(0, 0, 0, 0.12)",
                    borderRadius: "8px 8px 0 0"
                }}
            >
                <Box sx={{ width: "100%" }}>
                    <h3 className="text-lg font-medium text-gray-500">
                        {title}
                    </h3>
                </Box>
                <Box sx={{ width: "100%" }}>
                    <Stack
                        direction="row"
                        justifyContent="flex-end"
                        alignItems="center"
                        spacing={3}
                        sx={{ width: "100%" }}
                        className="toolbar-search-input-container"
                    >
                        <input
                            type="text"
                            onChange={onFilterTextChange}
                            className="toolbar-search-input"
                            placeholder=" "
                        />
                        <button
                            type="button"
                            onClick={onExportClick}
                            className="border-l-2 border-r-2 px-2"
                        >
                            <img src={excelIcon} alt="Excel" width={45} />
                        </button>
                        <button
                            type="button"
                            className="text-gray-500"
                            onClick={onPrintClick}
                        >
                            <PrintOutlinedIcon />
                        </button>
                    </Stack>
                </Box>
            </Stack>
            <ChartCardBody>
                <div
                    className="ag-theme-quartz card-body-content"
                    style={gridContainerStyle}
                >
                    <AgGridReact
                        ref={gridRef}
                        rowData={data?.result?.data}
                        columnDefs={colDefs}
                        pagination={true}
                        paginationPageSize={paginationPageSize}
                        paginationPageSizeSelector={paginationPageSizeSelector}
                        getRowClass={getRowClass}
                    />
                </div>
            </ChartCardBody>
        </ChartCardContainer>
    );
};

export default DashboardSimpleTable;
