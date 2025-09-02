/* eslint-disable react-hooks/rules-of-hooks */
import React, { useEffect, useRef, useState } from "react";
import {
    VariableSizeGrid as Grid,
    GridChildComponentProps
} from "react-window";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton";
import Label from "../label/Label";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Divider from "@mui/material/Divider";
import { formatDateTime, formatInteger } from "shared/util/format";
import {
    CarCardDetailProp,
    iconMap,
    loadImage,
    VehicleItem
} from "./VirtualizedVehicleList";

interface VirtualizedVehicleGridProps {
    items: VehicleItem[];
}

const columnWidth = 340;
const defaultRowHeight = 100;
const expandedRowHeight = 300;
const color = "#003E51";

const VirtualizedVehicleGrid: React.FC<VirtualizedVehicleGridProps> = ({
    items
}) => {
    const [expanded, setExpanded] = useState<{ [key: number]: boolean }>(
        items.reduce((acc, _, idx) => ({ ...acc, [idx]: false }), {})
    );

    const [columnCount, setColumnCount] = useState<number>(3); // Default column count
    const gridRef = useRef<Grid>(null);

    useEffect(() => {
        // Handle resize
        const updateColumnCount = () => {
            const newColumnCount =
                Math.floor(window.innerWidth / columnWidth) || 1;
            setColumnCount(newColumnCount);
            if (gridRef.current) {
                gridRef.current.resetAfterIndices({
                    columnIndex: 0,
                    rowIndex: 0,
                    shouldForceUpdate: true
                });
            }
        };

        window.addEventListener("resize", updateColumnCount);
        updateColumnCount(); // Initial setup

        return () => {
            window.removeEventListener("resize", updateColumnCount);
        };
    }, []);

    const getRowHeight = (index: number) =>
        expanded[index] ? expandedRowHeight : defaultRowHeight;

    const toggleAccordion = (index: number) => {
        setExpanded((prev) => ({
            ...prev,
            [index]: !prev[index]
        }));
    };

    const Cell: React.FC<GridChildComponentProps> = ({
        columnIndex,
        rowIndex,
        style,
        data
    }) => {
        const { items, columnCount } = data as {
            items: VehicleItem[];
            columnCount: number;
        };
        const index = rowIndex * columnCount + columnIndex;

        if (index >= items.length) return null;

        const item = items[index];
        const safeHeight = (Number(style.height) ?? 0) - 10; // Adjust for margin

        const [isLoading, setIsLoading] = useState<boolean>(false);
        const [carImage, setCarImage] = useState<string>("");

        const detailItems: CarCardDetailProp[] = [
            {
                title: "เวลา",
                content: item?.timestamp ? formatDateTime(item.timestamp) : "-",
                icon: iconMap.time
            },
            {
                title: "สถานที่",
                content: item?.location,
                icon: iconMap.location
            },
            { title: "คนขับ", content: item?.driver, icon: iconMap.driver },
            {
                title: "เลขไมล์",
                content: item?.distance
                    ? `${formatInteger(item.distance)} ก.ม.`
                    : "-",
                icon: iconMap.mile
            },
            {
                title: "ความเร็ว",
                content: `${item.speed} ก.ม.`,
                icon: iconMap.speed
            },
            {
                title: "อุณหภูมิ",
                content: item?.temperature
                    ? `${item.temperature} เซลเซียส`
                    : "-",
                icon: iconMap.temp
            },
            {
                title: "เชื้อเพลิง",
                content: item?.fuel ? `${item.fuel} ลิตร` : "-",
                icon: iconMap.oil
            },
            {
                title: "เหตุการณ์",
                content: item?.evtDesc || "-",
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
                        const icon = await loadImage(item.vehicleType);
                        setCarImage(icon);
                    } catch (error) {
                        console.error("Failed to load image", error);
                    } finally {
                        setIsLoading(false);
                    }
                }
            };

            fetchImage();
        }, [item.vehicleType]);

        return (
            <div
                key={`box-accordion-${index}`}
                style={{
                    ...style,
                    width: columnWidth - 10,
                    marginLeft: 5,
                    marginRight: 5,
                    height: safeHeight,
                    boxSizing: "border-box"
                }}
            >
                <Accordion
                    key={`accordion-${index}`}
                    expanded={expanded[index]}
                    onChange={() => toggleAccordion(index)}
                    TransitionProps={{ unmountOnExit: true }}
                >
                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                        <Box className="flex flex-row">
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
                                    sx={{ width: "210px" }}
                                    text={item.registration}
                                    color={color}
                                    className="font-semibold"
                                />
                                <Label text={item.customerName} color={color} />
                            </Box>
                        </Box>
                    </AccordionSummary>
                    <AccordionDetails>
                        <List>
                            {detailItems.map((detail, idx) => (
                                <React.Fragment key={idx}>
                                    <ListItem>
                                        <ListItemIcon>
                                            <img
                                                src={detail.icon}
                                                width={28}
                                                height={28}
                                                alt={detail.title}
                                            />
                                        </ListItemIcon>
                                        <ListItemText
                                            primary={`${detail.title}: ${detail.content}`}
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

    return (
        <Grid
            ref={gridRef}
            columnCount={columnCount}
            columnWidth={() => columnWidth}
            height={window.innerHeight - 200}
            rowCount={Math.ceil(items.length / columnCount)}
            rowHeight={getRowHeight}
            width={columnCount * columnWidth}
            itemData={{ items, columnCount }}
        >
            {Cell}
        </Grid>
    );
};

export default VirtualizedVehicleGrid;

