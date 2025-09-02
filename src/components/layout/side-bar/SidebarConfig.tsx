import {
    Terrain,
    WifiOff,
    TaxiAlert,
    NoCrash,
    DeviceThermostat,
    History,
    Person,
    Commute,
    DirectionsCar,
    SupervisedUserCircle,
    AccountBox,
    Call,
    CarRepair,
    Code,
    CreditCard,
    Folder,
    Home,
    Inventory,
    StayCurrentPortrait,
    SupportAgent,
    PersonAdd,
    Warehouse,
    List,
    Event,
    Dashboard,
    Report,
    // TrendingUp,
    OilBarrel,
    OpenWith,
    DirectionsCarFilledOutlined,
    // AccountBalance,
    Business,
    EmojiTransportation,
    SportsMotorsports,
    CarCrash,
    MinorCrashOutlined,
    FeedOutlined,
    ModeOfTravel,
    DepartureBoard,
    CalendarToday
} from "@mui/icons-material";
import { ReactElement } from "react";

import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";

export interface RouterItem {
    id: string;
    text: string;
    path: string;
    icon: ReactElement;
    child?: RouterItem[];
}

export const routerReport: RouterItem[] = [
    {
        id: "menu301",
        text: "menu-report-daily",
        path: "/report/daily",
        icon: <Terrain />
    },
    {
        id: "menu302",
        text: "menu-report-loss",
        path: "/report/lose",
        icon: <WifiOff />
    },
    {
        id: "menu303",
        text: "menu-report-history",
        path: "/report/history",
        icon: <History />
    },
    {
        id: "menu304",
        text: "menu-report-disobedient",
        path: "/report/disobedient",
        icon: <TaxiAlert />
    },
    {
        id: "menu305",
        text: "menu-report-swiping-driver-license",
        path: "/report/swiping-driver-license",
        icon: <NoCrash />
    },
    {
        id: "menu306",
        text: "menu-report-engine-temperature",
        path: "/report/engine-temperature",
        icon: <DeviceThermostat />
    },
    {
        id: "menu307",
        text: "menu-report-oil",
        path: "/report/oil",
        icon: <OilBarrel />
    },
    {
        id: "menu308",
        text: "menu-engine-off",
        path: "/report/engine-off",
        icon: <DirectionsCarFilledOutlined />
    },
    {
        id: "menu309",
        text: "menu-idle",
        path: "/report/idle",
        icon: <MinorCrashOutlined />
    },
    {
        id: "menu310",
        text: "menu-over-speedtime",
        path: "/report/over-speedtime",
        icon: <CarCrash />
    },
    {
        id: "menu311",
        text: "menu-daytoday",
        path: "/report/daytoday",
        icon: <FeedOutlined />
    },
    {
        id: "menu312",
        text: "menu-report-eta-plan",
        path: "/report/eta-plan",
        icon: <CalendarToday />
    }
];

export const routerDashboard: RouterItem[] = [
    {
        id: "menu001",
        text: "overview",
        path: "/dashboard/page/overview",
        icon: <Dashboard />
    },
    {
        id: "menu002",
        text: "risk",
        path: "/dashboard/page/risk",
        icon: <Report />
    },
    // {
    //     text: "overview",
    //     path: "/dashboard/5c8efa28-de80-41de-b22c-ec19b5bc6ca1/page/p_ha952eurcd",
    //     // path: "/dashboard/cd7c149f-673e-41d3-887b-5c4dbac60656/page/p_ha952eurcd",
    //     icon: <Dashboard />
    // },
    // {
    //     text: "risk",
    //     path: "/dashboard/431735a3-f7b7-40be-a840-00e7e20da2f0/page/p_sftcutyxcd",
    //     icon: <Report />
    // },
    // {
    //   id: "menu003",
    //   text: "violation",
    //   path: "/dashboard/39a2b758-862c-429d-b66c-3120f861112d/page/p_uwwbxeaycd",
    //   icon: <TrendingUp />,
    // },
    // New Dashboard

    {
        id: "menu003",
        text: "dashboard-road-trip-plan-title",
        path: "/dashboard/page/roadTripPlan",
        icon: <ModeOfTravel />
    },
    {
        id: "menu004",
        text: "dashboard-travel-period-title",
        path: "/dashboard/page/travelPeriod",
        icon: <DepartureBoard />
    },
    {
        id: "menu005",
        text: "dashboard-transport-activity-title",
        path: "/dashboard/page/transportActivity",
        icon: <EmojiTransportation />
    }
];

export const routerSetting: RouterItem[] = [
    {
        id: "",
        text: "manage-customer-and-personnel",
        path: "",
        icon: <Business />,
        child: [
            {
                id: "menu401",
                text: "customer",
                path: "/setting/customer",
                icon: <SupportAgent />
            },
            {
                id: "menu402",
                text: "person",
                path: "/setting/person",
                icon: <Person />
            },
            {
                id: "menu403",
                text: "contact",
                path: "/setting/contact",
                icon: <Call />
            },
            {
                id: "menu404",
                text: "document",
                path: "/setting/document",
                icon: <Folder />
            },
            {
                id: "menu405",
                text: "card",
                path: "/setting/card",
                icon: <CreditCard />
            },
            {
                id: "menu406",
                text: "address",
                path: "/setting/address",
                icon: <Home />
            }
        ]
    },
    {
        id: "",
        text: "manage-fleet-and-vehicle",
        path: "",
        icon: <EmojiTransportation />,
        child: [
            {
                id: "menu407",
                text: "fleet",
                path: "/setting/fleet",
                icon: <Commute />
            },
            {
                id: "menu408",
                text: "vehicle",
                path: "/setting/vehicle",
                icon: <DirectionsCar />
            },
            {
                id: "menu415",
                text: "notification",
                path: "/setting/notification",
                icon: <Event />
            },
            {
                id: "menu416",
                text: "fleet-management",
                path: "/setting/fleet-management",
                icon: <OpenWith />
            },
            {
                id: "menu417",
                text: "driver-management",
                path: "/setting/driver-management",
                icon: <SportsMotorsports />
            }
        ]
    },
    {
        id: "",
        text: "wareHouse",
        path: "",
        icon: <Warehouse />,
        child: [
            {
                id: "menu409",
                text: "device",
                path: "/setting/device",
                icon: <StayCurrentPortrait />
            },
            {
                id: "menu410",
                text: "inventory",
                path: "/setting/device-serial",
                icon: <Inventory />
            }
        ]
    },

    {
        id: "",
        text: "system-configuration",
        path: "",
        icon: <List />,
        child: [
            {
                id: "menu411",
                text: "master-code",
                path: "/setting/master-code",
                icon: <Code />
            },
            {
                id: "menu412",
                text: "vehicleModel",
                path: "/setting/vehicle-model",
                icon: <CarRepair />
            }
        ]
    },
    {
        id: "",
        text: "system-user",
        path: "",
        icon: <PersonAdd />,
        child: [
            {
                id: "menu414",
                text: "profile",
                path: "/setting/profile",
                icon: <AccountBox />
            },
            {
                id: "menu413",
                text: "userAccount",
                path: "/setting/user-account",
                icon: <SupervisedUserCircle />
            }
        ]
    }
];

export const routerETA: RouterItem[] = [
    {
        id: "menu501",
        text: "รายการเดินรถ",
        path: "/eta/list",
        icon: <LocalShippingOutlinedIcon />
    },
    {
        id: "menu502",
        text: "ตั้งค่าเส้นทางการเดินรถ",
        path: "/eta/setplan",
        icon: <SettingsOutlinedIcon />
    }
];

//Dashboard
export const routerBook: RouterItem[] = [
    {
        id: "menu001",
        text: "Login",
        path: "/book/signin",
        icon: <Dashboard />
    },
    {
        id: "menu001",
        text: "การติดตาม",
        path: "/book/tracking",
        icon: <Dashboard />
    },
    {
        id: "menu001",
        text: "มอนิเตอร์",
        path: "/book/monitor",
        icon: <Dashboard />
    },
    {
        id: "menu001",
        text: "รายงาน",
        path: "/book/report",
        icon: <Dashboard />
    }
];
