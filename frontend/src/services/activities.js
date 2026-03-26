// src/services/activities.js
import api from "./api";

export const activityService = {
  // Get all activities
  getAll: async () => {
    try {
      const response = await api.get("/activities");
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: "Failed to fetch activities" };
    }
  },

  // Get activity by ID
  getById: async (id) => {
    try {
      const response = await api.get(`/activities/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: "Failed to fetch activity" };
    }
  },

  // Create new activity
  create: async (activityData) => {
    try {
      const response = await api.post("/activities", activityData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: "Failed to create activity" };
    }
  },

  // Update activity
  update: async (id, activityData) => {
    try {
      const response = await api.put(`/activities/${id}`, activityData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: "Failed to update activity" };
    }
  },

  // Approve/reject activity
  approve: async (id, status) => {
    try {
      const response = await api.put(`/activities/${id}/approve`, { status });
      return response.data;
    } catch (error) {
      throw (
        error.response?.data || { message: "Failed to update activity status" }
      );
    }
  },

  // Join activity
  join: async (id) => {
    try {
      const response = await api.post(`/activities/${id}/join`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: "Failed to join activity" };
    }
  },
};
