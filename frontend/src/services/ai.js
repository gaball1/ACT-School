import api from "./api";

export const aiService = {
  chat: async ({ messages, sessionId }) => {
    try {
      const response = await api.post("/ai/chat", { messages, sessionId });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: "AI chat failed" };
    }
  },
  getHistory: async (sessionId = "default") => {
    try {
      const response = await api.get("/ai/history", { params: { sessionId } });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: "Failed to fetch AI history" };
    }
  },
  clearHistory: async (sessionId = "default") => {
    try {
      const response = await api.delete("/ai/history", {
        params: { sessionId },
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: "Failed to clear AI history" };
    }
  },
};

