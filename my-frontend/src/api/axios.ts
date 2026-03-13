import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("access_token"); // ✅ BON NOM

  if (token ) {
    config.headers.Authorization = `Bearer ${token}`; // ✅ BONNE VARIABLE
  }

  return config;
});

export default api;
