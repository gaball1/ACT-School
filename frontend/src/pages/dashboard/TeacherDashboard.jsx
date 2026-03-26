import { Link } from "react-router-dom";
import {
  FiActivity,
  FiCalendar,
  FiStar,
  FiBell,
  FiArrowRight,
} from "react-icons/fi";
import Navbar from "../../components/Layout/Navbar";
import { useDashboardData } from "../../hooks/useDashboardData";
import { StatCard, DashboardBackdrop, creatorId } from "./dashboardShared";
import { DashboardHero } from "./DashboardHero";
import { ActivitiesNotificationsPanels } from "./ActivitiesNotificationsPanels";
import { StaffQuickActions } from "./StaffQuickActions";
import { TeacherDashboardCharts } from "./DashboardCharts";

export default function TeacherDashboard() {
  const d = useDashboardData();
  const uid = d.uid;

  const upcomingMine = d.activities.filter(
    (a) =>
      creatorId(a) === uid &&
      a.status === "approved" &&
      new Date(a.date) >= new Date()
  ).length;

  const stats = [
    {
      icon: FiActivity,
      label: "My activities",
      value: d.myActivitiesCount,
      hint: "Created by you",
      gradient: "from-indigo-500 to-violet-600",
    },
    {
      icon: FiCalendar,
      label: "Upcoming sessions",
      value: upcomingMine,
      hint: "Approved from today",
      gradient: "from-emerald-500 to-teal-600",
    },
    {
      icon: FiStar,
      label: "Your points",
      value: d.user?.points ?? 0,
      hint: "Recognition balance",
      gradient: "from-amber-500 to-orange-600",
    },
    {
      icon: FiBell,
      label: "Alerts",
      value: d.notifications.filter((n) => !n.read).length,
      hint: "Unread notifications",
      gradient: "from-sky-500 to-blue-600",
    },
  ];

  return (
    <div className="relative min-h-screen bg-slate-50 text-slate-900">
      <DashboardBackdrop />
      <Navbar />
      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        <DashboardHero
          eyebrow="Teacher · Activity management"
          title={`Welcome back, ${d.user?.name?.split(" ")[0] || "there"}`}
          subtitle="Create sessions, record attendance, and stay on top of student engagement."
          roleLabel="Teacher"
          user={d.user}
        >
          <Link
            to="/activities"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-orange to-brand-orange-deep px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-orange-500/25 transition hover:opacity-95"
          >
            Manage activities
            <FiArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/attendance"
            className="inline-flex items-center gap-2 rounded-xl border-2 border-white/40 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/15"
          >
            <FiCalendar className="h-4 w-4" />
            Attendance
          </Link>
        </DashboardHero>

        <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <StatCard key={s.label} {...s} delayIndex={i} />
          ))}
        </div>

        <TeacherDashboardCharts myActivityTrend={d.myActivityTrend} />

        <ActivitiesNotificationsPanels
          recentActivities={d.recentActivities}
          activitiesLoading={d.activitiesLoading}
          notifications={d.notifications}
          notificationsLoading={d.notificationsLoading}
          markReadMutation={d.markReadMutation}
          markAllReadMutation={d.markAllReadMutation}
        />

        <StaffQuickActions role="teacher" />
      </div>
    </div>
  );
}
