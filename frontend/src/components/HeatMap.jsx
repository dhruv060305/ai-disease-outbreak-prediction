import React, { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";

import { getHeatMap } from "../api/api";

const HeatMap = () => {
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHeatMap();
  }, []);

  const fetchHeatMap = async () => {
    try {
      const data = await getHeatMap();

      // Backend returns:
      // {
      //   total_locations: ...,
      //   locations: [...]
      // }

      if (data.locations) {
        setLocations(data.locations);
      } else {
        setLocations(data);
      }
    } catch (err) {
      console.error(err);

      // Demo Data
      setLocations([
        {
          state: "Maharashtra",
          district: "Mumbai (city)",
          latitude: 19.076,
          longitude: 72.8777,
          predicted_disease: "Dengue",
          confidence: 94,
          risk: "Very High",
        },
        {
          state: "Maharashtra",
          district: "Pune",
          latitude: 18.5204,
          longitude: 73.8567,
          predicted_disease: "Malaria",
          confidence: 72,
          risk: "High",
        },
        {
          state: "Delhi",
          district: "New Delhi",
          latitude: 28.6139,
          longitude: 77.209,
          predicted_disease: "Cholera",
          confidence: 58,
          risk: "Medium",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const getColor = (confidence) => {
    if (confidence >= 90) return "#dc2626";
    if (confidence >= 70) return "#ea580c";
    if (confidence >= 50) return "#eab308";
    return "#16a34a";
  };

  const getRadius = (confidence) => {
    return Math.max(8, confidence / 5);
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6 text-center">
        <h2 className="text-2xl font-bold">
          Loading Heatmap...
        </h2>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-5">

      <h2 className="text-2xl font-bold mb-4">
        Disease Outbreak Heat Map
      </h2>

      <MapContainer
        center={[22.9734, 78.6569]}
        zoom={5}
        scrollWheelZoom={true}
        style={{
          width: "100%",
          height: "650px",
          borderRadius: "15px",
        }}
      >
        <TileLayer
          attribution="OpenStreetMap"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {locations.map((location, index) => (
          <CircleMarker
            key={index}
            center={[
              location.latitude,
              location.longitude,
            ]}
            radius={getRadius(location.confidence)}
            fillColor={getColor(location.confidence)}
            color="#ffffff"
            weight={2}
            fillOpacity={0.8}
          >
            <Popup>
              <div className="space-y-2">

                <h2 className="font-bold text-lg">
                  {location.district}
                </h2>

                <p>
                  <strong>State:</strong> {location.state}
                </p>

                <p>
                  <strong>Predicted Disease:</strong>{" "}
                  {location.predicted_disease}
                </p>

                <p>
                  <strong>Confidence:</strong>{" "}
                  {location.confidence}%
                </p>

                <p>
                  <strong>Risk Level:</strong>{" "}
                  <span className="font-bold">
                    {location.risk}
                  </span>
                </p>

              </div>
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>

      <div className="flex justify-center gap-6 mt-5 flex-wrap">

        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-full bg-red-600"></div>
          <span>Very High</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-full bg-orange-600"></div>
          <span>High</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-full bg-yellow-500"></div>
          <span>Medium</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-full bg-green-600"></div>
          <span>Low</span>
        </div>

      </div>
    </div>
  );
};

export default HeatMap;