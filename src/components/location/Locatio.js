// import React, { useState } from 'react';
// import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';

// const containerStyle = {
//   width: '100%',
//   height: '400px',
// };

// const defaultCenter = {
//   lat: 40.7128, // Default: New York City
//   lng: -74.0060,
// };

// const Locatio = () => {

//       const [center, setCenter] = useState(defaultCenter);
//   const [destination, setDestination] = useState('');

//     const handleInputChange = (e) => {
//     setDestination(e.target.value);
//   };

//    const navigateToLocation = async () => {
//     if (!destination) return;
//     try {
//       const response = await fetch(
//         `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(destination)}&key=YOUR_API_KEY`
//       );
//       const data = await response.json();
//       if (data.results.length > 0) {
//         const { lat, lng } = data.results[0].geometry.location;
//         setCenter({ lat, lng });
//       } else {
//         alert('Location not found');
//       }
//     } catch (error) {
//       console.error('Error fetching location:', error);
//       alert('Error finding location');
//     }
//   };

//   return (
//     <div>
//       <h2>Navigate to a Location</h2>
//       <input
//         type="text"
//         value={destination}
//         onChange={handleInputChange}
//         placeholder="Enter a location (e.g., Paris, France)"
//         style={{ padding: '8px', width: '300px' }}
//       />
//       <button onClick={navigateToLocation} style={{ padding: '8px 16px', marginLeft: '10px' }}>
//         Go
//       </button>
//       <LoadScript googleMapsApiKey="YOUR_API_KEY">
//         <GoogleMap mapContainerStyle={containerStyle} center={center} zoom={10}>
//           <Marker position={center} />
//         </GoogleMap>
//       </LoadScript>
//     </div>
//   )
// }

// export default Locatio
///////////////////////////////////////////////////////////////

///////////////////////////////////////
// import React from "react";
// import { APIProvider, Map, AdvancedMarker } from "@vis.gl/react-google-maps";

// const storeLocation = {
//   lat: 37.42216, // Example: Google's Amphitheatre address (replace with your store's latitude)
//   lng: -122.08427, // Replace with your store's longitude
// };

// const storeAddress = "1600 Amphitheatre Parkway, Mountain View, CA"; // Replace with your store's address

// const Locatio = () => {

//     // URL to open navigation to your store
//     const navigationUrl = `https://www.google.com/maps/dir/?api=1&destination=${storeLocation.lat},${storeLocation.lng}&dir_action=navigate`;

//     // Handle map click to open navigation
//     const handleMapClick = () => {
//         window.open(navigationUrl, '_blank', 'noopener,noreferrer');
//     };

//   return (
//         <div style={{ height: '400px', width: '100%' }}>
//             {/* <APIProvider apiKey="YOUR_GOOGLE_MAPS_API_KEY"> Replace with your API key */}
//                 <Map
//                     defaultCenter={storeLocation}
//                     defaultZoom={15}
//                     onClick={handleMapClick}
//                     style={{ height: '100%', width: '100%', cursor: 'pointer' }}
//                     mapId="YOUR_MAP_ID" // Optional: Create a Map ID in Google Cloud Console for custom styling
//                 >
//                     <AdvancedMarker position={storeLocation}>
//                         <div style={{
//                             backgroundColor: 'red',
//                             color: 'white',
//                             padding: '5px 10px',
//                             borderRadius: '5px',
//                             fontSize: '14px',
//                         }}>
//                             My Store
//                         </div>
//                     </AdvancedMarker>
//                 </Map>
//             {/* </APIProvider> */}
//         </div>
//     );
// };

// export default Locatio;
