import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import {
  fetchMe,
  login as apiLogin,
  logout as apiLogout,
  register as apiRegister,
} from '../services/api';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const boot = async () => {
      const token = sessionStorage.getItem('token');

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await fetchMe();
        setUser({ ...response.user, token });
      } catch (error) {
        sessionStorage.removeItem('token');
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    boot();
  }, []);

  const login = async (credentials) => {
    try {
      const response = await apiLogin(credentials);
      const { token, user: userData } = response;

      sessionStorage.setItem('token', token);
      setUser({ ...userData, token });

      return { success: true, user: userData };
    } catch (error) {
      return {
        success: false,
        error:
          error.response?.data?.message ||
          error.response?.data?.errors?.email?.[0] ||
          'Login failed',
      };
    }
  };

  const register = async (userData) => {
    try {
      const response = await apiRegister(userData);
      const { token, user: newUser } = response;

      sessionStorage.setItem('token', token);
      setUser({ ...newUser, token });

      return { success: true, user: newUser };
    } catch (error) {
      const errors = error.response?.data?.errors;
      let message = error.response?.data?.message || 'Registration failed';

      if (errors) {
        const firstError = Object.values(errors)?.[0];
        if (Array.isArray(firstError) && firstError.length > 0) {
          message = firstError[0];
        }
      }

      return { success: false, error: message };
    }
  };

  const logout = async () => {
    try {
      await apiLogout();
    } catch (error) {
      // ignorar error de logout remoto
    } finally {
      sessionStorage.removeItem('token');
      setUser(null);
    }
  };

  const value = useMemo(
    () => ({
      user,
      login,
      register,
      logout,
      loading,
    }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}