import { Backdrop, Paper, Stack } from "@mui/material";
import {
    DataGrid,
    GridColDef,
    GridRowId,
    GridRowsProp,
    GridValidRowModel
} from "@mui/x-data-grid";
import ButtonMui from "./ButtonMui";
import { MouseEvent } from "react";

interface Props {
    onCloseBackdrop: (e: MouseEvent<HTMLElement>) => void;
    backdrop: boolean;
    rows: GridRowsProp;
    columns: GridColDef<GridValidRowModel>[];
    rowId: string;
    setSelectedId: React.Dispatch<React.SetStateAction<GridRowId[]>>;
    onConfirm: (e: MouseEvent<HTMLElement>) => void;
}

export function BackdropDataTable({
    backdrop,
    onCloseBackdrop,
    columns,
    rows,
    rowId,
    setSelectedId,
    onConfirm
}: Props) {
    return (
        <>
            <Backdrop
                open={backdrop}
                sx={{ zIndex: 5 }}
                onClick={onCloseBackdrop}
            >
                <Paper
                    onClick={(e) => e.stopPropagation()}
                    sx={{
                        width: "70%",
                        padding: "10px"
                    }}
                >
                    <Stack spacing={1} sx={{ height: 800 }}>
                        <div className="font-medium">
                            เลือก Profile ที่ต้องการส่งออก
                        </div>
                        <DataGrid
                            checkboxSelection
                            rows={rows}
                            columns={columns}
                            sx={{ border: 1 }}
                            getRowId={(d) => d[rowId]}
                            onRowSelectionModelChange={(d) => {
                                setSelectedId(d);
                            }}
                        />
                        <Stack
                            direction={"row"}
                            spacing={1}
                            justifyContent={"end"}
                        >
                            <ButtonMui
                                buttonProps={{
                                    variant: "contained",
                                    onClick: onConfirm
                                }}
                            >
                                ยืนยัน
                            </ButtonMui>
                            <ButtonMui
                                buttonProps={{
                                    variant: "contained",
                                    onClick: onCloseBackdrop
                                }}
                            >
                                ยกเลิก
                            </ButtonMui>
                        </Stack>
                    </Stack>
                </Paper>
            </Backdrop>
        </>
    );
}
