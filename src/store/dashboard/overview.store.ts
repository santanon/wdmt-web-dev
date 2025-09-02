import { IEvent, IFleet } from "pages/DashboardPage/dashboard";
import { create } from "zustand";
import { devtools } from "zustand/middleware";

const initialState = {
    selectedFleets: [],
    fleetList: [],
    searchFleet: "",
    selectedEvents: [],
    eventList: [],
    searchEvent: "",
    selectedTimeOverview: "1",
    selectedEventsSummary: [] as string[]
};

interface OverviewDashboardState {
    selectedFleets: IFleet[];
    setSelectedFleets: (fleets: IFleet[]) => void;
    fleetList: IFleet[];
    setFleetList: (fleets: IFleet[]) => void;
    searchFleet: string;
    setSearchFleet: (search: string) => void;
    selectedEvents: IFleet[];
    setSelectedEvents: (events: IFleet[]) => void;
    eventList: IEvent[];
    setEventList: (events: IEvent[]) => void;
    searchEvent: string;
    setSearchEvent: (search: string) => void;
    selectedTimeOverview: string;
    setSelectedTimeOverview: (time: string) => void;
    selectedEventsSummary: string[];
    setSelectedEventsSummary: (
        events: string[] | ((prev: string[]) => string[])
    ) => void;
}

const useOverviewDashboardStore = create<OverviewDashboardState>()(
    devtools(
        (set) => ({
            ...initialState,
            setSelectedFleets: (fleets) => set({ selectedFleets: fleets }),
            setFleetList: (fleets) => set({ fleetList: fleets }),
            setSearchFleet: (search) => set({ searchFleet: search }),
            setSelectedEvents: (events) => set({ selectedEvents: events }),
            setEventList: (events) => set({ eventList: events }),
            setSearchEvent: (search) => set({ searchEvent: search }),
            setSelectedTimeOverview: (time) =>
                set({ selectedTimeOverview: time }),
            setSelectedEventsSummary: (events) =>
                set((state) => ({
                    selectedEventsSummary: Array.isArray(events)
                        ? events
                        : typeof events === "function"
                        ? events(state.selectedEventsSummary)
                        : []
                }))
        }),
        {
            name: "overview-dashboard"
        }
    )
);

export default useOverviewDashboardStore;

