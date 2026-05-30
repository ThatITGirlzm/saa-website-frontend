// src/context/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authService } from '../services/auth.service';
import { apiService }  from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user,        setUser]        = useState(null);
  const [accessToken, setAccessToken] = useState(() => localStorage.getItem('saa_access_token'));
  const [loading,     setLoading]     = useState(true);

  // ── Hydrate user on app load ────────────────────────────────
  useEffect(() => {
    const init = async () => {
      const token = localStorage.getItem('saa_access_token');
      if (!token) { setLoading(false); return; }
      try {
        apiService.setToken(token);
        const res  = await apiService.get('/users/me');
        setUser(res.data);
        setAccessToken(token);
      } catch {
        // Token invalid/expired — try silent refresh
        try {
          const refreshed = await authService.silentRefresh();
          if (refreshed) {
            const res = await apiService.get('/users/me');
            setUser(res.data);
          }
        } catch {
          clearAuth();
        }
      } finally {
        setLoading(false);
      }
    };
    init();
  }, []);

  // ── Login (step 1 — no 2FA) ─────────────────────────────────
  const login = useCallback(async (email, password) => {
    const result = await authService.login(email, password);
    if (result.requires2FA) {
      return { requires2FA: true, preAuthToken: result.preAuthToken };
    }
    persistAuth(result.accessToken, result.refreshToken, result.user);
    return { requires2FA: false };
  }, []);

  // ── Login step 2 — verify 2FA ───────────────────────────────
  const verify2FA = useCallback(async (preAuthToken, totpCode, isBackupCode = false) => {
    const result = await authService.verify2FA(preAuthToken, totpCode, isBackupCode);
    persistAuth(result.accessToken, result.refreshToken, result.user);
  }, []);

  // ── Logout ──────────────────────────────────────────────────
  const logout = useCallback(async (everywhere = false) => {
    try {
      const refreshToken = localStorage.getItem('saa_refresh_token');
      await authService.logout(refreshToken, everywhere);
    } catch { /* silent */ }
    clearAuth();
  }, []);

  // ── Helpers ─────────────────────────────────────────────────
  const persistAuth = (token, refreshToken, userData) => {
    localStorage.setItem('saa_access_token',  token);
    localStorage.setItem('saa_refresh_token', refreshToken);
    apiService.setToken(token);
    setAccessToken(token);
    setUser(userData);
  };

  const clearAuth = () => {
    localStorage.removeItem('saa_access_token');
    localStorage.removeItem('saa_refresh_token');
    apiService.setToken(null);
    setAccessToken(null);
    setUser(null);
  };

  const updateUser = (updatedData) => setUser(prev => ({ ...prev, ...updatedData }));

  // ── Role helpers ────────────────────────────────────────────
  const isAuthenticated = !!user;
  const isMember        = isAuthenticated && ['member','admin','super_admin'].includes(user?.role);
  const isAdmin         = isAuthenticated && ['admin','super_admin'].includes(user?.role);
  const isSuperAdmin    = isAuthenticated && user?.role === 'super_admin';
  const hasRole         = (...roles) => isAuthenticated && roles.includes(user?.role);

  return (
    <AuthContext.Provider value={{
      user, accessToken, loading,
      login, verify2FA, logout, updateUser,
      isAuthenticated, isMember, isAdmin, isSuperAdmin, hasRole,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};
