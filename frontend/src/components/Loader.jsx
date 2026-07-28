import React from "react";
import { FaVirus } from "react-icons/fa";

const Loader = () => {
  return (
    <div className="fixed inset-0 bg-white/90 dark:bg-gray-900/95 flex flex-col justify-center items-center z-50">

      {/* Animated Virus Icon */}
      <div className="relative">
        <div className="w-28 h-28 rounded-full border-4 border-red-200 animate-ping absolute"></div>

        <div className="w-28 h-28 rounded-full bg-red-500 flex items-center justify-center shadow-2xl">
          <FaVirus className="text-white text-5xl animate-spin" />
        </div>
      </div>

      {/* Title */}
      <h1 className="mt-8 text-3xl font-bold text-gray-800 dark:text-white">
        AI Disease Prediction
      </h1>

      <p className="mt-2 text-gray-500 dark:text-gray-300">
        Loading outbreak intelligence...
      </p>

      {/* Loading Dots */}
      <div className="flex gap-2 mt-6">
        <span className="w-3 h-3 bg-red-500 rounded-full animate-bounce"></span>
        <span
          className="w-3 h-3 bg-red-500 rounded-full animate-bounce"
          style={{ animationDelay: "0.2s" }}
        ></span>
        <span
          className="w-3 h-3 bg-red-500 rounded-full animate-bounce"
          style={{ animationDelay: "0.4s" }}
        ></span>
      </div>

      {/* Progress Bar */}
      <div className="mt-8 w-72 bg-gray-200 rounded-full h-2 overflow-hidden">
        <div className="h-full bg-red-500 animate-pulse w-3/4"></div>
      </div>
    </div>
  );
};

export default Loader;