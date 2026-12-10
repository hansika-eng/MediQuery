
import axios from "axios";

// Create a browser-specific ID.
const getClientId = () => {
  let clientId = localStorage.getItem("mediquery_client_id");

  if (!clientId) {
    clientId = crypto.randomUUID();
    localStorage.setItem("mediquery_client_id", clientId);
  }

  return clientId;
};

// Use the deployed backend URL when configured.
// Otherwise, use the local backend.
const API = axios.create({
  baseURL:
    import.meta.env.VITE_API_BASE_URL ||
    "http://127.0.0.1:8000/api",
});

// Attach the browser ID to every API request.
API.interceptors.request.use((config) => {
  config.headers["X-Client-ID"] = getClientId();
  return config;
});

// Upload and analyse a medical report.
export const uploadMedicalReport = async (
  file,
  reportType = "blood_test"
) => {
  const formData = new FormData();

  formData.append("file", file);
  formData.append("report_type", reportType);

  const response = await API.post("/upload", formData);

  return response.data;
};

// Retrieve saved reports.
export const getReports = async () => {
  const response = await API.get("/reports");
  return response.data;
};

// Retrieve one saved report.
export const getReportById = async (reportId) => {
  const response = await API.get(`/reports/${reportId}`);
  return response.data;
};

// Generate personalized wellness recommendations.
export const generateWellnessRecommendations = async (
  reportId,
  language
) => {
  const response = await API.post("/wellness", {
    report_id: reportId,
    language: language,
  });

  return response.data;
};

export default API;
