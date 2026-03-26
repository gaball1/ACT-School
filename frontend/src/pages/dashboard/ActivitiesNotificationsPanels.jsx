import { Link } from "react-router-dom";
import { FiActivity, FiBell, FiArrowRight, FiCheck } from "react-icons/fi";
import {
  M,
  PanelCard,
  SkeletonLine,
  formatRelativeTime,
  statusLabel,
  statusPillClass,
} from "./dashboardShared";

export function ActivitiesNotificationsPanels({
  recentActivities,
  activitiesLoading,
  notifications,
  notificationsLoading,
  markReadMutation,
  markAllReadMutation,
}) {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <PanelCard
        title="Recent activities"
        icon={FiActivity}
        action={
          <Link
            to="/activities"
            className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
          >
            View all
            <FiArrowRight className="h-4 w-4" />
          </Link>
        }
      >
        <div className="space-y-1 px-2 pb-4 pt-2">
          {activitiesLoading ? (
            <div className="space-y-3 px-2 py-4">
              <SkeletonLine className="h-16 w-full" />
              <SkeletonLine className="h-16 w-full" />
              <SkeletonLine className="h-16 w-full" />
            </div>
          ) : recentActivities.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-slate-500">
              No activities yet. Create one or check back soon.
            </p>
          ) : (
            recentActivities.map((activity, index) => (
              <M.div
                key={activity._id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * index }}
                className="flex items-center justify-between gap-4 rounded-xl px-4 py-3 transition hover:bg-slate-50"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <FiActivity className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-medium text-slate-900">
                      {activity.title}
                    </p>
                    <p className="text-xs text-slate-500">
                      {new Date(activity.date).toLocaleDateString("en-US", {
                        weekday: "short",
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                </div>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${statusPillClass(activity)}`}
                >
                  {statusLabel(activity)}
                </span>
              </M.div>
            ))
          )}
        </div>
      </PanelCard>

      <PanelCard
        title="Notifications"
        icon={FiBell}
        action={
          <button
            type="button"
            disabled={
              markAllReadMutation.isPending ||
              !notifications.some((n) => !n.read)
            }
            onClick={() => markAllReadMutation.mutate()}
            className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-700 disabled:pointer-events-none disabled:opacity-40"
          >
            <FiCheck className="h-4 w-4" />
            Mark all read
          </button>
        }
      >
        <div className="space-y-2 px-2 pb-4 pt-2">
          {notificationsLoading ? (
            <div className="space-y-3 px-2 py-4">
              <SkeletonLine className="h-20 w-full" />
              <SkeletonLine className="h-20 w-full" />
            </div>
          ) : notifications.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-slate-500">
              You&apos;re all caught up. No notifications.
            </p>
          ) : (
            notifications.slice(0, 6).map((n, index) => (
              <M.button
                key={n._id}
                type="button"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.04 * index }}
                onClick={() => {
                  if (!n.read) markReadMutation.mutate(n._id);
                }}
                className={`flex w-full text-left rounded-xl border px-4 py-3 transition ${
                  n.read
                    ? "border-transparent bg-slate-50/80 hover:bg-slate-100"
                    : "border-indigo-100 bg-indigo-50/50 hover:bg-indigo-50"
                }`}
              >
                <span
                  className={`mt-1.5 mr-3 h-2 w-2 shrink-0 rounded-full ${
                    n.read ? "bg-slate-300" : "bg-indigo-500"
                  }`}
                />
                <div className="min-w-0 flex-1">
                  <p
                    className={`font-semibold ${n.read ? "text-slate-600" : "text-slate-900"}`}
                  >
                    {n.title}
                  </p>
                  <p className="mt-0.5 text-sm text-slate-600 line-clamp-2">
                    {n.message}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    {formatRelativeTime(n.createdAt)}
                  </p>
                </div>
              </M.button>
            ))
          )}
        </div>
      </PanelCard>
    </div>
  );
}
