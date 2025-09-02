import {
  Button,
  Avatar,
  Popover,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import flagTH from "assets/FlagsTH.png";
import flagEN from "assets/FlagsEN.png";
import flagZH from "assets/FlagsZH.jpeg";
import { getLang } from "shared/util/localstorageUtil";

const LangControl = () => {
  const [langEl, setLangEl] = useState<HTMLButtonElement | null>(null);
  const { i18n } = useTranslation();

  const handleLangClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    setLangEl(e.currentTarget);
  };

  const handleLangClose = () => {
    setLangEl(null);
  };

  const changeLanguage = (lang: any) => {
    i18n.changeLanguage(lang);
    handleLangClose();
  };

  useEffect(() => {
    const lang = getLang().toLowerCase();
    changeLanguage(lang === "cn" ? "zh" : lang);
  }, []);

  const langOpen = Boolean(langEl);
  const langId = langOpen ? "simpe-popover" : undefined;

  return (
    <>
      {" "}
      <Button
        sx={{ pl: 0, pr: 0 }}
        aria-describedby={langId}
        onClick={handleLangClick}
      >
        <Avatar
          sx={{ width: 32, height: 32 }}
          src={
            i18n.language === "en"
              ? flagEN
              : i18n.language === "zh"
              ? flagZH
              : flagTH
          }
        ></Avatar>
      </Button>
      <Popover
        id={langId}
        open={langOpen}
        anchorEl={langEl}
        onClose={handleLangClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
      >
        <List disablePadding>
          <ListItem disablePadding>
            <ListItemButton onClick={() => changeLanguage("th")}>
              <ListItemIcon>
                <Avatar src={flagTH} sx={{ width: 32, height: 32 }}></Avatar>
              </ListItemIcon>
              <ListItemText primary="ไทย" />
            </ListItemButton>
          </ListItem>
          <Divider />
          <ListItem disablePadding>
            <ListItemButton onClick={() => changeLanguage("en")}>
              <ListItemIcon>
                <Avatar src={flagEN} sx={{ width: 32, height: 32 }}></Avatar>
              </ListItemIcon>
              <ListItemText primary="English" />
            </ListItemButton>
          </ListItem>
          <Divider />
          {/* <ListItem disablePadding>
            <ListItemButton onClick={() => changeLanguage("zh")}>
              <ListItemIcon>
                <Avatar src={flagZH} sx={{ width: 32, height: 32 }}></Avatar>
              </ListItemIcon>
              <ListItemText primary="中国人" />
            </ListItemButton>
          </ListItem> */}
        </List>
      </Popover>
    </>
  );
};

export default LangControl;
