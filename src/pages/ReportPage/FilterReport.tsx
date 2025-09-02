/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
import {
    Box,
    Button,
    Card,
    CardContent,
    IconButton,
    InputAdornment,
    ListItemIcon,
    ListItemText,
    Menu,
    MenuItem,
    TextField,
    Tooltip,
    FormControl,
    Select,
    SelectChangeEvent
} from "@mui/material";
import Grid from "@mui/material/Unstable_Grid2"; // Grid version 2
import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import Label from "components/components/label/Label";
import { ChangeEvent, useCallback, useEffect, useMemo, useState } from "react";

import dayjs from "dayjs";
import { getLang, getUserInfoKey } from "shared/util/localstorageUtil";
import AutoCompleteSingle from "components/components/auto-complete/AutoCompleteSingle";

import LoadingButton from "@mui/lab/LoadingButton";
import {
    DescriptionOutlined,
    FileDownload,
    PictureAsPdfOutlined,
    Save,
    SearchOutlined
} from "@mui/icons-material";
import {
    defaultCustomer,
    defaultFleet
} from "pages/TrackingPage/trackingConfig";
import { useTranslation } from "react-i18next";
import { axiosBaseInstance } from "shared/services/axiosService";
import InfoIcon from "@mui/icons-material/Info";
import AutoCompleteMultipleNew from "components/components/auto-complete/AutoCompleteMultipleNew";

type FilterReportProps = {
    eventId?: string;
    type?: string;
    filterInput: any[];
    onSearchClicked: (val: IFilterPayload) => void;
    onExportClicked: (val: IFilterPayload, type?: string) => void;
    isFetchingData: boolean;
    isFetchingBase64?: boolean;
    dataLength: number;
    infomation?: string;
};

const FilterReport = ({
    eventId,
    type,
    filterInput,
    isFetchingData,
    isFetchingBase64,
    onSearchClicked,
    onExportClicked,
    infomation
}: FilterReportProps) => {
    const { t } = useTranslation();
    const allFleetOptions = { label: t("all"), value: "0" };

    // const today: dayjs.Dayjs = dayjs(new Date());
    // const backwardThreeMonths = today.add(-3, "month").startOf("day");
    const limitMonths = 1;
    const singleVehicle = ["history", "temperature"];

    const [keyCnt, setKeyCnt] = useState(0);

    const [eventList, setEventList] = useState([]);
    const [eventReportList, setEventReportList] = useState([]);
    const [fleetList, setFleetList] = useState([]);
    const [vehList, setvehList] = useState([]);
    const [customerList, setCustomerList] = useState<any>([]);
    const [errors, setErrors] = useState<{ [field: string]: boolean }>({});
    const [exportAnchorEl, setExportAnchorEl] = useState<null | HTMLElement>(
        null
    );

    const [numberOfAvailableSelection, setNumberOfAvailableSelection] =
        useState(10);
    const exportOpen = Boolean(exportAnchorEl);

    const [filterValue, setFilterValue] = useState<any>({
        customer: defaultCustomer,
        event: defaultFleet,
        veh: [],
        vehSingle: undefined,
        fleet: allFleetOptions,
        start: null,
        end: null,
        price: 0,
        zoneEntryExit: "NOT",
        parkingDuration: "0",
        overSpeedLimit: "1",
        idleTime: "0",
        zoneEntryExitidle: "NOT"
    });

    const maxDtRange = useMemo(() => {
        const startDate: dayjs.Dayjs = filterValue.start || dayjs();
        const addedMonth = startDate.add(limitMonths, "month").endOf("day");
        return addedMonth.startOf("day").diff(dayjs().startOf("day"), "day") < 0
            ? addedMonth
            : dayjs().endOf("day");
    }, [filterValue.start]);

    const handleCustomerChange = (newValue: any) => {
        setFilterValue({ ...filterValue, customer: newValue });
    };
    const handleFleetChange = (newValue: any) => {
        setFilterValue({ ...filterValue, fleet: newValue, veh: [] });
    };
    const handleVehChange = (newValue: any) => {
        setFilterValue({ ...filterValue, veh: newValue });
    };
    const handleEventChange = (newValue: any) => {
        setFilterValue({ ...filterValue, event: newValue });
    };
    const handleEventReportChange = (newValue: any) => {
        setFilterValue({ ...filterValue, evtGroupId: newValue });
    };
    const handleStartChange = (newValue: any) => {
        const oneMonthAgo = newValue.subtract(1, "month");
        let isLessThanOneMonthAgo = true;
        if (filterValue.end) {
            isLessThanOneMonthAgo = filterValue.end.isBefore(oneMonthAgo);
        }

        if (isLessThanOneMonthAgo) {
            setFilterValue({ ...filterValue, start: newValue });
        } else {
            setFilterValue({
                ...filterValue,
                start: newValue,
                end: dayjs(newValue.format("YYYY-MM-DDT23:59:59"))
            });
        }
    };
    const handleEndChange = (newValue: any) => {
        setFilterValue((prev: any) => ({
            ...prev,
            end: prev.end
                ? dayjs(newValue)
                : dayjs(newValue.format("YYYY-MM-DDT23:59:59"))
        }));
    };

    const handleExportClick = useCallback(
        (event: React.MouseEvent<HTMLElement>) => {
            setExportAnchorEl(event.currentTarget);
        },
        []
    );

    const handleExportMenuClose = useCallback(() => {
        setExportAnchorEl(null);
    }, []);

    const onClearVeh = () => {
        setFilterValue({ ...filterValue, veh: [] });
    };

    const createPayload = useCallback(() => {
        const fcmKey = localStorage.getItem('fcm') ?? '';
        const deviceId = localStorage.getItem('deviceId') ?? '';
        let payload: IFilterPayload = {
            fcmKey,
            platform: 'web',
            deviceId
        };

        const errors: { [field: string]: boolean } = {};

        if (filterInput.indexOf("date") > -1) {
            errors.start = !filterValue.start;
            // dayjs(filterValue.start).isBefore(backwardThreeMonths);
            errors.end =
                !filterValue.end || dayjs(filterValue.end).isAfter(maxDtRange);

            payload = {
                ...payload,
                startDate: dayjs(filterValue.start).format(
                    "YYYY-MM-DD HH:mm:ss"
                ),
                endDate: dayjs(filterValue.end).format("YYYY-MM-DD HH:mm:ss")
            };
        }

        if (filterInput.indexOf("event") > -1) {
            if (filterValue.event?.id !== 0) {
                // eventList
            }
            payload = {
                ...payload,
                evtId: filterValue.event?.id
                    ? [filterValue.event.id]
                    : eventList?.map(({ id }: never) => id)
            };
        }
        if (filterInput.indexOf("event-report") > -1) {
            if (filterValue.evtGroupId?.id !== 0) {
                // eventList
            }
            payload = {
                ...payload,
                evtGroupId: filterValue.evtGroupId?.id
                    ? [filterValue.evtGroupId.id]
                    : eventReportList?.map(({ id }: never) => id)
            };
        }

        if (filterInput.indexOf("vehicle") > -1) {
            if (type && singleVehicle.indexOf(type) > -1) {
                payload = {
                    ...payload,
                    vehId: filterValue.vehSingle?.id
                        ? [filterValue.vehSingle?.id]
                        : []
                };
                errors.veh = !filterValue.vehSingle;
            } else {
                payload = {
                    ...payload,
                    vehId: filterValue.veh?.length
                        ? filterValue.veh?.map(({ id }: never) => id)
                        : []
                };
                errors.veh = filterValue.veh?.length === 0;
            }
        }

        if (filterInput.indexOf("fleet") > -1) {
            errors.fleet = !filterValue.fleet?.value;

            payload = {
                ...payload,
                fleetId: filterValue.fleet?.value
                    ? filterValue?.fleet?.value
                    : ""
            };
        }

        if (filterInput.indexOf("customer") > -1) {
            payload = {
                ...payload,
                customerId: filterValue.customer?.id
                    ? filterValue?.customer?.id
                    : ""
            };
        }

        if (filterInput.indexOf("oil-price") > -1) {
            payload = {
                ...payload,
                price: filterValue.price
            };
        }
        // engine-off
        if (filterInput.indexOf("zoneEntryExit") > -1) {
            payload = {
                ...payload,
                zoneEntryExit: filterValue.zoneEntryExit
            };
        }
        if (filterInput.indexOf("parkingDuration") > -1) {
            payload = {
                ...payload,
                parkingDuration: filterValue.parkingDuration
            };
        }
        // over-speedtime
        if (filterInput.indexOf("overSpeedLimit") > -1) {
            payload = {
                ...payload,
                overSpeedLimit: filterValue.overSpeedLimit
            };
        }
        // idleTime
        if (filterInput.indexOf("idleTime") > -1) {
            payload = {
                ...payload,
                idleTime: filterValue.idleTime
            };
        }
        if (filterInput.indexOf("zoneEntryExitidle") > -1) {
            payload = {
                ...payload,
                zoneEntryExitidle: filterValue.zoneEntryExitidle
            };
        }

        setErrors(errors);
        return payload;
    }, [
        eventList,
        eventReportList,
        filterInput,
        filterValue.customer?.id,
        filterValue.end,
        filterValue.event.id,
        filterValue.fleet?.value,
        filterValue.start,
        filterValue.veh,
        filterValue.vehSingle,
        maxDtRange,
        singleVehicle,
        type,
        filterValue.price,
        filterValue.zoneEntryExit,
        filterValue.parkingDuration,
        filterValue.overSpeedLimit,
        filterValue.idleTime,
        filterValue.zoneEntryExitidle
    ]);

    const onSearchClick = (e: any) => {
        e.preventDefault();
        const payload = createPayload();
        if (payload) {
            onSearchClicked(payload);
        }
    };

    const exportClicked = useCallback(
        (exportType: string) => (e: React.UIEvent) => {
            e.preventDefault();
            setExportAnchorEl(null);
            const payload = createPayload();
            if (payload) {
                onExportClicked(payload, exportType);
            }
        },
        [createPayload, onExportClicked]
    );

    const getCustomerList = async () => {
        const profileId = getUserInfoKey("profileId");
        const res = await axiosBaseInstance.get(
            `${
                import.meta.env.VITE_BASE_URL
            }/api/v1/lookup/customer/${profileId}?lan=${getLang()}`
        );
        const { status, data } = res;

        if (status === 200) {
            const list = data?.result ?? [];
            setCustomerList([allFleetOptions, ...list]);
        } else {
            setCustomerList([]);
        }
        setKeyCnt(keyCnt + 1);
    };

    const getFleet = async (customer?: any) => {
        const profileId = getUserInfoKey("profileId");
        const res = await axiosBaseInstance.get(
            `${
                import.meta.env.VITE_BASE_URL
            }/api/v1/lookup/fleet/${profileId}?customerId=${
                customer?.id == 0 || customer?.id === "0" || !customer
                    ? ""
                    : customer?.id
            }`
        );
        const { data } = res;

        if (data?.success) {
            let result = data?.result?.map(({ id, text }: any) => ({
                label: text,
                value: `${id}`
            }));

            result = result.length ? [allFleetOptions, ...result] : [];

            setFleetList(result);
        } else {
            setFleetList([]);
        }
        setKeyCnt(keyCnt + 1);
    };

    const getSource = () => {
        switch (eventId) {
            case "driverlicense":
                return "&source=report-smartcard";
            case "temperature":
                return "&source=report-temperature";
            case "eventId":
                return "&source=report-oil";
            default:
                return "";
        }
    };

    const getEvent = async (eventId?: string) => {
        const profileId = getUserInfoKey("profileId");

        const res = await axiosBaseInstance.get(
            `${
                import.meta.env.VITE_BASE_URL
            }/api/v1/lookup/event/${profileId}?lan=${getLang()}&eventId=${
                eventId ?? ""
            }`
        );
        const { status, data } = res;
        if (status === 200) {
            const list = data?.result ?? [];
            setEventList(list);
        } else {
            setEventList([]);
        }
        setKeyCnt(keyCnt + 1);
    };

    const getEventReport = async (eventId?: string) => {
        const profileId = getUserInfoKey("profileId");

        const res = await axiosBaseInstance.get(
            `${
                import.meta.env.VITE_BASE_URL
            }/api/v1/lookup/event-report/${profileId}?lan=${getLang()}&eventId=${
                eventId ?? ""
            }`
        );
        const { status, data } = res;
        if (status === 200) {
            const list = data?.result ?? [];
            setEventReportList(list);
        } else {
            setEventReportList([]);
        }
        setKeyCnt(keyCnt + 1);
    };

    const getVehicle = async (fleetId?: any, customer?: any) => {
        const fleet =
            fleetId?.value == 0 || fleetId?.value === "0" || !fleetId
                ? ""
                : fleetId?.value;
        const profileId = getUserInfoKey("profileId");
        const res = await axiosBaseInstance.get(
            `${
                import.meta.env.VITE_BASE_URL
            }/api/v1/lookup/vehicle/${profileId}?fleetId=${fleet}&customerId=${
                customer?.id == 0 || customer?.id === "0" || !customer
                    ? ""
                    : customer?.id
            }${getSource()}`
        );

        const { data, status } = res;

        if (status === 200) {
            const list = data?.result;
            setvehList(list);
        } else {
            setvehList([]);
        }
        setKeyCnt(keyCnt + 1);
    };

    useEffect(() => {
        if (filterInput.indexOf("vehicle") > -1) getVehicle();

        if (filterInput.indexOf("customer") > -1) getCustomerList();
        if (filterInput.indexOf("fleet") > -1) getFleet();
    }, []);

    useEffect(() => {
        if (filterInput.indexOf("event") > -1) getEvent(eventId);
        if (filterInput.indexOf("event-report") > -1) getEventReport(eventId);
    }, [eventId]);

    useEffect(() => {
        if (filterInput.indexOf("vehicle") > -1) {
            getVehicle(filterValue.fleet);
        }
    }, [filterValue.fleet]);

    useEffect(() => {
        getFleet(filterValue.customer);
        getVehicle(filterValue.fleet, filterValue.customer);
    }, [filterValue.customer]);

    useEffect(() => {
        createPayload();
    }, [filterValue]);

    const handleSetPrice = (e: ChangeEvent<HTMLInputElement>) => {
        const value = e.currentTarget.value;
        setFilterValue((prev: IFilterPayload) => ({ ...prev, price: value }));
    };

    const handleClearLicensePlate = () => {
        setFilterValue((prev: IFilterPayload) => ({ ...prev, veh: [] }));
    };

    // engine-off
    const handlezoneEntryExit = (e: SelectChangeEvent<any>) => {
        setFilterValue((prev: IFilterPayload) => ({
            ...prev,
            zoneEntryExit: e.target.value
        }));
    };
    const handleparkingDuration = (
        e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setFilterValue((prev: IFilterPayload) => ({
            ...prev,
            parkingDuration: e.target.value
        }));
    };
    // over-speedtime
    const handleoverSpeedLimit = (
        e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setFilterValue((prev: IFilterPayload) => ({
            ...prev,
            overSpeedLimit: e.target.value
        }));
    };
    // Idle
    const handleidleTime = (
        e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setFilterValue((prev: IFilterPayload) => ({
            ...prev,
            idleTime: e.target.value
        }));
    };
    const handlezoneEntryExitidle = (e: SelectChangeEvent<any>) => {
        setFilterValue((prev: IFilterPayload) => ({
            ...prev,
            zoneEntryExitidle: e.target.value
        }));
    };

    useEffect(() => {
        const start = filterValue.start;
        const end = filterValue.end;
        if (start && end) {
            const endTime = new Date(filterValue.end).getTime();
            const startTime = new Date(filterValue.start).getTime();
            const millisecInADay = 86400 * 1000;
            const numberOfDays =
                Math.floor((endTime - startTime) / millisecInADay) + 1;

            // Calculate available selections
            const numberOfAvailableSelection = numberOfDays > 6 ? 1 : 10;
            setNumberOfAvailableSelection(numberOfAvailableSelection);
        }
    }, [filterValue.start, filterValue.end]);

    return (
        <>
            <Card>
                <CardContent>
                    <Box className="flex flex-row justify-between mr-4">
                        <Label
                            text={t("report-filter-title")}
                            type="title"
                        ></Label>

                        <Grid xs={12} className="flex justify-end ">
                            {infomation ? (
                                <Tooltip title={t(infomation)}>
                                    <IconButton>
                                        <InfoIcon />
                                    </IconButton>
                                </Tooltip>
                            ) : null}
                            {isFetchingData ? (
                                <LoadingButton
                                    loading
                                    loadingPosition="start"
                                    variant="outlined"
                                    className="w-fit mr-2"
                                    startIcon={<Save />}
                                >
                                    {t("search")}
                                </LoadingButton>
                            ) : (
                                <Button
                                    disabled={Object.values(errors).some(
                                        (v) => v
                                    )}
                                    variant="contained"
                                    className="w-fit mr-2"
                                    onClick={onSearchClick}
                                    startIcon={<SearchOutlined />}
                                >
                                    {t("search")}
                                </Button>
                            )}
                            {isFetchingBase64 ? (
                                <LoadingButton
                                    loading
                                    loadingPosition="start"
                                    variant="outlined"
                                    startIcon={<Save />}
                                >
                                    {t("export")}
                                </LoadingButton>
                            ) : (
                                <Button
                                    // disabled={dataLength <= 0}
                                    variant="outlined"
                                    startIcon={<FileDownload />}
                                    onClick={handleExportClick}
                                >
                                    {t("export")}
                                </Button>
                            )}
                        </Grid>
                    </Box>

                    <Menu
                        anchorEl={exportAnchorEl}
                        open={exportOpen}
                        onClose={handleExportMenuClose}
                        anchorOrigin={{
                            vertical: "bottom",
                            horizontal: "right"
                        }}
                        transformOrigin={{
                            vertical: "top",
                            horizontal: "right"
                        }}
                    >
                        <MenuItem onClick={exportClicked("xlsx")}>
                            <ListItemIcon>
                                <DescriptionOutlined color="success" />
                            </ListItemIcon>
                            <ListItemText>Excel</ListItemText>
                        </MenuItem>
                        <MenuItem onClick={exportClicked("pdf")}>
                            <ListItemIcon>
                                <PictureAsPdfOutlined color="error" />
                            </ListItemIcon>
                            <ListItemText>PDF</ListItemText>
                        </MenuItem>
                    </Menu>

                    <Grid container spacing={2} className="mt-4 px-4">
                        {filterInput.indexOf("customer") > -1 ? (
                            <Grid xs={4} className="p-2">
                                <Label text={t("customer")}></Label>
                                <AutoCompleteSingle
                                    disabled={
                                        isFetchingData || isFetchingBase64
                                    }
                                    option={customerList}
                                    value={filterValue.customer}
                                    onChange={handleCustomerChange}
                                    defaultValue={defaultCustomer}
                                />
                            </Grid>
                        ) : (
                            <></>
                        )}
                        {filterInput.indexOf("fleet") > -1 ? (
                            <Grid xs={4} className="p-2">
                                <Label
                                    text={t("fleet")}
                                    required={true}
                                ></Label>
                                <AutoCompleteSingle
                                    disabled={
                                        isFetchingData || isFetchingBase64
                                    }
                                    option={fleetList}
                                    value={filterValue.fleet}
                                    error={errors.fleet}
                                    onChange={handleFleetChange}
                                    defaultValue={allFleetOptions}
                                />
                            </Grid>
                        ) : (
                            <></>
                        )}
                        {filterInput.indexOf("vehicle") > -1 ? (
                            <Grid xs={4} className="p-2">
                                {type && singleVehicle.indexOf(type) > -1 ? (
                                    <Box>
                                        <Label
                                            text={t("licensePlate")}
                                            required={true}
                                        ></Label>
                                        <AutoCompleteMultipleNew
                                            value={filterValue.vehSingle}
                                            disabled={
                                                isFetchingData ||
                                                isFetchingBase64
                                            }
                                            isMultiple={false}
                                            options={vehList}
                                            onSelectionChange={(val) => {
                                                setFilterValue({
                                                    ...filterValue,
                                                    vehSingle: val
                                                });
                                            }}
                                        />
                                    </Box>
                                ) : (
                                    <Box>
                                        <Label
                                            text={t("licensePlate")}
                                            required={true}
                                        ></Label>
                                        <AutoCompleteMultipleNew
                                            value={filterValue.veh}
                                            maxSelections={
                                                numberOfAvailableSelection
                                            }
                                            disabled={
                                                isFetchingData ||
                                                isFetchingBase64 ||
                                                (eventId == "oil" &&
                                                    (!filterValue.start ||
                                                        !filterValue.end))
                                            }
                                            isMultiple={true}
                                            options={vehList}
                                            onSelectionChange={(val: any) => {
                                                if (
                                                    eventId !== "oil" ||
                                                    (eventId == "oil" &&
                                                        val.length <=
                                                            numberOfAvailableSelection)
                                                )
                                                    handleVehChange(val);
                                            }}
                                            onClearAll={onClearVeh}
                                        />
                                        <Box
                                            sx={{ mt: 1, fontSize: "0.81rem" }}
                                        >
                                            {numberOfAvailableSelection ===
                                            10 ? (
                                                <span style={{ color: "red" }}>
                                                    {t(
                                                        "licensePlateMessageShortRange"
                                                    )}
                                                </span>
                                            ) : (
                                                <span style={{ color: "red" }}>
                                                    {t(
                                                        "licensePlateMessageLongRange"
                                                    )}
                                                </span>
                                            )}
                                        </Box>
                                    </Box>
                                )}
                            </Grid>
                        ) : (
                            <></>
                        )}
                        {filterInput.indexOf("event") > -1 ? (
                            <Grid xs={4} className="p-2">
                                <Label text={t("event-type")}></Label>
                                <AutoCompleteSingle
                                    disabled={
                                        isFetchingData || isFetchingBase64
                                    }
                                    key={keyCnt}
                                    option={eventList}
                                    value={filterValue.event}
                                    onChange={handleEventChange}
                                    defaultValue={defaultFleet}
                                />
                            </Grid>
                        ) : (
                            <></>
                        )}
                        {filterInput.indexOf("event-report") > -1 ? (
                            <Grid xs={4} className="p-2">
                                <Label text={t("event-type")}></Label>
                                <AutoCompleteSingle
                                    disabled={
                                        isFetchingData || isFetchingBase64
                                    }
                                    key={keyCnt}
                                    option={eventReportList}
                                    value={filterValue.evtGroupId}
                                    onChange={handleEventReportChange}
                                />
                            </Grid>
                        ) : (
                            <></>
                        )}
                        {filterInput.indexOf("date") > -1 ? (
                            <Grid
                                xs={4}
                                sx={{
                                    "& .MuiStack-root": {
                                        padding: 0,
                                        margin: 0
                                    }
                                }}
                            >
                                <Label
                                    text={t("starting-datetime")}
                                    required={true}
                                />
                                <LocalizationProvider
                                    dateAdapter={AdapterDayjs}
                                >
                                    <DemoContainer components={["DatePicker"]}>
                                        <DatePicker
                                            disabled={
                                                isFetchingData ||
                                                isFetchingBase64
                                            }
                                            disableFuture
                                            value={filterValue.start}
                                            slotProps={{
                                                textField: {
                                                    placeholder:
                                                        t("starting-datetime"),
                                                    error: errors.start
                                                }
                                            }}
                                            onChange={(newValue) => {
                                                handleStartChange(newValue);
                                                if (eventId == "oil")
                                                    handleClearLicensePlate();
                                            }}
                                            format="DD/MM/YYYY HH:mm:ss"
                                            className="w-full"
                                            sx={{
                                                "& .MuiInputBase-root": {
                                                    height: "46px",
                                                    overflow: "hidden",
                                                    borderRadius: "10px"
                                                },
                                                "& .MuiOutlinedInput-input": {
                                                    height: "46px"
                                                }
                                            }}
                                        />
                                    </DemoContainer>
                                </LocalizationProvider>
                            </Grid>
                        ) : (
                            <></>
                        )}
                        {filterInput.indexOf("date") > -1 ? (
                            <Grid
                                xs={4}
                                sx={{
                                    "& .MuiStack-root": {
                                        padding: 0,
                                        margin: 0
                                    }
                                }}
                            >
                                <Label
                                    text={t("ending-datetime")}
                                    required={true}
                                />
                                <LocalizationProvider
                                    dateAdapter={AdapterDayjs}
                                >
                                    <DemoContainer components={["DatePicker"]}>
                                        <DatePicker
                                            disabled={
                                                isFetchingData ||
                                                isFetchingBase64 ||
                                                !filterValue.start
                                            }
                                            minDate={filterValue.start}
                                            maxDate={maxDtRange}
                                            value={filterValue.end}
                                            slotProps={{
                                                textField: {
                                                    placeholder:
                                                        t("ending-datetime"),
                                                    error: errors.end
                                                }
                                            }}
                                            onChange={(newValue) => {
                                                handleEndChange(newValue);
                                                if (eventId == "oil")
                                                    handleClearLicensePlate();
                                            }}
                                            format="DD/MM/YYYY HH:mm:ss"
                                            className="w-full"
                                            sx={{
                                                "& .MuiInputBase-root": {
                                                    height: "46px",
                                                    overflow: "hidden",
                                                    borderRadius: "10px"
                                                },
                                                "& .MuiOutlinedInput-input": {
                                                    height: "46px"
                                                }
                                            }}
                                        />
                                    </DemoContainer>
                                </LocalizationProvider>
                            </Grid>
                        ) : (
                            <></>
                        )}
                        {filterInput.indexOf("oil-price") > -1 ? (
                            <Grid xs={4} className="p-2">
                                <div className="flex flex-col">
                                    <Label text={t("oil-price-per-liter")} />
                                    <TextField
                                        InputProps={{
                                            startAdornment: (
                                                <InputAdornment position="start">
                                                    ฿
                                                </InputAdornment>
                                            )
                                        }}
                                        onChange={handleSetPrice}
                                        value={filterValue.price}
                                        sx={{
                                            "& .MuiInputBase-root": {
                                                height: "46px",
                                                borderRadius: "10px"
                                            }
                                        }}
                                    />
                                </div>
                            </Grid>
                        ) : (
                            <></>
                        )}
                        {filterInput.indexOf("zoneEntryExit") > -1 ? (
                            <Grid xs={4} className="p-2">
                                <FormControl fullWidth>
                                    <Label text={t("zoneEntryExit")} />
                                    <Select
                                        name="zoneEntryExit"
                                        value={filterValue.zoneEntryExit}
                                        onChange={(e) => handlezoneEntryExit(e)}
                                        sx={{
                                            height: "46px",
                                            borderRadius: "11px",
                                            ".MuiOutlinedInput-root": {
                                                height: "46px",
                                                borderRadius: "11px"
                                            },
                                            ".MuiSelect-select": {
                                                height: "46px",
                                                display: "flex",
                                                alignItems: "center"
                                            }
                                        }}
                                    >
                                        <MenuItem value="ALL">
                                            {t("zone-all")}
                                        </MenuItem>
                                        <MenuItem value="IN">
                                            {t("zone-in")}
                                        </MenuItem>
                                        <MenuItem value="OUT">
                                            {t("zone-out")}
                                        </MenuItem>
                                        <MenuItem value="NOT">
                                            -
                                        </MenuItem>
                                    </Select>
                                </FormControl>
                            </Grid>
                        ) : (
                            <></>
                        )}
                        {filterInput.indexOf("parkingDuration") > -1 ? (
                            <Grid xs={4} className="p-2">
                                <FormControl fullWidth>
                                    <Label text={t("parkingDuration")} />
                                    <TextField
                                        name="parkingDuration"
                                        value={filterValue.parkingDuration}
                                        onChange={(e) =>
                                            handleparkingDuration(e)
                                        }
                                        placeholder={t("placeholder-key")}
                                        type="number"
                                        sx={{
                                            height: "46px",
                                            borderRadius: "11px",
                                            ".MuiOutlinedInput-root": {
                                                height: "46px",
                                                borderRadius: "11px"
                                            },
                                            ".MuiSelect-select": {
                                                height: "46px",
                                                display: "flex",
                                                alignItems: "center"
                                            }
                                        }}
                                    ></TextField>
                                </FormControl>
                            </Grid>
                        ) : (
                            <></>
                        )}
                        {filterInput.indexOf("overSpeedLimit") > -1 ? (
                            <Grid xs={4} className="p-2">
                                <FormControl fullWidth>
                                    <Label text={t("overspeedtime")} />
                                    <TextField
                                        name="overSpeedLimit"
                                        value={filterValue.overSpeedLimit}
                                        onChange={(e) =>
                                            handleoverSpeedLimit(e)
                                        }
                                        placeholder={t("placeholder-key")}
                                        type="number"
                                        sx={{
                                            height: "46px",
                                            borderRadius: "11px",
                                            ".MuiOutlinedInput-root": {
                                                height: "46px",
                                                borderRadius: "11px"
                                            },
                                            ".MuiSelect-select": {
                                                height: "46px",
                                                display: "flex",
                                                alignItems: "center"
                                            }
                                        }}
                                    ></TextField>
                                </FormControl>
                            </Grid>
                        ) : (
                            <></>
                        )}
                        {filterInput.indexOf("zoneEntryExitidle") > -1 ? (
                            <Grid xs={4} className="p-2">
                                <FormControl fullWidth>
                                    <Label text={t("zoneEntryExit")} />
                                    <Select
                                        name="zoneEntryExit"
                                        value={filterValue.zoneEntryExitidle}
                                        onChange={(e) => handlezoneEntryExitidle(e)}
                                        sx={{
                                            height: "46px",
                                            borderRadius: "11px",
                                            ".MuiOutlinedInput-root": {
                                                height: "46px",
                                                borderRadius: "11px"
                                            },
                                            ".MuiSelect-select": {
                                                height: "46px",
                                                display: "flex",
                                                alignItems: "center"
                                            }
                                        }}
                                    >
                                        <MenuItem value="ALL">
                                            {t("zone-all")}
                                        </MenuItem>
                                        <MenuItem value="IN">
                                            {t("zone-in")}
                                        </MenuItem>
                                        <MenuItem value="OUT">
                                            {t("zone-out")}
                                        </MenuItem>
                                        <MenuItem value="NOT">
                                            -
                                        </MenuItem>
                                    </Select>
                                </FormControl>
                            </Grid>
                        ) : (
                            <></>
                        )}
                        {filterInput.indexOf("idleTime") > -1 ? (
                            <Grid xs={4} className="p-2">
                                <FormControl fullWidth>
                                    <Label text={t("idleTime")} />
                                    <TextField
                                        name="idleTime"
                                        value={filterValue.idleTime}
                                        onChange={(e) => handleidleTime(e)}
                                        placeholder={t("placeholder-key")}
                                        type="number"
                                        sx={{
                                            height: "46px",
                                            borderRadius: "11px",
                                            ".MuiOutlinedInput-root": {
                                                height: "46px",
                                                borderRadius: "11px"
                                            },
                                            ".MuiSelect-select": {
                                                height: "46px",
                                                display: "flex",
                                                alignItems: "center"
                                            }
                                        }}
                                    ></TextField>
                                </FormControl>
                            </Grid>
                        ) : (
                            <></>
                        )}
                    </Grid>
                </CardContent>
            </Card>
        </>
    );
};
export default FilterReport;

