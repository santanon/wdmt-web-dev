import { ReactElement } from "react";

import BookMonitor from "pages/Book/BookMonitor/BookMonitor";
import BookMonitorHistory from "pages/Book/BookMonitor/BookMonitorHistory";
import BookMonitorTracking from "pages/Book/BookMonitor/BookMonitorTracking";
import BookReportActivity from "pages/Book/BookReport/BookReportActivity";
import BookReportDisobedient from "pages/Book/BookReport/BookReportDisobedient";
import BookReportHistory from "pages/Book/BookReport/BookReportHistory";
import BookReportLoss from "pages/Book/BookReport/BookReportLoss";
import BookReportSwipingDriverLicense from "pages/Book/BookReport/BookReportSwipingDriverLicense";
import BookReportTemperature from "pages/Book/BookReport/BookReportTemperature";
import BookTrackingList from "pages/Book/BookTracking/BookTrackingList";
import BookTrackingListMap from "pages/Book/BookTracking/BookTrackingListMap";
import BookTrackingMap from "pages/Book/BookTracking/BookTrackingMap";
import BookTrackingPlace from "pages/Book/BookTracking/BookTrackingPlace";
import BookTrackingPlaceCreate from "pages/Book/BookTracking/BookTrackingPlaceCreate";
import BookTrackingPlaceListDelete from "pages/Book/BookTracking/BookTrackingPlaceListDelete";
import BookTrackingPlaceListEdit from "pages/Book/BookTracking/BookTrackingPlaceListEdit";
import BookTrackingRouteCreate from "pages/Book/BookTracking/BookTrackingRouteCreate";
import BookTrackingRouteCreateCustom from "pages/Book/BookTracking/BookTrackingRouteCreateCustom";
import BookTrackingRouteCreateRadius from "pages/Book/BookTracking/BookTrackingRouteCreateRadius";
import BookTrackingRouteListDelete from "pages/Book/BookTracking/BookTrackingRouteListDelete";
import BookTrackingRouteListEdit from "pages/Book/BookTracking/BookTrackingRouteListEdit";
import BookTrackingRouteVehicle from "pages/Book/BookTracking/BookTrackingRouteVehicle";
import BookTrackingZoneCreate from "pages/Book/BookTracking/BookTrackingZoneCreate";
import BookTrackingZoneCreateCustom from "pages/Book/BookTracking/BookTrackingZoneCreateCustom";
import BookTrackingZoneCreateRadius from "pages/Book/BookTracking/BookTrackingZoneCreateRadius";
import BookTrackingZoneListDelete from "pages/Book/BookTracking/BookTrackingZoneListDelete";
import BookTrackingZoneListEdit from "pages/Book/BookTracking/BookTrackingZoneListEdit";
import BookTrackingZoneVehicle from "pages/Book/BookTracking/BookTrackingZoneVehicle";

export interface RouteBook {
  path: string;
  element: ReactElement;
  id: string;
}
export const routeBookList: RouteBook[] = [
  {
    path: "/book/trackinglist",
    element: <BookTrackingList />,
    id: "action467",
  },
  {
    path: "/book/trackinglist-map",
    element: <BookTrackingListMap />,
    id: "action468",
  },
  {
    path: "/book/trackingmap",
    element: <BookTrackingMap />,
    id: "action469",
  },
  {
    path: "/book/tracking-zone-create",
    element: <BookTrackingZoneCreate />,
    id: "action470",
  },
  {
    path: "/book/tracking-zone-create-radius",
    element: <BookTrackingZoneCreateRadius />,
    id: "action471",
  },
  {
    path: "/book/tracking-zone-create-custom",
    element: <BookTrackingZoneCreateCustom />,
    id: "action472",
  },
  {
    path: "/book/tracking-zone-list-edit",
    element: <BookTrackingZoneListEdit />,
    id: "action473",
  },
  {
    path: "/book/tracking-zone-list-delete",
    element: <BookTrackingZoneListDelete />,
    id: "action474",
  },
  {
    path: "/book/tracking-zone-vehicle",
    element: <BookTrackingZoneVehicle />,
    id: "action475",
  },
  {
    path: "/book/tracking-route",
    element: <BookTrackingRouteCreate />,
    id: "action476",
  },
  {
    path: "/book/tracking-route-create-radius",
    element: <BookTrackingRouteCreateRadius />,
    id: "action477",
  },
  {
    path: "/book/tracking-route-create-custom",
    element: <BookTrackingRouteCreateCustom />,
    id: "action478",
  },
  {
    path: "/book/tracking-route-list-edit",
    element: <BookTrackingRouteListEdit />,
    id: "action479",
  },
  {
    path: "/book/tracking-route-list-delete",
    element: <BookTrackingRouteListDelete />,
    id: "action480",
  },
  {
    path: "/book/tracking-route-vehicle",
    element: <BookTrackingRouteVehicle />,
    id: "action481",
  },
  {
    path: "/book/tracking-place",
    element: <BookTrackingPlace />,
    id: "action482",
  },
  {
    path: "/book/tracking-place-create",
    element: <BookTrackingPlaceCreate />,
    id: "action483",
  },
  {
    path: "/book/tracking-place-list-edit",
    element: <BookTrackingPlaceListEdit />,
    id: "action484",
  },
  {
    path: "/book/tracking-place-list-delete",
    element: <BookTrackingPlaceListDelete />,
    id: "action485",
  },
  {
    path: "/book/monitor",
    element: <BookMonitor />,
    id: "action486",
  },
  {
    path: "/book/monitor-tracking",
    element: <BookMonitorTracking />,
    id: "action487",
  },
  {
    path: "/book/monitor-้history",
    element: <BookMonitorHistory />,
    id: "action488",
  },
  {
    path: "/book/report-activity",
    element: <BookReportActivity />,
    id: "action489",
  },
  {
    path: "/book/report-disobedient",
    element: <BookReportDisobedient />,
    id: "action490",
  },
  {
    path: "/book/report-history",
    element: <BookReportHistory />,
    id: "action491",
  },
  {
    path: "/book/report-loss",
    element: <BookReportLoss />,
    id: "action492",
  },
  {
    path: "/book/report-swiping-driver-license",
    element: <BookReportSwipingDriverLicense />,
    id: "action493",
  },
  {
    path: "/book/report-temperature",
    element: <BookReportTemperature />,
    id: "action494",
  },
];
