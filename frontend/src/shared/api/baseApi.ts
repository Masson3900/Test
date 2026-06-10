import axios from "axios";
import { getAuth, clearAuth } from "../../modules/auth/store";
import { logger } from "../utils/logger";
import { showToast } from "../context/ToastContext";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000/api",
  withCredentials: true,
});

let refreshPromise: Promise<string> | null = null;

api.interceptors.request.use(
  (config) => {
    const auth = getAuth();
    if (auth?.token) {
      config.headers.Authorization = `Bearer ${auth.token}`;
    }
    const startTime = performance.now();
    (config as any).startTime = startTime;
    logger.info("API Request", `${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    logger.error("API Request Error", error.message);
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    const startTime = (response.config as any).startTime || 0;
    const duration = performance.now() - startTime;
    logger.info("API Response", `${response.config.method?.toUpperCase()} ${response.config.url} - ${duration.toFixed(2)}ms`);
    return response;
  },
  async (error) => {
    const startTime = (error.config as any)?.startTime || 0;
    const duration = performance.now() - startTime;
    logger.error("API Error", `${error.config?.method?.toUpperCase()} ${error.config?.url} - ${duration.toFixed(2)}ms - ${error.message}`);
    
    const requestUrl: string = error.config?.url || "";
    const isAuthEndpoint = requestUrl.includes("/auth/login") || requestUrl.includes("/auth/refresh");
    const isSilentEndpoint = requestUrl.includes("/exchange-rates/");

    if (error.response?.status === 401 && !isAuthEndpoint) {
      if (refreshPromise) {
        try {
          const newToken = await refreshPromise;
          error.config.headers.Authorization = `Bearer ${newToken}`;
          return api.request(error.config);
        } catch (refreshError) {
          clearAuth();
          window.location.href = "/login";
          return Promise.reject(refreshError);
        }
      }

      const auth = getAuth();
      if (auth?.refreshToken) {
        refreshPromise = (async () => {
          try {
            const { data } = await axios.post(
              `${import.meta.env.VITE_API_URL || "http://localhost:8000/api"}/auth/refresh`,
              { refresh_token: auth.refreshToken },
              { withCredentials: true }
            );
            const newAccessToken = data.access_token;
            const newRefreshToken = data.refresh_token;
            
            const { updateTokens } = await import("../../modules/auth/store");
            updateTokens(newAccessToken, newRefreshToken);
            
            return newAccessToken;
          } catch (refreshError) {
            clearAuth();
            window.location.href = "/login";
            throw refreshError;
          } finally {
            refreshPromise = null;
          }
        })();

        try {
          const newToken = await refreshPromise;
          error.config.headers.Authorization = `Bearer ${newToken}`;
          return api.request(error.config);
        } catch (refreshError) {
          return Promise.reject(refreshError);
        }
      } else {
        clearAuth();
        window.location.href = "/login";
      }
    }

    if (error.response?.status >= 400 && !isAuthEndpoint && !isSilentEndpoint) {
      const errorMessage = error.response?.data?.detail || error.message || "An error occurred";
      showToast(errorMessage, "error");
    }

    return Promise.reject(error);
  }
);

export { api };
