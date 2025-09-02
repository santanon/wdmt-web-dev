import { Box, SxProps, Typography } from "@mui/material";
import { forwardRef } from "react";

type LabelProps = {
    text: string;
    type?: "header" | "title" | "subtitle" | "default";
    color?: string;
    className?: string;
    sx?: SxProps;
    required?: boolean;
};

const Label = forwardRef<HTMLSpanElement, LabelProps>(function Label(
    { text, type, color, sx, className, required },
    ref
) {
    return (
        <>
            <Box className="flex flex-row" sx={{ display: "flex", gap: "5px" }}>
                {type === "header" ? (
                    <Typography
                        ref={ref}
                        sx={sx}
                        className={`font-prompt text-2xl font-semibold leading-9 ${className}`}
                        style={{ color: color }}
                    >
                        {text}
                    </Typography>
                ) : type === "title" ? (
                    <Typography
                        ref={ref}
                        sx={sx}
                        className={`font-prompt text-lg font-semibold leading-7 ${className}`}
                        style={{ color: color }}
                    >
                        {text}
                    </Typography>
                ) : type === "subtitle" ? (
                    <Typography
                        ref={ref}
                        sx={sx}
                        className={`font-prompt text-lg font-normal leading-7 ${className}`}
                        style={{ color: color }}
                    >
                        {text}
                    </Typography>
                ) : (
                    <Typography
                        ref={ref}
                        sx={sx}
                        className={`font-prompt text-sm font-normal leading-7 ${className}`}
                        style={{ color: color }}
                    >
                        {text}
                    </Typography>
                )}
                {required ? (
                    <Typography
                        ref={ref}
                        className="ml-2 text-red-600"
                        sx={{ color: "red" }}
                    >
                        *
                    </Typography>
                ) : null}
            </Box>
        </>
    );
});

export default Label;

