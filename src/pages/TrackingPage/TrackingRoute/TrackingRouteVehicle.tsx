/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box, Button, CircularProgress, FormLabel } from "@mui/material";
import AutoCompleteMulti from "components/components/auto-complete/AutoCompleteMulti";
import AutoCompleteSingle from "components/components/auto-complete/AutoCompleteSingle";
import { useEffect, useState } from "react";
import { getUserInfoKey } from "shared/util/localstorageUtil";
import { defaultVehicle } from "../trackingConfig";
import {
    AlertError,
    AlertInfo,
    AlertSuccess
} from "shared/services/alertService";
import { useTranslation } from "react-i18next";
import { axiosBaseInstance } from "shared/services/axiosService";

type TrackingRouteVehicleProps = {
    fleetId: string | number;
    onListSelected: (val: any) => void;
    onClose: () => void;
};

const TrackingRouteVehicle = ({
    fleetId,
    onListSelected,
    onClose
}: TrackingRouteVehicleProps) => {
    const { t } = useTranslation();
    const defaultFilter = {
        route: "",
        vehicles: defaultVehicle
    };
    const [filter, setFilter] = useState(defaultFilter);
    const baseURL = import.meta.env.VITE_BASE_URL;

    const [vehicleList, setVehicleList] = useState<any[]>([]);
    const [routeList, setrouteList] = useState<any[]>([]);
    const [rawRouteList, setRawRouteList] = useState<any[]>([]);
    const [submitting, setSubmitting] = useState<boolean>(false);
    const [detail, setDetail] = useState<any>();

    const [cntRefreshRoute, setCntRefreshRoute] = useState(0);

    const onRouteChange = (val: any) => {
        setFilter((preVal: any) => ({ ...preVal, route: val }));
        const obj = rawRouteList.find((o: any) => o?.routeId === val?.id);
        if (obj) {
            setDetail(obj);

            const newVehVal = vehicleList.filter(
                (o: any) => obj?.vehList?.indexOf(o?.id) > -1
            );
            onVehiclesChange(newVehVal);
            onListSelected(obj);
        }
    };
    const onVehiclesChange = (val: any) => {
        setFilter((preVal: any) => ({ ...preVal, vehicles: val }));
    };

    const onSubmit = async () => {
        setSubmitting(true);

        const payload = {
            ...detail,
            vehList: filter.vehicles.map((o: any) => o?.id)
        };
        try {
            const profileId = getUserInfoKey("profileId");
            const res = await axiosBaseInstance.post(
                `${
                    import.meta.env.VITE_BASE_URL
                }/api/v1/tracking/route/${profileId}`,
                payload
            );
            const { status } = res;
            if (status == 200) {
                setFilter(defaultFilter);
                AlertSuccess("สำเร็จ", "อัพเดตสำเร็จ");
                setCntRefreshRoute((preVal) => preVal + 1);
            } else {
                AlertInfo("เกิดข้อผิดพลาด", "อัพเดตไม่สำเร็จ");
            }
            setSubmitting(false);
        } catch (error: any) {
            AlertError(
                "เกิดข้อผิดพลาด",
                error?.response?.data?.message ?? error.toString()
            );
            setSubmitting(false);
        }
    };

    useEffect(() => {
        let isMounted = true;

        const getRouteList = async () => {
            try {
                setFilter(defaultFilter);
                const profileId = getUserInfoKey("profileId");
                const fleet = fleetId === 0 ? "" : fleetId;
                const response = await axiosBaseInstance.get(
                    `${baseURL}/api/v1/tracking/route/${profileId}?fleetId=${fleet}`
                );

                if (isMounted) {
                    if (response.status === 200) {
                        const result: any[] = [
                            ...response.data.result.map((o: any) => ({
                                text: o?.routeDesc,
                                id: o?.routeId
                            }))
                        ];
                        setrouteList(result);
                        setRawRouteList(response.data.result);
                    } else {
                        setrouteList([]);
                    }
                }
            } catch (error: any) {
                console.error("Failed to fetch route list:", error);
                if (isMounted) setrouteList([]);
                if (error?.response?.status) {
                    console.log(error?.response);
                }
            }
        };

        getRouteList();

        return () => {
            isMounted = false;
        };
    }, [fleetId, cntRefreshRoute]);

    useEffect(() => {
        let isMounted = true;

        const getVehicleList = async () => {
            try {
                const profileId = getUserInfoKey("profileId");
                const fleet = fleetId === 0 ? "" : fleetId;
                const response = await axiosBaseInstance.get(
                    `${baseURL}/api/v1/lookup/vehicle/${profileId}?fleetId=${fleet}`
                );
                if (isMounted) {
                    if (response.status === 200) {
                        const result: any[] = [...response.data.result];
                        setVehicleList(result);
                    } else {
                        setVehicleList([]);
                    }
                }
            } catch (error: any) {
                console.error("Failed to fetch route list:", error);
                if (isMounted) setVehicleList([]);
            }
        };

        getVehicleList();

        return () => {
            isMounted = false;
        };
    }, [fleetId, cntRefreshRoute]);

    return (
        <>
            <Box
                sx={{ height: "calc(100vh * 0.7)" }}
                className="flex flex-col justify-between"
            >
                <Box>
                    <Box>
                        <FormLabel
                            id="demo-controlled-radio-buttons-group"
                            className="mt-2 mr-4"
                        >
                            เลือกเส้นทาง
                        </FormLabel>
                        <AutoCompleteSingle
                            value={filter.route}
                            option={routeList}
                            onChange={(_e: any) => {
                                onRouteChange(_e);
                            }}
                        />
                    </Box>
                    <Box className="mt-4">
                        <AutoCompleteMulti
                            label="เลือกรถ"
                            value={filter.vehicles}
                            options={vehicleList}
                            onChange={(_event: any, newValue: any) => {
                                _event.preventDefault();
                                onVehiclesChange(newValue);
                            }}
                            onClearValues={function (): void {
                                throw new Error("Function not implemented.");
                            }}
                        />
                    </Box>
                </Box>
                <Box>
                    <Box className="w-full">
                        <Button
                            className="w-full"
                            variant="outlined"
                            onClick={(_e: any) => {
                                _e.preventDefault();
                                onClose();
                            }}
                        >
                            {t("cancel")}
                        </Button>
                    </Box>
                    <Box className="w-full mt-2 mb-6">
                        {submitting ? (
                            <Button
                                className="w-full"
                                variant="contained"
                                disabled={true}
                                startIcon={
                                    <CircularProgress
                                        size={20}
                                        color="inherit"
                                    />
                                }
                            >
                                Loading...
                            </Button>
                        ) : (
                            <Button
                                disabled={
                                    !filter.route &&
                                    filter.vehicles?.length === 0
                                }
                                className="w-full"
                                variant="contained"
                                onClick={(_e: any) => {
                                    _e.preventDefault();
                                    onSubmit();
                                }}
                            >
                                {t("save")}
                            </Button>
                        )}
                    </Box>
                </Box>
            </Box>
        </>
    );
};

export default TrackingRouteVehicle;

