import { setCookie, getCookie, deleteCookie } from '@/lib/cookies';

const TOKEN_KEY = 'token';
const REFRESH_TOKEN_KEY = 'refreshToken';
const USER_KEY = 'user';
const SESSION_KEY = 'session';

export const authUtils = {
  // Token
  setToken: (token: string) => {
    setCookie(TOKEN_KEY, token);
    if (typeof window !== 'undefined') {
      sessionStorage.setItem(TOKEN_KEY, token);
    }
  },

  getToken: (): string | null => {
    if (typeof window !== 'undefined') {
      return sessionStorage.getItem(TOKEN_KEY) || (getCookie(TOKEN_KEY) ?? null);
    }
    return getCookie(TOKEN_KEY) ?? null;
  },

  removeToken: () => {
    deleteCookie(TOKEN_KEY);
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem(TOKEN_KEY);
    }
  },

  // Refresh Token
  setRefreshToken: (token: string) => {
    setCookie(REFRESH_TOKEN_KEY, token);
  },

  getRefreshToken: (): string | null => {
    return getCookie(REFRESH_TOKEN_KEY) ?? null;
  },

  removeRefreshToken: () => {
    deleteCookie(REFRESH_TOKEN_KEY);
  },

  // User
  setUser: (user: object) => {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem(USER_KEY, JSON.stringify(user));
    }
  },

  getUser: () => {
    if (typeof window !== 'undefined') {
      const user = sessionStorage.getItem(USER_KEY);
      return user ? JSON.parse(user) : null;
    }
    return null;
  },

  removeUser: () => {
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem(USER_KEY);
    }
  },

  // Check auth
  isLoggedIn: (): boolean => {
    return !!authUtils.getToken();
  },

  // Refresh token
  refreshToken: async (): Promise<string> => {
    const refreshToken = authUtils.getRefreshToken();
    const res = await fetch('/api/auth/refresh', {
      method: 'POST',
      body: JSON.stringify({ refreshToken }),
      headers: { 'Content-Type': 'application/json' },
    });
    const data = await res.json();
    authUtils.setToken(data.token);
    return data.token;
  },

  // Logout — clear everything
  clearAll: () => {
    authUtils.removeToken();
    authUtils.removeRefreshToken();
    authUtils.removeUser();
    if (typeof window !== 'undefined') {
      sessionStorage.clear();
    }
  },

  logout: () => {
    authUtils.clearAll();
    if (typeof window !== 'undefined') {
      window.location.href = '/login';
    }
  },
};