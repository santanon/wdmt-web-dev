import React, { useState, useEffect } from "react";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";

type PlacesAutocompleteProps = {
  value: any;
  placeholder: string;
  onSelect: (coordinates: { lat: number; lng: number }) => void;
};

const PlacesAutocomplete: React.FC<PlacesAutocompleteProps> = ({
  value,
  placeholder,
  onSelect,
}) => {
  const [inputValue, setInputValue] = useState<string>(
    value ? `${value?.lat}, ${value?.lng}` : ""
  );
  const [options, setOptions] = useState<any[]>([]);

  useEffect(() => {
    let autocompleteService: google.maps.places.AutocompleteService | null =
      null;

    if (window.google && inputValue) {
      autocompleteService = new window.google.maps.places.AutocompleteService();
      autocompleteService.getPlacePredictions(
        { input: inputValue },
        (predictions, status) => {
          if (
            status === window.google.maps.places.PlacesServiceStatus.OK &&
            predictions
          ) {
            setOptions(predictions);
          } else {
            setOptions([]);
          }
        }
      );
    }

    return () => {
      autocompleteService = null;
    };
  }, [inputValue]);

  useEffect(() => {
    setInputValue(value ? `${value?.lat}, ${value?.lng}` : "");
  }, [value]);

  return (
    <Autocomplete
      freeSolo
      options={options}
      inputValue={inputValue}
      getOptionLabel={(option) =>
        typeof option === "string" ? option : option.description
      }
      onInputChange={(_event, newInputValue) => {
        setInputValue(newInputValue);
      }}
      onChange={(_event, newValue, reason) => {
        if (reason === "selectOption" && newValue && "place_id" in newValue) {
          const placesService = new window.google.maps.places.PlacesService(
            document.createElement("div")
          );
          placesService.getDetails(
            { placeId: newValue.place_id },
            (result, status) => {
              // Check if the result and the necessary nested properties exist
              if (
                status === window.google.maps.places.PlacesServiceStatus.OK &&
                result &&
                result.geometry &&
                result.geometry.location
              ) {
                const lat = result.geometry.location.lat();
                const lng = result.geometry.location.lng();
                // Now it's safe to use lat and lng
                onSelect({ lat, lng });
              }
            }
          );
        }
      }}
      renderInput={(params) => (
        <TextField
          {...params}
          variant="outlined"
          fullWidth
          margin="normal"
          placeholder={placeholder}
        />
      )}
      renderOption={(props, option) => <li {...props}>{option.description}</li>}
    />
  );
};

export default PlacesAutocomplete;
