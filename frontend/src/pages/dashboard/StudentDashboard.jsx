import { Link } from "react-router-dom";
import {
  FiStar,
  FiActivity,
  FiCalendar,
  FiTrendingUp,
  FiArrowRight,
} from "react-icons/fi";
import Navbar from "../../components/Layout/Navbar";
import { useDashboardData } from "../../hooks/useDashboardData";
import {
  StatCard,
  DashboardBackdrop,
} from "./dashboardShared";
import { DashboardHero } from "./DashboardHero";
import { ActivitiesNotificationsPanels } from "./ActivitiesNotificationsPanels";
import { StudentDashboardCharts } from "./DashboardCharts";

export default function StudentDashboard() {
  const d = useDashboardData();

  const stats = [
    {
      icon: FiStar,
      label: "My points",
      value: d.user?.points ?? 0,
      hint: "Earn more by attending activities",
      gradient: "from-amber-500 to-orange-600",
    },
    {
      icon: FiActivity,
      label: "Enrolled",
      value: d.enrolledCount,
      hint: "Activities you joined",
      gradient: "from-emerald-500 to-teal-600",
    },
    {
      icon: FiCalendar,
      label: "Attendance",
      value: d.attendanceRate,
      hint:
        d.myAttendance.length > 0
          ? `${d.myAttendance.length} records`
          : "No records yet",
      gradient: "from-sky-500 to-blue-600",
    },
    {
      icon: FiTrendingUp,
      label: "Open to join",
      value: d.activities.filter((a) => a.status === "approved").length,
      hint: "Approved activities",
      gradient: "from-violet-500 to-indigo-600",
    },
  ];

  return (
    <div className="relative min-h-screen bg-slate-50 text-slate-900">
      <DashboardBackdrop />
      <Navbar />
      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        <DashboardHero
          eyebrow="Student · Your learning hub"
          title={`Hi, ${d.user?.name?.split(" ")[0] || "there"}`}
          subtitle="Join activities, track attendance, and see your points in one place."
          roleLabel="Student"
          user={d.user}
        >
          <Link
            to="/activities"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-orange to-brand-orange-deep px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-orange-500/25 transition hover:opacity-95"
          >
            Browse activities
            <FiArrowRight className="h-4 w-4" />
          </Link>
        </DashboardHero>

        <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <StatCard key={s.label} {...s} delayIndex={i} />
          ))}
        </div>

        <StudentDashboardCharts attendanceBars={d.studentAttendanceBars} />

        <ActivitiesNotificationsPanels
          recentActivities={d.recentActivities}
          activitiesLoading={d.activitiesLoading}
          notifications={d.notifications}
          notificationsLoading={d.notificationsLoading}
          markReadMutation={d.markReadMutation}
          markAllReadMutation={d.markAllReadMutation}
        />
      </div>
    </div>
  );
}
