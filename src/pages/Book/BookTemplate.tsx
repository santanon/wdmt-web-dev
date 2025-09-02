import Label from "components/components/label/Label";
import DocumentBox, { DocumentBoxConfig } from "./DocumentBox";
import { Box, Divider, Tab } from "@mui/material";
import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import YoutubeBox from "./YoutubeBox";
import { useState } from "react";
import { useTranslation } from "react-i18next";

type BookTemplateProps = {
    title: string;
    videoId: string;
    defaultDIV?: string;
    config: DocumentBoxConfig[];
};

const BookTemplate = ({
    title,
    videoId,
    config,
    defaultDIV = "h-8"
}: BookTemplateProps) => {
    const contentHeight = "calc(100vh - 280px)";

    const { t } = useTranslation();

    const [value, setValue] = useState("1");

    const handleChange = (_event: React.SyntheticEvent, newValue: string) => {
        _event.preventDefault();
        setValue(newValue);
    };

    return (
        <>
            <Label text={t(title)} type="header" />
            <Divider className="mt-2 mb-4"></Divider>
            <Box
                sx={{
                    width: "100%",
                    typography: "body1"
                }}
            >
                <TabContext value={value}>
                    <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
                        <TabList
                            onChange={handleChange}
                            aria-label="lab API tabs example"
                        >
                            <Tab label="เอกสาร" value="1" />
                            {videoId ? <Tab label="วีดิโอ" value="2" /> : null}
                        </TabList>
                    </Box>
                    <Box
                        sx={{
                            display: value === "1" ? "block" : "none",
                            maxHeight: contentHeight,
                            overflowY: "auto"
                        }}
                    >
                        <DocumentBox config={config} defaultDIV={defaultDIV} />
                    </Box>
                    <Box
                        sx={{
                            display: value === "2" ? "block" : "none",
                            maxHeight: contentHeight,
                            overflowY: "auto"
                        }}
                    >
                        <YoutubeBox videoId={videoId} />
                    </Box>
                </TabContext>
            </Box>
        </>
    );
};

export default BookTemplate;

