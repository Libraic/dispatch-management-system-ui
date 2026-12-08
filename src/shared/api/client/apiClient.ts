import axios from "axios";

const api = axios.create();

const PUBLIC_PATHS = [
  "/company-invitations/validate",
  "/auth/authenticate",
  "/api/companies/register",
];

api.interceptors.request.use((config) => {
  const isPublic = PUBLIC_PATHS.some((p) => config.url?.includes(p));
  const token = localStorage.getItem("token");
  if (token && !isPublic) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
