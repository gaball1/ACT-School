// src/services/users.js
import api from "./api";

export const userService = {
  // Get all users
  getAll: async () => {
    try {
      const response = await api.get("/users/all");
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: "Failed to fetch users" };
    }
  },

  // Get users by role
  getByRole: async (role) => {
    try {
      const response = await api.get(`/users/role/${role}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: "Failed to fetch users" };
    }
  },

  // Get user by ID
  getById: async (id) => {
    try {
      const response = await api.get(`/users/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: "Failed to fetch user" };
    }
  },

  // Update user
  update: async (id, userData) => {
    try {
      const response = await api.put(`/users/${id}`, userData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: "Failed to update user" };
    }
  },

  // Delete user
  delete: async (id) => {
    try {
      const response = await api.delete(`/users/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: "Failed to delete user" };
    }
  },

  // Create admin (admin only)
  createAdmin: async ({ name, email, password }) => {
    try {
      const response = await api.post("/users/admin", { name, email, password });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: "Failed to create admin" };
    }
  },
};
