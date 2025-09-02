import React from "react";
import BreadCrumbs from "./BreadCrumbs";

interface Props {
    children: React.ReactNode;
    breadCrumbs?: boolean;
    pb?: "short" | "long" | null;
}

export default function Frame({ children, breadCrumbs, pb }: Props) {
    return (
        <div className={`${breadCrumbs ? "" : "col-span-2"}`}>
            <div
                className={`grid gap-y-5 relative ${
                    pb == "short" ? `pb-44  ` : pb == "long" ? `pb-[500px]` : ""
                } ${breadCrumbs ? "" : "col-span-2"}`}
            >
                {breadCrumbs ? <BreadCrumbs /> : <></>}
                {children}
            </div>
        </div>
    );
}
