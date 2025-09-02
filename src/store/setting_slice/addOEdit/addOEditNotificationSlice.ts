import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { SendNotification } from "interfaces/setting_type/notificationType";
import { RootState } from "store/store";
import { parse } from "date-fns";

const initialState: SendNotification = {
    notification: {
        notification_id: 0,
        fleet_id: 0,
        fleet_name: "",
        evt_id: 0,
        evt_name_th: "",
        use_line: false,
        use_email: false,
        use_sms: false,
        use_sms_broadcast: false,
        bulk_sms_msg: "",
        group_id: [],
        no_day: [],
        start_time: "00:00",
        stop_time: "23:59",
        delay_time: 0,
        minimum_temp: 0,
        maximum_temp: 0,
        zone_id: null,
        zone_name: ""
    }
};

const addOEditNotificationSlice = createSlice({
    name: "addOEditNotification",
    initialState,
    reducers: {
        setZoneId(state, action: PayloadAction<number>) {
            state.notification.zone_id = action.payload ? action.payload : null;
        },
        setZoneName(state, action: PayloadAction<string>) {
            state.notification.zone_name = action.payload;
        },
        setNotificationId(state, action: PayloadAction<number>) {
            state.notification.notification_id = action.payload;
        },
        setNotification(_state, action: PayloadAction<SendNotification>) {
            const group_id = action.payload.notification.group_id;
            const no_day = action.payload.notification.no_day;
            const start_time = action.payload.notification.start_time;
            const stop_time = action.payload.notification.stop_time;

            return {
                notification: {
                    ...action.payload.notification,
                    group_id:
                        typeof group_id === "number" ? [group_id] : group_id,
                    no_day: typeof no_day === "number" ? [no_day] : no_day,
                    start_time: start_time.slice(
                        start_time.indexOf("T") + 1,
                        start_time.indexOf("Z")
                    ),
                    stop_time: stop_time.slice(
                        stop_time.indexOf("T") + 1,
                        stop_time.indexOf("Z")
                    )
                }
            };
        },
        setMaximumTemp(state, action: PayloadAction<number>) {
            state.notification.maximum_temp = action.payload;
        },
        setMinimumTemp(state, action: PayloadAction<number>) {
            state.notification.minimum_temp = action.payload;
        },
        setDelayTime(state, action: PayloadAction<number>) {
            state.notification.delay_time = action.payload;
        },
        setStopTime(state, action: PayloadAction<string>) {
            const start = parse(
                state.notification.start_time,
                "HH:mm:ss",
                new Date()
            );
            const stop = parse(action.payload, "HH:mm:ss", new Date());
            if (stop < start)
                state.notification.stop_time = state.notification.start_time;
            else state.notification.stop_time = action.payload;
        },
        setStartTime(state, action: PayloadAction<string>) {
            const start = parse(action.payload, "HH:mm:ss", new Date());
            const stop = parse(
                state.notification.stop_time,
                "HH:mm:ss",
                new Date()
            );
            if (start > stop)
                state.notification.start_time = state.notification.stop_time;
            else state.notification.start_time = action.payload;
        },
        setDayOfWeek(state, action: PayloadAction<number>) {
            if (
                typeof state.notification.no_day == "object" &&
                !state.notification.no_day.includes(action.payload)
            )
                state.notification.no_day.push(action.payload);
        },
        removeDayOfWeek(state, action: PayloadAction<number>) {
            if (
                typeof state.notification.no_day == "object" &&
                state.notification.no_day.includes(action.payload)
            )
                state.notification.no_day = state.notification.no_day.filter(
                    (id) => id !== action.payload
                );
        },
        setOneNoDay(state, action: PayloadAction<number>) {
            state.notification.no_day = [action.payload];
        },
        setGroupId(state, action: PayloadAction<number>) {
            if (
                typeof state.notification.group_id == "object" &&
                !state.notification.group_id.includes(action.payload)
            )
                state.notification.group_id.push(action.payload);
        },
        removeGroupId(state, action: PayloadAction<number>) {
            if (
                typeof state.notification.group_id == "object" &&
                state.notification.group_id.includes(action.payload)
            )
                state.notification.group_id =
                    state.notification.group_id.filter(
                        (id) => id !== action.payload
                    );
        },
        setOneGroupId(state, action: PayloadAction<number>) {
            state.notification.group_id = [action.payload];
        },
        setBulkSmsMsg(state, action: PayloadAction<string>) {
            state.notification.bulk_sms_msg = action.payload;
        },
        setSmsBroadcast(state, action: PayloadAction<boolean>) {
            state.notification.use_sms_broadcast = action.payload;
        },
        setUseSms(state, action: PayloadAction<boolean>) {
            state.notification.use_sms = action.payload;
        },
        setUseEmail(state, action: PayloadAction<boolean>) {
            state.notification.use_email = action.payload;
        },
        setUseLine(state, action: PayloadAction<boolean>) {
            state.notification.use_line = action.payload;
            if (!action.payload)
                state.notification.group_id =
                    initialState.notification.group_id;
        },
        setDefaultNotification() {
            return initialState;
        },
        setFleetId(state, action: PayloadAction<number>) {
            state.notification.fleet_id = action.payload;
        },
        setFleetName(state, action: PayloadAction<string>) {
            state.notification.fleet_name = action.payload;
        },
        setEvtId(state, action: PayloadAction<number>) {
            state.notification.evt_id = action.payload;
            state.notification.maximum_temp =
                initialState.notification.maximum_temp;
            state.notification.minimum_temp =
                initialState.notification.minimum_temp;
            state.notification.zone_id = null;
            state.notification.zone_name = "";
        },
        setEvtName(state, action: PayloadAction<string>) {
            state.notification.evt_name_th = action.payload;
        }
    }
});

export const {
    removeDayOfWeek,
    removeGroupId,
    setBulkSmsMsg,
    setDayOfWeek,
    setDefaultNotification,
    setDelayTime,
    setEvtId,
    setEvtName,
    setFleetId,
    setFleetName,
    setGroupId,
    setMaximumTemp,
    setMinimumTemp,
    setSmsBroadcast,
    setStartTime,
    setStopTime,
    setUseEmail,
    setUseLine,
    setUseSms,
    setNotification,
    setOneGroupId,
    setOneNoDay,
    setNotificationId,
    setZoneId,
    setZoneName
} = addOEditNotificationSlice.actions;

export const addOEditNotificationState = (state: RootState) =>
    state.addOEditNotification;

export default addOEditNotificationSlice.reducer;
