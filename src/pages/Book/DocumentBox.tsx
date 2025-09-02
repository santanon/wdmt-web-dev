import { Box, SxProps } from "@mui/material";
import Label from "components/components/label/Label";
type DocumentBoxProps = {
    config: DocumentBoxConfig[];
    defaultDIV?: string;
};

export interface DocumentBoxConfig {
    type?: "subtitle" | "image" | "div" | "subtitle-icon";
    text?: string;
    text2?: string;
    src?: string;
    className?: string;
    sx?: SxProps;
    sx2?: SxProps;
}

const DocumentBox = ({ config, defaultDIV = "h-8" }: DocumentBoxProps) => {
    return (
        <Box>
            {config?.length
                ? config?.map((o, i: number) => {
                      switch (o?.type) {
                          case "image":
                              return (
                                  <img
                                      key={`image-${i}-${o?.src}`}
                                      src={o?.src || ""}
                                      loading="lazy"
                                  />
                              );
                          case "div":
                              return (
                                  <div
                                      key={`div-${i}`}
                                      className={o?.className || defaultDIV}
                                  ></div>
                              );
                          case "subtitle-icon":
                              return (
                                  <Box
                                      key={`box-${i}-${o?.src}`}
                                      sx={{
                                          display: "flex",
                                          flexDirection: "row",
                                          gap: "5px"
                                      }}
                                  >
                                      <Label
                                          sx={o?.sx}
                                          text={o?.text || ""}
                                          type="subtitle"
                                          key={`subtitle-${i}-${o?.text}`}
                                      />
                                      <img
                                          key={`image-${i}-${o?.src}`}
                                          src={o?.src}
                                      />
                                      <Label
                                          sx={o?.sx2}
                                          text={o?.text2 || ""}
                                          type="subtitle"
                                          key={`subtitle-${i}-${o?.text2}`}
                                      />
                                  </Box>
                              );
                          default:
                              return (
                                  <Label
                                      sx={o?.sx}
                                      text={o?.text || ""}
                                      type="subtitle"
                                      key={`subtitle-${i}-${o?.text}`}
                                  />
                              );
                      }
                  })
                : null}
        </Box>
    );
};

export default DocumentBox;

