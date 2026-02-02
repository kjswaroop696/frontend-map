// src/App.jsx
import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, GeoJSON } from 'react-leaflet';
import axios from 'axios';
import 'leaflet/dist/leaflet.css'; // ⚠️ Crucial for map styling
import './App.css';

function App() {
  const [geoData, setGeoData] = useState(null);

  // Fetch data when component loads
  useEffect(() => {
    axios.get('http://localhost:5000/api/districts')
      .then(response => {
        setGeoData(response.data);
      })
      .catch(error => {
        console.error("Error fetching map data:", error);
      });
  }, []);

  // Styling for the districts (Blue border, light blue fill)
  const mapStyle = {
    color: '#3388ff',
    weight: 2,
    opacity: 1,
    fillOpacity: 0.2
  };

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>

      <MapContainer center={[15.91, 79.74]} zoom={7} scrollWheelZoom={true} style={{ flex: '1 1 auto', width: '100%' }}>
      
      {/* 1. Base Map (OpenStreetMap) */}
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* 2. Your Database Data */}
      {geoData && (
        <GeoJSON 
          data={geoData} 
          style={mapStyle}
          onEachFeature={(feature, layer) => {
             // Show District Name on Click
             if(feature.properties && feature.properties.name) {
               layer.bindPopup(`<b>${feature.properties.name}</b>`);
             }
          }}
        />
      )}
      
    </MapContainer>
    </div>
  );
}

export default App;