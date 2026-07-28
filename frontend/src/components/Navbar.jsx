import React from "react";
import {
  FaBell,
  FaMoon,
  FaSun,
  FaVirus,
  FaUserCircle,
} from "react-icons/fa";

const Navbar = ({ darkMode, setDarkMode }) => {
  return (
    <nav className="w-full h-16 bg-white dark:bg-gray-900 shadow-md flex items-center justify-between px-6 sticky top-0 z-50">

      {/* Left Section */}
      <div className="flex items-center gap-3">

        <div className="bg-red-500 p-2 rounded-lg">
          <FaVirus className="text-white text-2xl" />
        </div>

        <div>
          <h1 className="text-xl font-bold text-gray-800 dark:text-white">
            Disease AI
          </h1>

          <p className="text-xs text-gray-500 dark:text-gray-300">
            Outbreak Prediction System
          </p>
        </div>
      </div>

      {/* Center Navigation */}

      <div className="hidden lg:flex items-center gap-8">

        <a
          href="/"
          className="font-medium text-gray-600 hover:text-red-500 transition"
        >
          Dashboard
        </a>

        <a
          href="/prediction"
          className="font-medium text-gray-600 hover:text-red-500 transition"
        >
          Prediction
        </a>

        <a
          href="/map"
          className="font-medium text-gray-600 hover:text-red-500 transition"
        >
          Heat Map
        </a>

        <a
          href="/analytics"
          className="font-medium text-gray-600 hover:text-red-500 transition"
        >
          Analytics
        </a>

      </div>

      {/* Right Section */}

      <div className="flex items-center gap-5">

        {/* Theme Button */}

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="text-xl text-gray-700 dark:text-white hover:text-yellow-400 transition"
        >
          {darkMode ? <FaSun /> : <FaMoon />}
        </button>

        {/* Notification */}

        <div className="relative cursor-pointer">

          <FaBell className="text-xl text-gray-700 dark:text-white" />

          <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full h-5 w-5 flex justify-center items-center text-xs">
            3
          </span>

        </div>

        {/* User */}

        <div className="flex items-center gap-2 cursor-pointer">

          <FaUserCircle className="text-3xl text-blue-500" />

          <div className="hidden md:block">

            <h3 className="text-sm font-semibold dark:text-white">
              Admin
            </h3>

            <p className="text-xs text-gray-500">
              Disease Analyst
            </p>

          </div>

        </div>

      </div>

    </nav>
  );
};

export default Navbar;