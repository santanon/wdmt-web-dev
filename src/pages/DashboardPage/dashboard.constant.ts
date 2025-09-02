const DASHBOARD_BASE_API = import.meta.env.VITE_DASHBOARD_BASE_API;

const ROAD_TRIP_VEHICLE_STATUS_API = `${DASHBOARD_BASE_API}/roadtrip/vehicle-status`;
const ROAD_TRIP_PLAN_STATUS_API = `${DASHBOARD_BASE_API}/roadtrip/plan-status`;
const ROAD_TRIP_DISTANCE_COMPARISON_API = `${DASHBOARD_BASE_API}/roadtrip/distance-comparison`;

const TRAVEL_PLAN_API = `${DASHBOARD_BASE_API}/travel/travel-plan`;
const TRAVEL_TABLE_API = `${DASHBOARD_BASE_API}/travel/travel-table`;

const ACTIVITY_OVERVIEW_API = `${DASHBOARD_BASE_API}/activity/activity-overview`;
const SUB_TRAVEL_PLAN_API = `${DASHBOARD_BASE_API}/activity/travel-plan`;
const SUB_TRAVEL_TABLE_API = `${DASHBOARD_BASE_API}/activity/travel-table`;
const OVERVIEW_EVENT_API = `${DASHBOARD_BASE_API}/overview/overview-event`;
const OVERVIEW_EVENT_SUMMARY_API = `${DASHBOARD_BASE_API}/overview/summary-current-events`;
const OVERVIEW_VEHICLE_SUMMARY_API = `${DASHBOARD_BASE_API}/overview/summary-status`;
const OVERVIEW_FLEET_LIST_API = `${DASHBOARD_BASE_API}/overview/overview-fleet-list`;
const OVERVIEW_EVENT_LIST_API = `${DASHBOARD_BASE_API}/overview/overview-event-list`;
const RISK_EVENT_API = `${DASHBOARD_BASE_API}/risk/risk-event`;
const BAR_COLORS = {
    in_dc_ontime: "rgba(68, 131, 149, 1)",
    out_dc_ontime: "rgba(75, 150, 181, 1)",
    in_dc_delay: "rgba(177, 177, 177, 1)",
    out_dc_delay: "rgba(246, 61, 104, 1)",
    in_store_ontime: "rgba(0, 62, 81, 1)",
    out_store_ontime: "rgba(23, 178, 106, 1)",
    in_store_delay: "rgba(124, 124, 128, 1)",
    out_store_delay: "rgba(186, 36, 213, 1)"
};

export {
    ROAD_TRIP_DISTANCE_COMPARISON_API,
    ROAD_TRIP_VEHICLE_STATUS_API,
    ROAD_TRIP_PLAN_STATUS_API,
    BAR_COLORS,
    ACTIVITY_OVERVIEW_API,
    TRAVEL_PLAN_API,
    TRAVEL_TABLE_API,
    SUB_TRAVEL_PLAN_API,
    SUB_TRAVEL_TABLE_API,
    OVERVIEW_EVENT_API,
    OVERVIEW_EVENT_SUMMARY_API,
    OVERVIEW_VEHICLE_SUMMARY_API,
    OVERVIEW_FLEET_LIST_API,
    OVERVIEW_EVENT_LIST_API,
    RISK_EVENT_API
};
