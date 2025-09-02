/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, ChangeEvent, useRef } from "react";
import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Typography,
    Box,
    IconButton
} from "@mui/material";
import { CloudUpload } from "@mui/icons-material";
import FileUploadIcon from "@mui/icons-material/FileUpload";
import { axiosBaseInstance } from "shared/services/axiosService";
import { getUserInfoKey } from "shared/util/localstorageUtil";
import Label from "components/components/label/Label";
import { t } from "i18next";
import LoadingButton from "@mui/lab/LoadingButton";
import {
    AlertErrorFromResponse,
    AlertSuccess
} from "shared/services/alertService";
import LoadingDialog from "components/components/loading-dialog/LoadingDialog";
import CloseIcon from "@mui/icons-material/Close";
import { useAppDispatch } from "store/store";
import { setRefreshCount } from "store/slices/menuSlice";

interface UploadDialogProps {
    open: boolean;
    handleClose: (e?: any) => void;
}

const UploadDialog: React.FC<UploadDialogProps> = ({ open, handleClose }) => {
    const dispatch = useAppDispatch();

    const fileInputRef = useRef<HTMLInputElement>(null);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [uploading, setUploading] = useState(false);

    const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0] || null;
        setSelectedFile(file);
    };

    const handleCloseInternal = (
        _?: any,
        reason?: "backdropClick" | "escapeKeyDown" | "normal"
    ) => {
        // Just block
        if (
            (reason === "backdropClick" || reason === "escapeKeyDown") &&
            (uploading || selectedFile)
        ) {
            return;
        }

        if ((reason ?? "normal") === "normal" || !uploading || !selectedFile) {
            setSelectedFile(null);
            handleClose?.(_);
        }
        console.log("handleCloseInternal", reason);
    };

    const handleCancelClick = (e: any) => {
        if (!uploading) {
            handleCloseInternal(e);
        }
    };

    const handleUpload = async () => {
        if (selectedFile) {
            const formData = new FormData();
            formData.append("files", selectedFile, selectedFile.name);

            const profileId = getUserInfoKey("profileId");
            try {
                setUploading(true);
                const response = await axiosBaseInstance.post(
                    `/api/v1/eta/plan/import?profileId=${profileId}`,
                    formData,
                    {
                        headers: {
                            "Content-Type": "multipart/form-data"
                        }
                    }
                );

                if (response.status === 200) {
                    console.log("File uploaded successfully");
                    AlertSuccess(t("import-success"));
                    handleCloseInternal();
                    dispatch(setRefreshCount());
                } else {
                    console.log("File upload failed");
                    await AlertErrorFromResponse(response?.data);
                }
                setUploading(false);
            } catch (e: any) {
                console.error("Error uploading file:", e);
                await AlertErrorFromResponse(e?.response?.data || e);
                setUploading(false);
            }
            setSelectedFile(null);
            if (fileInputRef.current) {
                fileInputRef.current.value = "";
            }
        }
    };

    return (
        <Dialog
            open={open}
            onClose={handleCloseInternal}
            maxWidth="sm"
            fullWidth
        >
            <DialogTitle>
                <Label
                    text={t("upload")}
                    type="title"
                    sx={{ fontWeight: 600, fontSize: "1rem" }}
                ></Label>
                <Label text={t("import-template")} type="subtitle"></Label>
                <IconButton
                    aria-label="close"
                    onClick={handleCloseInternal}
                    sx={{
                        position: "absolute",
                        right: 8,
                        top: 8,
                        color: (theme) => theme.palette.grey[500]
                    }}
                >
                    <CloseIcon />
                </IconButton>
            </DialogTitle>
            <DialogContent>
                <Box
                    sx={{
                        border: "2px dashed #ccc",
                        borderRadius: "8px",
                        padding: "16px",
                        textAlign: "center",
                        cursor: "pointer"
                    }}
                >
                    <input
                        ref={fileInputRef}
                        accept=".xlsx"
                        style={{ display: "none" }}
                        id="upload-csv-file"
                        type="file"
                        onChange={handleFileChange}
                    />
                    <label
                        htmlFor="upload-csv-file"
                        style={{ display: "block" }}
                    >
                        <CloudUpload fontSize="large" />
                        <Typography variant="body1" color="textSecondary">
                            <Button variant="text" component="span">
                                เลือกไฟล์
                            </Button>
                        </Typography>
                        <Typography variant="body2" color="textSecondary">
                            ขนาดไฟล์จะต้องไม่เกิน 10 เมกะไบต์
                        </Typography>
                    </label>
                    {selectedFile && (
                        <Typography
                            variant="body2"
                            style={{ marginTop: "16px" }}
                        >
                            {selectedFile.name}
                        </Typography>
                    )}
                </Box>
                <Typography
                    variant="caption"
                    display="block"
                    style={{ marginTop: "16px", textAlign: "center" }}
                >
                    ไฟล์ที่อัพโหลดจะต้องมีนามสกุลไฟล์เป็น .xlsx เท่านั้น
                </Typography>
            </DialogContent>
            <DialogActions>
                <Button
                    onClick={handleCancelClick}
                    color="primary"
                    disabled={uploading}
                >
                    {t("cancel")}
                </Button>
                <LoadingButton
                    loading={uploading}
                    loadingPosition="start"
                    color="primary"
                    variant="contained"
                    startIcon={<FileUploadIcon />}
                    onClick={handleUpload}
                >
                    {t("upload")}
                </LoadingButton>
            </DialogActions>
            <LoadingDialog open={uploading} />
        </Dialog>
    );
};

export default UploadDialog;


