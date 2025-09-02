/* eslint-disable react-refresh/only-export-components */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { createContext, useContext, useState, useEffect } from "react";
import { getUserInfoKey } from "shared/util/localstorageUtil";

const AutoRefreshContext = createContext({
    autoRefresh: 60,
    setAutoRefresh: (_value: number) => {}
});

export const AutoRefreshProvider: React.FC<{ children: React.ReactNode }> = ({
    children
}) => {
    // profileName
    const profileName = getUserInfoKey("profileName");
    const [autoRefresh, setAutoRefresh] = useState<number>(() => {
        const value = localStorage.getItem("autoRefresh");
        return value ? Number(value) : profileName === "User-Demo GPS" ? 5 : 60;
    });

    useEffect(() => {
        // Backup original localStorage.setItem
        const originalSetItem = localStorage.setItem;

        // Override localStorage.setItem
        localStorage.setItem = function (key, value) {
            originalSetItem.apply(this, [key, value]);

            // Dispatch custom event when autoRefresh is updated
            if (key === "autoRefresh") {
                const event = new Event("customLocalStorageChange");
                document.dispatchEvent(event);
            }
        };

        return () => {
            // Restore the original setItem on cleanup
            localStorage.setItem = originalSetItem;
        };
    }, []);

    useEffect(() => {
        localStorage.setItem("autoRefresh", `${autoRefresh}`);
    }, [autoRefresh]);

    return (
        <AutoRefreshContext.Provider value={{ autoRefresh, setAutoRefresh }}>
            {children}
        </AutoRefreshContext.Provider>
    );
};

export const useAutoRefresh = () => useContext(AutoRefreshContext);

