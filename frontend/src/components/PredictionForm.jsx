import React, { useState } from "react";
import { predictDisease } from "../api/api";

const PredictionForm = () => {
  const [formData, setFormData] = useState({
    week_of_outbreak: "1st week",
    state_ut: "Maharashtra",
    district: "Pune",
    cases: "",
    deaths: "",
    day: "",
    mon: "",
    year: "",
    preci: "",
    lai: "",
    temp: "",
  });

  const [result, setResult] = useState(null);

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const response = await predictDisease({
        week_of_outbreak: formData.week_of_outbreak,
        state_ut: formData.state_ut,
        district: formData.district,
        cases: Number(formData.cases),
        deaths: Number(formData.deaths),
        day: Number(formData.day),
        mon: Number(formData.mon),
        year: Number(formData.year),
        preci: Number(formData.preci),
        lai: Number(formData.lai),
        temp: Number(formData.temp),
      });

      setResult(response);
    } catch (error) {
      console.error(error);

      alert("Prediction failed.");
    }

    setLoading(false);
  };

  return (
    <div className="bg-white shadow-xl rounded-xl p-8">

      <h2 className="text-2xl font-bold mb-6">
        Disease Prediction
      </h2>

      <form
        onSubmit={handleSubmit}
        className="grid md:grid-cols-2 gap-5"
      >

        <input
          name="week_of_outbreak"
          placeholder="Week"
          value={formData.week_of_outbreak}
          onChange={handleChange}
          className="border rounded-lg p-3"
        />

        <input
          name="state_ut"
          placeholder="State"
          value={formData.state_ut}
          onChange={handleChange}
          className="border rounded-lg p-3"
        />

        <input
          name="district"
          placeholder="District"
          value={formData.district}
          onChange={handleChange}
          className="border rounded-lg p-3"
        />

        <input
          type="number"
          name="cases"
          placeholder="Cases"
          value={formData.cases}
          onChange={handleChange}
          className="border rounded-lg p-3"
        />

        <input
          type="number"
          name="deaths"
          placeholder="Deaths"
          value={formData.deaths}
          onChange={handleChange}
          className="border rounded-lg p-3"
        />

        <input
          type="number"
          name="day"
          placeholder="Day"
          value={formData.day}
          onChange={handleChange}
          className="border rounded-lg p-3"
        />

        <input
          type="number"
          name="mon"
          placeholder="Month"
          value={formData.mon}
          onChange={handleChange}
          className="border rounded-lg p-3"
        />

        <input
          type="number"
          name="year"
          placeholder="Year"
          value={formData.year}
          onChange={handleChange}
          className="border rounded-lg p-3"
        />

        <input
          type="number"
          step="0.01"
          name="preci"
          placeholder="Rainfall"
          value={formData.preci}
          onChange={handleChange}
          className="border rounded-lg p-3"
        />

        <input
          type="number"
          step="0.01"
          name="lai"
          placeholder="LAI"
          value={formData.lai}
          onChange={handleChange}
          className="border rounded-lg p-3"
        />

        <input
          type="number"
          step="0.01"
          name="temp"
          placeholder="Temperature"
          value={formData.temp}
          onChange={handleChange}
          className="border rounded-lg p-3"
        />

        <button
          type="submit"
          disabled={loading}
          className="md:col-span-2 bg-blue-600 text-white rounded-lg p-3 hover:bg-blue-700"
        >
          {loading ? "Predicting..." : "Predict Disease"}
        </button>

      </form>

      {result && (
        <div className="mt-8 bg-gray-100 rounded-lg p-6">

          <h2 className="text-2xl font-bold mb-4">
            Prediction Result
          </h2>

          <p>
            <strong>Disease:</strong>{" "}
            {result.predicted_disease}
          </p>

          <p>
            <strong>Confidence:</strong>{" "}
            {result.confidence}%
          </p>

          <p>
            <strong>Risk Level:</strong>{" "}
            {result.risk_level}
          </p>

          <h3 className="mt-4 font-bold">
            Disease Probabilities
          </h3>

          <div className="mt-3 space-y-2">

            {Object.entries(result.probabilities).map(
              ([disease, probability]) => (
                <div
                  key={disease}
                  className="flex justify-between"
                >
                  <span>{disease}</span>

                  <span>{probability}%</span>
                </div>
              )
            )}

          </div>

        </div>
      )}

    </div>
  );
};

export default PredictionForm;