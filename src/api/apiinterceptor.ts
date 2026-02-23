import axios from "axios";
import { baseUrl } from "./apiUrl";
import { useTogetherStore } from "../config/core/auth";

const api = axios.create({ baseURL: baseUrl });

let isRefreshing = false;
let failedQueue: Array<{ resolve: (token: string) => void; reject: (err: any) => void }> = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) prom.reject(error);
    else prom.resolve(token!);
  });
  failedQueue = [];
};


api.interceptors.request.use((config) => {
  const token = useTogetherStore.getState().accessToken;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config as any;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      if (isRefreshing) {
        
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers.Authorization = `Bearer ${token}`;
            return api(originalRequest);
          })
          .catch((err) => Promise.reject(err));
      }

      isRefreshing = true;

      try {
        const refreshToken = useTogetherStore.getState().refreshToken;
        if (!refreshToken) throw new Error("No refresh token available");

        const refreshResponse = await axios.post(`${baseUrl}/api/auth/refresh`, { refreshToken });

        const newAccessToken = refreshResponse.data.accessToken;
        const newRefreshToken = refreshResponse.data.refreshToken;

        
        useTogetherStore.getState().setToken(newAccessToken);
        if (newRefreshToken) useTogetherStore.getState().setRefreshToken(newRefreshToken);

      
        api.defaults.headers.common.Authorization = `Bearer ${newAccessToken}`;

        
        processQueue(null, newAccessToken);

        return api(originalRequest);
      } catch (err) {
        processQueue(err, null);
        useTogetherStore.getState().clearAuth();
        return Promise.reject(err);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export default api;