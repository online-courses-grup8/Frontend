import { useMemo } from "react";

interface GoogleMapsParams {
  latitude?: number | null;
  longitude?: number | null;
  location?: string | null;
}

/**
 * A custom hook to generate the Google Maps Embed URL for an event.
 * 
 * @param {GoogleMapsParams} params - The latitude, longitude, and location name.
 * @returns {string} The formatted Google Maps embed URL.
 */
export const useGoogleMaps = ({ latitude, longitude, location }: GoogleMapsParams): string => {
  const mapEmbedUrl = useMemo(() => {
    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
    const defaultLocation = "İzmir";
    
    let mapQuery = "";
    
    if (latitude && longitude) {
      mapQuery = `${latitude},${longitude}`;
    } else {
      mapQuery = encodeURIComponent(location || defaultLocation);
    }

    return `https://www.google.com/maps/embed/v1/place?key=${apiKey}&q=${mapQuery}`;
  }, [latitude, longitude, location]);

  return mapEmbedUrl;
};
