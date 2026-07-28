import React from "react";
import {
  FaVirus,
  FaHeartbeat,
  FaSkullCrossbones,
  FaChartLine,
  FaArrowUp,
  FaArrowDown,
} from "react-icons/fa";

const iconMap = {
  virus: <FaVirus className="text-4xl text-red-500" />,
  health: <FaHeartbeat className="text-4xl text-green-500" />,
  deaths: <FaSkullCrossbones className="text-4xl text-gray-700" />,
  prediction: <FaChartLine className="text-4xl text-blue-500" />,
};

const DiseaseCard = ({
  title,
  value,
  subtitle,
  icon = "virus",
  trend = 0,
  color = "red",
}) => {
  const colorClasses = {
    red: "border-red-500 bg-red-50",
    green: "border-green-500 bg-green-50",
    blue: "border-blue-500 bg-blue-50",
    yellow: "border-yellow-500 bg-yellow-50",
    purple: "border-purple-500 bg-purple-50",
  };

  return (
    <div
      className={`rounded-2xl shadow-lg p-6 border-l-4 ${
        colorClasses[color] || colorClasses.red
      } hover:shadow-2xl transition-all duration-300`}
    >
      <div className="flex justify-between items-center">
        <div>
          <p className="text-gray-500 text-sm font-medium">{title}</p>

          <h2 className="text-3xl font-bold mt-2 text-gray-800">
            {value}
          </h2>

          <p className="text-gray-500 mt-1 text-sm">
            {subtitle}
          </p>
        </div>

        <div>{iconMap[icon]}</div>
      </div>

      <div className="mt-6 flex items-center gap-2">
        {trend >= 0 ? (
          <>
            <FaArrowUp className="text-green-600" />

            <span className="text-green-600 font-semibold">
              +{trend}%
            </span>
          </>
        ) : (
          <>
            <FaArrowDown className="text-red-600" />

            <span className="text-red-600 font-semibold">
              {trend}%
            </span>
          </>
        )}

        <span className="text-gray-500 text-sm">
          compared to last week
        </span>
      </div>
    </div>
  );
};

export default DiseaseCard;