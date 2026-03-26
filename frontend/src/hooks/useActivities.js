// src/hooks/useActivities.js
import { useState, useEffect } from "react";
import api from "../services/api";

export const useActivities = () => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchActivities = async () => {
    try {
      const response = await api.get("/activities");
      setActivities(response.data);
    } catch (err) {
      console.error("Error fetching activities:", err);
      setError(err.response?.data?.message || "Failed to load activities");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchActivities();
  }, []);

  return { activities, loading, error, refetch: fetchActivities };
};
