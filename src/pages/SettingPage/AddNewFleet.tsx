import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Input from "components/setting_component/Input/Input";
import InputFrame from "components/setting_component/Input/InputFrame";
import Divider from "components/setting_component/Table/Divider";
import {
    addOEditFleetState,
    setFleetName
} from "store/setting_slice/addOEdit/addOEditFleetSlice";
import Selector from "components/setting_component/Input/Selector";
import Button from "components/setting_component/Button/Button";
import ButtonRightFrame from "components/setting_component/Button/ฺButtonRightFrame";
import { FleetSelector, SendFleet } from "interfaces/setting_type/fleetType";
import getFleetSelector from "services/setting_services/getFleetSelector";
import { v4 as uuidv4 } from "uuid";
import { setFleetNew } from "store/setting_slice/addNewOAddExistSlice";
import { setDisplayFleetInteract } from "store/setting_slice/displaySlice";
import { ErrorPopUpType } from "interfaces/setting_type/componentType";
import {
    errorPopUpState,
    setErrorPopUpState
} from "store/setting_slice/errorPopUpSlice";
import Frame from "components/setting_component/Layout/Frame";
import { t } from "i18next";
import { AlertError } from "shared/services/alertService";
import { useGetPermissionQuery } from "store/setting_slice/settingApiSlice";

interface Props {
    scrollToElem?: React.RefObject<HTMLDivElement>;
}
export default function AddNewFleet({ scrollToElem }: Props) {
    const [fleetSelector, setFleetSelector] = useState<FleetSelector>();
    // Router
    const location = useLocation();
    const segments = location.pathname.split("/").splice(2);
    const menu = segments[0];
    const addNew1OId = segments[1];
    const addNew2OEdit = segments[2];
    // const addNew2 = segments[3];

    // Redux
    const dispatch = useDispatch();
    const addOEditFleet: SendFleet = useSelector(addOEditFleetState);
    const errorPopUp: ErrorPopUpType = useSelector(errorPopUpState);
    const navigate = useNavigate();
    const permission = useGetPermissionQuery();

    // useEffect
    useEffect(() => {
        getFleetSelector(setFleetSelector);
    }, []);

    const handleClickSave = async () => {
        const fleetData = addOEditFleet.fleet;
        const fleetId: string = uuidv4();

        if (!addOEditFleet.fleet.fleet_name) {
            dispatch(
                setErrorPopUpState({
                    active: await AlertError(
                        t("error-occur"),
                        t("please-fill-in-all-required-data-before-submitting")
                    ),
                    message: ""
                })
            );
        } else {
            dispatch(setFleetNew({ ...fleetData, fleet_id: fleetId }));
            dispatch(
                setDisplayFleetInteract({
                    fleet_id: fleetId,
                    fleet_name: fleetData.fleet_name,
                    parent_fleet_id: null,
                    RowNum: null,
                    vehicle_count: 0,
                    children: [],
                    total_vehicle_count: 0
                })
            );
            navigate("..", { relative: "path" });
        }
    };
    return (
        <Frame
            breadCrumbs={menu !== "fleet"}
            pb={menu !== "fleet" ? "long" : null}
        >
            {/* ฟลีต */}
            <Divider title={t("fleet-detail")} scrollToElem={scrollToElem} />
            <InputFrame>
                <Input
                    label={t("fleetName") + "*"}
                    placeholder={t("fleetName")}
                    type="regular"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        (menu == "fleet" &&
                            !permission.data!.mapPermission.button419)
                    }
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        dispatch(setFleetName(e.currentTarget.value));
                    }}
                    required={
                        errorPopUp.active && !addOEditFleet.fleet.fleet_name
                    }
                    defaultValue={addOEditFleet.fleet.fleet_name}
                />
                <Selector
                    label={t("headFleet")}
                    type="selector"
                    fleetSelector={{
                        status: 1,
                        message: "eiei",
                        response: {
                            fleets: fleetSelector
                                ? fleetSelector?.response.fleets.filter(
                                      (d) => d.fleet_id !== Number(addNew1OId)
                                  )
                                : []
                        }
                    }}
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        (menu == "fleet" &&
                            !permission.data!.mapPermission.button419)
                    }
                    defaultValue={addOEditFleet.fleet.parent_fleet_name}
                />
            </InputFrame>
            {menu !== "fleet" ? (
                <ButtonRightFrame fixed>
                    <Button name="บันทึก" onClick={handleClickSave} />

                    <Link to=".." relative="path">
                        <Button name="ยกเลิก" />
                    </Link>
                </ButtonRightFrame>
            ) : (
                <></>
            )}
        </Frame>
    );
}
