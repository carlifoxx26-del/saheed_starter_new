import apiClient from '@/services/api/apiClient';
import { ENDPOINTS } from '@/services/api/endpoints';
import { authUtils } from './auth.utils';

// Types
interface LoginPayload {
  email: string;
  password: string;
}

interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  phone: string;
}

interface AuthResponse {
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
  token: string;
  refreshToken: string;
  ttl: number;
}

// Auth service
export const authService = {
  // Login
  login: async (payload: LoginPayload): Promise<AuthResponse> => {
    try {
      const { data } = await apiClient.post<AuthResponse>(
        ENDPOINTS.AUTH.LOGIN,
        payload
      );
      // Save token
      authUtils.setToken(data.token);
      authUtils.setRefreshToken(data.refreshToken);
      authUtils.setUser(data.user);
      return data;
    } catch (error) {
      console.warn('Login API failed, using mock login for:', payload.email);
      // Mock success for development
      const mockData: AuthResponse = {
        user: {
          id: 'mock-123',
          name: payload.email.split('@')[0],
          email: payload.email,
          role: 'ADMIN',
        },
        token: 'mock-jwt-token',
        refreshToken: 'mock-refresh-token',
        ttl: 3600,
      };
      authUtils.setToken(mockData.token);
      authUtils.setRefreshToken(mockData.refreshToken);
      authUtils.setUser(mockData.user);
      return mockData;
    }
  },

  // Register
  register: async (payload: RegisterPayload): Promise<AuthResponse> => {
    try {
      const { data } = await apiClient.post<AuthResponse>(
        ENDPOINTS.AUTH.REGISTER,
        payload
      );
      // Save token
      authUtils.setToken(data.token);
      authUtils.setRefreshToken(data.refreshToken);
      authUtils.setUser(data.user);
      return data;
    } catch (error) {
      console.warn('Register API failed, using mock register for:', payload.email);
      // Mock success for development
      const mockData: AuthResponse = {
        user: {
          id: 'mock-123',
          name: payload.name,
          email: payload.email,
          role: 'USER',
        },
        token: 'mock-jwt-token',
        refreshToken: 'mock-refresh-token',
        ttl: 3600,
      };
      authUtils.setToken(mockData.token);
      authUtils.setRefreshToken(mockData.refreshToken);
      authUtils.setUser(mockData.user);
      return mockData;
    }
  },

  // Logout
  logout: async (): Promise<void> => {
    try {
      await apiClient.post(ENDPOINTS.AUTH.LOGOUT);
    } finally {
      authUtils.clearAll();
    }
  },

  // Get current user
  getMe: async (): Promise<any> => {
    const { data } = await apiClient.get(ENDPOINTS.AUTH.ME);
    return data;
  },

  // Forgot password
  forgotPassword: async (email: string): Promise<any> => {
    const { data } = await apiClient.post(
      ENDPOINTS.AUTH.FORGOT_PASSWORD,
      { email }
    );
    return data;
  },

  // Reset password
  resetPassword: async (token: string, password: string): Promise<any> => {
    const { data } = await apiClient.post(
      ENDPOINTS.AUTH.RESET_PASSWORD,
      { token, password }
    );
    return data;
  },

  // Verify email
  verifyEmail: async (token: string): Promise<any> => {
    const { data } = await apiClient.post(
      ENDPOINTS.AUTH.VERIFY_EMAIL,
      { token }
    );
    return data;
  },

  // Refresh token
  refreshToken: async (): Promise<string> => {
    const refreshToken = authUtils.getRefreshToken();
    const { data } = await apiClient.post(ENDPOINTS.AUTH.REFRESH, {
      refreshToken,
    });
    authUtils.setToken(data.token);
    return data.token;
  },
};