import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useAuth } from "../contexts/AuthContext";
import { activityService } from "../services/activities";
import { notificationService } from "../services/notifications";
import { attendanceService } from "../services/attendance";
import { userService } from "../services/users";
import { userId, creatorId, isJoinedActivity } from "../pages/dashboard/dashboardShared";

export function useDashboardData() {
  const { user, role } = useAuth();
  const queryClient = useQueryClient();
  const uid = userId(user);

  const { data: activities = [], isLoading: activitiesLoading } = useQuery({
    queryKey: ["activities"],
    queryFn: activityService.getAll,
    staleTime: 2 * 60 * 1000,
  });

  const { data: notifications = [], isLoading: notificationsLoading } =
    useQuery({
      queryKey: ["notifications"],
      queryFn: notificationService.getMine,
      staleTime: 60 * 1000,
    });

  const { data: myAttendance = [] } = useQuery({
    queryKey: ["attendance", "student", uid],
    queryFn: () => attendanceService.getByStudent(uid),
    enabled: role === "student" && !!uid,
    staleTime: 2 * 60 * 1000,
  });

  const { data: allUsers = [], isLoading: usersLoading } = useQuery({
    queryKey: ["users"],
    queryFn: userService.getAll,
    enabled: role === "admin",
    staleTime: 2 * 60 * 1000,
  });

  const markReadMutation = useMutation({
    mutationFn: (id) => notificationService.markAsRead(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
    onError: () => toast.error("Could not update notification"),
  });

  const markAllReadMutation = useMutation({
    mutationFn: async () => {
      const unread = notifications.filter((n) => !n.read);
      await Promise.all(unread.map((n) => notificationService.markAsRead(n._id)));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
      toast.success("All caught up");
    },
    onError: () => toast.error("Could not mark all as read"),
  });

  const sortedActivities = [...activities].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );
  const recentActivities = sortedActivities.slice(0, 5);
  const pendingActivities = activities.filter((a) => a.status === "pending");
  const pendingCount = pendingActivities.length;
  const myActivitiesCount =
    role === "teacher"
      ? activities.filter((a) => creatorId(a) === uid).length
      : activities.length;

  const enrolledCount =
    role === "student"
      ? activities.filter((a) => isJoinedActivity(a, uid)).length
      : 0;

  const upcomingApproved = activities.filter(
    (a) => a.status === "approved" && new Date(a.date) >= new Date()
  ).length;

  let attendanceRate = "—";
  if (role === "student" && myAttendance.length > 0) {
    const present = myAttendance.filter((r) => r.status === "present").length;
    const late = myAttendance.filter((r) => r.status === "late").length;
    const total = myAttendance.length;
    attendanceRate = `${Math.round(((present + late * 0.5) / total) * 100)}%`;
  } else if (role !== "student") {
    attendanceRate = `${upcomingApproved} upcoming`;
  }

  const buildMonthlyTrend = (list) => {
    const now = new Date();
    const rows = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      rows.push({
        key: `${d.getFullYear()}-${d.getMonth()}`,
        name: d.toLocaleDateString("en-US", { month: "short" }),
        activities: 0,
      });
    }
    list.forEach((a) => {
      const ad = new Date(a.date);
      const key = `${ad.getFullYear()}-${ad.getMonth()}`;
      const row = rows.find((r) => r.key === key);
      if (row) row.activities += 1;
    });
    return rows.map(({ name, activities }) => ({ name, activities }));
  };

  const activityTrend = buildMonthlyTrend(activities);
  const myActivityTrend = buildMonthlyTrend(
    activities.filter((a) => creatorId(a) === uid)
  );

  const activityStatusPie = (() => {
    const p = { pending: 0, approved: 0, rejected: 0 };
    activities.forEach((a) => {
      if (p[a.status] != null) p[a.status] += 1;
    });
    return [
      { name: "Approved", value: p.approved, fill: "#22c55e" },
      { name: "Pending", value: p.pending, fill: "#eab308" },
      { name: "Rejected", value: p.rejected, fill: "#ef4444" },
    ].filter((x) => x.value > 0);
  })();

  const studentAttendanceBars = (() => {
    const c = { present: 0, absent: 0, late: 0 };
    myAttendance.forEach((r) => {
      if (c[r.status] != null) c[r.status] += 1;
    });
    return [
      { name: "Present", count: c.present },
      { name: "Late", count: c.late },
      { name: "Absent", count: c.absent },
    ];
  })();

  const userRoleMix = (() => {
    if (!allUsers.length) return [];
    const r = { student: 0, teacher: 0, admin: 0 };
    allUsers.forEach((u) => {
      if (r[u.role] != null) r[u.role] += 1;
    });
    return [
      { name: "Students", value: r.student, fill: "#3b82f6" },
      { name: "Teachers", value: r.teacher, fill: "#f97316" },
      { name: "Admins", value: r.admin, fill: "#a855f7" },
    ].filter((x) => x.value > 0);
  })();

  return {
    user,
    role,
    uid,
    activities,
    activitiesLoading,
    notifications,
    notificationsLoading,
    myAttendance,
    allUsers,
    usersLoading,
    markReadMutation,
    markAllReadMutation,
    sortedActivities,
    recentActivities,
    pendingActivities,
    pendingCount,
    myActivitiesCount,
    enrolledCount,
    upcomingApproved,
    attendanceRate,
    activityTrend,
    myActivityTrend,
    activityStatusPie,
    studentAttendanceBars,
    userRoleMix,
  };
}
