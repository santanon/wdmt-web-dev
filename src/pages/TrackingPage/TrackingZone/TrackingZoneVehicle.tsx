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

type TrackingZoneVehicleProps = {
    fleetId: string | number;
    onListSelected: (val: any) => void;
    onClose: () => void;
};

const TrackingZoneVehicle = ({
    fleetId,
    onListSelected,
    onClose
}: TrackingZoneVehicleProps) => {
    const { t } = useTranslation();
    const defaultFilter = {
        zone: "",
        vehicles: defaultVehicle
    };
    const [filter, setFilter] = useState(defaultFilter);
    const baseURL = import.meta.env.VITE_BASE_URL;

    const [vehicleList, setVehicleList] = useState<any[]>([]);
    const [zoneList, setZoneList] = useState<any[]>([]);
    const [rawZoneList, setRawZoneList] = useState<any[]>([]);
    const [submitting, setSubmitting] = useState<boolean>(false);
    const [detail, setDetail] = useState<any>();
    const [cntList, setCntList] = useState<number>(0);

    const onZoneChange = (val: any) => {
        setFilter((preVal: any) => ({ ...preVal, zone: val }));
        const obj = rawZoneList.find((o: any) => o?.zoneId === val?.id);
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
                }/api/v1/tracking/zone/${profileId}`,
                payload
            );
            console.log(res);
            const { status } = res;
            if (status == 200) {
                setFilter(defaultFilter);
                setCntList((preVal: any) => preVal + 1);
                AlertSuccess("สำเร็จ", "อัพเดตสำเร็จ");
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

    const getVehicleList = async (isMounted: boolean) => {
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
            console.error("Failed to fetch zone list:", error);
            if (isMounted) setVehicleList([]);
        }
    };

    useEffect(() => {
        let isMounted = true;

        const getZoneList = async () => {
            try {
                setFilter(defaultFilter);
                const profileId = getUserInfoKey("profileId");
                const fleet = fleetId === 0 ? "" : fleetId;
                const response = await axiosBaseInstance.get(
                    `${baseURL}/api/v1/tracking/zone/${profileId}?fleetId=${fleet}`
                );

                if (isMounted) {
                    if (response.status === 200) {
                        const result: any[] = [
                            ...response.data.result.map((o: any) => ({
                                text: o?.zoneDesc,
                                id: o?.zoneId
                            }))
                        ];
                        setZoneList(result);
                        setRawZoneList(response.data.result);
                    } else {
                        setZoneList([]);
                    }
                }
            } catch (error: any) {
                console.error("Failed to fetch zone list:", error);
                if (isMounted) setZoneList([]);
                if (error?.response?.status) {
                }
            }
        };

        getZoneList();

        return () => {
            isMounted = false;
        };
    }, [fleetId, cntList]);

    useEffect(() => {
        let isMounted = true;
        getVehicleList(isMounted);

        return () => {
            isMounted = false;
        };
    }, [fleetId, cntList]);

    return (
        <>
            <Box
                sx={{ height: "calc(100vh - 315px)" }}
                className="flex flex-col justify-between"
            >
                <Box>
                    <Box>
                        <FormLabel
                            id="demo-controlled-radio-buttons-group"
                            className="mt-2 mr-4"
                        >
                            เลือกโซน
                        </FormLabel>
                        <AutoCompleteSingle
                            value={filter.zone}
                            option={zoneList}
                            onChange={(_e: any) => {
                                onZoneChange(_e);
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
                    <Box className="w-full mt-2">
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
                                    !filter.zone &&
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

export default TrackingZoneVehicle;

