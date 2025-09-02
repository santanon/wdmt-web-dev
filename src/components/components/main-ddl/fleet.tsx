/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import AutoCompleteSingle from "../auto-complete/AutoCompleteSingle";
import Box from "@mui/material/Box";
import { lookupFleet } from "services/lookup/lookup_service";
import Label from "../label/Label";
import { useTranslation } from "react-i18next";
import { defaultFleet } from "pages/TrackingPage/trackingConfig";

type FleetDDLProps = {
    defaultValue?: string | number | boolean | undefined | null;
    value?: string | number | boolean | undefined | null;
    fleet?: any;
    minWidth?: number | string;
    showLabel?: boolean;
    disabled?: boolean;
    required?: boolean;
    addAllFleet?: boolean;
    noCount?: boolean;
    onChange: (val: any) => void;
    onClear?: () => void;
    onListChange: (val: any[]) => void;
};

const FleetDDL = ({
    fleet,
    defaultValue,
    value,
    minWidth = 500,
    required = false,
    showLabel = true,
    disabled = false,
    addAllFleet = true,
    noCount = false,
    onChange,
    onClear,
    onListChange
}: FleetDDLProps) => {
    const { t, i18n } = useTranslation();
    const [fleetLists, setFleetLists] = useState<any[]>([]);

    useEffect(() => {
        let isMounted = true;

        const getFleet = async () => {
            try {
                const fleetId = fleet ?? "";
                const response = await lookupFleet(fleetId, { noCount });

                if (isMounted && response.data?.success) {
                    const result: any[] = addAllFleet
                        ? [defaultFleet, ...response.data.result]
                        : [...response.data.result];
                    if (result?.length > 1) {
                        onChange(defaultValue);
                    }

                    setFleetLists(result);
                    onListChange(result);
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

    return (
        <Box sx={{ minWidth: minWidth }}>
            {showLabel ? (
                <Label text={t("fleet")} required={required}></Label>
            ) : null}
            <AutoCompleteSingle
                disabled={disabled}
                error={required ? !value : false}
                placeholder={t("fleet")}
                option={fleetLists}
                value={value}
                onChange={(val) => onChange(val)}
                onClear={onClear}
                defaultValue={defaultValue}
            />
        </Box>
    );
};

export default FleetDDL;


