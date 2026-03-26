import { Link } from "react-router-dom";
import { FiActivity, FiCalendar, FiUsers } from "react-icons/fi";
import { M } from "./dashboardShared";

export function StaffQuickActions({ role }) {
  return (
    <M.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15, duration: 0.4 }}
      className="mt-8 overflow-hidden rounded-3xl border border-slate-200/80 bg-gradient-to-br from-indigo-600 via-violet-600 to-indigo-800 p-8 text-white shadow-lg"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight">Quick actions</h2>
          <p className="mt-1 max-w-md text-sm text-indigo-100">
            Shortcuts for activities, attendance, and user management.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/activities"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-indigo-700 shadow-md transition hover:bg-indigo-50"
          >
            <FiActivity className="h-4 w-4" />
            Activities
          </Link>
          <Link
            to="/attendance"
            className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/15"
          >
            <FiCalendar className="h-4 w-4" />
            Attendance
          </Link>
          {role === "admin" && (
            <Link
              to="/users"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/15"
            >
              <FiUsers className="h-4 w-4" />
              Users
            </Link>
          )}
        </div>
      </div>
    </M.section>
  );
}
