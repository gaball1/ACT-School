import { M } from "./dashboardShared";

export function DashboardHero({
  eyebrow,
  title,
  subtitle,
  roleLabel,
  user,
  children,
}) {
  return (
    <M.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="mb-10 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-lg shadow-slate-900/5 dark:border-slate-700 dark:bg-slate-900"
    >
      <div className="relative px-6 py-10 sm:px-10 sm:py-12">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-navy via-[#132a52] to-brand-navy" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.04%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] opacity-90" />
        <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-brand-orange via-amber-400 to-sky-400" />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-medium text-amber-200/95">{eyebrow}</p>
            <h1 className="mt-2 max-w-xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {title}
            </h1>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-sky-100/90">
              {subtitle}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center rounded-full bg-brand-orange/20 px-3 py-1 text-xs font-semibold text-amber-100 ring-1 ring-amber-300/30">
                {roleLabel}
              </span>
              <span className="text-sky-300/80">·</span>
              <span className="text-xs text-sky-200/80">
                Member since{" "}
                {user?.createdAt
                  ? new Date(user.createdAt).toLocaleDateString("en-US", {
                      month: "long",
                      year: "numeric",
                    })
                  : "—"}
              </span>
            </div>
          </div>
          {children ? (
            <div className="flex flex-wrap gap-3 lg:pb-1">{children}</div>
          ) : null}
        </div>
      </div>
    </M.header>
  );
}
