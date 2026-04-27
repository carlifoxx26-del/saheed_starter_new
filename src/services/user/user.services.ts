import apiClient from '@/services/api/apiClient';
import { ENDPOINTS } from '@/services/api/endpoints';

// Types
interface UpdateUserPayload {
  name?: string;
  phone?: string;
  address?: string;
}

interface ChangePasswordPayload {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

// User service
export const userService = {
  // Get all users
  getAll: async () => {
    const { data } = await apiClient.get(ENDPOINTS.USERS.ALL);
    return data;
  },

  // Get user by id
  getById: async (id: string) => {
    const { data } = await apiClient.get(ENDPOINTS.USERS.BY_ID(id));
    return data;
  },

  // Get profile
  getProfile: async () => {
    const { data } = await apiClient.get(ENDPOINTS.USERS.PROFILE);
    return data;
  },

  // Update user
  update: async (id: string, payload: UpdateUserPayload) => {
    const { data } = await apiClient.put(
      ENDPOINTS.USERS.UPDATE(id),
      payload
    );
    return data;
  },

  // Delete user
  delete: async (id: string) => {
    const { data } = await apiClient.delete(ENDPOINTS.USERS.DELETE(id));
    return data;
  },

  // Change password
  changePassword: async (payload: ChangePasswordPayload) => {
    const { data } = await apiClient.post(
      ENDPOINTS.USERS.CHANGE_PASSWORD,
      payload
    );
    return data;
  },

  // Upload avatar
  uploadAvatar: async (file: File) => {
    const formData = new FormData();
    formData.append('avatar', file);
    const { data } = await apiClient.post(
      ENDPOINTS.USERS.UPLOAD_AVATAR,
      formData,
      {
        headers: { 'Content-Type': 'multipart/form-data' },
      }
    );
    return data;
  },
};