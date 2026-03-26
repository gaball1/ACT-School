import { Link } from "react-router-dom";
import {
  FiLayers,
  FiActivity,
  FiTrendingUp,
  FiArrowRight,
  FiCalendar,
  FiUsers,
} from "react-icons/fi";
import Navbar from "../../components/Layout/Navbar";
import { useDashboardData } from "../../hooks/useDashboardData";
import { StatCard, DashboardBackdrop } from "./dashboardShared";
import { DashboardHero } from "./DashboardHero";
import { ActivitiesNotificationsPanels } from "./ActivitiesNotificationsPanels";
import { StaffQuickActions } from "./StaffQuickActions";
import { PendingApprovalsPanel } from "./PendingApprovalsPanel";
import { AdminDashboardCharts } from "./DashboardCharts";

export default function AdminDashboard() {
  const d = useDashboardData();

  const stats = [
    {
      icon: FiLayers,
      label: "Total activities",
      value: d.activities.length,
      hint: `${d.pendingCount} pending review`,
      gradient: "from-violet-500 to-indigo-600",
    },
    {
      icon: FiActivity,
      label: "Approved & upcoming",
      value: d.upcomingApproved,
      hint: "From today",
      gradient: "from-emerald-500 to-teal-600",
    },
    {
      icon: FiUsers,
      label: "Users",
      value: d.usersLoading ? "…" : d.allUsers.length,
      hint: "Accounts in the system",
      gradient: "from-amber-500 to-orange-600",
    },
    {
      icon: FiTrendingUp,
      label: "Unread alerts",
      value: d.notifications.filter((n) => !n.read).length,
      hint: "Notifications inbox",
      gradient: "from-sky-500 to-blue-600",
    },
  ];

  return (
    <div className="relative min-h-screen bg-slate-50 text-slate-900">
      <DashboardBackdrop />
      <Navbar />
      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        <DashboardHero
          eyebrow="Administrator · School overview"
          title={`Hello, ${d.user?.name?.split(" ")[0] || "there"}`}
          subtitle="Approve activities, monitor usage, and keep staff and students aligned."
          roleLabel="Administrator"
          user={d.user}
        >
          <Link
            to="/activities"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-orange to-brand-orange-deep px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-orange-500/25 transition hover:opacity-95"
          >
            All activities
            <FiArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/users"
            className="inline-flex items-center gap-2 rounded-xl border-2 border-white/40 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/15"
          >
            <FiUsers className="h-4 w-4" />
            Users
          </Link>
          <Link
            to="/attendance"
            className="inline-flex items-center gap-2 rounded-xl border-2 border-white/40 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/15"
          >
            <FiCalendar className="h-4 w-4" />
            Attendance
          </Link>
        </DashboardHero>

        <PendingApprovalsPanel
          pendingActivities={d.pendingActivities}
          loading={d.activitiesLoading}
        />

        <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <StatCard key={s.label} {...s} delayIndex={i} />
          ))}
        </div>

        <AdminDashboardCharts
          activityTrend={d.activityTrend}
          activityStatusPie={d.activityStatusPie}
          userRoleMix={d.userRoleMix}
        />

        <ActivitiesNotificationsPanels
          recentActivities={d.recentActivities}
          activitiesLoading={d.activitiesLoading}
          notifications={d.notifications}
          notificationsLoading={d.notificationsLoading}
          markReadMutation={d.markReadMutation}
          markAllReadMutation={d.markAllReadMutation}
        />

        <StaffQuickActions role="admin" />
      </div>
    </div>
  );
}
