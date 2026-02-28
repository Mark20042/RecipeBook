import axios from "axios";
import type { InternalAxiosRequestConfig } from "axios";

// Create the instance
const api = axios.create({
  // Use the environment variable we set up in Docker
  baseURL: import.meta.env.VITE_API_URL,

  // Set a timeout (throw error if server takes > 10 seconds)
  timeout: 80000,

  //  Set default headers
  headers: {
    "Content-Type": "application/json",
  },
});

export const setupToken = (token: string | null) => {
  api.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      } else {
        delete config.headers.Authorization;
      }
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );
};

export default api;
