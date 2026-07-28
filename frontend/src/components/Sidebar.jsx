import React, { useState } from "react";
import { NavLink } from "react-router-dom";

import {
  FaBars,
  FaTachometerAlt,
  FaMapMarkedAlt,
  FaChartBar,
  FaRobot,
  FaVirus,
  FaHistory,
  FaDatabase,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);

  const menuItems = [
    {
      title: "Dashboard",
      path: "/",
      icon: <FaTachometerAlt />,
    },
    {
      title: "Prediction",
      path: "/prediction",
      icon: <FaRobot />,
    },
    {
      title: "Heat Map",
      path: "/heatmap",
      icon: <FaMapMarkedAlt />,
    },
    {
      title: "Analytics",
      path: "/analytics",
      icon: <FaChartBar />,
    },
    {
      title: "Disease History",
      path: "/history",
      icon: <FaHistory />,
    },
    {
      title: "Dataset",
      path: "/dataset",
      icon: <FaDatabase />,
    },
    {
      title: "Settings",
      path: "/settings",
      icon: <FaCog />,
    },
  ];

  return (
    <div
      className={`bg-gray-900 text-white h-screen transition-all duration-300 shadow-xl
      ${collapsed ? "w-20" : "w-72"}`}
    >
      {/* Header */}
      <div className="flex justify-between items-center p-5 border-b border-gray-700">
        {!collapsed && (
          <div className="flex items-center gap-3">
            <FaVirus className="text-red-500 text-3xl" />
            <div>
              <h1 className="font-bold text-lg">
                Disease AI
              </h1>

              <p className="text-xs text-gray-400">
                Prediction System
              </p>
            </div>
          </div>
        )}

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="text-xl hover:text-red-400 transition"
        >
          <FaBars />
        </button>
      </div>

      {/* Navigation */}
      <div className="mt-6">

        {menuItems.map((item, index) => (
          <NavLink
            key={index}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-4 px-5 py-4 mx-3 rounded-xl mb-2 transition-all duration-300
              ${
                isActive
                  ? "bg-red-500 text-white shadow-lg"
                  : "hover:bg-gray-800 text-gray-300"
              }`
            }
          >
            <span className="text-xl">{item.icon}</span>

            {!collapsed && (
              <span className="font-medium">
                {item.title}
              </span>
            )}
          </NavLink>
        ))}
      </div>

      {/* Bottom Section */}
      <div className="absolute bottom-0 w-full p-4 border-t border-gray-700">

        <button
          className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-red-500 transition"
        >
          <FaSignOutAlt className="text-lg" />

          {!collapsed && (
            <span>Logout</span>
          )}
        </button>

      </div>
    </div>
  );
};

export default Sidebar;