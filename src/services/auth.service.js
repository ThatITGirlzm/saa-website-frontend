// src/services/auth.service.js
import { apiService } from './api';
import axios from 'axios';

const BASE = import.meta.env.VITE_API_URL || '/api/v1';

export const authService = {
  register: (data)      => apiService.post('/auth/register', data),
  verifyEmail: (token)  => apiService.post('/auth/verify-email', { token }),

  login: async (email, password) => {
    const res = await apiService.post('/auth/login', { email, password });
    return res.data;
  },

  verify2FA: async (preAuthToken, totpCode, isBackupCode = false) => {
    const res = await apiService.post('/auth/2fa/verify', { preAuthToken, totpCode, isBackupCode });
    return res.data;
  },

  setup2FA:   ()           => apiService.post('/auth/2fa/setup'),
  confirm2FA: (totpCode)   => apiService.post('/auth/2fa/confirm', { totpCode }),
  disable2FA: (password)   => apiService.post('/auth/2fa/disable', { password }),

  logout: (refreshToken, logoutAll = false) =>
    apiService.post('/auth/logout', { refreshToken, logoutAll }),

  forgotPassword: (email)                    => apiService.post('/auth/forgot-password', { email }),
  resetPassword:  (token, newPassword)       => apiService.post('/auth/reset-password', { token, newPassword }),

  silentRefresh: async () => {
    const refreshToken = localStorage.getItem('saa_refresh_token');
    if (!refreshToken) return null;
    const res = await axios.post(`${BASE}/auth/refresh`, { refreshToken });
    const { accessToken, refreshToken: newRefresh } = res.data.data;
    localStorage.setItem('saa_access_token',  accessToken);
    localStorage.setItem('saa_refresh_token', newRefresh);
    apiService.setToken(accessToken);
    return accessToken;
  },
};
