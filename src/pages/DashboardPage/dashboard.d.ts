import { type ReactNode } from "react";
import { ChartDataset, type ChartData } from "chart.js";

export interface IChartCardContainerProps {
    minWidth: string;
    children: ReactNode;
    noTopBorder?: boolean;
    className?: string;
}

export interface IChartCardHeaderProps {
    children: ReactNode;
    otherClassName?: string;
}

export interface IChartCardBodyProps {
    children: ReactNode;
    customClassName?: string;
}

export interface ISkeletonChartProps {
    width: number;
    height: number;
}

// Interface for an item in the vehicle status chart
export interface IDoughnutChartData {
    label: string;
    value: number;
    color: string;
    point: number;
}

// Interface for the summary of vehicle statuses
interface IVehicleStatusSummary {
    dateTime: string;
    totalCars: number;
    totalAvailableCars: number;
}

// Interface for the data specific to the VehicleStatusChart
interface IVehicleStatusData {
    summary: IVehicleStatusSummary;
    chartData: IDoughnutChartData[];
}

export interface IChartData {
    label: string;
    value: number;
    color: string;
    point: number;
}

export interface ISummary {
    dateTime: string;
    totalCars: number;
    totalPlannedCars: number;
}

export interface IResult {
    summary: ISummary;
    chartData: IChartData[];
}

export interface IBody {
    success: boolean;
    message: string;
    result: IResult;
}

export interface IHeaders {
    "Access-Control-Allow-Origin": string;
    "Access-Control-Allow-Methods": string;
    "Access-Control-Allow-Headers": string;
}

// Interface for the response specific to the VehicleStatusChart API call
export interface IVehicleStatusResponse {
    success: boolean;
    message: string;
    result: IResult;
}

// Interface for road trip plan status
interface IRoadTripStatusSummary {
    dateTime: string;
    totalPlans: number;
    totalActivePlans: number;
    pendingPlans: number;
}

interface IRoadTripStatusData {
    summary: IRoadTripStatusSummary;
    chartData: IDoughnutChartData[];
}

interface IBodyRoadTripPlanStatus {
    success: boolean;
    message: string;
    result: IRoadTripStatusData;
}
export interface IRoadTripStatusResponse {
    success: boolean;
    message: string;
    result: IRoadTripStatusData;
}

export interface ISummaryItemProps {
    value: number;
    suffix: string;
    children?: ReactNode;
}

export interface IChartDoughnutProps {
    chartData: IDoughnutChartData[];
    isLegendRight?: boolean;
    maxWidth?: string;
    gap?: number;
    isCentered?: boolean;
    customOptions?: ChartOptions<"doughnut">;
}

export interface IChartCustomLegendsProps {
    labels: ChartData<"doughnut">["labels"];
    datasets: ICustomDoughnutDataset[];
    toggleVisibility: (index: number) => void;
    isLegendRight?: boolean;
    isOverview?: boolean;
}

export interface ILineChartData {
    labels: string[];
    datasets: {
        label: string;
        data: number[];
    }[];
}

interface IEntry {
    x: string;
    y: number;
}

type DataPoint = number | [number, number] | IEntery;
export interface IResultTravelPlan {
    data: {
        datasets: ChartDataset<"bar", DataPoint[]>[];
    };
}

export interface IBodyTravelPlan {
    success: boolean;
    message: string;
    result: IResultTravelPlan;
}

export interface IHeaders {
    "Access-Control-Allow-Origin": string;
    "Access-Control-Allow-Methods": string;
    "Access-Control-Allow-Headers": string;
}

export interface ITravelPlanResponse {
    success: boolean;
    message: string;
    result: IResultTravelPlan;
}

interface IResultActivityOverview {
    summary: {
        dateTime: string;
        totalCars: number;
        totalPlannedCars: number;
        totalDisplayCars: number;
    };
    chartData: IChartData[];
}
export interface IActivityOverviewResponse {
    success: boolean;
    message: string;
    result: IResultActivityOverview;
}

export interface IDashboardRowData {
    title: string;
    groupName: string;
    tripCode: string | number;
    tripName: string;
    planStart: string;
    planEnd: string;
    order: string | number;
    destination: string;
    totalDestination: number;
    plannedDistance?: number | string;
    planStatus: string;
}

interface IResultTravelTable {
    date: string;
    data: IDashboardRowData[];
}

export interface ISubTravelTableResponse {
    success: boolean;
    message: string;
    result: {
        data: {
            time: string;
            totalCars: number;
            onTime: number;
            delay: number;
            inProgress: number;
        }[];
    };
}

interface IBodyTravelTable {
    success: boolean;
    message: string;
    result: IResultTravelTable;
}
export interface ITravelTableResponse {
    success: boolean;
    message: string;
    result: IResultTravelTable;
}

interface IResultRoadTripComparison {
    data: ILineChartData;
}

interface IBodyRoadTripComparison {
    success: boolean;
    message: string;
    result: IResultRoadTripComparison;
}

export interface IRoadTripComparisonResponse {
    success: boolean;
    message: string;
    result: IResultRoadTripComparison;
}
export interface IChartLineProps {
    chartData: ILineChartData;
}

interface ILineChartDatasetSetup {
    backgroundColor: string;
    borderColor: string;
    pointBackgroundColor: string;
    pointBorderColor: string;
    pointHoverBackgroundColor: string;
    pointHoverBorderColor: string;
    legend: string;
}

export interface ILineChartDataSetup {
    totalDistance: ILineChartDatasetSetup;
    totalPlanDistance: ILineChartDatasetSetup;
}

export interface ICustomDoughnutDataset
    extends ChartDataset<"doughnut", number[]> {
    cars?: number[];
}

export interface IDatePickerDropdownProps {
    startDate: Date | null;
    handleChangeDate: (date: Date | null) => void;
    showTimeSelect?: boolean;
}

export interface ITypeSelectDropdownProps {
    dataType: string;
    handleChangeType: (event: SelectChangeEvent) => void;
}

export interface IOverviewFleetListResponse {
    success: boolean;
    message: string;
    result: IOverviewFleetListResult;
}

interface IOverviewFleetListResult {
    fleetList: IFleet[];
}

interface IFleet {
    label: string;
    value: number;
    fleetId: string;
}

interface IEvent {
    label: string;
    value: number;
    fleetId: string;
}

interface IDataPoint {
    x: string;
    y: number;
}

interface IDataset {
    label: string;
    data: IDataPoint[];
    borderColor: string;
    backgroundColor: string;
    fill: boolean;
    pointRadius: number;
    order: number;
}

export interface IEventData {
    result: {
        datasets: IDataset[];
    };
}

interface IEventSummary {
    event_id: string;
    event_name: string;
    event_count: number;
    vehicle_count: number;
    color: string;
}
export interface ICurrentEventSummary {
    result: {
        total_vehicle: number;
        events: IEventSummary[];
    };
}
