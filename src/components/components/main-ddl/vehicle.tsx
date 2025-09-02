/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { lookupVehicle } from "services/lookup/lookup_service";
import { getAllVehicleList } from "services/tracking/tracking-service";
import axios from "axios";
// import { AlertWarning } from "shared/services/alertService";
import Skeleton from "@mui/material/Skeleton";
import { Box } from "@mui/material";
import Label from "../label/Label";
import AutoCompleteMultipleNew from "../auto-complete/AutoCompleteMultipleNew";

type VehicleDDLProps = {
    defaultValue?: any | undefined | null;
    value?: any | undefined | null;
    fleet?: any;
    customer?: any;
    status?: any;
    minWidth?: number | string;
    disabled?: boolean;
    required?: boolean;
    showLabel?: boolean;
    onChange: (val: any) => void;
    onClearValues: () => void;
    onListChange: (val: any[]) => void;
    detailList?: any;
    cntFilter: number;
};

const VehicleDDL = ({
    value,
    fleet,
    customer,
    status,
    disabled = false,
    required = false,
    cntFilter,
    onChange,
    onClearValues,
    onListChange
}: VehicleDDLProps) => {
    const { t, i18n } = useTranslation();
    const [vehicleLists, setVehicleLists] = useState<any[]>([]);
    const [rawVehicleLists, setRawVehicleLists] = useState<any[]>([]);

    const [callingAPI, setCallingAPI] = useState(false);

    const loadVehicle = async (param?: {
        fleet?: string | number;
        vehId?: any;
        status?: any;
        customer?: any;
        cancelTokenSrc?: any;
    }) => {
        try {
            setCallingAPI(true);
            let rawVeh: any[] = [];
            const res: any = await getAllVehicleList(
                param?.fleet === 0 ? "" : param?.fleet,
                param?.vehId,
                param?.status,
                param?.customer === 0 ? "" : param?.customer,
                param?.cancelTokenSrc?.token
            );

            const { list, status } = res;
            if (status === 200) {
                const fleetValue =
                    param?.fleet?.toString() === "0" ? "" : param?.fleet || "";
                const response = await lookupVehicle(fleetValue, status);
                if (response.status === 200) {
                    const data = response.data.result ?? [];
                    setRawVehicleLists(data);
                    rawVeh = data;
                }
                const veh = list
                    ?.flatMap((o: any) => o?.details)
                    ?.map((o: any) => o?.vehId);
                const uniqueVehIds = [...new Set(veh)];

                const displayVeh = (
                    rawVeh?.length ? rawVeh : rawVehicleLists
                )?.filter((o: any) => uniqueVehIds?.indexOf(o?.id) > -1);

                setTimeout(() => {
                    setVehicleLists(displayVeh);
                    onListChange(displayVeh);
                }, 50);
            } else {
                setVehicleLists([]);
                onListChange([]);
            }
            setCallingAPI(false);
        } catch (e) {
            onListChange([]);
            setVehicleLists([]);
            setCallingAPI(false);
        }
    };

    useEffect(() => {
        const cancelTokenSrc = axios.CancelToken.source();
        const handler = setTimeout(() => {
            loadVehicle({ fleet, customer, status, cancelTokenSrc });
        }, 400); // Delay 400 milliseconds

        return () => {
            clearTimeout(handler); // Clear the timeout if parameters change
            cancelTokenSrc.cancel(); // Cancel the previous request if parameters change
        };
    }, [cntFilter, i18n.language]);

    return (
        <>
            {!callingAPI ? (
                // <AutoCompleteMulti
                //     disabled={disabled}
                //     label={t("licensePlate")}
                //     required={required}
                //     multiple={true}
                //     error={required ? !value : false}
                //     showLabel={showLabel}
                //     options={vehicleLists ?? []}
                //     value={value}
                //     onChange={(_event: any, newValue) => {
                //         _event.preventDefault();
                //         onChange(newValue);
                //     }}
                //     onClearValues={onClearValues}
                // />
                <>
                    <Label text={t("licensePlate")}></Label>
                    <AutoCompleteMultipleNew
                        options={vehicleLists}
                        disabled={disabled}
                        value={value}
                        isMultiple={true}
                        onSelectionChange={(newValue) => {
                            onChange(newValue);
                        }}
                        onClearAll={onClearValues}
                    />
                </>
            ) : (
                <Box sx={{ minWidth: 200 }}>
                    <Label text={t("licensePlate")} required={required}></Label>
                    <Skeleton
                        animation={"wave"}
                        variant="rounded"
                        sx={{ minWidth: "100%" }}
                        height={40}
                    />
                </Box>
            )}
        </>
    );
};

export default VehicleDDL;

