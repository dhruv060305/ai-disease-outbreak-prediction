import axios from "axios";

// ==========================================
// Axios Instance
// ==========================================

const API = axios.create({
  baseURL: "http://127.0.0.1:8000",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 100000000,
});

// ==========================================
// Prediction API
// ==========================================

export const predictDisease = async (data) => {
  const response = await API.post("/predict/", data);
  return response.data;
};

// ==========================================
// Heatmap API
// ==========================================

export const getHeatMap = async () => {
  const response = await API.get("/heatmap/");
  return response.data;
};

// ==========================================
// Statistics API
// ==========================================

export const getStatistics = async () => {
  const response = await API.get("/statistics/");
  return response.data;
};

// ==========================================
// Analysis API
// ==========================================

export const getAnalysis = async () => {
  const response = await API.get("/analysis/");
  return response.data;
};

// ==========================================

export default API;