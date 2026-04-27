import { API_AUTH_URL, API_USER_URL, API_BASE_URL } from '@/config';

export const ENDPOINTS = {
  AUTH: {
    LOGIN: `${API_AUTH_URL}/login`,
    REGISTER: `${API_AUTH_URL}/register`,
    LOGOUT: `${API_AUTH_URL}/logout`,
    ME: `${API_AUTH_URL}/me`,
    FORGOT_PASSWORD: `${API_AUTH_URL}/forgot-password`,
    RESET_PASSWORD: `${API_AUTH_URL}/reset-password`,
    VERIFY_EMAIL: `${API_AUTH_URL}/verify-email`,
    REFRESH: `${API_AUTH_URL}/refresh`,
  },
  USERS: {
    ALL: `${API_USER_URL}/users`,
    PROFILE: `${API_USER_URL}/profile`,
    BY_ID: (id: string) => `${API_USER_URL}/users/${id}`,
    UPDATE: (id: string) => `${API_USER_URL}/users/${id}`,
    DELETE: (id: string) => `${API_USER_URL}/users/${id}`,
    CHANGE_PASSWORD: `${API_USER_URL}/change-password`,
    UPLOAD_AVATAR: `${API_USER_URL}/avatar`,
  },
};


  // Payments
//   PAYMENTS: {
//     ALL:             `${BASE_URL}/payments`,
//     CREATE:          `${BASE_URL}/payments/create`,
//     BY_ID:           (id: string) => `${BASE_URL}/payments/${id}`,
//     VERIFY:          (id: string) => `${BASE_URL}/payments/${id}/verify`,
//     REFUND:          (id: string) => `${BASE_URL}/payments/${id}/refund`,
//     INITIALIZE:      `${BASE_URL}/payments/initialize`,
//   },

//   // Transactions
//   TRANSACTIONS: {
//     ALL:             `${BASE_URL}/transactions`,
//     BY_ID:           (id: string) => `${BASE_URL}/transactions/${id}`,
//     EXPORT:          `${BASE_URL}/transactions/export`,
//     SUMMARY:         `${BASE_URL}/transactions/summary`,