import React from "react";
import Charts from "../components/Charts";

const Analytics = () => {
  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-4xl font-bold text-gray-800">
          Disease Analytics
        </h1>

        <p className="text-gray-500 mt-2">
          AI-powered analysis of disease outbreaks across India.
        </p>
      </div>

      <Charts />

    </div>
  );
};

export default Analytics;