/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
import {
    Circle,
    DirectionsRenderer,
    MarkerF,
    PolygonF,
    PolylineF
} from "@react-google-maps/api";
import { useEffect, useState } from "react";
import { getUserInfoKey } from "shared/util/localstorageUtil";
import { markerTypeList } from "../TrackingMarker/TrackingMarkerCreate";
import React from "react";

import place4 from "assets/icons/location-marker/place4.png";
import { axiosBaseInstance } from "shared/services/axiosService";

type MapShapeProps = {
    fleetId: any;
    isEdit?: boolean;
    cntZone: number;
    cntRoute: number;
    cntMarker: number;
    onShapeChange: (val: any) => void;
};

const MapShape = ({
    fleetId,
    isEdit,
    cntZone,
    cntRoute,
    cntMarker,
    onShapeChange
}: MapShapeProps) => {
    const baseURL = import.meta.env.VITE_BASE_URL;
    const directionsService = new google.maps.DirectionsService();

    const [zonePolygon, setZonePolygon] = useState<any[]>();
    const [zoneCircle, setZoneCircle] = useState<any[]>();
    const [markers, setMarkers] = useState<any[]>([]);
    const [routeList, setRouteList] = useState<any[]>([]);
    const [polyline, setPolyline] = useState<any[]>([]);

    const getZoneList = async (isMounted: boolean) => {
        try {
            const profileId = getUserInfoKey("profileId");
            const fleet = fleetId === 0 ? "" : fleetId;
            const response = await axiosBaseInstance.get(
                `${baseURL}/api/v1/tracking/zone/${profileId}?fleetId=${fleet}`
            );

            if (isMounted) {
                if (response.status === 200) {
                    const result: any[] = [...response.data.result];
                    const rawPolygon = result
                        .filter((o: any) => o?.clockwise === false)
                        .map((o: any) => ({
                            ...o,
                            paths: o?.details.map((e: any) => ({
                                lat: e.lat,
                                lng: e.lon
                            }))
                        }));
                    const rawCircle = result.filter(
                        (o: any) => o?.clockwise === true
                    );

                    setZonePolygon(rawPolygon);
                    setZoneCircle(rawCircle);
                    console.log("rawCircle ", rawCircle);
                    onShapeChange({ polygon: rawPolygon, circle: rawCircle });
                } else {
                    console.error(
                        "Failed to fetch customer list: Non-200 response"
                    );
                    setZonePolygon([]);
                    setZoneCircle([]);
                    onShapeChange({ polygon: [], circle: [] });
                }
            }
        } catch (error: any) {
            console.error("Failed to fetch zone list:", error);
            setZonePolygon([]);
            setZoneCircle([]);
            onShapeChange({ polygon: [], circle: [] });
        }
    };

    const getRouteList = async (isMounted: boolean) => {
        try {
            const profileId = getUserInfoKey("profileId");
            const fleet = fleetId === 0 ? "" : fleetId;
            const response = await axiosBaseInstance.get(
                `${
                    import.meta.env.VITE_BASE_URL
                }/api/v1/tracking/route/${profileId}?fleetId=${fleet}`
            );

            if (isMounted) {
                if (response.status === 200) {
                    const result: any[] = [...response.data.result];
                    // setRouteList(result);
                    const newRoute: any[] = [];
                    const newPolyline: any[] = [];
                    result.forEach(async (o: any) => {
                        if (
                            o?.routeType === "normal" ||
                            (!o?.routeType && o?.details?.length === 2)
                        ) {
                            const startObj = o?.details[0];
                            const endObj = o?.details[1];

                            const resultRoute = await directionsService.route({
                                origin: {
                                    lat: startObj?.lat,
                                    lng: startObj?.lon
                                },
                                destination: {
                                    lat: endObj?.lat,
                                    lng: endObj?.lon
                                },
                                travelMode: google.maps.TravelMode.DRIVING
                            });

                            newRoute.push({
                                routes: resultRoute,
                                color: o?.color
                            });
                        } else {
                            console.log("else");
                            newPolyline.push({
                                positions: o?.details?.map((o: any) => ({
                                    lat: o?.lat,
                                    lng: o?.lon
                                })),
                                color: o?.color
                            });
                        }
                    });
                    console.log("newPolyline ", newPolyline);
                    setRouteList(newRoute);
                    setPolyline(newPolyline);
                } else {
                    console.error(
                        "Failed to fetch customer list: Non-200 response"
                    );
                    setRouteList([]);
                    setPolyline([]);
                }
            }
        } catch (error: any) {
            console.error("Failed to fetch zone list:", error);
            if (isMounted) setRouteList([]);
            if (isMounted) setPolyline([]);
        }
    };

    const getMarkerList = async (isMounted: boolean) => {
        try {
            const profileId = getUserInfoKey("profileId");
            const fleet = fleetId === 0 ? "" : fleetId;
            const response = await axiosBaseInstance.get(
                `${baseURL}/api/v1/tracking/marker/${profileId}?fleetId=${fleet}`
            );

            if (isMounted) {
                const { status, data } = response;
                if (status === 200) {
                    const rawMarker = data?.result
                        ?.filter((o: any) => o?.visible)
                        ?.map((o: any) => {
                            const objIcon = markerTypeList.find(
                                (e: any) => e?.value === o?.markerType
                            );
                            return {
                                position: {
                                    lat: o?.lat,
                                    lng: o?.lon
                                },
                                icon: objIcon?.icon,
                                name: o?.markerDesc
                            };
                        });

                    setMarkers(rawMarker);
                } else {
                    setMarkers([]);
                }
            }
        } catch (error) {
            console.error("Failed to fetch zone list:", error);
            setMarkers([]);
        }
    };

    useEffect(() => {
        let isMounted = true;

        if (fleetId != 0) {
            getZoneList(isMounted);
            getRouteList(isMounted);
            getMarkerList(isMounted);
        }

        return () => {
            isMounted = false;
        };
    }, [fleetId]);

    useEffect(() => {
        let isMounted = true;
        if (fleetId != 0) getZoneList(isMounted);
        return () => {
            isMounted = false;
        };
    }, [cntZone]);
    useEffect(() => {
        let isMounted = true;
        if (fleetId != 0) getRouteList(isMounted);
        return () => {
            isMounted = false;
        };
    }, [cntRoute]);
    useEffect(() => {
        let isMounted = true;
        if (fleetId != 0) getMarkerList(isMounted);
        return () => {
            isMounted = false;
        };
    }, [cntMarker]);

    return (
        <React.Fragment key={"box-map-shape"}>
            {zonePolygon &&
                zonePolygon.map((o: any, index: number) => {
                    return (
                        <PolygonF
                            visible={true}
                            key={`polygon-${o.toString()}-${index}`}
                            paths={o.paths}
                            options={{
                                fillColor: o?.color || "red",
                                fillOpacity: 0.1,
                                strokeColor: o?.color || "red",
                                strokeOpacity: 1,
                                strokeWeight: 2,
                                clickable: isEdit ?? false,
                                draggable: isEdit ?? false,
                                editable: isEdit ?? false,
                                geodesic: isEdit ?? false,
                                zIndex: 1
                            }}
                        />
                    );
                })}

            {zoneCircle?.length ? (
                <>
                    {zoneCircle.map((o: any, index: number) => {
                        return (
                            <Circle
                                key={`circle-${o.toString()}-${index}`}
                                // Center of the circle
                                center={{
                                    lat: o?.lat,
                                    lng: o?.lon
                                }}
                                // Options for the circle
                                options={{
                                    strokeColor: o?.color,
                                    strokeOpacity: 0.4,
                                    strokeWeight: 4,
                                    fillColor: o?.color,
                                    fillOpacity: 0.15,
                                    clickable: isEdit ?? false,
                                    draggable: isEdit ?? false,
                                    editable: isEdit ?? false,
                                    visible: true,
                                    radius:
                                        o?.radian *
                                        (o?.meter === "km" ? 1000 : 1), // Radius in meters
                                    zIndex: 1
                                }}
                            />
                        );
                    })}
                </>
            ) : null}

            {markers?.length
                ? markers?.map((marker: any, index: number) => {
                      return (
                          <MarkerF
                              key={`marker-${marker.toString()}-${index}`}
                              position={marker?.position}
                              icon={{
                                  url: marker?.icon,
                                  scaledSize:
                                      marker.icon === place4
                                          ? new window.google.maps.Size(20, 80)
                                          : new window.google.maps.Size(45, 45)
                              }}
                              label={{
                                  text: marker?.name, // The text of the label
                                  color: "white",
                                  fontSize: "10px",
                                  fontWeight: "600",
                                  className: "mt-14 bg-cyan-700 p-1 rounded-xl"
                                  // Adjust positioning as needed
                              }}
                          />
                      );
                  })
                : null}

            {routeList.map((r, index) => (
                <DirectionsRenderer
                    key={`directionsrenderer-${r.toString()}-${index}`}
                    directions={r?.routes}
                    options={{
                        preserveViewport: true,
                        polylineOptions: {
                            strokeColor: r?.color ?? "#2196F3",
                            strokeOpacity: 0.8,
                            strokeWeight: 6
                        }
                    }}
                />
            ))}

            {polyline.map((poly, index) => {
                return (
                    <PolylineF
                        key={`polyline-route--${poly.toString()}-${index}`}
                        path={poly?.positions}
                        options={{
                            strokeColor: poly?.color ?? "#2196F3",
                            strokeWeight: 2,
                            clickable: false,
                            editable: false,
                            zIndex: 1
                        }}
                    />
                );
            })}
        </React.Fragment>
    );
};

export default MapShape;

