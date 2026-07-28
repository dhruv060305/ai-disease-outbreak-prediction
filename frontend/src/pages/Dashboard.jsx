import React from "react";

import DiseaseCard from "../components/DiseaseCard";
import Statistics from "../components/Statistics";
import Charts from "../components/Charts";
import HeatMap from "../components/HeatMap";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Header */}

      <div className="mb-8">

        <h1 className="text-4xl font-bold text-gray-800">
          AI Disease Outbreak Prediction Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Monitor disease outbreaks, analyze trends, visualize hotspots,
          and predict future outbreaks using Artificial Intelligence.
        </p>

      </div>

      {/* Summary Cards */}

      <div className="grid xl:grid-cols-4 md:grid-cols-2 gap-6 mb-8">

        <DiseaseCard
          title="Total Cases"
          value="18,452"
          subtitle="Across India"
          icon="virus"
          trend={12}
          color="red"
        />

        <DiseaseCard
          title="Predicted Disease"
          value="Dengue"
          subtitle="Highest Probability"
          icon="prediction"
          trend={8}
          color="blue"
        />

        <DiseaseCard
          title="Recovered"
          value="17,120"
          subtitle="Recovered Patients"
          icon="health"
          trend={15}
          color="green"
        />

        <DiseaseCard
          title="Deaths"
          value="327"
          subtitle="Current Year"
          icon="deaths"
          trend={-3}
          color="yellow"
        />

      </div>

      {/* Statistics */}

      <div className="mb-8">
        <Statistics />
      </div>

      {/* Charts */}

      <div className="mb-8">
        <Charts />
      </div>

      {/* Heat Map */}

      <div className="mb-8">
        <HeatMap />
      </div>

      {/* Bottom Section */}

      <div className="grid lg:grid-cols-2 gap-6">

        {/* Recent Predictions */}

        <div className="bg-white rounded-xl shadow-lg p-6">

          <h2 className="text-2xl font-bold mb-5">
            Recent Predictions
          </h2>

          <table className="w-full">

            <thead>

              <tr className="border-b">

                <th className="text-left py-3">
                  District
                </th>

                <th className="text-left py-3">
                  Disease
                </th>

                <th className="text-left py-3">
                  Risk
                </th>

              </tr>

            </thead>

            <tbody>

              <tr className="border-b">

                <td className="py-3">
                  Mumbai
                </td>

                <td>
                  Dengue
                </td>

                <td className="text-red-600 font-bold">
                  94%
                </td>

              </tr>

              <tr className="border-b">

                <td className="py-3">
                  Pune
                </td>

                <td>
                  Malaria
                </td>

                <td className="text-orange-500 font-bold">
                  87%
                </td>

              </tr>

              <tr className="border-b">

                <td className="py-3">
                  Nashik
                </td>

                <td>
                  Typhoid
                </td>

                <td className="text-yellow-500 font-bold">
                  71%
                </td>

              </tr>

              <tr>

                <td className="py-3">
                  Nagpur
                </td>

                <td>
                  Cholera
                </td>

                <td className="text-green-600 font-bold">
                  48%
                </td>

              </tr>

            </tbody>

          </table>

        </div>

        {/* AI Insights */}

        <div className="bg-white rounded-xl shadow-lg p-6">

          <h2 className="text-2xl font-bold mb-5">
            AI Insights
          </h2>

          <div className="space-y-4">

            <div className="p-4 rounded-lg bg-red-50 border-l-4 border-red-500">

              <h3 className="font-semibold text-red-600">
                High Risk Alert
              </h3>

              <p className="text-gray-600 mt-1">
                Mumbai has the highest predicted outbreak
                probability for Dengue.
              </p>

            </div>

            <div className="p-4 rounded-lg bg-blue-50 border-l-4 border-blue-500">

              <h3 className="font-semibold text-blue-600">
                Weather Impact
              </h3>

              <p className="text-gray-600 mt-1">
                High rainfall and humidity are increasing
                mosquito-borne disease risk.
              </p>

            </div>

            <div className="p-4 rounded-lg bg-green-50 border-l-4 border-green-500">

              <h3 className="font-semibold text-green-600">
                Model Performance
              </h3>

              <p className="text-gray-600 mt-1">
                XGBoost achieved 94.7% prediction accuracy
                on historical outbreak data.
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Dashboard;