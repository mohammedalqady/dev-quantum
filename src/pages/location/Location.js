// export default Location
import React, { useState, useEffect } from "react";
import {
  GoogleMap,
  LoadScript,
  Marker,
  DirectionsService,
  DirectionsRenderer,
} from "@react-google-maps/api";

import styles from "../../styles/location.module.css";
const { conta, im1, title } = styles;

const containerStyle = {
  width: "100%",
  height: "400px",
};

const storeLocation = {
  //   lat: 25.3979, // Replace with the store's latitude
  //   lng: 55.5039, // Replace with the store's longitude
  lat: 25.3979,
  lng: 55.5039,
  //   25°23'53.8"N 55°30'12.0"E
};

const Locatio = ({ googleMapsApiKey }) => {
  const [userLocation, setUserLocation] = useState(null);
  const [directions, setDirections] = useState(null);
  const [error, setError] = useState(null);

  // Get user's current location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (err) => {
          setError(
            // "Unable to retrieve your location. Please enter it manually."
            ""
          );
          console.error(err);
        }
      );
    } else {
      setError("Geolocation is not supported by this browser.");
    }
  }, []);

  // Callback for DirectionsService
  const directionsCallback = (response) => {
    if (response !== null) {
      if (response.status === "OK") {
        setDirections(response);
      } else {
        setError("Unable to fetch directions.");
        console.error("Directions request failed due to " + response.status);
      }
    }
  };

  return (
    <div className={conta}>
      <h3 className={title}>Navigate to Our Store</h3>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {/* <LoadScript googleMapsApiKey="AIzaSyCx3n09Zpghadz7-CH2BP3wW-yq9UcH5M8"> */}
        <LoadScript googleMapsApiKey={googleMapsApiKey}>
        <GoogleMap
          mapContainerStyle={containerStyle}
          center={storeLocation}
          zoom={13}
        >
          {/* Marker for store location */}
          <Marker position={storeLocation} label="Store" />

          {/* Directions rendering */}
          {userLocation && directions && (
            <DirectionsRenderer
              options={{
                directions: directions,
              }}
            />
          )}

          {/* Fetch directions if user location is available */}
          {userLocation && !directions && (
            <DirectionsService
              options={{
                destination: storeLocation,
                origin: userLocation,
                travelMode: "DRIVING", // Can also be 'WALKING', 'BICYCLING', or 'TRANSIT'
              }}
              callback={directionsCallback}
            />
          )}
        </GoogleMap>
      </LoadScript>

      {/* Optional: Input for manual location entry */}
      <div>
        {/* <h3>Enter Your Location Manually</h3> */}
        {/* <input
          type="text"
          placeholder="Enter your address"
          onChange={(e) => {
            // You can integrate Google Places API here to convert address to coordinates
            console.log('Manual address:', e.target.value);
          }}
        /> */}
      </div>
    </div>
  );
};

export default Locatio;