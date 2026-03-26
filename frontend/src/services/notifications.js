// src/services/notifications.js
import api from "./api";

export const notificationService = {
  // Get user notifications
  getMine: async () => {
    try {
      const response = await api.get("/notifications");
      return response.data;
    } catch (error) {
      throw (
        error.response?.data || { message: "Failed to fetch notifications" }
      );
    }
  },

  // Mark notification as read
  markAsRead: async (id) => {
    try {
      const response = await api.put(`/notifications/${id}/read`);
      return response.data;
    } catch (error) {
      throw (
        error.response?.data || { message: "Failed to update notification" }
      );
    }
  },

  // Delete notification
  delete: async (id) => {
    try {
      const response = await api.delete(`/notifications/${id}`);
      return response.data;
    } catch (error) {
      throw (
        error.response?.data || { message: "Failed to delete notification" }
      );
    }
  },
};
