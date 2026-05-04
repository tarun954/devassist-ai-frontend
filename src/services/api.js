import axios from "axios";

const API_BASE_URL = "https://devassist-ai-backend-l36x.onrender.com";

export const analyzeLogs = async (logText) => {
  const res = await axios.post(`${API_BASE_URL}/api/analyze-log`, {
    logText,
  });

  return res.data;
};

export const optimizeApi = async (apiResponse) => {
  const res = await axios.post(`${API_BASE_URL}/api/optimize-api`, {
    apiResponse,
  });

  return res.data;
};

export const getHistory = async () => {
  const res = await axios.get(`${API_BASE_URL}/api/history`);
  return res.data;
};

export const clearHistory = async () => {
  const res = await axios.delete(`${API_BASE_URL}/api/history`);
  return res.data;
};