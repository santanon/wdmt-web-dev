/* eslint-disable react-refresh/only-export-components */
/* eslint-disable @typescript-eslint/no-explicit-any */
import {
    VariableSizeList as VList,
    ListChildComponentProps
} from "react-window";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { useCallback, useEffect, useRef, useState } from "react";
import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton";

import time from "assets/icons/time.png";
import driverI from "assets/icons/driver.png";
import temp from "assets/icons/temp.png";
import locationI from "assets/icons/location.png";
import oil from "assets/icons/oil.png";
import mile from "assets/icons/mile.png";
import speed from "assets/icons/speed.png";

import engineOn from "assets/icons/EngineOn2.png";
import engineOff from "assets/icons/EngineOff2.png";
import eventIcon from "assets/icons/event2.png";

import car1 from "assets/icons/Car-type-1.png";
import car4 from "assets/icons/Car-type-4.png";
import car6 from "assets/icons/Car-type-6.png";
import car9 from "assets/icons/Car-type-9.png";
import car10 from "assets/icons/Car-type-10.png";
import car11 from "assets/icons/Car-type-11.png";
import car12 from "assets/icons/Car-type-12.png";
import Label from "../label/Label";
import List from "@mui/material/List";
import React from "react";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import { formatDateTime, formatInteger } from "shared/util/format";
import ListItemText from "@mui/material/ListItemText";
import Divider from "@mui/material/Divider";
import Tooltip from "@mui/material/Tooltip";

const collapsedItemHeight = 85;
const expandedItemHeight = 670;
const color = "#003E51";

export const iconMap: any = {
    time: time,
    driver: driverI,
    temp: temp,
    location: locationI,
    oil: oil,
    mile: mile,
    speed: speed,
    engineOn: engineOn,
    engineOff: engineOff,
    event: eventIcon,
    // Vehicle types
    sedan: car1,
    pickup: car6,
    van: car4,
    truck: car6,
    "truck-oil": car6,
    bus: car11,
    motorcycle: car10,
    airplane: car9,
    boat: car12
};

export const vehicleIconMap: any = {
    sedan: "sedan",
    pickup: "pickup",
    van: "van",
    truck: "truck",
    "truck-oil": "truck-oil",
    bus: "bus",
    motorcycle: "motorcycle",
    airplane: "airplane",
    boat: "boat"
};

export const loadImage = async (vehicleType: string): Promise<string> => {
    const iconName = vehicleIconMap[vehicleType] || "pickup"; // Default to "pickup" if not found
    return iconMap[iconName];
};

export interface VehicleItem {
    vehId: number;
    fleetId: number;
    registration: string;
    customerId: number;
    customerName: string;
    province: string;
    speed: number;
    driver: string;
    driverTel: string;
    timestamp: string;
    distance: number;
    location: string;
    temperature: string;
    evtId: number;
    evtDesc: string;
    evtColor: string;
    isEngineOn: boolean;
    fuel: number;
    vehicleType: string;
}

interface VirtualizedVehicleListProps {
    items: VehicleItem[];
}

export type CarCardDetailProp = {
    title: string;
    content: string;
    contentColor?: string;
    icon: string;
    disableLi?: boolean;
};

const RenderRow: React.FC<ListChildComponentProps> = ({
    index,
    style,
    data
}) => {
    const { items, toggleAccordion, expandedItems } = data as {
        items: VehicleItem[];
        toggleAccordion: (index: number) => void;
        expandedItems: { [key: number]: boolean };
    };
    const item = items[index];
    const isExpanded = expandedItems[item.vehId];

    const [isLoading, setIsLoading] = useState<boolean>(false);

    const [carImage, setCarImage] = useState<string>("");

    const detailItems: CarCardDetailProp[] = [
        {
            title: "เวลา",
            content: item?.timestamp ? formatDateTime(item.timestamp) : "-",
            icon: iconMap.time
        },
        { title: "สถานที่", content: item?.location, icon: iconMap.location },
        { title: "คนขับ", content: item?.driver, icon: iconMap.driver },
        {
            title: "เลขไมล์",
            content: item?.distance
                ? formatInteger(item?.distance) + " ก.ม."
                : "-",
            icon: iconMap.mile
        },
        {
            title: "ความเร็ว",
            content: item?.speed + " ก.ม.",
            icon: iconMap.speed
        },
        {
            title: "อุณหภูมิ",
            content: item?.temperature ? item?.temperature + " เซลเซียส" : "-",
            icon: iconMap.temp
        },
        {
            title: "เชื้อเพลิง",
            content: item?.fuel ? item?.fuel + " ลิตร" : "-",
            icon: iconMap.oil
        },
        {
            title: "เหตุการณ์",
            content:
                item?.evtDesc && item?.evtDesc !== "-" ? item?.evtDesc : "-",
            contentColor: item?.evtColor,
            icon: iconMap.event
        },
        {
            title: "สถานะเครื่องยนต์",
            content: item?.isEngineOn ? "ติดเครื่อง" : "ดับเครื่อง",
            icon: item?.isEngineOn ? iconMap.engineOn : iconMap.engineOff
        }
    ];

    useEffect(() => {
        const fetchImage = async () => {
            if (item?.vehicleType) {
                setIsLoading(true);
                try {
                    const icon = await loadImage(item.vehicleType); // Await the promise to resolve
                    setCarImage(icon);
                } catch (error) {
                    console.error("Failed to load image", error);
                    // Handle any errors, e.g., set a default image
                } finally {
                    setIsLoading(false);
                }
            }
        };

        fetchImage();
    }, [item?.vehicleType]);

    return (
        <div style={style} key={`acc-${index}`}>
            <Accordion
                expanded={isExpanded}
                onChange={() => toggleAccordion(index)}
            >
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <Box className="flex flex-row ">
                        <Box className="ml-2 mt-1 min-w-14 mr-3">
                            {isLoading ? (
                                <Skeleton
                                    variant="rectangular"
                                    width={40}
                                    height={40}
                                />
                            ) : (
                                <img
                                    className="fixed-height-img"
                                    src={carImage}
                                    alt="Vehicle"
                                    onLoad={() => setIsLoading(false)}
                                />
                            )}
                        </Box>
                        <Box className="flex flex-col">
                            <Label
                                sx={{
                                    width: "210px"
                                }}
                                text={item?.registration}
                                color={color}
                                className="font-semibold"
                            ></Label>

                            <CustomerLabel
                                text={item?.customerName}
                                color={color}
                            />
                        </Box>
                    </Box>
                </AccordionSummary>
                <AccordionDetails>
                    <List>
                        {detailItems.map((item, index) => (
                            <React.Fragment key={index}>
                                <ListItem>
                                    <ListItemIcon>
                                        <img
                                            src={item.icon}
                                            width={28}
                                            height={28}
                                            alt={item.title}
                                        />
                                    </ListItemIcon>
                                    <ListItemText
                                        primary={`${item.title}: ${item.content}`}
                                    />
                                </ListItem>
                                <Divider component="li" />
                            </React.Fragment>
                        ))}
                    </List>
                </AccordionDetails>
            </Accordion>
        </div>
    );
};

type CustomerLabelProp = {
    text: string;
    color: string;
};

const CustomerLabel = ({ text, color }: CustomerLabelProp) => {
    const labelRef = useRef<HTMLDivElement>(null);
    const [isTruncated, setIsTruncated] = useState(false);

    useEffect(() => {
        if (labelRef?.current) {
            setIsTruncated(
                labelRef?.current?.scrollWidth > labelRef?.current?.clientWidth
            );
        }
    }, [text]);

    return (
        <Tooltip title={text} disableHoverListener={!isTruncated}>
            <div
                ref={labelRef}
                style={{
                    maxWidth: "210px",
                    overflow: "hidden",
                    whiteSpace: "nowrap",
                    textOverflow: "ellipsis",
                    color
                }}
            >
                {text}
            </div>
        </Tooltip>
    );
};

const VirtualizedVehicleList: React.FC<VirtualizedVehicleListProps> = ({
    items
}) => {
    const listRef = useRef<VList>(null);
    const [expandedItems, setExpandedItems] = useState<{
        [key: number]: boolean;
    }>({});

    const getItemSize = (index: number) =>
        expandedItems[items[index].vehId]
            ? expandedItemHeight
            : collapsedItemHeight;

    const toggleAccordion = useCallback(
        (index: number) => {
            setExpandedItems((prevExpanded) => {
                const newExpanded = { ...prevExpanded };
                newExpanded[items[index].vehId] =
                    !newExpanded[items[index].vehId];
                if (listRef.current) {
                    listRef.current.resetAfterIndex(index, true);
                }
                return newExpanded;
            });
        },
        [items]
    );

    return (
        <VList
            key={`acc-root`}
            height={window.innerHeight - 200}
            width={"100%"}
            itemCount={items.length}
            itemSize={getItemSize}
            itemData={{
                items,
                toggleAccordion,
                expandedItems
            }}
            ref={listRef}
        >
            {RenderRow}
        </VList>
    );
};

export default VirtualizedVehicleList;

