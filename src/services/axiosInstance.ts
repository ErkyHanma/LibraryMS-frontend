import axios from "axios";
import { ApiError } from "./apiError";
import {
  clearStoredSession,
  getAccessToken,
  refreshSession,
} from "./auth/session";

const API_URL = import.meta.env.VITE_BACKEND_URL;

export const api = axios.create({
  baseURL: API_URL,
  headers: { "Content-Type": "application/json" },
});

// Request interceptor — attach access token to every request
api.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Response interceptor to handle token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const status = error.response?.status;
    const originalRequest = error.config;

    // If 401 and not already retried, attempt refresh
    if (
      status === 401 &&
      error.response.data.Error === "You are not Authorized" &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;

      try {
        const accessToken = await refreshSession();

        originalRequest.headers["Authorization"] = `Bearer ${accessToken}`;

        return api(originalRequest);
      } catch {
        // Refresh failed — clear tokens and redirect to login
        clearStoredSession();
        window.location.href = "/auth/login";
        return Promise.reject(
          new ApiError("Session expired, please log in again", 401),
        );
      }
    }

    // For all other errors, extract message and reject
    let message = "Something went wrong";
    if (error.response?.data) {
      const data = error.response.data;
      message = data.detail || data.title || data.message || message;
    }

    return Promise.reject(new ApiError(message, status));
  },
);
