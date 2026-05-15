"use client";
import { useState, useEffect } from "react";

type AddressAutoCompleteProps = {
  label: string;
  resetTrigger?: number;
  onSelect: (addr: {
    latitude: number;
    longitude: number;
    address: string;
  }) => void;
};

const AddressAutoComplete = ({
  label,
  resetTrigger,
  onSelect,
}: AddressAutoCompleteProps) => {
  const [addressQuery, setAddressQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [suggestions, setSuggestions] = useState<
    {
      latitude: number;
      longitude: number;
      address: string;
    }[]
  >([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(addressQuery);
    }, 500);
    return () => clearTimeout(timer);
  }, [addressQuery]);

  useEffect(() => {
    setAddressQuery("");
    setDebouncedQuery("");
    setSuggestions([]);
  }, [resetTrigger]);

  useEffect(() => {
    const query = debouncedQuery.trim();
    if (!query) {
      setSuggestions([]);
      return;
    }

    const controller = new AbortController();

    const searchAddress = async () => {
      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
            query,
          )}&format=json&addressdetails=1&limit=5`,
          { signal: controller.signal },
        );
        const data: { lat: string; lon: string; display_name: string }[] =
          await response.json();
        const formattedSuggestions = data.map((item) => ({
          latitude: parseFloat(item.lat),
          longitude: parseFloat(item.lon),
          address: item.display_name,
        }));
        setSuggestions(formattedSuggestions);
      } catch (error) {
        if ((error as Error).name !== "AbortError") {
          console.error("Error fetching address suggestions:", error);
        }
      }
    };

    searchAddress();

    return () => {
      controller.abort();
    };
  }, [debouncedQuery]);

  const handleChange = (query: string) => {
    setAddressQuery(query);
  };

  const handleSelect = (suggestion: {
    latitude: number;
    longitude: number;
    address: string;
  }) => {
    setAddressQuery(suggestion.address);
    setSuggestions([]);
    onSelect(suggestion);
  };

  return (
    <div className="relative">
      <label>{label}</label>

      <input
        type="text"
        value={addressQuery}
        onChange={(e) => handleChange(e.target.value)}
        placeholder={`Search ${label}`}
        className="border-2 border-gray-200 w-full rounded-md mb-2 h-10 px-2"
      />

      {suggestions.length > 0 && (
        <ul className="absolute bg-white border w-full max-h-40 overflow-y-auto shadow-md z-10">
          {suggestions.map((place, index) => (
            <li
              key={index}
              onClick={() => handleSelect(place)}
              className="p-2 hover:bg-gray-100 cursor-pointer text-sm"
            >
              {place.address}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default AddressAutoComplete;
