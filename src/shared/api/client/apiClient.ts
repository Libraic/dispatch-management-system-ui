import axios, { type AxiosRequestConfig } from "axios";
import { HTTP_STATUS_UNAUTHORIZED } from "#/shared/api/constants/api.constants";
import { toApiError } from "#/shared/api/utils/api.utils";
import type { ApiError, ApiResponse } from "#/shared/types/api.types";
import { LOGIN } from "#/shared/routes/routes";
import { TOKEN_STORAGE_KEY } from "#/shared/utils/jwt.utils";

const PUBLIC_PATHS = [
  "/company-invitations/validate",
  "/auth/authenticate",
  "/api/companies/register",
];

const isPublicPath = (url?: string) =>
  PUBLIC_PATHS.some((path) => url?.includes(path));

const http = axios.create();

http.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_STORAGE_KEY);
  if (token && !isPublicPath(config.url)) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

/**
 * Every failed request is normalised into an {@link ApiError} here, so API functions never need a try-catch.
 * A 401 means the session is missing or expired: drop the token and send the user to log in again.
 * A 403 means the user is logged in but lacks permission, so it is left to the caller (see handleApiError).
 */
http.interceptors.response.use(
  (response) => response,
  (error) => {
    if (
      error.response?.status === HTTP_STATUS_UNAUTHORIZED &&
      !isPublicPath(error.config?.url)
    ) {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
      if (window.location.pathname !== LOGIN) {
        window.location.assign(LOGIN);
      }
    }
    return Promise.reject(toApiError(error));
  },
);

const request = <T>(config: AxiosRequestConfig): ApiResponse<T> =>
  http.request<T>(config).then(
    (response) => ({ ok: true, data: response.data }),
    (error: ApiError) => ({ ok: false, error }),
  );

/**
 * The HTTP client used by every API function. Each call resolves to a {@link Result} and never rejects.
 */
const api = {
  get: <T>(url: string, config?: AxiosRequestConfig) =>
    request<T>({ ...config, method: "GET", url }),
  post: <T>(url: string, data?: unknown, config?: AxiosRequestConfig) =>
    request<T>({ ...config, method: "POST", url, data }),
  put: <T>(url: string, data?: unknown, config?: AxiosRequestConfig) =>
    request<T>({ ...config, method: "PUT", url, data }),
  delete: <T>(url: string, config?: AxiosRequestConfig) =>
    request<T>({ ...config, method: "DELETE", url }),
};

export default api;
