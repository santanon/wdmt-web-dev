/* eslint-disable @typescript-eslint/no-unused-vars */
import { DashboardOutlined, Refresh } from "@mui/icons-material";
import { Button, Skeleton } from "@mui/material";
import HeaderSection from "components/components/header-section/HeaderSection";
import { routerDashboard } from "components/layout/side-bar/SidebarConfig";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";
import { getUserInfoKey } from "shared/util/localstorageUtil";
import "./HomePage.css";

export default function HomePage() {
    const profileId = getUserInfoKey("profileId");
    const { i18n } = useTranslation();
    const location = useLocation();
    const mainURL = import.meta.env.VITE_DASHBOARD_URL;
    const [isMounted, setIsMounted] = useState(false);
    const [refreshCnt, setRefreshCnt] = useState(0);

    const lang = useMemo(() => {
        if (i18n.language.split("-")[0] === "zh") return "cn";
        return i18n.language.split("-")[0];
    }, [i18n.language]);
    const param = useMemo(
        () =>
            `?params=%7B%22ds1.lang%22:%22${lang}%22,%22ds1.role%22:%22${profileId}%22,%22ds2.lang%22:%22${lang}%22,%22ds2.role%22:%22${profileId}%22,%22ds4.lang%22:%22${lang}%22,%22ds0.lang_title%22:%22${lang}%22%7D`,
        [lang, profileId]
    );

    const [url, setUrl] = useState(
        `${mainURL}${routerDashboard[0].path}${param}`
    );

    const handleIframeLoad = () => setIsMounted(true);
    const handleRefreshClick = (e: any) => {
        e.preventDefault();
        setIsMounted(false);
        setRefreshCnt((preVal) => preVal + 1);
    };

    const mappingURLLang = (url: string) => {
        switch (url) {
            case "/431735a3-f7b7-40be-a840-00e7e20da2f0/page/p_sftcutyxcd":
                return lang === "th"
                    ? "/431735a3-f7b7-40be-a840-00e7e20da2f0/page/p_sftcutyxcd"
                    : "/5cc445f0-66ca-4c8a-8d39-0e7a131704f8/page/p_sftcutyxcd";
            case "/39a2b758-862c-429d-b66c-3120f861112d/page/p_uwwbxeaycd":
                return lang === "th"
                    ? "/39a2b758-862c-429d-b66c-3120f861112d/page/p_uwwbxeaycd"
                    : "/b6ffcabb-51f7-43ca-83c0-6f867f0ae0bc/page/p_uwwbxeaycd";
            default:
                return lang === "th"
                    ? "/5c8efa28-de80-41de-b22c-ec19b5bc6ca1/page/p_ha952eurcd"
                    : "/797f9dbc-36ff-4b1c-8aa5-7a6bbca7fec6/page/p_ha952eurcd";
        }
    };

    useEffect(() => {
        const path = mappingURLLang(
            location.pathname.replace("/dashboard", "")
        );
        const newPath = `${mainURL}${path}${param}`;
        if (newPath !== url) {
            setUrl(newPath);
            setIsMounted(false); // Consider resetting isMounted only if URL changes
        }
    }, [location, param, url]);

    return (
        <>
            <div className="flex flex-row justify-between">
                <div>
                    <HeaderSection
                        icon={<DashboardOutlined />}
                        title={"dashboard"}
                        mainTitle={"dashboard"}
                    />
                </div>
                <div>
                    <Button
                        startIcon={<Refresh />}
                        variant="outlined"
                        disabled={!isMounted}
                        onClick={handleRefreshClick}
                    >
                        Refresh
                    </Button>
                </div>
            </div>
            <div className="mt-2">
                {!isMounted ? (
                    <div className="flex flex-col">
                        <div className="flex flex-row">
                            <Skeleton width={400} className="mr-8" />
                            <Skeleton width={400} height={60} />
                        </div>
                        <div style={{ marginTop: -window.screen.height * 0.2 }}>
                            <Skeleton
                                width={window.screen.availWidth}
                                height={window.screen.availHeight}
                            />
                        </div>
                    </div>
                ) : null}

                <iframe
                    key={refreshCnt}
                    width="100%"
                    height="100%"
                    className="iframeStyle"
                    src={url}
                    onLoad={handleIframeLoad}
                    allowFullScreen
                ></iframe>
            </div>
        </>
    );
}

