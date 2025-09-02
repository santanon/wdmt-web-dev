import BookPage from "pages/Book/BookPage";
import BookLogin from "pages/Book/BookLogin";
import BookTracking from "pages/Book/BookTracking/BookTracking";
import BookMonitor from "pages/Book/BookMonitor/BookMonitor";

import { RouteConfigElement } from "./root-report-config";

export const routeBook: RouteConfigElement[] = [
    {
        path: "/book",
        element: <BookPage />
    },
    {
        path: "/book/signin",
        element: <BookLogin />
    },
    {
        path: "/book/tracking",
        element: <BookTracking />
    },
    {
        path: "/book/monitor",
        element: <BookMonitor />
    }
];

