// src/services/api.js — Axios instance with JWT interceptor
import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || '/api/v1';

const instance = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

// ── Request interceptor — attach access token ──────────────────
instance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('saa_access_token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

// ── Response interceptor — silent token refresh ────────────────
let isRefreshing = false;
let failedQueue  = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach(({ resolve, reject }) =>
    error ? reject(error) : resolve(token)
  );
  failedQueue = [];
};

instance.interceptors.response.use(
  (response) => response.data,        // unwrap .data automatically
  async (error) => {
    const original = error.config;

    if (error.response?.status === 401 && !original._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then((token) => {
          original.headers.Authorization = `Bearer ${token}`;
          return instance(original);
        });
      }

      original._retry = true;
      isRefreshing    = true;

      try {
        const refreshToken = localStorage.getItem('saa_refresh_token');
        if (!refreshToken) throw new Error('No refresh token');

        const res = await axios.post(`${BASE_URL}/auth/refresh`, { refreshToken });
        const { accessToken: newToken, refreshToken: newRefresh } = res.data.data;

        localStorage.setItem('saa_access_token',  newToken);
        localStorage.setItem('saa_refresh_token', newRefresh);
        instance.defaults.headers.common.Authorization = `Bearer ${newToken}`;

        processQueue(null, newToken);
        original.headers.Authorization = `Bearer ${newToken}`;
        return instance(original);
      } catch (refreshError) {
        processQueue(refreshError, null);
        localStorage.removeItem('saa_access_token');
        localStorage.removeItem('saa_refresh_token');
        window.dispatchEvent(new Event('auth:expired'));
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error.response?.data || error);
  }
);

export const apiService = {
  get:    (url, config)       => instance.get(url, config),
  post:   (url, data, config) => instance.post(url, data, config),
  put:    (url, data, config) => instance.put(url, data, config),
  patch:  (url, data, config) => instance.patch(url, data, config),
  delete: (url, config)       => instance.delete(url, config),
  setToken: (token) => {
    if (token) instance.defaults.headers.common.Authorization = `Bearer ${token}`;
    else delete instance.defaults.headers.common.Authorization;
  },
};
