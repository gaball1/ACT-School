/* eslint-disable react-refresh/only-export-components -- shared dashboard primitives + helpers */
import { createElement } from "react";
import { motion } from "framer-motion";
import CountUp from "react-countup";

export const M = motion;

export function formatRelativeTime(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const diffMs = Date.now() - d.getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 7) return `${days}d ago`;
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function userId(user) {
  if (!user) return "";
  return String(user._id ?? user.id ?? "");
}

export function participantStudentId(ref) {
  if (ref == null) return "";
  if (typeof ref === "object" && ref._id != null) return String(ref._id);
  return String(ref);
}

export function isJoinedActivity(activity, uid) {
  if (!uid || !activity?.participants?.length) return false;
  return activity.participants.some(
    (p) => participantStudentId(p.student) === uid
  );
}

export function creatorId(activity) {
  const cb = activity?.createdBy;
  if (cb == null) return "";
  if (typeof cb === "object" && cb._id != null) return String(cb._id);
  return String(cb);
}

export const statCardVariants = {
  hidden: { opacity: 0, y: 16 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.06 * i, duration: 0.35, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function StatCard({ icon, label, value, hint, gradient, delayIndex }) {
  const useCount =
    typeof value === "number" && Number.isFinite(value) && value >= 0;
  return (
    <M.div
      custom={delayIndex}
      variants={statCardVariants}
      initial="hidden"
      animate="show"
      whileHover={{ y: -4 }}
      className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-md shadow-slate-900/5 transition-shadow hover:shadow-lg dark:border-slate-700 dark:bg-slate-900"
    >
      <div
        className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-[0.08] transition-opacity group-hover:opacity-[0.14]`}
      />
      <div className="relative flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            {label}
          </p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 tabular-nums dark:text-white">
            {useCount ? (
              <CountUp end={value} duration={1.1} preserveValue />
            ) : (
              value
            )}
          </p>
          {hint ? (
            <p className="mt-1 text-xs text-slate-500">{hint}</p>
          ) : null}
        </div>
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${gradient} text-white shadow-md shadow-slate-900/10`}
        >
          {createElement(icon, { className: "h-6 w-6", strokeWidth: 2 })}
        </div>
      </div>
    </M.div>
  );
}

export function PanelCard({ title, icon, action, children, className = "" }) {
  return (
    <M.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col rounded-2xl border border-slate-200/80 bg-white shadow-sm ${className}`}
    >
      <div className="flex items-center justify-between gap-4 border-b border-slate-100 px-6 py-4">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-slate-900">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-white">
            {createElement(icon, { className: "h-4 w-4" })}
          </span>
          {title}
        </h2>
        {action}
      </div>
      <div className="flex-1 p-2">{children}</div>
    </M.div>
  );
}

export function SkeletonLine({ className = "" }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-slate-100 ${className}`}
      aria-hidden
    />
  );
}

export function statusLabel(activity) {
  const d = new Date(activity.date);
  if (activity.status === "pending") return "Pending";
  if (activity.status === "rejected") return "Rejected";
  if (d < new Date()) return "Past";
  return "Upcoming";
}

export function statusPillClass(activity) {
  if (activity.status === "pending")
    return "bg-amber-50 text-amber-800 ring-amber-200/60";
  if (activity.status === "rejected")
    return "bg-rose-50 text-rose-800 ring-rose-200/60";
  if (new Date(activity.date) < new Date())
    return "bg-slate-100 text-slate-600 ring-slate-200/80";
  return "bg-emerald-50 text-emerald-800 ring-emerald-200/60";
}

export function DashboardBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden bg-gradient-to-b from-sky-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950"
      aria-hidden
    >
      <div className="absolute -top-48 right-0 h-[28rem] w-[28rem] rounded-full bg-sky-200/40 blur-3xl dark:bg-sky-900/20" />
      <div className="absolute top-1/4 -left-32 h-[22rem] w-[22rem] rounded-full bg-amber-200/35 blur-3xl dark:bg-amber-900/15" />
      <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-blue-200/25 blur-3xl dark:bg-blue-900/20" />
    </div>
  );
}
