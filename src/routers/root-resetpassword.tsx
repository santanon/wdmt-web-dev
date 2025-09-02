// src/routers/root-resetpassword.tsx
//import React from "react";
import { RouteObject } from "react-router-dom";
import ResetPasswordPage from "../pages/ResetPasswordPage";

const resetPasswordRoutes: RouteObject[] = [
    {
        path: "/set-password/:token",
        element: <ResetPasswordPage />
    }
];

export default resetPasswordRoutes;
