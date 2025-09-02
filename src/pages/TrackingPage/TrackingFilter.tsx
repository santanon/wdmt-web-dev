/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box, Button } from "@mui/material";
import Label from "components/components/label/Label";
import Dropdown from "components/components/dropdown/DropDown";
import AutoCompleteSingle from "components/components/auto-complete/AutoCompleteSingle";

import { useEffect, useMemo, useState } from "react";

import {
    defaultCustomer,
    defaultDisplay,
    defaultFleet,
    defaultStatus,
    defaultVehicle,
    displayLists
} from "./trackingConfig";

import { IFilterValue } from "./tracking";
import { uniqueArray } from "shared/util/format";
import { useTranslation } from "react-i18next";
import {
    lookupFleet,
    lookupVehicle,
    lookupVehicleStatus
} from "services/lookup/lookup_service";
import AutoCompleteMultipleNew from "components/components/auto-complete/AutoCompleteMultipleNew";
import { useGetPermissionQuery } from "store/setting_slice/settingApiSlice";

type TrackingFilterProps = {
    onChange?: (val: IFilterValue) => void;
    onDrawingPositionChange: (val: number) => void;
    onFleetListChange: (val: any) => void;
    detailList: any[];
    drawingIndex: number;
};

const TrackingFilter = ({
    onChange,
    onDrawingPositionChange,
    onFleetListChange,
    detailList,
    drawingIndex
}: TrackingFilterProps) => {
    const { t, i18n } = useTranslation();
    const [isUpdateVehicle, setIsUpdateVehicle] = useState(false);
    const [useDefaultFleet, setUseDefaultFleet] = useState(defaultFleet);

    const [filterValue, setFilterValue] = useState<IFilterValue>({
        display: defaultDisplay,
        fleet: useDefaultFleet,
        status: defaultStatus,
        vehicle: defaultVehicle,
        customer: defaultCustomer
    });

    // list variable
    const [fleetLists, setFleetLists] = useState<any[]>([]);
    const [statusLists, setStatusLists] = useState<any[]>([defaultStatus]);
    const [vehicleLists, setVehicleLists] = useState<any[]>([]);
    const [rawVehicleLists, setRawVehicleLists] = useState<any[]>([]);
    // const [rawCustomerList, setRawCustomerList] = useState<any[]>([]);
    const [drawingPosition, setDrawingPosition] = useState(-1);

    // DDL change
    const onDisplayChange = (val: any) =>
        setFilterValue((preVal) => ({
            ...preVal,
            display: val,
            vehicle: defaultVehicle,
            customer: defaultCustomer
        }));
    const onFleetChange = (val: any) => {
        setIsUpdateVehicle(true);
        setFilterValue((preVal) => ({
            ...preVal,
            fleet: val,
            vehicle: defaultVehicle,
            customer: defaultCustomer
        }));
    };
    const onStatusChange = (val: any) => {
        setIsUpdateVehicle(true);
        setFilterValue((preVal) => ({
            ...preVal,
            status: val,
            vehicle: defaultVehicle,
            customer: defaultCustomer
        }));
    };
    const onVehicleChange = (val: any) => {
        setIsUpdateVehicle(false);
        setFilterValue((preVal) => ({ ...preVal, vehicle: val }));
    };
    const onCustomerChange = (val: any) => {
        setIsUpdateVehicle(true);
        setFilterValue((preVal) => ({ ...preVal, customer: val }));
    };
    const onClearVehicle = () =>
        setFilterValue((preVal) => ({
            ...preVal,
            vehicle: defaultVehicle
        }));

    const onDrawingClicked = (e: any, val: number) => {
        e.preventDefault();
        if (drawingPosition === val) {
            setDrawingPosition(-1);
            onDrawingPositionChange(-1);
        } else {
            setDrawingPosition(val);
            onDrawingPositionChange(val);
        }
    };

    // get list of DDL

    // ***  get fleet list ***
    useEffect(() => {
        let isMounted = true;

        const getFleet = async () => {
            try {
                const fleetId =
                    filterValue.fleet.id === 0 ? "" : filterValue.fleet.id;
                const response = await lookupFleet(fleetId);

                if (isMounted && response.data?.success) {
                    const result: any[] = [
                        defaultFleet,
                        ...response.data.result
                    ];

                    if (result?.length > 1) {
                        setFilterValue((preVal: any) => ({
                            ...preVal,
                            fleet: result[1]
                        }));
                        setUseDefaultFleet(result[1]);
                    }

                    setFleetLists(result);
                    onFleetListChange(result ?? []);
                }
            } catch (error) {
                console.error("Failed to fetch fleet list:", error);
            }
        };

        getFleet();

        return () => {
            isMounted = false;
        };
    }, [i18n.language]);

    // ***  get status list ***
    useEffect(() => {
        let isMounted = true;
        const getStatusList = async () => {
            try {
                const response = await lookupVehicleStatus();
                if (isMounted && response.data?.success) {
                    setStatusLists(response.data.result ?? []);
                }
            } catch (error) {
                console.error("Failed to fetch status list:", error);
            }
        };

        getStatusList();

        return () => {
            isMounted = false;
        };
    }, [i18n.language]);

    // ***  get vehicle list ***
    useEffect(() => {
        let isMounted = true;

        const getVehicle = async (
            fleetId = "",
            status: string | number = ""
        ) => {
            try {
                const fleetValue = fleetId.toString() === "0" ? "" : fleetId;
                const response = await lookupVehicle(fleetValue, status);

                if (isMounted && response.status === 200) {
                    setVehicleLists(response.data.result ?? []);
                    setRawVehicleLists(response.data.result ?? []);
                }
            } catch (error) {
                console.error("Failed to fetch vehicle list:", error);
            }
        };

        getVehicle(filterValue.fleet.id, filterValue.status.id);

        return () => {
            isMounted = false;
        };
    }, [i18n.language]);

    const filteredCustomerList = useMemo(() => {
        const options: { [id: string]: string } = {};

        let vehList: any[];

        if (filterValue.fleet?.id === 0) {
            vehList = rawVehicleLists;
        } else {
            vehList = vehicleLists;
        }

        for (const veh of vehList) {
            if (!veh?.option_id) continue;
            options[veh.option_id] = veh.option_text;
        }
        return [
            defaultCustomer,
            ...Object.entries(options).map(([k, v]) => ({ text: v, id: +k }))
        ];
    }, [filterValue.fleet?.id, rawVehicleLists, vehicleLists]);

    // detect filter change

    useEffect(() => {
        let isMounted = true;

        if (isMounted && filterValue) {
            onChange!(filterValue);
        }
        return () => {
            isMounted = false;
        };
    }, [filterValue, i18n.language]);

    useEffect(() => {
        let isMounted = true;

        if (isMounted && isUpdateVehicle) {
            if (!detailList?.length && rawVehicleLists?.length) {
                setVehicleLists([]);
            } else if (detailList?.length) {
                let allCar = [];
                if (filterValue.customer?.id > 0) {
                    allCar = detailList
                        ?.filter(
                            (o: any) =>
                                o?.customerId === filterValue.customer?.id
                        )
                        ?.map(({ vehId }: any) => vehId);
                } else {
                    allCar = detailList?.map(({ vehId, customerId }: any) => ({
                        vehId,
                        customerId
                    }));
                }

                const uniqueCar = uniqueArray(
                    allCar.map((obj) => obj?.vehId || obj)
                );

                let newVehicleList: any[] = [];
                if (uniqueCar?.length) {
                    newVehicleList =
                        uniqueCar?.map((o: any) => {
                            const obj = rawVehicleLists.find(
                                (e: any) => e?.id === o
                            );
                            return obj;
                        }) ?? [];
                }

                setVehicleLists(newVehicleList);
            }
        }
        return () => {
            isMounted = false;
        };
    }, [detailList, i18n.language]);

    useEffect(() => {
        if (drawingIndex !== drawingPosition) {
            setDrawingPosition(drawingIndex);
        }
    }, [drawingIndex]);

    const permission = useGetPermissionQuery();

    return (
        <>
            <Box
                sx={{
                    display: "flex",
                    flexDirection: "row",
                    minHeight: "90px",
                    width: "calc(100vw - 150px)",
                    overflowX: "auto",
                    whiteSpace: "onwrap",
                    paddingRight: "10px"
                }}
            >
                <Box
                    sx={{
                        display: "flex",
                        gap: 1
                    }}
                >
                    <Box sx={{ minWidth: 200 }}>
                        <Label text={t("tracking-display")}></Label>
                        <Dropdown
                            options={displayLists.filter(
                                (d) =>
                                    permission.data?.mapPermission[
                                        d.permission_id
                                    ]
                            )}
                            value={filterValue.display}
                            change={onDisplayChange}
                        ></Dropdown>
                    </Box>

                    <Box sx={{ minWidth: 500 }}>
                        <Label text={t("fleet")}></Label>
                        <AutoCompleteSingle
                            option={fleetLists}
                            value={filterValue.fleet}
                            onChange={onFleetChange}
                            defaultValue={useDefaultFleet}
                        />
                    </Box>

                    <Box sx={{ minWidth: 300 }}>
                        <Label text={t("status")}></Label>
                        <AutoCompleteSingle
                            option={statusLists}
                            value={filterValue.status}
                            onChange={onStatusChange}
                            defaultValue={defaultStatus}
                        />
                    </Box>

                    <Box sx={{ minWidth: 250 }}>
                        <Label text={t("licensePlate")}></Label>
                        <AutoCompleteMultipleNew
                            options={vehicleLists}
                            value={filterValue.vehicle}
                            isMultiple={true}
                            isShowId={true}
                            customShowId={"option_text2"}
                            onSelectionChange={(newValue) => {
                                onVehicleChange(newValue);
                            }}
                            onClearAll={onClearVehicle}
                        />
                    </Box>

                    <Box sx={{ minWidth: 200 }}>
                        <Label text={t("customer")}></Label>
                        <AutoCompleteSingle
                            option={filteredCustomerList}
                            value={filterValue.customer}
                            onChange={onCustomerChange}
                            defaultValue={defaultCustomer}
                        />
                    </Box>
                </Box>

                <Box>
                    {filterValue.display === "2" &&
                    filterValue.fleet.id !== 0 ? (
                        <>
                            <div className="mt-4 w-2/6 flex flex-row ml-4 mb-4">
                                <Button
                                    className="mr-4 min-w-max p-4"
                                    variant={
                                        drawingPosition === 0
                                            ? "contained"
                                            : "outlined"
                                    }
                                    onClick={(e) => onDrawingClicked(e, 0)}
                                >
                                    {t("zone")}
                                </Button>
                                <Button
                                    className="mr-4 min-w-max p-4"
                                    variant={
                                        drawingPosition === 1
                                            ? "contained"
                                            : "outlined"
                                    }
                                    onClick={(e) => onDrawingClicked(e, 1)}
                                >
                                    {t("route")}
                                </Button>
                                <Button
                                    className="mr-4 min-w-max p-4"
                                    variant={
                                        drawingPosition === 2
                                            ? "contained"
                                            : "outlined"
                                    }
                                    onClick={(e) => onDrawingClicked(e, 2)}
                                >
                                    {t("place")}
                                </Button>
                            </div>
                        </>
                    ) : null}
                </Box>
            </Box>
        </>
    );
};

export default TrackingFilter;

