import { Box } from "@mui/material";

type YoutubeBoxProps = {
    videoId: string;
    allowFullScreen?: boolean;
};

const YoutubeBox = ({ videoId, allowFullScreen = true }: YoutubeBoxProps) => {
    return (
        <Box
            sx={{
                position: "relative",
                paddingTop: "56.25%" // This creates a 16:9 aspect ratio
            }}
        >
            <iframe
                src={`https://www.youtube.com/embed/${videoId}?modestbranding=1&rel=0&controls=1`}
                title="YouTube video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen={allowFullScreen}
                style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    border: 0
                }}
            />
        </Box>
    );
};

export default YoutubeBox;

