import PrintOutlinedIcon from "@mui/icons-material/PrintOutlined";
import { Box, Skeleton, Stack } from "@mui/material";
import { type ColDef } from "ag-grid-community";
import { AgGridReact } from "ag-grid-react"; // AG Grid Component
import React, { useMemo, useRef } from "react";
import * as XLSX from "xlsx";

import "ag-grid-community/styles/ag-grid.css"; // Mandatory CSS required by the grid
import "ag-grid-community/styles/ag-theme-quartz.css"; // Optional Theme applied to the grid

import excelIcon from "assets/icons/m-excel.svg";
import {
    IDashboardRowData,
    ITravelTableResponse
} from "pages/DashboardPage/dashboard";
import { useData } from "pages/DashboardPage/dashboard.service";
import { useTranslation } from "react-i18next";
import ChartCardBody from "../Chart/ChartCardBody.component";
import ChartCardContainer from "../Chart/ChartCardContainer.component";
import useOverviewDashboardStore from "store/dashboard/overview.store";

const paginationPageSize = 25;
const paginationPageSizeSelector = [25, 50, 100];

interface IDashboardTableProps {
    endpoint: string;
}
const DashboardOverviewTable = ({ endpoint }: IDashboardTableProps) => {
    const { t } = useTranslation();
    const { i18n } = useTranslation();
    const { selectedFleets, selectedEventsSummary } =
        useOverviewDashboardStore();
    const queryResult = useData<ITravelTableResponse>(
        endpoint,
        false,
        { fleetList: selectedFleets, eventList: selectedEventsSummary },
        [selectedFleets, selectedEventsSummary]
    );
    const { data, isLoading, isError, error } = queryResult;

    // Column Definitions: Defines the columns to be displayed.
    const colDefs = useMemo<ColDef[]>(
        () => [
            {
                field: "registration",
                headerName: t("table-registration"),
                cellStyle: { display: "flex", alignItems: "center" }
            },
            {
                field: "status",
                headerName: t("status"),
                filter: "agSetColumnFilter",
                cellStyle: { display: "flex", alignItems: "center" }
            },
            {
                field: "speed",
                headerName: t("speed"),
                cellStyle: { display: "flex", alignItems: "center" }
            },
            {
                field: "location",
                headerName: t("location"),
                width: 550,
                wrapText: true,
                autoHeight: true,
                cellStyle: { display: "flex", alignItems: "center" }
            },
            {
                field: "timestamp",
                headerName: t("report-export-header-timestamp"),
                valueFormatter: (params: { value: string }) => {
                    if (!params.value) return "";
                    const date = new Date(params.value);

                    const year = date.getFullYear();
                    const month = String(date.getMonth() + 1).padStart(2, "0");
                    const day = String(date.getDate()).padStart(2, "0");
                    const hours = String(date.getHours()).padStart(2, "0");
                    const minutes = String(date.getMinutes()).padStart(2, "0");
                    const seconds = String(date.getSeconds()).padStart(2, "0");

                    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
                },
                width: 250,
                cellStyle: { display: "flex", alignItems: "center" }
            }
        ],
        [t, i18n.language]
    );

    const gridRef = useRef<AgGridReact>(null);
    const gridContainerStyle = useMemo(
        () => ({ width: "100%", height: "550px" }), // Change height to 100%
        []
    );

    // Function to handle the quick filter change
    const onFilterTextChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        gridRef?.current?.api.setQuickFilter(event.target.value);
    };

    // Function to handle print
    const onPrintClick = () => {
        window.print();
    };

    const onExportClick = () => {
        // Retrieve displayed rows for export
        const displayedRows: IDashboardRowData[] = [];
        gridRef?.current?.api.forEachNodeAfterFilterAndSort((node) => {
            const formattedData = { ...node.data };
            // Format timestamp for export
            if (formattedData.timestamp) {
                const date = new Date(formattedData.timestamp);
                formattedData.timestamp = `${date.getFullYear()}-${String(
                    date.getMonth() + 1
                ).padStart(2, "0")}-${String(date.getDate()).padStart(
                    2,
                    "0"
                )} ${String(date.getHours()).padStart(2, "0")}:${String(
                    date.getMinutes()
                ).padStart(2, "0")}:${String(date.getSeconds()).padStart(
                    2,
                    "0"
                )}`;
            }
            displayedRows.push(formattedData);
        });

        // Convert displayed rows to a worksheet
        const worksheet = XLSX.utils.json_to_sheet(displayedRows);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");

        // Use XLSX.writeFile to download the workbook as an Excel file
        XLSX.writeFile(workbook, "exported_data.xlsx");
    };

    if (isLoading) {
        return <Skeleton variant="rectangular" height={570} />;
    }

    if (isError) {
        return (
            <div className="flex items-center justify-center h-full w-full pb-4">
                <div className="w-[450px] h-[400px] flex items-center justify-center text-red-500">
                    {error?.message}
                </div>
            </div>
        );
    }

    console.log("data ", data);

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
                p={2}
            >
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
                            <img
                                src={excelIcon}
                                alt="Excel"
                                style={{ width: "32px" }}
                            />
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
                    className="ag-theme-quartz card-body-content" // applying the grid theme
                    style={gridContainerStyle} // the grid will fill the size of the parent container
                >
                    <AgGridReact
                        ref={gridRef}
                        rowData={data?.result?.data}
                        columnDefs={colDefs}
                        pagination
                        paginationPageSize={paginationPageSize}
                        paginationPageSizeSelector={paginationPageSizeSelector}
                        domLayout="autoHeight" // Add this to ensure the grid takes full height
                    />
                </div>
            </ChartCardBody>
        </ChartCardContainer>
    );
};

export default DashboardOverviewTable;
