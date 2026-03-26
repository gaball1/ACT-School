import { Link } from "react-router-dom";
import { FiClock, FiArrowRight } from "react-icons/fi";
import { M, PanelCard, SkeletonLine } from "./dashboardShared";

export function PendingApprovalsPanel({ pendingActivities, loading }) {
  return (
    <M.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-6"
    >
      <PanelCard
        title="Pending approval"
        icon={FiClock}
        action={
          <Link
            to="/activities"
            className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
          >
            Review queue
            <FiArrowRight className="h-4 w-4" />
          </Link>
        }
      >
        <div className="space-y-2 px-2 pb-4 pt-2">
          {loading ? (
            <div className="space-y-3 px-2 py-4">
              <SkeletonLine className="h-14 w-full" />
              <SkeletonLine className="h-14 w-full" />
            </div>
          ) : pendingActivities.length === 0 ? (
            <p className="px-4 py-6 text-center text-sm text-slate-500">
              No activities waiting for approval.
            </p>
          ) : (
            pendingActivities.slice(0, 5).map((a) => (
              <div
                key={a._id}
                className="flex items-center justify-between gap-4 rounded-xl border border-amber-100 bg-amber-50/40 px-4 py-3"
              >
                <div className="min-w-0">
                  <p className="font-medium text-slate-900">{a.title}</p>
                  <p className="text-xs text-slate-500">
                    {a.createdBy?.name
                      ? `Submitted by ${a.createdBy.name}`
                      : "Awaiting review"}
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-800">
                  Pending
                </span>
              </div>
            ))
          )}
        </div>
      </PanelCard>
    </M.div>
  );
}
