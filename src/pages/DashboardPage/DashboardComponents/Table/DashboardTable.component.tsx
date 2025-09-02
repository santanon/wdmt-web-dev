import React, { useMemo, useRef } from "react";
import { AgGridReact } from "ag-grid-react"; // AG Grid Component
import { type ColDef } from "ag-grid-community";
import { Box, Skeleton, Stack } from "@mui/material";
import PrintOutlinedIcon from "@mui/icons-material/PrintOutlined";
import * as XLSX from "xlsx";

import "ag-grid-community/styles/ag-grid.css"; // Mandatory CSS required by the grid
import "ag-grid-community/styles/ag-theme-quartz.css"; // Optional Theme applied to the grid

import ChartCardContainer from "../Chart/ChartCardContainer.component";
import ChartCardBody from "../Chart/ChartCardBody.component";
import excelIcon from "assets/icons/m-excel.svg";
import { useTranslation } from "react-i18next";
import { useData } from "pages/DashboardPage/dashboard.service";
import { TRAVEL_TABLE_API } from "pages/DashboardPage/dashboard.constant";
import {
    IDashboardRowData,
    ITravelTableResponse
} from "pages/DashboardPage/dashboard";
import { formatDateTime3 } from "shared/util/format";

const paginationPageSize = 25;
const paginationPageSizeSelector = [25, 50, 100];

interface IDashboardTableProps {
    date: string;
}
const DashboardTable = ({ date }: IDashboardTableProps) => {
    const { t } = useTranslation();
    const { i18n } = useTranslation();
    const queryResult = useData<ITravelTableResponse>(
        `${TRAVEL_TABLE_API}?date=${date}`
    );
    const { data, isLoading, isError, error } = queryResult;

    // Column Definitions: Defines the columns to be displayed.
    const colDefs = useMemo<ColDef[]>(
        () => [
            { field: "title", headerName: t("table-registration") },
            { field: "groupName", headerName: t("table-groupName") },
            { field: "tripCode", headerName: t("table-tripCode") },
            { field: "tripName", headerName: t("table-trip-name") },
            {
                field: "planStart",
                headerName: t("table-plan-start"),
                valueFormatter: (params: { value: string }) =>
                    formatDateTime3(params.value, true, i18n.language),
                width: 250
            },
            {
                field: "planEnd",
                headerName: t("table-plan-end"),
                valueFormatter: (params: { value: string }) =>
                    formatDateTime3(params.value, true, i18n.language),
                width: 250
            },
            { field: "order", headerName: t("table-order") },
            { field: "destination", headerName: t("table-destination") },
            {
                field: "totalDestination",
                headerName: t("table-total-destination")
            },
            {
                field: "plannedDistance",
                headerName: t("table-planned-distance")
            },
            {
                field: "planStatus",
                headerName: t("table-plan-status"),
                cellRenderer: StatusCellRenderer,
                cellStyle: { display: "flex", alignItems: "center" }
            }
        ],
        [t, i18n.language]
    );

    const gridRef = useRef<AgGridReact>(null);
    const gridContainerStyle = useMemo(
        () => ({ width: "100%", height: "325px" }),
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
            displayedRows.push(node.data);
        });

        // Convert displayed rows to a worksheet
        const worksheet = XLSX.utils.json_to_sheet(displayedRows);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");

        // Use XLSX.writeFile to download the workbook as an Excel file
        XLSX.writeFile(workbook, "exported_data.xlsx");
    };

    if (isLoading) {
        return <Skeleton variant="rectangular" height={380} />;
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
            >
                <Box sx={{ width: "100%" }}>
                    <p className="text-base">
                        {t("table-display-title")}{" "}
                        {formatDateTime3(date, true, i18n.language)}{" "}
                        {t("amount")} {data?.result?.data?.length} {t("plan")}
                    </p>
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
                    />
                </div>
            </ChartCardBody>
        </ChartCardContainer>
    );
};

export default DashboardTable;

interface IStatusCellRendererProps {
    value: string;
}

const StatusCellRenderer = ({ value }: IStatusCellRendererProps) => {
    const buttonStyle = useMemo(
        () => ({
            color:
                value === "delay" || value === "fail"
                    ? "rgba(246, 104, 104, 1)"
                    : "rgba(0, 127, 164, 1)",
            backgroundColor:
                value === "delay" || value === "fail"
                    ? "rgba(255, 244, 246, 1)"
                    : "rgba(0, 62, 81, 0.2)",
            border: "none",
            borderRadius: "4px",
            padding: "0.125rem 0.5rem",
            cursor: "pointer",
            height: "1.5rem",
            display: "flex",
            alignItems: "center"
        }),
        [value]
    );

    return <button style={buttonStyle}>{value}</button>;
};
