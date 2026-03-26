// src/pages/UsersPage.jsx
/* eslint-disable no-unused-vars */

import { useRef, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useAuth } from "../contexts/AuthContext";
import Navbar from "../components/Layout/Navbar";
import ErrorMessage from "../components/UI/ErrorMessage";
import { userService } from "../services/users";
import {
  FiUser,
  FiShield,
  FiBookOpen,
  FiTrash2,
  FiEdit,
  FiX,
  FiCheck,
  FiDownload,
  FiPlus,
  FiEye,
  FiEyeOff,
} from "react-icons/fi";
import toast from "react-hot-toast";
import { modalContentTransition, modalTransition } from "../lib/motion";
import { PageSkeleton } from "../components/UI/Skeleton";
import Breadcrumbs from "../components/UI/Breadcrumbs";

const UsersPage = () => {
  const [filter, setFilter] = useState("all");
  const [selectedUser, setSelectedUser] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isCreateAdminOpen, setIsCreateAdminOpen] = useState(false);
  const [adminForm, setAdminForm] = useState({ name: "", email: "", password: "" });
  const [showAdminPassword, setShowAdminPassword] = useState(false);
  const { role } = useAuth();
  const queryClient = useQueryClient();

  // Fetch users query
  const {
    data: users = [],
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["users"],
    queryFn: userService.getAll,
    staleTime: 2 * 60 * 1000, // 2 minutes
  });

  // Delete user mutation
  const deleteMutation = useMutation({
    mutationFn: userService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      toast.success("User deleted successfully");
    },
    onError: (error) => {
      toast.error(error.message || "Failed to delete user");
    },
  });

  // Update user mutation
  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => userService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      toast.success("User updated successfully");
      setIsEditModalOpen(false);
      setSelectedUser(null);
    },
    onError: (error) => {
      toast.error(error.message || "Failed to update user");
    },
  });

  const createAdminMutation = useMutation({
    mutationFn: userService.createAdmin,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      toast.success("Admin created successfully");
      setIsCreateAdminOpen(false);
      setAdminForm({ name: "", email: "", password: "" });
      setShowAdminPassword(false);
    },
    onError: (error) => {
      toast.error(error.message || "Failed to create admin");
    },
  });

  const handleDelete = (userId) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      deleteMutation.mutate(userId);
    }
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = {
      name: formData.get("name"),
      role: formData.get("role"),
      class: formData.get("class"),
    };
    updateMutation.mutate({ id: selectedUser._id, data });
  };

  const getRoleBadgeColor = (userRole) => {
    const colors = {
      admin: "bg-purple-100 text-purple-600",
      teacher: "bg-blue-100 text-blue-600",
      student: "bg-green-100 text-green-600",
    };
    return colors[userRole] || "bg-gray-100 text-gray-600";
  };

  const getRoleIcon = (userRole) => {
    const icons = {
      admin: <FiShield className="w-4 h-4" />,
      teacher: <FiBookOpen className="w-4 h-4" />,
      student: <FiUser className="w-4 h-4" />,
    };
    return icons[userRole] || <FiUser className="w-4 h-4" />;
  };

  const filteredUsers = users.filter((user) => {
    if (filter === "all") return true;
    return user.role === filter;
  });

  const exportUsersCsv = () => {
    const rows = filteredUsers.map((u) => ({
      name: u.name ?? "",
      email: u.email ?? "",
      role: u.role ?? "",
      class: u.class ?? "",
      points: u.points ?? 0,
      createdAt: u.createdAt ? new Date(u.createdAt).toISOString() : "",
    }));
    const headers = ["name", "email", "role", "class", "points", "createdAt"];
    const escape = (v) => `"${String(v).replace(/"/g, '""')}"`;
    const body = [
      headers.join(","),
      ...rows.map((r) => headers.map((h) => escape(r[h])).join(",")),
    ].join("\n");
    const blob = new Blob([body], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `act-school-users-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("CSV downloaded");
  };

  if (isLoading) return <PageSkeleton />;

  if (error) return <ErrorMessage message={error.message} />;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container-custom py-8">
        <Breadcrumbs />
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <h1 className="text-3xl font-bold text-gray-800">
              Users Management
            </h1>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            {role === "admin" && (
              <button
                type="button"
                onClick={() => setIsCreateAdminOpen(true)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-700"
              >
                <FiPlus className="h-4 w-4" />
                Create Admin
              </button>
            )}
            <button
              type="button"
              onClick={exportUsersCsv}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
            >
              <FiDownload className="h-4 w-4" />
              Export CSV
            </button>
            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-2 rtl:space-x-reverse">
              <button
                onClick={() => setFilter("all")}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  filter === "all"
                    ? "bg-primary-600 text-white"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                All ({users.length})
              </button>
              <button
                onClick={() => setFilter("admin")}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  filter === "admin"
                    ? "bg-purple-600 text-white"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                Admin ({users.filter((u) => u.role === "admin").length})
              </button>
              <button
                onClick={() => setFilter("teacher")}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  filter === "teacher"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                Teacher ({users.filter((u) => u.role === "teacher").length})
              </button>
              <button
                onClick={() => setFilter("student")}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  filter === "student"
                    ? "bg-green-600 text-white"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                Student ({users.filter((u) => u.role === "student").length})
              </button>
            </div>
            </div>
          </div>
        </motion.div>

        {/* Users Grid */}
        {filteredUsers.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-gray-500 text-lg">No users found</p>
          </motion.div>
        ) : (
          <UsersGrid
            filteredUsers={filteredUsers}
            role={role}
            getRoleBadgeColor={getRoleBadgeColor}
            getRoleIcon={getRoleIcon}
            setSelectedUser={setSelectedUser}
            setIsEditModalOpen={setIsEditModalOpen}
            handleDelete={handleDelete}
            deleteMutation={deleteMutation}
          />
        )}
      </div>

      {/* Edit User Modal */}
      <AnimatePresence>
        {isEditModalOpen && selectedUser && (
          <motion.div
            {...modalTransition}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            onClick={() => setIsEditModalOpen(false)}
          >
            <motion.div
              {...modalContentTransition}
              className="bg-white rounded-xl max-w-md w-full p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-800">Edit User</h2>
                <button
                  onClick={() => setIsEditModalOpen(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <FiX size={24} />
                </button>
              </div>

              <form onSubmit={handleUpdate} className="space-y-4">
                <div>
                  <label className="block text-gray-700 mb-2">Name</label>
                  <input
                    type="text"
                    name="name"
                    defaultValue={selectedUser.name}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Role</label>
                  <select
                    name="role"
                    defaultValue={selectedUser.role}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="student">Student</option>
                    <option value="teacher">Teacher</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">
                    Class (for students)
                  </label>
                  <input
                    type="text"
                    name="class"
                    defaultValue={selectedUser.class || ""}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>

                <div className="flex justify-end space-x-2 rtl:space-x-reverse pt-4">
                  <button
                    type="button"
                    onClick={() => setIsEditModalOpen(false)}
                    className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center gap-2"
                    disabled={updateMutation.isPending}
                  >
                    {updateMutation.isPending ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Saving...</span>
                      </>
                    ) : (
                      <>
                        <FiCheck />
                        <span>Save Changes</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Create Admin Modal */}
      <AnimatePresence>
        {isCreateAdminOpen && (
          <motion.div
            {...modalTransition}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            onClick={() => setIsCreateAdminOpen(false)}
          >
            <motion.div
              {...modalContentTransition}
              className="bg-white rounded-xl max-w-md w-full p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-800">
                  Create Admin
                </h2>
                <button
                  type="button"
                  onClick={() => setIsCreateAdminOpen(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <FiX size={24} />
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  createAdminMutation.mutate(adminForm);
                }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-gray-700 mb-2">Name</label>
                  <input
                    type="text"
                    value={adminForm.name}
                    onChange={(e) =>
                      setAdminForm((p) => ({ ...p, name: e.target.value }))
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    value={adminForm.email}
                    onChange={(e) =>
                      setAdminForm((p) => ({ ...p, email: e.target.value }))
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Password</label>
                  <div className="relative">
                    <input
                      type={showAdminPassword ? "text" : "password"}
                      value={adminForm.password}
                      onChange={(e) =>
                        setAdminForm((p) => ({ ...p, password: e.target.value }))
                      }
                      className="w-full px-4 py-2 pr-11 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      minLength={8}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowAdminPassword((v) => !v)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-gray-500 hover:text-gray-700"
                      aria-label={showAdminPassword ? "Hide password" : "Show password"}
                    >
                      {showAdminPassword ? (
                        <FiEyeOff className="h-5 w-5" />
                      ) : (
                        <FiEye className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                  <p className="mt-1 text-xs text-gray-500">Min 8 characters</p>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsCreateAdminOpen(false)}
                    className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={createAdminMutation.isPending}
                    className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-60"
                  >
                    {createAdminMutation.isPending ? "Creating..." : "Create"}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const UsersGrid = ({
  filteredUsers,
  role,
  getRoleBadgeColor,
  getRoleIcon,
  setSelectedUser,
  setIsEditModalOpen,
  handleDelete,
  deleteMutation,
}) => {
  const gridRef = useRef(null);
  const inView = useInView(gridRef, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={gridRef}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      variants={{
        hidden: { opacity: 0 },
        show: {
          opacity: 1,
          transition: { staggerChildren: 0.06 },
        },
      }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      {filteredUsers.map((user) => (
        <motion.div
          key={user._id}
          variants={{
            hidden: { opacity: 0, y: 20 },
            show: { opacity: 1, y: 0 },
          }}
          whileHover={{ scale: 1.05, y: -2 }}
          className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3 rtl:space-x-reverse">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                <FiUser className="w-6 h-6 text-primary-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">{user.name}</h3>
                <p className="text-sm text-gray-500">{user.email}</p>
              </div>
            </div>
            <span
              className={`${getRoleBadgeColor(
                user.role
              )} px-3 py-1 rounded-full text-sm flex items-center space-x-1 rtl:space-x-reverse`}
            >
              {getRoleIcon(user.role)}
              <span className="mr-1">{user.role}</span>
            </span>
          </div>

          <div className="space-y-2 text-sm text-gray-600">
            {user.class && <p>Class: {user.class}</p>}
            {user.points !== undefined && <p>Points: {user.points}</p>}
            <p>
              Joined:{" "}
              {new Date(user.createdAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>

          {role === "admin" && user.role !== "admin" && (
            <div className="mt-4 flex space-x-2 rtl:space-x-reverse border-t pt-4">
              <button
                onClick={() => {
                  setSelectedUser(user);
                  setIsEditModalOpen(true);
                }}
                className="flex items-center gap-1 text-sm text-primary-600 hover:text-primary-700 transition-colors"
              >
                <FiEdit className="w-4 h-4" />
                Edit
              </button>
              <button
                onClick={() => handleDelete(user._id)}
                className="flex items-center gap-1 text-sm text-red-600 hover:text-red-700 transition-colors"
                disabled={deleteMutation.isPending}
              >
                <FiTrash2 className="w-4 h-4" />
                Delete
              </button>
            </div>
          )}
        </motion.div>
      ))}
    </motion.div>
  );
};

export default UsersPage;
