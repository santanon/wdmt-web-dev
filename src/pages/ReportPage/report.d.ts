/* eslint-disable @typescript-eslint/no-explicit-any */
interface IFilterPayload {
    selectedLicensePlates?: any;
    startDate?: string;
    endDate?: string;
    evtId?: number[];
    evtGroupId?: number[];
    vehId?: number[];
    fleetId?: string | number;
    customerId?: string | number;
    price?: number;

    zoneEntryExit?: string;
    parkingDuration?: string;
    overSpeedLimit?: string;
    idleTime?: string;
    zoneEntryExitidle?: string;
    fcmKey?: string;
    platform?: string;
    deviceId?: string;
}

interface IReportResultRowItem {
    distance?: number;
    distanceTotal?: string | number;
    driver?: string;
    driverTel?: string;
    driverType?: string;
    driverCardNumber?: string;
    evtDesc?: string;
    eventCount?: number;
    fuel?: string;
    idleTime?: string;
    lat?: number;
    lon?: number;
    location?: string;
    registration?: string;
    remark?: string;
    speed?: number;
    temperature?: number;
    temperatureMax?: number;
    temperatureMin?: number;
    engineStatus?: string;
    timestamp?: string;
    timestampDate?: string;
    timestampStart?: string;
    local_timestamp_start?: string;
    timestampEnd?: string;
    local_timestamp_end?: string;
    vehId?: number;
    zoneDesc?: string;
    lostSignalDate?: string;
    lostSignalHour?: string;

    planDesc?: string;
    sourceId?: number;
    sourceName?: string;
    destinationId?: number;
    destinationName?: string;
    subcontract?: string;
    registration?: string;
    registrationTrailer?: string;
    vehicleType?: string;
    createDate?: string;
    sourceArriveTime?: string;
    sourceActualArriveTime?: string;
    sourceActualLeaveTime?: string;
    destinationActualArriveTime?: string;
    destinationActualLeaveTime?: string;
    actualRetrunDCTime?: string;
    totalTime?: string;
    totalDistance?: string;
    etaStatus?: string;
    startKilometer?: number;
    endKilometer?: number;
}

interface IReportResultResponse {
    message: string;
    result: IReportResultRowItem[];
    success: boolean;
}

