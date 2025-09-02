/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, useRef, useEffect } from "react";
import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Box,
    IconButton
} from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";
import CloseIcon from "@mui/icons-material/Close";
import { axiosBaseInstance } from "shared/services/axiosService";
import { getUserInfoKey } from "shared/util/localstorageUtil";
import Label from "components/components/label/Label";
import FleetDDL from "components/components/main-ddl/fleet";
import { downloadBase64ToXLSX } from "shared/util/format";
import {
    AlertErrorFromResponse,
    AlertSuccess,
    AlertWarning
} from "shared/services/alertService";
import { t } from "i18next";
import LoadingButton from "@mui/lab/LoadingButton";
import { AxiosError } from "axios";
import moment from "moment";

interface DownloadTemplateDialogProps {
    open: boolean;
    handleClose: (e?: any) => void;
}

const DownloadTemplateDialog: React.FC<DownloadTemplateDialogProps> = ({
    open,
    handleClose
}) => {
    const abortControllerRef = useRef<AbortController>(new AbortController());

    const [customerFleet, setCustomerFleet] = useState<any>();
    const [fetchingBase64, setFetchingBase64] = useState(false);

    useEffect(() => {
        const controller = (abortControllerRef.current = new AbortController());
        return () => controller.abort();
    }, []);

    const handleCloseInternal = (
        _?: any,
        reason?: "backdropClick" | "escapeKeyDown" | "normal"
    ) => {
        // Just block
        if ((reason ?? "normal") === "normal") {
            setCustomerFleet(null);
            handleClose?.(_);
        }
        console.log("handleCloseInternal", reason);
    };

    const handleCancelClick = () => {
        abortControllerRef.current.abort();
        abortControllerRef.current = new AbortController();

        if (!fetchingBase64) {
            handleCloseInternal();
        }
    };

    function generateFileName(customerFleet: any) {
        const fleetName = customerFleet.text
            .replace(/[^a-zA-Z0-9ก-๙\s]/g, "")
            .replace(/\s+/g, "_");
        const dateTime = moment().format("YYYYMMDD_HHmmss");
        return `ETA_Template_${fleetName}_${dateTime}.xlsx`;
    }

    const handleDownloadTemplate = async () => {
        console.log("customerfleet ", customerFleet);
        if (!customerFleet?.id) {
            return;
        }

        setFetchingBase64(true);

        try {
            const profileId = getUserInfoKey("profileId");
            const res = await axiosBaseInstance.get(
                `${
                    import.meta.env.VITE_BASE_URL
                }/api/v1/eta/plan/template?profileId=${profileId}&fleetId=${
                    customerFleet?.id
                }`,
                {
                    signal: abortControllerRef.current.signal
                }
            );
            const { status, data, statusText } = res;
            if (status === 200) {
                const result = data?.result;
                downloadBase64ToXLSX(
                    result.base64,
                    generateFileName(customerFleet)
                );
                AlertSuccess(t("download-success"));
                setFetchingBase64(false);
            } else {
                AlertWarning(t("error-occur"), statusText.toString());
            }

            setCustomerFleet(null);
        } catch (e: any) {
            console.error("Error download template :", e);
            setFetchingBase64(false);
            if (e instanceof AxiosError) {
                if (e.code === "ERR_CANCELED") {
                    return;
                }
            }
            await AlertErrorFromResponse(e?.response?.data || e);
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
                    text={t("download-template")}
                    type="title"
                    sx={{ fontWeight: 600, fontSize: "1rem" }}
                ></Label>
                <Label
                    text={t("download-template-subtitle")}
                    type="subtitle"
                ></Label>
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
                        border: "2px solid #ccc",
                        borderRadius: "8px",
                        padding: "16px",
                        textAlign: "center",
                        cursor: "pointer"
                    }}
                >
                    <FleetDDL
                        required={true}
                        value={customerFleet}
                        minWidth={"fit-content"}
                        addAllFleet={false}
                        noCount={true}
                        onChange={(val) => {
                            setCustomerFleet(val);
                        }}
                        onListChange={() => {}}
                    />
                </Box>
            </DialogContent>
            <DialogActions>
                <Button onClick={handleCancelClick} color="primary">
                    {t("cancel")}
                </Button>
                <LoadingButton
                    loading={fetchingBase64}
                    loadingPosition="start"
                    color="primary"
                    variant="contained"
                    startIcon={<DownloadIcon />}
                    onClick={handleDownloadTemplate}
                >
                    {t("download")}
                </LoadingButton>
            </DialogActions>
        </Dialog>
    );
};

export default DownloadTemplateDialog;



