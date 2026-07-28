import React from "react";
import HeatMap from "../components/HeatMap";

const Map = () => {
  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-4xl font-bold text-gray-800">
          Outbreak Heatmap
        </h1>

        <p className="text-gray-500 mt-2">
          Live AI prediction of disease risk across India.
        </p>
      </div>

      <HeatMap />

    </div>
  );
};

export default Map;