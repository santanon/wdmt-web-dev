import { useState } from "react";
import { Box, Button, Modal, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import ChartCardBody from "./ChartCardBody.component";
import ChartCardContainer from "./ChartCardContainer.component";
import ChartCardHeader from "./ChartCardHeader.component";
import ChartSkeleton from "../Skeleton/ChartSkeleton.component";
import ChartDoughnutOverview from "./ChartDoughnutOverview.component";
import DashboardOverviewTable from "../Table/DashboardOverviewTable.component";

import { useData } from "pages/DashboardPage/dashboard.service";
import { type IVehicleStatusResponse } from "pages/DashboardPage/dashboard";
import { ROAD_TRIP_VEHICLE_STATUS_API } from "pages/DashboardPage/dashboard.constant";
import useOptions from "pages/DashboardPage/options/eventDoughnutChart.option";
import useOverviewDashboardStore from "store/dashboard/overview.store";

const MODAL_STYLE = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: "90%",
    bgcolor: "background.paper",
    boxShadow: 24,
    p: 4,
    borderRadius: "0.5rem"
};

const CLOSE_BUTTON_STYLE = {
    position: "absolute",
    right: "1rem",
    top: "1rem",
    borderRadius: "8px",
    width: "24px",
    height: "24px",
    minWidth: "24px",
    padding: "0px",
    border: "none",
    ":hover": {
        border: "none",
        backgroundColor: "#003E51CC",
        color: "white"
    }
};

interface IChartEventSummaryProps {
    title: string;
    endpoint?: string;
}

export default function ChartEventSummary({
    title,
    endpoint = ROAD_TRIP_VEHICLE_STATUS_API
}: IChartEventSummaryProps) {
    const { t } = useTranslation();
    const { options } = useOptions();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { selectedFleets, selectedEventsSummary } =
        useOverviewDashboardStore();

    const { data, isLoading, isError, error } = useData<IVehicleStatusResponse>(
        endpoint,
        false,
        { fleetList: selectedFleets, eventList: selectedEventsSummary },
        [selectedFleets, selectedEventsSummary] // Add selectedFleets as a dependency
    );

    const handleOpenModal = () => setIsModalOpen(true);
    const handleCloseModal = () => setIsModalOpen(false);

    if (isLoading || isError) {
        return (
            <ChartCardContainer minWidth="15.875rem" className="flex flex-col">
                <ChartCardHeader otherClassName="border-b-0">
                    <h3 className="text-xl">{t(title)}</h3>
                </ChartCardHeader>
                <ChartCardBody>
                    <div className="flex-grow flex items-center justify-center">
                        {isLoading ? (
                            <ChartSkeleton width={425} height={400} />
                        ) : (
                            <div className="text-red-500">{error?.message}</div>
                        )}
                    </div>
                </ChartCardBody>
            </ChartCardContainer>
        );
    }

    return (
        <ChartCardContainer minWidth="15.875rem" className="flex flex-col">
            <ChartCardHeader otherClassName="border-b-0">
                <h3 className="text-xl">{t(title)}</h3>
            </ChartCardHeader>
            <ChartCardBody>
                <div className="flex-grow">
                    {data && (
                        <ChartDoughnutOverview
                            chartData={data.result?.chartData}
                            customOptions={options}
                        />
                    )}
                </div>
                <div className="mt-4">
                    <Button
                        variant="contained"
                        className="w-full hover:bg-[#003e51ad]"
                        size="large"
                        sx={{
                            borderRadius: "6px",
                            backgroundColor: "#003E51CC"
                        }}
                        onClick={handleOpenModal}
                    >
                        {t("button-view-report")}
                    </Button>
                </div>
            </ChartCardBody>
            <Modal
                open={isModalOpen}
                onClose={handleCloseModal}
                aria-labelledby="modal-title"
                aria-describedby="modal-description"
            >
                <Box sx={MODAL_STYLE}>
                    <Button
                        variant="outlined"
                        className="hover:bg-[#003e51ad]"
                        sx={CLOSE_BUTTON_STYLE}
                        onClick={handleCloseModal}
                    >
                        x
                    </Button>
                    <Typography
                        id="modal-modal-title"
                        variant="h6"
                        component="h2"
                    >
                        {title}
                    </Typography>
                    <DashboardOverviewTable
                        endpoint={`${endpoint}&isTable=true`}
                    />
                </Box>
            </Modal>
        </ChartCardContainer>
    );
}
