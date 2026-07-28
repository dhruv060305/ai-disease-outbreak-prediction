import React from "react";
import PredictionForm from "../components/PredictionForm";

const Prediction = () => {
  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-4xl font-bold text-gray-800">
          Disease Prediction
        </h1>

        <p className="text-gray-500 mt-2">
          Predict disease outbreaks using the trained AI model.
        </p>
      </div>

      <PredictionForm />

    </div>
  );
};

export default Prediction;