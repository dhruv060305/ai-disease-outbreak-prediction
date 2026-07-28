import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Loader from "./components/Loader";

import Dashboard from "./pages/Dashboard";
import Prediction from "./pages/Prediction";
import Analytics from "./pages/Analytics";
import Map from "./pages/Map";

function App() {
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <BrowserRouter>
      <div
        className={`${
          darkMode ? "dark bg-gray-900" : "bg-gray-100"
        } min-h-screen`}
      >
        <div className="flex">
          {/* Sidebar */}
          <Sidebar />

          {/* Main Content */}
          <div className="flex-1 flex flex-col">

            {/* Navbar */}
            <Navbar
              darkMode={darkMode}
              setDarkMode={setDarkMode}
            />

            {/* Page Content */}
            <main className="flex-1 p-6 overflow-y-auto">

              <Routes>

                <Route
                  path="/"
                  element={<Dashboard />}
                />

                <Route
                  path="/prediction"
                  element={<Prediction />}
                />

                <Route
                  path="/analytics"
                  element={<Analytics />}
                />

                <Route
                  path="/heatmap"
                  element={<Map />}
                />

              </Routes>

            </main>

          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;