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

import {
  Stack,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Box,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Skeleton,
} from "@mui/material";
import Label from "../label/Label";
import { formatDateTime, formatInteger } from "shared/util/format";
import "./CarCard.css";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import React, { useCallback, useEffect, useState } from "react";

const iconMap: any = {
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
  boat: car12,
};

const vehicleIconMap: any = {
  sedan: "sedan",
  pickup: "pickup",
  van: "van",
  truck: "truck",
  "truck-oil": "truck-oil",
  bus: "bus",
  motorcycle: "motorcycle",
  airplane: "airplane",
  boat: "boat",
};

const loadImage = async (vehicleType: string): Promise<string> => {
  const iconName = vehicleIconMap[vehicleType] || "pickup"; // Default to "pickup" if not found
  return iconMap[iconName];
};

type CarCardProp = {
  className?: string;
  detail?: any;
  onClick?: () => void;
  onLabelClick?: () => void;
};

const CarCard = React.memo(
  ({ className, detail, onClick, onLabelClick }: CarCardProp) => {
    const color = "#003E51";

    const [carImage, setCarImage] = useState<string>("");
    const [isLoading, setIsLoading] = useState<boolean>(true);

    const [expanded, setExpanded] = useState(false);

    const handleChange = useCallback(
      (panel: any) => (_event: any, isExpanded: boolean) => {
        setExpanded(isExpanded ? panel : false);
      },
      []
    );

    useEffect(() => {
      const fetchImage = async () => {
        if (detail?.vehicleType) {
          setIsLoading(true);
          try {
            const icon = await loadImage(detail.vehicleType); // Await the promise to resolve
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
    }, [detail?.vehicleType]);

    const detailItems: CarCardDetailProp[] = [
      {
        title: "เวลา",
        content: detail?.timestamp ? formatDateTime(detail.timestamp) : "-",
        icon: iconMap.time,
      },
      { title: "สถานที่", content: detail?.location, icon: iconMap.location },
      { title: "คนขับ", content: detail?.driver, icon: iconMap.driver },
      {
        title: "เลขไมล์",
        content: detail?.distance
          ? formatInteger(detail?.distance) + " ก.ม."
          : "-",
        icon: iconMap.mile,
      },
      {
        title: "ความเร็ว",
        content: detail?.speed + " ก.ม.",
        icon: iconMap.speed,
      },
      {
        title: "อุณหภูมิ",
        content: detail?.temperature ? detail?.temperature + " เซลเซียส" : "-",
        icon: iconMap.temp,
      },
      {
        title: "เชื้อเพลิง",
        content:
          detail?.fuel && detail?.fuel !== "-" ? detail?.fuel + " ลิตร" : "-",
        icon: iconMap.oil,
      },
      {
        title: "เหตุการณ์",
        content:
          detail?.evtDesc && detail?.evtDesc !== "-" ? detail?.evtDesc : "-",
        contentColor: detail?.evtColor,
        icon: iconMap.event,
      },
      {
        title: "สถานะเครื่องยนต์",
        content: detail?.isEngineOn ? "ติดเครื่อง" : "ดับเครื่อง",
        icon: detail?.isEngineOn ? iconMap.engineOn : iconMap.engineOff,
      },
    ];

    //ความเร็ว

    return (
      <>
        <Stack direction="column" spacing={2} className={className}>
          <Accordion
            onClick={onClick}
            onChange={handleChange("panel1")}
            sx={{ minWidth: "320px", width: "auto" }}
          >
            <AccordionSummary
              expandIcon={
                <ExpandMoreIcon
                  sx={{
                    ...(expanded ? {} : { marginRight: "16px" }),
                  }}
                />
              }
              aria-controls="panel1a-content"
              id="panel1a-header"
            >
              <Box className="flex flex-row ">
                <Box className="ml-2 mt-1 min-w-14 mr-3">
                  {isLoading ? (
                    <Skeleton variant="rectangular" width={40} height={40} />
                  ) : (
                    <img
                      className="fixed-height-img"
                      src={carImage}
                      alt="Vehicle"
                      onLoad={() => setIsLoading(false)}
                    />
                  )}
                </Box>
                <Box
                  className="flex flex-col"
                  onClick={(e: any) => {
                    e.preventDefault();
                    if (onLabelClick) onLabelClick();
                  }}
                >
                  <Label
                    sx={{
                      width: "210px",
                    }}
                    text={detail?.registration}
                    color={color}
                    className="font-semibold"
                  ></Label>
                  <Label text={detail?.customerName} color={color}></Label>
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
        </Stack>
      </>
    );
  }
);

export default CarCard;

type CarCardDetailProp = {
  title: string;
  content: string;
  contentColor?: string;
  icon: string;
  disableLi?: boolean;
};

export const CarCardDetail: React.FC<CarCardDetailProp> = React.memo(
  ({ title, content, contentColor, icon, disableLi }) => {
    return (
      <>
        <ListItem>
          <ListItemIcon>
            <img src={icon} width={28} height={28} alt={title} />
          </ListItemIcon>
          <Stack direction="row" spacing={1}>
            <ListItemText
              sx={{
                minWidth: "max-content",
              }}
              primary={` ${title}: `}
              primaryTypographyProps={{
                fontSize: "14px",
                fontWeight: 600,
              }}
            />
            <ListItemText
              primary={content}
              primaryTypographyProps={{
                fontSize: "14px",
                fontWeight: 400,
                color: contentColor,
              }}
            />
          </Stack>
        </ListItem>
        {!disableLi && <Divider component="li" />}
      </>
    );
  }
);
