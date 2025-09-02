import { DataGrid, GridColDef } from "@mui/x-data-grid";
import Paper from "@mui/material/Paper";

interface Props {
    columns: readonly GridColDef<any>[];
    rows: readonly any[];
}

const paginationModel = { page: 0, pageSize: 5 };

export default function DataTable({ columns, rows }: Props) {
    return (
        <Paper sx={{ height: 400, width: "100%" }}>
            <DataGrid
                rows={rows}
                columns={columns}
                initialState={{ pagination: { paginationModel } }}
                pageSizeOptions={[5, 10]}
                checkboxSelection
                sx={{ border: 0 }}
            />
        </Paper>
    );
}
