// src/pages/AttendancePage.jsx
/* eslint-disable no-unused-vars */

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { useAuth } from "../contexts/AuthContext";
import Navbar from "../components/Layout/Navbar";
import ErrorMessage from "../components/UI/ErrorMessage";
import { PageSkeleton } from "../components/UI/Skeleton";
import Breadcrumbs from "../components/UI/Breadcrumbs";
import { activityService } from "../services/activities";
import { attendanceService } from "../services/attendance";
import {
  FiCalendar,
  FiUser,
  FiCheckCircle,
  FiXCircle,
  FiClock,
} from "react-icons/fi";
import toast from "react-hot-toast";

const AttendancePage = () => {
  const [selectedActivity, setSelectedActivity] = useState("");
  const [attendanceStatus, setAttendanceStatus] = useState({});
  const { role, user } = useAuth();
  const queryClient = useQueryClient();

  // Fetch activities
  const {
    data: activities = [],
    isLoading: activitiesLoading,
    error: activitiesError,
  } = useQuery({
    queryKey: ["activities"],
    queryFn: activityService.getAll,
    staleTime: 2 * 60 * 1000,
  });

  // Fetch activity participants when activity is selected
  const { data: activityData, isLoading: participantsLoading } = useQuery({
    queryKey: ["activity", selectedActivity],
    queryFn: () => activityService.getById(selectedActivity),
    enabled: !!selectedActivity,
    staleTime: 0, // Always fetch fresh data
  });

  // Record attendance mutation
  const attendanceMutation = useMutation({
    mutationFn: attendanceService.record,
    onSuccess: () => {
      queryClient.invalidateQueries(["activity", selectedActivity]);
      toast.success("Attendance recorded successfully");
    },
    onError: (error) => {
      toast.error(error.message || "Failed to record attendance");
    },
  });

  const handleActivityChange = (e) => {
    setSelectedActivity(e.target.value);
    setAttendanceStatus({});
  };

  const handleAttendance = (studentId, status) => {
    if (!selectedActivity) {
      toast.error("Please select an activity first");
      return;
    }

    attendanceMutation.mutate({
      activityId: selectedActivity,
      studentId,
      status,
    });

    // Optimistic update
    setAttendanceStatus((prev) => ({
      ...prev,
      [studentId]: status,
    }));
  };

  const getParticipantStatus = (studentId) => {
    if (!activityData) return null;
    const participant = activityData.participants?.find(
      (p) => p.student === studentId
    );
    return participant?.attended ? "present" : null;
  };

  const filteredActivities = activities.filter((act) => {
    if (role === "admin") return true;
    const createdById =
      typeof act.createdBy === "object" ? act.createdBy?._id : act.createdBy;
    return String(createdById) === String(user?.id);
  });

  const getStatusColor = (status) => {
    const colors = {
      present: "bg-green-100 text-green-600",
      absent: "bg-red-100 text-red-600",
      late: "bg-yellow-100 text-yellow-600",
    };
    return colors[status] || "bg-gray-100 text-gray-600";
  };

  const getStatusIcon = (status) => {
    const icons = {
      present: <FiCheckCircle className="w-4 h-4" />,
      absent: <FiXCircle className="w-4 h-4" />,
      late: <FiClock className="w-4 h-4" />,
    };
    return icons[status] || null;
  };

  if (activitiesLoading) return <PageSkeleton />;
  if (activitiesError)
    return <ErrorMessage message={activitiesError.message} />;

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
          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            Attendance Management
          </h1>

          {/* Activity Selection */}
          <div className="bg-white rounded-xl shadow-md p-6 mb-6">
            <label className="block text-gray-700 font-medium mb-2">
              Select Activity
            </label>
            <select
              value={selectedActivity}
              onChange={handleActivityChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="">Choose an activity...</option>
              {filteredActivities.map((activity) => (
                <option key={activity._id} value={activity._id}>
                  {activity.title} -{" "}
                  {new Date(activity.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}{" "}
                  ({activity.participants?.length || 0} participants)
                </option>
              ))}
            </select>
          </div>
        </motion.div>

        {/* Students List */}
        {selectedActivity && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white rounded-xl shadow-md p-6"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-800">
                Students List
                {activityData && (
                  <span className="ml-2 text-sm font-normal text-gray-500">
                    ({activityData.participants?.length || 0} joined)
                  </span>
                )}
              </h2>

              {activityData && (
                <div className="flex gap-2">
                  <span className="text-sm bg-green-100 text-green-600 px-3 py-1 rounded-full">
                    Present:{" "}
                    {activityData.participants?.filter((p) => p.attended)
                      .length || 0}
                  </span>
                  <span className="text-sm bg-red-100 text-red-600 px-3 py-1 rounded-full">
                    Absent:{" "}
                    {activityData.participants?.filter((p) => !p.attended)
                      .length || 0}
                  </span>
                </div>
              )}
            </div>

            {participantsLoading ? (
              <div className="flex justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
              </div>
            ) : activityData?.participants?.length === 0 ? (
              <p className="text-gray-500 text-center py-8">
                No students have joined this activity yet
              </p>
            ) : (
              <div className="space-y-4">
                {activityData?.participants?.map((participant, index) => {
                  const student =
                    typeof participant.student === "object"
                      ? participant.student
                      : null;
                  if (!student) return null;

                  const currentStatus =
                    attendanceStatus[student._id] ||
                    (participant.attended ? "present" : null);

                  return (
                    <motion.div
                      key={student._id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ scale: 1.05 }}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                          <FiUser className="w-5 h-5 text-primary-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">
                            {student.name}
                          </p>
                          <p className="text-sm text-gray-500">
                            Class: {student.class || "N/A"}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {currentStatus ? (
                          <span
                            className={`flex items-center gap-1 px-3 py-1 rounded-full text-sm ${getStatusColor(
                              currentStatus
                            )}`}
                          >
                            {getStatusIcon(currentStatus)}
                            <span className="capitalize">{currentStatus}</span>
                          </span>
                        ) : (
                          <>
                            <button
                              onClick={() =>
                                handleAttendance(student._id, "present")
                              }
                              className="flex items-center gap-1 px-3 py-1 bg-green-100 text-green-600 rounded-full text-sm hover:bg-green-200 transition-colors"
                              disabled={attendanceMutation.isPending}
                            >
                              <FiCheckCircle className="w-4 h-4" />
                              Present
                            </button>
                            <button
                              onClick={() =>
                                handleAttendance(student._id, "absent")
                              }
                              className="flex items-center gap-1 px-3 py-1 bg-red-100 text-red-600 rounded-full text-sm hover:bg-red-200 transition-colors"
                              disabled={attendanceMutation.isPending}
                            >
                              <FiXCircle className="w-4 h-4" />
                              Absent
                            </button>
                            <button
                              onClick={() =>
                                handleAttendance(student._id, "late")
                              }
                              className="flex items-center gap-1 px-3 py-1 bg-yellow-100 text-yellow-600 rounded-full text-sm hover:bg-yellow-200 transition-colors"
                              disabled={attendanceMutation.isPending}
                            >
                              <FiClock className="w-4 h-4" />
                              Late
                            </button>
                          </>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default AttendancePage;
