// src/pages/ActivitiesPage.jsx
/* eslint-disable no-unused-vars */

import { useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useAuth } from "../contexts/AuthContext";
import Navbar from "../components/Layout/Navbar";
import { activityService } from "../services/activities";
import {
  FiPlus,
  FiCalendar,
  FiMapPin,
  FiStar,
  FiUsers,
  FiX,
  FiAlertCircle,
  FiCheck,
} from "react-icons/fi";
import toast from "react-hot-toast";
import { cardStaggerContainer, cardStaggerItem, modalContentTransition, modalTransition } from "../lib/motion";
import { PageSkeleton } from "../components/UI/Skeleton";
import Breadcrumbs from "../components/UI/Breadcrumbs";
import Tooltip from "../components/UI/Tooltip";
import { useDebouncedValue } from "../hooks/useDebouncedValue";
const ActivitiesPage = () => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [searchInput, setSearchInput] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [viewMode, setViewMode] = useState("grid");
  const [decisionLoadingId, setDecisionLoadingId] = useState("");
  const [decisionStatus, setDecisionStatus] = useState("");
  const { role, user } = useAuth();
  const debouncedSearch = useDebouncedValue(searchInput);
  const queryClient = useQueryClient();

  const {
    data: activities = [],
    isLoading: loading,
    error,
  } = useQuery({
    queryKey: ["activities"],
    queryFn: activityService.getAll,
    staleTime: 0,
  });

  const joinMutation = useMutation({
    mutationFn: activityService.join,
    onSuccess: () => {
      toast.success("Successfully joined activity! 🎉");
      queryClient.invalidateQueries({ queryKey: ["activities"] });
    },
    onError: (err) => {
      // Show specific error message if activity is full
      const errorMessage = err.message || "Failed to join activity";
      if (
        errorMessage.toLowerCase().includes("full") ||
        errorMessage.toLowerCase().includes("completed")
      ) {
        toast.error("Sorry, the activity is full! 😔");
      } else {
        toast.error(errorMessage);
      }
    },
  });

  const createMutation = useMutation({
    mutationFn: activityService.create,
    onSuccess: () => {
      toast.success("Activity created successfully");
      setShowCreateModal(false);
      queryClient.invalidateQueries({ queryKey: ["activities"] });
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
    onError: (err) => {
      toast.error(err.message || "Failed to create activity");
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => activityService.update(id, data),
    onSuccess: () => {
      toast.success("Activity updated successfully");
      setEditTarget(null);
      queryClient.invalidateQueries({ queryKey: ["activities"] });
    },
    onError: (err) => toast.error(err.message || "Failed to update activity"),
  });

  const decisionMutation = useMutation({
    mutationFn: ({ activityId, status }) =>
      activityService.approve(activityId, status),
    onSuccess: (_, vars) => {
      toast.success(
        vars.status === "approved"
          ? "Activity approved successfully ✅"
          : "Activity rejected successfully ❌"
      );
      queryClient.invalidateQueries({ queryKey: ["activities"] });
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
    onError: (err) => {
      toast.error(err.message || "Failed to update activity status");
    },
    onSettled: () => {
      setDecisionLoadingId("");
      setDecisionStatus("");
    },
  });

  const handleJoinActivity = async (activityId) => {
    joinMutation.mutate(activityId);
  };

  const handleCreateActivity = async (formData) => {
    createMutation.mutate(formData);
  };

  const handleDecision = async (activityId, status) => {
    setDecisionLoadingId(activityId);
    setDecisionStatus(status);
    decisionMutation.mutate({ activityId, status });
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: "bg-yellow-100 text-yellow-600",
      approved: "bg-green-100 text-green-600",
      rejected: "bg-red-100 text-red-600",
    };
    return colors[status] || "bg-gray-100 text-gray-600";
  };

  const getStatusText = (status) => {
    const texts = {
      pending: "Pending",
      approved: "Approved",
      rejected: "Rejected",
    };
    return texts[status] || status;
  };

  const isStudentJoined = (activity) => {
    const uid = String(user?.id || user?._id || "");
    return activity.participants?.some((p) => {
      const studentId =
        typeof p.student === "object" ? p.student?._id : p.student;
      return String(studentId) === uid;
    });
  };

  const isActivityFull = (activity) => {
    const max = Number(activity.maxParticipants);
    // If no max participants set, activity is never full
    if (!Number.isFinite(max) || max <= 0) return false;
    return (activity.participants?.length || 0) >= max;
  };

  // Filter activities for students - show only approved activities
  const getVisibleActivities = () => {
    if (role === "student") {
      return activities.filter((activity) => activity.status === "approved");
    }
    return activities;
  };

  const visibleActivities = getVisibleActivities()
    .filter((activity) => {
      if (role === "admin" && statusFilter !== "all") {
        return activity.status === statusFilter;
      }
      return true;
    })
    .filter((activity) => {
      if (!debouncedSearch.trim()) return true;
      const q = debouncedSearch.toLowerCase();
      return (
        activity.title?.toLowerCase().includes(q) ||
        activity.description?.toLowerCase().includes(q) ||
        activity.location?.toLowerCase().includes(q)
      );
    })
    .sort((a, b) => {
      if (sortBy === "oldest") return new Date(a.date) - new Date(b.date);
      if (sortBy === "points") return (b.points || 0) - (a.points || 0);
      if (sortBy === "participants") {
        return (b.participants?.length || 0) - (a.participants?.length || 0);
      }
      return new Date(b.date) - new Date(a.date);
    });

  if (loading) return <PageSkeleton />;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-gray-50"
    >
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Breadcrumbs />
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-between items-center mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-800">Activities</h1>
          {(role === "admin" || role === "teacher") && (
            <Tooltip text="Create a new activity">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowCreateModal(true)}
                className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-all duration-300 flex items-center gap-2"
              >
                <FiPlus />
                Add Activity
              </motion.button>
            </Tooltip>
          )}
        </motion.div>

        <div className="mb-6 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search activities..."
            className="rounded-lg border border-slate-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:border-slate-700 dark:bg-slate-900"
          />

          {role === "admin" ? (
            <div className="flex rounded-lg border border-slate-200 p-1 dark:border-slate-700">
              {["all", "pending", "approved", "rejected"].map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`flex-1 rounded-md px-2 py-1 text-xs font-semibold uppercase transition ${
                    statusFilter === status
                      ? "bg-primary-600 text-white"
                      : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          ) : (
            <div />
          )}

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-lg border border-slate-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:border-slate-700 dark:bg-slate-900"
          >
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
            <option value="points">Points</option>
            <option value="participants">Participants count</option>
          </select>

          <div className="flex rounded-lg border border-slate-200 p-1 dark:border-slate-700">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={`flex-1 rounded-md px-3 py-2 text-sm font-medium transition ${
                viewMode === "grid"
                  ? "bg-primary-600 text-white"
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              }`}
            >
              Grid
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              className={`flex-1 rounded-md px-3 py-2 text-sm font-medium transition ${
                viewMode === "list"
                  ? "bg-primary-600 text-white"
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              }`}
            >
              List
            </button>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg mb-6">
            {error.message || "Failed to load activities"}
          </div>
        )}

        {visibleActivities.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              {role === "student"
                ? "No approved activities available at the moment"
                : "No activities found"}
            </p>
          </div>
        ) : (
          <StaggeredActivitiesGrid
            visibleActivities={visibleActivities}
            viewMode={viewMode}
            role={role}
            getStatusColor={getStatusColor}
            getStatusText={getStatusText}
            isActivityFull={isActivityFull}
            isStudentJoined={isStudentJoined}
            handleJoinActivity={handleJoinActivity}
            joinMutation={joinMutation}
            decisionLoadingId={decisionLoadingId}
            decisionStatus={decisionStatus}
            handleDecision={handleDecision}
            onEdit={setEditTarget}
            user={user}
          />
        )}
        
      </div>

      {/* Create Activity Modal */}
      <AnimatePresence>
        {showCreateModal && (
          <CreateActivityModal
            onClose={() => setShowCreateModal(false)}
            onSubmit={handleCreateActivity}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {editTarget && (
          <CreateActivityModal
            initialData={editTarget}
            submitLabel={updateMutation.isPending ? "Saving..." : "Save"}
            title="Edit Activity"
            onClose={() => setEditTarget(null)}
            onSubmit={(data) => updateMutation.mutate({ id: editTarget._id, data })}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const StaggeredActivitiesGrid = ({
  visibleActivities,
  viewMode,
  role,
  getStatusColor,
  getStatusText,
  isActivityFull,
  isStudentJoined,
  handleJoinActivity,
  joinMutation,
  decisionLoadingId,
  decisionStatus,
  handleDecision,
  onEdit,
  user,
}) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      variants={cardStaggerContainer}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className={
        viewMode === "grid"
          ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          : "grid grid-cols-1 gap-4"
      }
    >
      {visibleActivities.map((activity) => {
        const createdById =
          typeof activity.createdBy === "object"
            ? activity.createdBy?._id
            : activity.createdBy;
        const canEdit =
          role === "admin" || (role === "teacher" && String(createdById) === String(user?.id));
        return (
          <motion.div
            key={activity._id}
            variants={cardStaggerItem}
            whileHover={{ scale: 1.05, y: -2 }}
            className={`bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 dark:bg-slate-900 ${
              viewMode === "list" ? "flex flex-col md:flex-row md:items-start md:justify-between gap-4" : ""
            }`}
          >
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-semibold text-gray-800">
                    {activity.title}
                  </h3>
                  {role !== "student" && (
                    <span
                      className={`${getStatusColor(
                        activity.status
                      )} px-3 py-1 rounded-full text-sm`}
                    >
                      {getStatusText(activity.status)}
                    </span>
                  )}
                </div>

                <p className="text-gray-600 mb-4 line-clamp-2">
                  {activity.description}
                </p>

                <div className="space-y-2 text-sm text-gray-500 mb-4">
                  <div className="flex items-center gap-2">
                    <FiCalendar className="w-4 h-4" />
                    <span>
                      {new Date(activity.date).toLocaleDateString("en-US")}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FiMapPin className="w-4 h-4" />
                    <span>{activity.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FiStar className="w-4 h-4" />
                    <span>{activity.points} points</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FiUsers className="w-4 h-4" />
                    <span>
                      {activity.participants?.length || 0} /{" "}
                      {activity.maxParticipants || "∞"}
                    </span>
                    {/* Show full indicator if activity is full */}
                    {isActivityFull(activity) && (
                      <span className="text-xs text-red-500 flex items-center gap-1 ml-2">
                        <FiAlertCircle className="w-3 h-3" />
                        Full
                      </span>
                    )}
                  </div>
                </div>

                {/* Student Actions */}
                {role === "student" && activity.status === "approved" && (
                  <>
                    {isStudentJoined(activity) ? (
                      <button
                        disabled
                        className="w-full bg-green-100 text-green-700 px-4 py-2 rounded-lg font-medium cursor-not-allowed flex items-center justify-center gap-2"
                      >
                        <FiCheck className="w-4 h-4" />
                        Already Joined
                      </button>
                    ) : isActivityFull(activity) ? (
                      <button
                        disabled
                        className="w-full bg-gray-100 text-gray-500 px-4 py-2 rounded-lg font-medium cursor-not-allowed flex items-center justify-center gap-2"
                      >
                        <FiAlertCircle className="w-4 h-4" />
                        Activity Full
                      </button>
                    ) : (
                      <button
                        onClick={() => handleJoinActivity(activity._id)}
                        disabled={joinMutation.isPending}
                        className="w-full bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors flex items-center justify-center gap-2"
                      >
                        {joinMutation.isPending ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            Joining...
                          </>
                        ) : (
                          <>
                            <FiStar className="w-4 h-4" />
                            Join Activity
                          </>
                        )}
                      </button>
                    )}
                  </>
                )}

                {/* Admin Actions for pending activities */}
                {role === "admin" && activity.status === "pending" && (
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <button
                      onClick={() => handleDecision(activity._id, "approved")}
                      disabled={decisionLoadingId === activity._id}
                      className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-60"
                    >
                      {decisionLoadingId === activity._id &&
                      decisionStatus === "approved"
                        ? "Approving..."
                        : "Approve"}
                    </button>
                    <button
                      onClick={() => handleDecision(activity._id, "rejected")}
                      disabled={decisionLoadingId === activity._id}
                      className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors disabled:opacity-60"
                    >
                      {decisionLoadingId === activity._id &&
                      decisionStatus === "rejected"
                        ? "Rejecting..."
                        : "Reject"}
                    </button>
                  </div>
                )}
                {canEdit && (
                  <button
                    type="button"
                    onClick={() => onEdit(activity)}
                    className="mt-2 w-full rounded-lg border border-primary-200 px-4 py-2 text-sm font-medium text-primary-700 transition hover:bg-primary-50"
                  >
                    Edit Activity
                  </button>
                )}
          </motion.div>
        );
      })}
    </motion.div>
  );
};

const CreateActivityModal = ({
  onClose,
  onSubmit,
  initialData = null,
  title = "Create New Activity",
  submitLabel = "Create",
}) => {
  const [formData, setFormData] = useState({
    title: initialData?.title || "",
    description: initialData?.description || "",
    date: initialData?.date ? new Date(initialData.date).toISOString().slice(0, 16) : "",
    location: initialData?.location || "",
    maxParticipants: initialData?.maxParticipants || "",
    points: initialData?.points || 10,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <motion.div
      {...modalTransition}
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <motion.div
        {...modalContentTransition}
        className="bg-white rounded-xl max-w-md w-full p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-xl font-bold text-gray-800 mb-4">{title}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Title"
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            required
          />
          <textarea
            placeholder="Description"
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            rows="3"
            required
          />
          <input
            type="datetime-local"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            required
          />
          <input
            type="text"
            placeholder="Location"
            value={formData.location}
            onChange={(e) =>
              setFormData({ ...formData, location: e.target.value })
            }
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            required
          />
          <div className="grid grid-cols-2 gap-4">
            <input
              type="number"
              placeholder="Max Participants (optional)"
              value={formData.maxParticipants}
              onChange={(e) =>
                setFormData({ ...formData, maxParticipants: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <input
              type="number"
              placeholder="Points"
              value={formData.points}
              onChange={(e) =>
                setFormData({ ...formData, points: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              min="1"
              required
            />
          </div>
          <div className="text-xs text-gray-500">
            Leave "Max Participants" empty for unlimited capacity
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              {submitLabel}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default ActivitiesPage;
