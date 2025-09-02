/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { OverlayView } from "@react-google-maps/api";
import { useMemo } from "react";

type MarkerRotateProps = {
    position: google.maps.LatLngLiteral;
    url: string;
    urlSelect: string;
    rotation: number;
    label: string;
    isActive?: boolean;
    onClick: (e: any) => void;
};

const MarkerRotate = ({
    position,
    url,
    urlSelect,
    rotation,
    label,
    isActive,
    onClick
}: MarkerRotateProps) => {
    const imgSize = {
        width: 50,
        height: 110
    };

    const styLayout: any = {
        display: "flex",
        flexDirection: "column",
        alignItems: "center"
    };

    const styImg = {
        width: `${imgSize.width}px`,
        height: `${imgSize.height}px`
    };

    const styLabel = {
        backgroundColor: "#003E51",
        fontSize: "14px",
        fontWeight: "400",
        color: "white",
        padding: "6px 10px 6px 10px",
        borderRadius: "8px",
        minWidth: "max-content"
    };

    const getPixelPositionOffset = (_width: number, _height: number) => {
        return {
            x: -(imgSize.width / 2),
            y: -(imgSize.height / 2)
        };
    };

    const overlayContent = useMemo(
        () => {
            return (
                <div
                    onClick={onClick}
                    // style={{
                    //   border: isActive ? "2px solid red" : "",
                    //   width: "max-content",
                    //   padding: "8px",
                    //   borderRadius: "8px",
                    //   transform: "translate(-50%, -60%)",
                    // }}
                >
                    <div style={styLayout}>
                        <div>
                            <img
                                src={isActive ? urlSelect : url}
                                style={{
                                    ...styImg,
                                    transform: `rotate(${rotation}deg)`
                                }}
                            />
                        </div>
                        <div style={styLabel}>{label}</div>
                    </div>
                </div>
            );
        },
        [url, rotation, label, onClick, isActive] // Add all relevant props to dependency array
    );

    return (
        <OverlayView
            position={position}
            mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}
            getPixelPositionOffset={getPixelPositionOffset}
        >
            {overlayContent}
        </OverlayView>
    );
};

export default MarkerRotate;

