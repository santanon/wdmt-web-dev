/* eslint-disable react-hooks/exhaustive-deps */
import { GoogleMap, useLoadScript, Marker } from "@react-google-maps/api";

type MapCardProps = {
  width?: number | string;
  height?: number | string;
  zoom?: number;
  latitude?: number;
  longitude?: number;
};

const MapCard = ({
  width,
  height,
  zoom,
  latitude,
  longitude,
}: MapCardProps) => {
  const { isLoaded } = useLoadScript({
    googleMapsApiKey: import.meta.env.VITE_GOOGLEMAP_API,
  });

  width = width ?? "100%";
  height = height ?? "75vh";
  zoom = zoom ?? 12;

  const center = { lat: latitude ?? 13.736717, lng: longitude ?? 100.523186 };

  return (
    <>
      {" "}
      {isLoaded ? (
        <GoogleMap
          center={center}
          zoom={zoom}
          mapContainerStyle={{ width, height }}
        >
          <Marker position={center} />
        </GoogleMap>
      ) : null}
    </>
  );
};

export default MapCard;
