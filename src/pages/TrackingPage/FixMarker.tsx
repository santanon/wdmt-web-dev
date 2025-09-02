/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { axiosBaseInstance } from "shared/services/axiosService";

import place5 from "assets/icons/location-marker/place5.png";
import { OverlayView } from "@react-google-maps/api";

const FixMarker = () => {
    const [markers, setMarkers] = useState<any[]>([]);
    const callNewMarker = async () => {
        try {
            const res = await axiosBaseInstance.get(
                `${
                    import.meta.env.VITE_BASE_URL
                }/api/v1/tracking/markerwithprofile/17`
            );
            console.log(res);
            const { data, status } = res;
            if (status === 200) {
                console.log("===>>> FixMarker data ", data);
                setMarkers(
                    data?.result.map((o: any) => ({
                        ...o,
                        icon: place5,
                        position: {
                            lat: o?.lat,
                            lng: o?.lon
                        },
                        title: o?.markerDesc
                    }))
                );
            } else {
                console.log("set empty");
                setMarkers([]);
            }
        } catch (e) {
            console.log(
                `%c some thing wrong `,
                "color: red; font-weight: bold"
            );
        }
    };

    useEffect(() => {
        callNewMarker();
    }, []);

    return (
        <>
            {markers?.length
                ? markers?.map((m, index) => {
                      return (
                          <OverlayView
                              key={index}
                              position={m.position}
                              mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}
                          >
                              <div
                                  style={{
                                      position: "relative",
                                      display: "flex",
                                      flexDirection: "column",
                                      alignItems: "center"
                                  }}
                              >
                                  <img
                                      src={m.icon}
                                      alt="marker"
                                      style={{ width: "45px", height: "45px" }}
                                  />
                                  <div
                                      style={{
                                          backgroundColor: "white",
                                          borderRadius: "3px",
                                          padding: "2px 5px",
                                          marginTop: "5px",
                                          textAlign: "center",
                                          color: "black",
                                          fontSize: "12px",
                                          fontWeight: "bold",
                                          width: "100px"
                                      }}
                                  >
                                      {m.title}
                                  </div>
                              </div>
                          </OverlayView>
                      );
                  })
                : null}
        </>
    );
};

export default FixMarker;

