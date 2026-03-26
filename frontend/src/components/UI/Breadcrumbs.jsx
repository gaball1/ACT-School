import { Link, useLocation } from "react-router-dom";

const labelMap = {
  dashboard: "Dashboard",
  activities: "Activities",
  chatbot: "AI Assistant",
  attendance: "Attendance",
  users: "Users",
  profile: "Profile",
};

const Breadcrumbs = () => {
  const location = useLocation();
  const segments = location.pathname.split("/").filter(Boolean);

  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-500 dark:text-slate-400">
      <ol className="flex items-center gap-2">
        <li>
          <Link to="/dashboard" className="hover:text-primary-600 transition">
            Home
          </Link>
        </li>
        {segments.map((segment, index) => {
          const to = `/${segments.slice(0, index + 1).join("/")}`;
          const isLast = index === segments.length - 1;
          const label = labelMap[segment] || segment;
          return (
            <li key={to} className="flex items-center gap-2">
              <span>/</span>
              {isLast ? (
                <span className="font-semibold text-slate-700 dark:text-slate-200">
                  {label}
                </span>
              ) : (
                <Link to={to} className="hover:text-primary-600 transition">
                  {label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
