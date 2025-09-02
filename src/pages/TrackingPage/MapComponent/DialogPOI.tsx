/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect } from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    TextField,
    DialogActions,
    Button,
    List,
    ListItem,
    ListItemText,
    CircularProgress,
    Box,
    Radio,
    RadioGroup,
    FormControlLabel,
    FormControl,
    FormLabel,
    Typography
} from "@mui/material";
// import { useLoadScript } from "@react-google-maps/api";
import { AlertError } from "shared/services/alertService";
import { useTranslation } from "react-i18next";

type DialogPOIProp = {
    open: boolean;
    handleClose: () => void;
    onSelectPOI: (name: string, lat: number, lng: number) => void; // Callback to send data to the parent
};

const DialogPOI = ({ open, handleClose, onSelectPOI }: DialogPOIProp) => {
    // const { isLoaded } = useLoadScript({
    //     googleMapsApiKey: import.meta.env.VITE_GOOGLEMAP_API,
    //     libraries: ["places"]
    // });
    const { t } = useTranslation();

    const [searchTerm, setSearchTerm] = useState("");
    const [lat, setLat] = useState("");
    const [lng, setLng] = useState("");
    const [results, setResults] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm);
    const [searchMode, setSearchMode] = useState<"poi" | "latlng">("poi"); // To switch between modes
    const [error, setError] = useState<string | null>(null); // State to hold validation errors

    // Debounce search term to avoid rapid API calls
    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedSearchTerm(searchTerm);
        }, 500); // 500ms debounce

        return () => {
            clearTimeout(handler);
        };
    }, [searchTerm]);

    // Trigger search when debouncedSearchTerm changes
    useEffect(() => {
        if (debouncedSearchTerm && searchMode === "poi") {
            handleSearch(debouncedSearchTerm);
        }
    }, [debouncedSearchTerm, searchMode]);

    useEffect(() => {
        return () => {
            setError(null);
        };
    }, []);

    const handleSearch = (searchQuery: string) => {
        setLoading(true);
        const map = new window.google.maps.Map(document.createElement("div")); // Create a dummy map
        const service = new window.google.maps.places.PlacesService(map);
        const request = {
            query: searchQuery,
            fields: ["name", "formatted_address", "geometry"]
        };

        service.textSearch(request, (results, status) => {
            setLoading(false);
            if (status === window.google.maps.places.PlacesServiceStatus.OK) {
                setResults(results || []);
            } else {
                setResults([]);
            }
        });
    };

    const handleLatLngSearch = () => {
        const latNum = parseFloat(lat);
        const lngNum = parseFloat(lng);

        // Validate latitude and longitude
        if (isNaN(latNum) || latNum < -90 || latNum > 90) {
            setError("Latitude must be a valid number between -90 and 90.");
            return;
        }
        if (isNaN(lngNum) || lngNum < -180 || lngNum > 180) {
            setError("Longitude must be a valid number between -180 and 180.");
            return;
        }

        setError(null); // Clear any previous errors

        // Call Google Places API using lat and lng
        const map = new window.google.maps.Map(document.createElement("div")); // Dummy map
        const service = new window.google.maps.places.PlacesService(map);
        const request = {
            location: new window.google.maps.LatLng(latNum, lngNum),
            radius: 500 // Search within 500 meters radius
        };

        setLoading(true);
        service.nearbySearch(request, (results, status) => {
            setLoading(false);
            if (status === window.google.maps.places.PlacesServiceStatus.OK) {
                if (results?.length) {
                    const place = results[0]; // Get the first result
                    if (place.geometry && place.geometry.location) {
                        const name = "";
                        onSelectPOI(name, latNum, lngNum); // Send data to parent
                        handleClose();
                    } else {
                        console.error("Invalid place data", place);
                        AlertError("เกิดข้อผิดพลาด", "ไม่พบตำแหน่ง");
                    }
                } else {
                    setError("No places found near the provided coordinates.");
                }
            } else {
                setError("Error occurred while searching places.");
            }
        });
    };

    const handleSelectPOI = (place: any) => {
        if (place.geometry && place.geometry.location) {
            const lat = place.geometry.location.lat();
            const lng = place.geometry.location.lng();
            const name = place.name;
            onSelectPOI(name, lat, lng);
            handleClose();
        } else {
            console.error("Invalid place data", place);
            AlertError("เกิดข้อผิดพลาด", "ไม่พบตำแหน่ง");
        }
    };

    return (
        <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
            <DialogTitle>{t("dialog-location-search-location")}</DialogTitle>
            <DialogContent>
                <FormControl component="fieldset">
                    <FormLabel component="legend">
                        {t("dialog-location-search-mode")}
                    </FormLabel>
                    <RadioGroup
                        row
                        aria-label="search mode"
                        name="search-mode"
                        value={searchMode}
                        onChange={(e) =>
                            setSearchMode(e.target.value as "poi" | "latlng")
                        }
                    >
                        <FormControlLabel
                            value="poi"
                            control={<Radio />}
                            label={t("dialog-location-search-poi")}
                        />
                        <FormControlLabel
                            value="latlng"
                            control={<Radio />}
                            label={t("dialog-location-search-lat-lng")}
                        />
                    </RadioGroup>
                </FormControl>

                {searchMode === "poi" ? (
                    <>
                        <TextField
                            label={t("dialog-location-search-location")}
                            variant="outlined"
                            fullWidth
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{ marginTop: "16px" }}
                        />
                        {loading ? (
                            <Box display="flex" justifyContent="center" my={2}>
                                <CircularProgress />
                            </Box>
                        ) : (
                            <List
                                style={{ maxHeight: "400px", overflow: "auto" }}
                            >
                                {results.map((place, index) => (
                                    <ListItem
                                        key={index}
                                        button
                                        onClick={() => handleSelectPOI(place)}
                                    >
                                        <ListItemText
                                            primary={place.name}
                                            secondary={place.formatted_address}
                                        />
                                    </ListItem>
                                ))}
                            </List>
                        )}
                    </>
                ) : (
                    <Box display="flex" flexDirection="column" mt={2} gap={2}>
                        <TextField
                            label={t("report-export-header-lat")}
                            variant="outlined"
                            value={lat}
                            onChange={(e) => setLat(e.target.value)}
                            fullWidth
                            error={!!error && error.includes("Latitude")}
                            helperText={
                                error?.includes("Latitude") ? error : ""
                            }
                        />
                        <TextField
                            label={t("report-export-header-lon")}
                            variant="outlined"
                            value={lng}
                            onChange={(e) => setLng(e.target.value)}
                            fullWidth
                            error={!!error && error.includes("Longitude")}
                            helperText={
                                error?.includes("Longitude") ? error : ""
                            }
                        />
                        {error &&
                            !error.includes("Latitude") &&
                            !error.includes("Longitude") && (
                                <Typography color="error">{error}</Typography>
                            )}
                        <Button
                            variant="contained"
                            color="primary"
                            onClick={handleLatLngSearch}
                            style={{ marginTop: "16px" }}
                        >
                            {t("dialog-location-search-lat-lng")}
                        </Button>
                        {loading ? (
                            <Box display="flex" justifyContent="center" my={2}>
                                <CircularProgress />
                            </Box>
                        ) : null}
                    </Box>
                )}
            </DialogContent>
            <DialogActions>
                <Button onClick={handleClose}>{t("close")}</Button>
            </DialogActions>
        </Dialog>
    );
};

export default DialogPOI;

