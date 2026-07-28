import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";

import { getAnalysis } from "../api/api";

const COLORS = [
  "#3B82F6",
  "#10B981",
  "#F59E0B",
  "#EF4444",
  "#8B5CF6",
  "#EC4899",
  "#14B8A6",
  "#6366F1",
  "#F97316",
];

const Charts = () => {
  const [analysis, setAnalysis] = useState({
    disease_distribution: [],
    monthly_cases: [],
    state_cases: [],
    top_districts: [],
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAnalysis();
  }, []);

  const loadAnalysis = async () => {
    try {
      const data = await getAnalysis();

      setAnalysis({
        disease_distribution: data.disease_distribution || [],
        monthly_cases: data.monthly_cases || [],
        state_cases: data.state_cases || [],
        top_districts: data.top_districts || [],
      });
    } catch (error) {
      console.error(error);

      // Demo Data
      setAnalysis({
        disease_distribution: [
          { name: "Dengue", cases: 5200 },
          { name: "Malaria", cases: 3200 },
          { name: "Cholera", cases: 1600 },
          { name: "Typhoid", cases: 900 },
        ],
        monthly_cases: [
          { month: 1, cases: 120 },
          { month: 2, cases: 180 },
          { month: 3, cases: 260 },
          { month: 4, cases: 430 },
          { month: 5, cases: 650 },
          { month: 6, cases: 840 },
          { month: 7, cases: 1030 },
          { month: 8, cases: 940 },
          { month: 9, cases: 700 },
          { month: 10, cases: 510 },
          { month: 11, cases: 330 },
          { month: 12, cases: 220 },
        ],
        state_cases: [
          { state: "Maharashtra", cases: 4300 },
          { state: "Gujarat", cases: 3100 },
          { state: "Delhi", cases: 2500 },
          { state: "Karnataka", cases: 1800 },
          { state: "Tamil Nadu", cases: 1500 },
        ],
        top_districts: [],
      });
    }

    setLoading(false);
  };

  if (loading) {
    return (
      <div className="text-center text-2xl font-bold py-10">
        Loading Charts...
      </div>
    );
  }

  return (
    <div className="grid lg:grid-cols-2 gap-8">

      {/* Disease Distribution */}

      <div className="bg-white p-5 rounded-xl shadow">

        <h2 className="text-xl font-bold mb-5">
          Disease Distribution
        </h2>

        <ResponsiveContainer width="100%" height={350}>
          <PieChart>

            <Pie
              data={analysis.disease_distribution}
              dataKey="cases"
              nameKey="name"
              outerRadius={120}
              label
            >
              {analysis.disease_distribution.map((entry, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>

            <Tooltip />

            <Legend />

          </PieChart>
        </ResponsiveContainer>

      </div>

      {/* Monthly Trend */}

      <div className="bg-white p-5 rounded-xl shadow">

        <h2 className="text-xl font-bold mb-5">
          Monthly Cases
        </h2>

        <ResponsiveContainer width="100%" height={350}>

          <LineChart data={analysis.monthly_cases}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip />

            <Legend />

            <Line
              dataKey="cases"
              stroke="#3B82F6"
              strokeWidth={3}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

      {/* State Wise */}

      <div className="bg-white p-5 rounded-xl shadow lg:col-span-2">

        <h2 className="text-xl font-bold mb-5">
          Top States by Cases
        </h2>

        <ResponsiveContainer width="100%" height={400}>

          <BarChart data={analysis.state_cases}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="state" />

            <YAxis />

            <Tooltip />

            <Legend />

            <Bar
              dataKey="cases"
              fill="#10B981"
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
};

export default Charts;