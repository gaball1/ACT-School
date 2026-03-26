// src/contexts/AuthContext.jsx
/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { authService } from "../services/auth";
import toast from "react-hot-toast";

const AuthContext = createContext(null);

/** Align login (id) and profile (_id) shapes from the API */
const normalizeUser = (raw) => {
  if (!raw) return null;
  const id = raw.id ?? raw._id;
  return { ...raw, id, _id: id };
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const checkUser = async () => {
      const token = localStorage.getItem("token");
      if (token) {
        try {
          const userData = await authService.getProfile();
          setUser(normalizeUser(userData));
        } catch (error) {
          console.error("Profile fetch failed:", error);
          localStorage.removeItem("token");
        }
      }
      setLoading(false);
    };

    checkUser();
  }, []);
  const login = async (email, password) => {
    try {
      const data = await authService.login(email, password);
      localStorage.setItem("token", data.token);
      setUser(normalizeUser(data.user));
      toast.success("Signed in successfully");
      navigate("/dashboard");
      return { success: true };
    } catch (error) {
      const message = error.message || "Login failed";
      toast.error(message);
      return { success: false, error: message };
    }
  };

  const register = async (payload) => {
    try {
      const data = await authService.register(payload);
      localStorage.setItem("token", data.token);
      setUser(normalizeUser(data.user));
      toast.success("Account created");
      navigate("/dashboard");
      return { success: true };
    } catch (error) {
      const message = error?.message || "Registration failed";
      toast.error(message);
      return { success: false, error: message };
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
    toast.success("Logged out successfully");
    navigate("/login");
  };

  const refreshProfile = async () => {
    const userData = await authService.getProfile();
    const normalized = normalizeUser(userData);
    setUser(normalized);
    return normalized;
  };

  const updateProfile = async (payload) => {
    const response = await authService.updateProfile(payload);
    const normalized = normalizeUser(response.user);
    setUser(normalized);
    return normalized;
  };

  const updateAvatar = async (avatarDataUrl) => {
    const response = await authService.updateAvatar(avatarDataUrl);
    const normalized = normalizeUser(response.user);
    setUser(normalized);
    return normalized;
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    refreshProfile,
    updateProfile,
    updateAvatar,
    isAuthenticated: !!user,
    role: user?.role,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
