import React, { useEffect, useState } from "react";
// import { v4 as uuidv4 } from "uuid";
import Input from "components/setting_component/Input/Input";
import InputFrame from "components/setting_component/Input/InputFrame";
import Divider from "components/setting_component/Table/Divider";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { errorPopUpState } from "store/setting_slice/errorPopUpSlice";
import { ErrorPopUpType } from "interfaces/setting_type/componentType";
import Frame from "components/setting_component/Layout/Frame";
import { t } from "i18next";

import Selector from "components/setting_component/Input/Selector";
import { FleetSelector } from "interfaces/setting_type/fleetType";
import {
    EventSelector,
    LineCheckbox,
    SendNotification,
    Zone
} from "interfaces/setting_type/notificationType";
import getFleetSelector from "services/setting_services/getFleetSelector";
import {
    getEventSelector,
    getZoneSelector
} from "services/setting_services/getSelector";
import {
    addOEditNotificationState,
    removeDayOfWeek,
    removeGroupId,
    setDayOfWeek,
    setDelayTime,
    setGroupId,
    setMaximumTemp,
    setMinimumTemp,
    setOneGroupId,
    setOneNoDay,
    setStartTime,
    setStopTime,
    setUseLine,
    setZoneId,
    setZoneName
} from "store/setting_slice/addOEdit/addOEditNotificationSlice";
import { getLineCheckbox } from "services/setting_services/getLineCheckbox";
import { useGetPermissionQuery } from "store/setting_slice/settingApiSlice";

const days = [
    {
        id: 1,
        day: "sunday"
    },
    {
        id: 2,
        day: "monday"
    },
    {
        id: 3,
        day: "tuesday"
    },
    {
        id: 4,
        day: "wednesday"
    },
    {
        id: 5,
        day: "thursday"
    },
    {
        id: 6,
        day: "friday"
    },
    {
        id: 7,
        day: "saturday"
    }
];


export default function AddNewNotification() {
    const [fleetSelector, setFleetSelector] = useState<FleetSelector>();
    const [eventSelector, setEventSelector] = useState<EventSelector>();
    const [lineGroup, setLineGroup] = useState<LineCheckbox>();
    const [zoneSelector, setZoneSelector] = useState<Zone>();

    const location = useLocation();
    const segments = location.pathname.split("/").splice(2);
    const menu = segments[0];
    const addNew1OId = segments[1];
    const addNew2OEdit = segments[2];
    // const addNew2 = segments[3];
    // const navigate = useNavigate();

    const dispatch = useDispatch();
    const addOEditNotification: SendNotification = useSelector(
        addOEditNotificationState
    );
    const errorPopUp: ErrorPopUpType = useSelector(errorPopUpState);
    const permission = useGetPermissionQuery();

    useEffect(() => {
        getFleetSelector(setFleetSelector);
        getEventSelector(setEventSelector);
        getLineCheckbox(setLineGroup);
        getZoneSelector(setZoneSelector, null);
    }, []);

    // useEffect(() => {
    //     dispatch(setZoneId(0));
    //     dispatch(setZoneName(""));
    //     getZoneSelector(
    //         setZoneSelector,
    //         addOEditNotification.notification.fleet_id
    //     );
    // }, [dispatch, addOEditNotification.notification.fleet_id]);

    useEffect(() => {
        if (addNew2OEdit === "add") {
                dispatch(setZoneId(0));
                dispatch(setZoneName(""));
            }
            getZoneSelector(setZoneSelector, addOEditNotification.notification.fleet_id);
    }, [dispatch, addOEditNotification.notification.fleet_id, addNew2OEdit]);


    const isAllDaysChecked =
    typeof addOEditNotification.notification.no_day === "object" &&
    addOEditNotification.notification.no_day.length === days.length;

    const showLineGroupUI = false;

    return (
        <Frame
            breadCrumbs={menu !== "notification"}
            pb={menu !== "notification" ? "long" : null}
        >
            <Divider title={t("event-data")} />
            <InputFrame>
                <Selector
                    label={t("fleetName") + "*"}
                    type="selector"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        !permission.data!.mapPermission.button441
                    }
                    defaultValue={addOEditNotification.notification.fleet_name}
                    required={
                        errorPopUp.active &&
                        !addOEditNotification.notification.fleet_id
                    }
                    fleetSelector={fleetSelector}
                />
                <Selector
                    label={t("event-type") + "*"}
                    type="selector"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        !permission.data!.mapPermission.button441
                    }
                    defaultValue={addOEditNotification.notification.evt_name_th}
                    required={
                        errorPopUp.active &&
                        !addOEditNotification.notification.evt_id
                    }
                    eventSelector={eventSelector}
                />
            </InputFrame>

            <Divider title={t("set-alert")} />
            <InputFrame>
                <Input
                    label={t("application")}
                    type="checkbox-form"
                    disabled={
                        (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                        !permission.data!.mapPermission.button441
                    }
                    onChecked={(e: React.ChangeEvent<HTMLInputElement>) =>
                        dispatch(setUseLine(e.currentTarget.checked))
                    }
                    defaultValue={addOEditNotification.notification.use_line}
                    required={
                        errorPopUp.active &&
                        !addOEditNotification.notification.use_line
                    }
                />
                <Input
                    label={t("email")}
                    type="checkbox-form"
                    disabled={true || !permission.data!.mapPermission.button441}
                    defaultValue={addOEditNotification.notification.fleet_name}
                />
                {/* <Input
                    label={t("message")}
                    type="checkbox-form"
                    disabled={true || !permission.data!.mapPermission.button441}
                    defaultValue={addOEditNotification.notification.fleet_name}
                />
                <Input
                    label={t("self-set-message")}
                    type="checkbox-form"
                    disabled={true || !permission.data!.mapPermission.button441}
                    defaultValue={addOEditNotification.notification.fleet_name}
                /> */}
            </InputFrame>
            {showLineGroupUI && addOEditNotification.notification.use_line && lineGroup ? (
                <>
                    <Divider title={t("line-group")} />
                    <InputFrame grid>
                        {lineGroup.response.lines.map((data) => (
                            <Input
                                label={data.abbrev}
                                type="checkbox-form"
                                id={data.group_id.toString()}
                                onChecked={(
                                    e: React.ChangeEvent<HTMLInputElement>
                                ) => {
                                    const checked = e.currentTarget.checked;
                                    const id = Number(e.currentTarget.id);
                                    if (addNew2OEdit == "edit") {
                                        dispatch(setOneGroupId(id));
                                    } else {
                                        if (checked) dispatch(setGroupId(id));
                                        else dispatch(removeGroupId(id));
                                    }
                                }}
                                disabled={
                                    (!addNew2OEdit &&
                                        !isNaN(Number(addNew1OId))) ||
                                    !permission.data!.mapPermission.button441
                                }
                                defaultValue={
                                    typeof addOEditNotification.notification
                                        .group_id === "object"
                                        ? addOEditNotification.notification.group_id.includes(
                                              data.group_id
                                          )
                                        : 0
                                }
                            ></Input>
                        ))}
                    </InputFrame>
                </>
            ) : (
                <></>
            )}
            <Divider title={t("day-and-detail-lists")} />
            
            <InputFrame>
                <Input
                    label={t("allday")}
                    type="checkbox-form"
                    id="all-days"
                    defaultValue={isAllDaysChecked}
                    disabled={
                        !isNaN(Number(addNew1OId)) ||
                        !permission.data!.mapPermission.button441
                    }
                    onChecked={(e: React.ChangeEvent<HTMLInputElement>) => {
                        const checked = e.currentTarget.checked;
                        if (checked) {
                            days.forEach((d) => dispatch(setDayOfWeek(d.id)));
                        } else {
                            days.forEach((d) => dispatch(removeDayOfWeek(d.id)));
                        }
                    }}
                />
                {days.map((data) => (
                    <Input
                        label={t(data.day)}
                        type="checkbox-form"
                        disabled={
                            !isNaN(Number(addNew1OId)) ||
                            !permission.data!.mapPermission.button441
                        }
                        defaultValue={
                            typeof addOEditNotification.notification.no_day ==
                            "object"
                                ? addOEditNotification.notification.no_day.includes(
                                      data.id
                                  )
                                : 0
                        }
                        id={data.id.toString()}
                        onChecked={(e: React.ChangeEvent<HTMLInputElement>) => {
                            const checked = e.currentTarget.checked;
                            const dayId = Number(e.currentTarget.id);
                            if (addNew2OEdit == "edit") {
                                dispatch(setOneNoDay(dayId));
                            } else {
                                if (checked) dispatch(setDayOfWeek(dayId));
                                else dispatch(removeDayOfWeek(dayId));
                            }
                        }}
                        required={
                            errorPopUp.active &&
                            typeof addOEditNotification.notification.no_day ==
                                "object" &&
                            !addOEditNotification.notification.no_day.length
                        }
                    />
                ))}

                <Input
                    label={t("starting-time") + "*"}
                    placeholder={t("starting-time")}
                    type="time"
                    disabled={
                        (!isNaN(Number(addNew1OId)) && !addNew2OEdit) ||
                        !permission.data!.mapPermission.button441
                    }
                    defaultValue={addOEditNotification.notification.start_time}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        dispatch(setStartTime(e.currentTarget.value))
                    }
                />
                <Input
                    label={t("ending-time") + "*"}
                    placeholder={t("ending-time")}
                    type="time"
                    disabled={
                        (!isNaN(Number(addNew1OId)) && !addNew2OEdit) ||
                        !permission.data!.mapPermission.button441
                    }
                    defaultValue={addOEditNotification.notification.stop_time}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        dispatch(setStopTime(e.currentTarget.value))
                    }
                />

                <Input
                    label={t("delay-time-(min)") + "*"}
                    placeholder={t("delay-time-(min)")}
                    type="number"
                    disabled={
                        (!isNaN(Number(addNew1OId)) && !addNew2OEdit) ||
                        !permission.data!.mapPermission.button441
                    }
                    defaultValue={addOEditNotification.notification.delay_time}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        dispatch(setDelayTime(Number(e.currentTarget.value)))
                    }
                />

                {addOEditNotification.notification.evt_id == 27 ? (
                    <>
                        <Input
                            label={t("min-temp") + "*"}
                            placeholder={t("min-temp")}
                            type="number"
                            disabled={
                                (!isNaN(Number(addNew1OId)) && !addNew2OEdit) ||
                                !permission.data!.mapPermission.button441
                            }
                            defaultValue={
                                addOEditNotification.notification.minimum_temp
                            }
                            onChange={(
                                e: React.ChangeEvent<HTMLInputElement>
                            ) =>
                                dispatch(
                                    setMinimumTemp(
                                        Number(e.currentTarget.value)
                                    )
                                )
                            }
                        />
                        <Input
                            label={t("max-temp") + "*"}
                            placeholder={t("max-temp")}
                            type="number"
                            disabled={
                                (!isNaN(Number(addNew1OId)) && !addNew2OEdit) ||
                                !permission.data!.mapPermission.button441
                            }
                            defaultValue={
                                addOEditNotification.notification.maximum_temp
                            }
                            onChange={(
                                e: React.ChangeEvent<HTMLInputElement>
                            ) =>
                                dispatch(
                                    setMaximumTemp(
                                        Number(e.currentTarget.value)
                                    )
                                )
                            }
                        />
                    </>
                ) : (
                    <></>
                )}
                {addOEditNotification.notification.evt_id == 19 ||
                addOEditNotification.notification.evt_id == 125 ? (
                    <>
                        <Selector
                            label={t("zone") + "*"}
                            type="selector"
                            disabled={
                                (!isNaN(Number(addNew1OId)) && !addNew2OEdit) ||
                                !permission.data!.mapPermission.button441
                            }
                            defaultValue={
                                addOEditNotification.notification.zone_name
                            }
                            zoneSelector={zoneSelector}
                            required={
                                errorPopUp.active &&
                                !addOEditNotification.notification.zone_id
                            }
                        />
                    </>
                ) : (
                    <></>
                )}
            </InputFrame>
        </Frame>
    );
}
