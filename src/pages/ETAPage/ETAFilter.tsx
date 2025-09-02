/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Card, CardContent, Button, SxProps, TextField } from "@mui/material";
import Label from "components/components/label/Label";
import Grid from "@mui/material/Unstable_Grid2"; // Grid version 2
import LoadingButton from "@mui/lab/LoadingButton";
import { Replay, Save, SearchOutlined } from "@mui/icons-material";
import { t } from "i18next";
import FleetDDL from "components/components/main-ddl/fleet";
import CloseIcon from "@mui/icons-material/Close";
import { useAppDispatch } from "store/store";
import { hideRightMenu, setFilterPayload } from "store/slices/menuSlice";
import { useEffect, useState } from "react";
import { axiosBaseInstance } from "shared/services/axiosService";
import { getLang, getUserInfoKey } from "shared/util/localstorageUtil";
import VehicleDDL from "components/components/main-ddl/vehicle";
import { defaultFleet } from "pages/TrackingPage/trackingConfig";
import { uniqueArray } from "shared/util/format";
import { AlertWarning } from "shared/services/alertService";
import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import dayjs from "dayjs";
import AutoCompleteSingle from "components/components/auto-complete/AutoCompleteSingle";

type Props = {
    isFetchingData: boolean;
    isShowCancel?: boolean;
    filterWidth: number;
    sx?: SxProps;
};

interface IETAFilter {
    start?: any | null;
    end?: any | null;
    typeObj?: any | null;
    type?: string | null;
    planObj?: any | null;
    planId?: string | number | null;
    customerObj?: any | null;
    customerId?: string | number | null;
    fleetObj?: any | null;
    fleetId?: string | number | null;
    vehObj?: any | null;
    vehId?: number | null;
    desc?: string | number | null;
}

const ETAFilter = ({
    isFetchingData = false,
    isShowCancel = false,
    filterWidth = 6
}: Props) => {
    const initFilter: IETAFilter = {
        start: null,
        end: null,
        type: null,
        planId: null,
        customerId: 0,
        customerObj: { id: 0, text: t("all") },
        fleetId: null,
        fleetObj: defaultFleet,
        vehId: null,
        desc: ""
    };

    const dispatch = useAppDispatch();

    const [filter, setFilter] = useState<IETAFilter>(initFilter);
    const [cntVehDDL, setCntVehDDL] = useState(0);

    // const [planType, setPlanType] = useState<any[]>([]);
    // const [plan, setPlan] = useState<any[]>([]);
    const [customerList, setCustomerList] = useState<any[]>([]);
    const [rawCustomerList, setRawCustomerList] = useState<any[]>([]);
    const [vehList, setVehList] = useState<any[]>([]);

    const getCustomerList = async () => {
        const profileId = getUserInfoKey("profileId");
        const res = await axiosBaseInstance.get(
            `${
                import.meta.env.VITE_BASE_URL
            }/api/v1/lookup/customer/${profileId}?lan=${getLang()}`
        );
        const { status, data } = res;

        if (status === 200) {
            let list =
                data?.result.map((o: any) => ({
                    ...o,
                    label: o.text,
                    value: o.id
                })) ?? [];
            list = [{ id: 0, text: t("all") }, ...list];

            setCustomerList(list);
            setRawCustomerList(list);
            setFilter((preVal) => ({
                ...preVal,
                customerObj: { id: 0, text: t("all") },
                customerId: 0
            }));
        } else {
            setCustomerList([]);
            setRawCustomerList([]);
        }
    };

    const handleStartChange = (newValue: any) => {
        setFilter({ ...filter, start: newValue });
    };
    const handleEndChange = (newValue: any) => {
        setFilter((prev) => ({
            ...prev,
            end: newValue
                ? prev.end
                    ? dayjs(newValue)
                    : dayjs(newValue.format("YYYY-MM-DDT23:59:59"))
                : null
        }));
    };

    const searchClicked = () => {
        if (filter !== null) {
            console.log("filter ", filter);
            const startDate = filter?.start;
            const endDate = filter?.end;

            if (startDate && endDate && startDate?.isAfter(endDate)) {
                AlertWarning(
                    "แจ้งเตือน",
                    "วันที่เริ่มแผนงานต้องมากกว่าวันที่สิ้นสุด"
                );
                return;
            }
            dispatch(setFilterPayload(filter));
            dispatch(hideRightMenu());
        } else {
            AlertWarning("ไม่พบเงื่อนไข", "กรุณาระบุเงื่อนไขอย่างน้อย 1 อย่าง");
        }
    };

    // const clearClick = () => {
    //     setFilter(initFilter);

    //     setFilter((prev) => ({
    //         ...prev,
    //         customerObj: { id: 0, text: t("all") }
    //     }));
    // };

    // Ensure in your clear function you set the value to null
    const clearClick = () => {
        setFilter({
            ...initFilter,
            customerObj: { id: 0, text: t("all") },
            customerId: 0
        });
    };

    const handleVehicleListChange = (e: any[]) => {
        console.log("e ", e);
        const list = e?.map((o: any) => o?.option_id);
        const uniqueCustomer = uniqueArray(list);
        const newCustomerList = rawCustomerList?.filter(
            (o: any) => uniqueCustomer.indexOf(o?.id) > -1
        );
        setCustomerList(newCustomerList);
    };

    useEffect(() => {
        handleVehicleListChange(vehList);
    }, [vehList]);

    useEffect(() => {
        // getPlanType();
        // getPlan();
        getCustomerList();
    }, []);

    const gridClassName = filterWidth === 12 ? "px-2 py-2" : "px-2 py-2";

    return (
        <>
            <Card sx={{ borderRadius: "1rem" }}>
                <CardContent
                    className={
                        filterWidth === 12
                            ? "flex flex-col justify-between"
                            : ""
                    }
                    style={{
                        height: filterWidth === 12 ? "calc(100vh - 64px)" : ""
                    }}
                >
                    <Grid container spacing={2} className=" px-4">
                        <Grid xs={filterWidth} className={gridClassName}>
                            <Label
                                text={t("วันที่เริ่มแผนงาน")}
                                sx={{ paddingBottom: 0, marginBottom: -1 }}
                            ></Label>
                            <LocalizationProvider dateAdapter={AdapterDayjs}>
                                <DemoContainer components={["DatePicker"]}>
                                    <DatePicker
                                        label={""}
                                        value={filter.start}
                                        slotProps={{
                                            textField: {
                                                inputProps: {
                                                    placeholder:
                                                        "วันที่เริ่มแผนงาน"
                                                }
                                            }
                                        }}
                                        onChange={(newValue) => {
                                            handleStartChange(newValue);
                                        }}
                                        format="DD/MM/YYYY HH:mm"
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
                        <Grid xs={filterWidth} className={gridClassName}>
                            <Label
                                text={t("จนถึง")}
                                sx={{ paddingBottom: 0, marginBottom: -1 }}
                            ></Label>

                            <LocalizationProvider dateAdapter={AdapterDayjs}>
                                <DemoContainer components={["DatePicker"]}>
                                    <DatePicker
                                        label={""}
                                        value={filter.end}
                                        minDate={filter?.start}
                                        slotProps={{
                                            textField: {
                                                inputProps: {
                                                    placeholder: "จนถึง"
                                                }
                                            }
                                        }}
                                        onChange={(newValue) => {
                                            handleEndChange(newValue);
                                        }}
                                        format="DD/MM/YYYY HH:mm"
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

                        <Grid xs={filterWidth} className={gridClassName}>
                            <Label text={"แผนการเดินทาง"}></Label>

                            <TextField
                                margin="none"
                                fullWidth
                                autoFocus
                                value={filter?.desc}
                                onChange={(event) =>
                                    setFilter((prev) => ({
                                        ...prev,
                                        desc: event.target.value
                                    }))
                                }
                                InputProps={{
                                    style: {
                                        borderRadius: "8px" // Apply borderRadius directly
                                    },
                                    inputProps: {
                                        style: {
                                            borderRadius: "14px",
                                            paddingTop: "11.5px",
                                            paddingBottom: "11.5px"
                                        }
                                    }
                                }}
                            />
                        </Grid>

                        <Grid xs={filterWidth} className={gridClassName}>
                            <FleetDDL
                                defaultValue={defaultFleet}
                                value={filter?.fleetObj}
                                minWidth={"fit-content"}
                                onChange={(val) => {
                                    setFilter((prev) => ({
                                        ...prev,
                                        fleetObj: val,
                                        fleetId: val?.id
                                    }));
                                    setCntVehDDL((preVal) => preVal + 1);
                                }}
                                onListChange={() => {}}
                            />
                        </Grid>

                        <Grid xs={filterWidth} className={gridClassName}>
                            <VehicleDDL
                                cntFilter={cntVehDDL}
                                fleet={filter?.fleetObj?.id}
                                customer={filter?.customerObj?.id}
                                value={filter?.vehObj}
                                onChange={(newValue) => {
                                    console.log("newValue ", newValue);
                                    setFilter((prev) => ({
                                        ...prev,
                                        vehId: newValue?.id,
                                        vehObj: newValue
                                    }));
                                    handleVehicleListChange(newValue);
                                }}
                                onListChange={(e) => {
                                    console.log("onListChange ");
                                    setVehList(e);
                                }}
                                onClearValues={() =>
                                    setFilter((prev: any) => ({
                                        ...prev,
                                        vehId: [],
                                        vehObj: []
                                    }))
                                }
                            />
                        </Grid>

                        <Grid xs={filterWidth} className={gridClassName}>
                            <Label text={"ลูกค้า"}></Label>
                            <AutoCompleteSingle
                                option={customerList}
                                value={filter?.customerObj}
                                onChange={function (val): void {
                                    setFilter((prev) => ({
                                        ...prev,
                                        customerId: val?.value,
                                        customerObj: val
                                    }));
                                    setCntVehDDL((preVal) => preVal + 1);
                                }}
                                onClear={() => {}}
                            />
                        </Grid>
                    </Grid>
                    <Grid xs={12} sx={{}} className="mt-4">
                        <Grid xs={12} className="flex justify-center">
                            <Button
                                variant="outlined"
                                sx={{ width: "90%" }}
                                startIcon={<Replay />}
                                onClick={clearClick}
                            >
                                ล้างข้อมูลการค้นหา
                            </Button>
                        </Grid>
                        <Grid xs={12} className="flex justify-end">
                            {filterWidth === 12 ? (
                                <Button
                                    sx={{
                                        minWidth:
                                            filterWidth === 12
                                                ? isShowCancel
                                                    ? "45%"
                                                    : "100%"
                                                : "fitcontent",
                                        marginTop:
                                            filterWidth === 12 ? "20px" : 0
                                    }}
                                    variant="outlined"
                                    className="w-fit mr-2"
                                    startIcon={<CloseIcon />}
                                    onClick={() => dispatch(hideRightMenu())}
                                >
                                    {t("cancel")}
                                </Button>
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
                                    onClick={searchClicked}
                                    sx={{
                                        minWidth:
                                            filterWidth === 12
                                                ? isShowCancel
                                                    ? "45%"
                                                    : "100%"
                                                : "fitcontent",
                                        marginTop:
                                            filterWidth === 12 ? "20px" : 0
                                    }}
                                    variant="contained"
                                    className="w-fit mr-2"
                                    startIcon={<SearchOutlined />}
                                >
                                    {t("search")}
                                </Button>
                            )}
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>
        </>
    );
};

export default ETAFilter;

