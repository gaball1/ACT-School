// src/services/attendance.js
import api from "./api";

export const attendanceService = {
  // Record attendance
  record: async (data) => {
    try {
      const response = await api.post("/attendance", data);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: "Failed to record attendance" };
    }
  },

  // Get activity attendance
  getByActivity: async (activityId) => {
    try {
      const response = await api.get(`/attendance/activity/${activityId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: "Failed to fetch attendance" };
    }
  },

  // Get student attendance
  getByStudent: async (studentId) => {
    try {
      const response = await api.get(`/attendance/student/${studentId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: "Failed to fetch attendance" };
    }
  },
};
