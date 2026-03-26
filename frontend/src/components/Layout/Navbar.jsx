import { useState } from "react";
import { createElement } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../../contexts/AuthContext";
import { useDarkMode } from "../../hooks/useDarkMode";
import projectLogo from "../../assets/logo.jpg";
import { notificationService } from "../../services/notifications";
import {
  FiMenu,
  FiX,
  FiLogOut,
  FiActivity,
  FiUsers,
  FiCalendar,
  FiGrid,
  FiMessageCircle,
  FiMoon,
  FiSun,
  FiUser,
  FiBell,
} from "react-icons/fi";

const M = motion;

function initials(name) {
  if (!name || typeof name !== "string") return "?";
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const { isDark, toggleTheme } = useDarkMode();
  const { user, logout, role } = useAuth();
  const queryClient = useQueryClient();

  const { data: notifications = [] } = useQuery({
    queryKey: ["notifications"],
    queryFn: notificationService.getMine,
    staleTime: 60 * 1000,
  });

  const markReadMutation = useMutation({
    mutationFn: notificationService.markAsRead,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["notifications"] }),
  });
  const unreadCount = notifications.filter((n) => !n.read).length;

  const navLinks = [
    { to: "/dashboard", label: "Dashboard", icon: FiGrid, end: true },
    { to: "/activities", label: "Activities", icon: FiActivity, end: false },
    { to: "/chatbot", label: "AI Assistant", icon: FiMessageCircle, end: false },
    {
      to: "/profile",
      label: "Profile",
      icon: FiUser,
      end: false,
    },
    {
      to: "/users",
      label: "Users",
      icon: FiUsers,
      end: false,
      show: role === "admin",
    },
    {
      to: "/attendance",
      label: "Attendance",
      icon: FiCalendar,
      end: false,
      show: role === "admin" || role === "teacher",
    },
  ];

  const handleLogout = () => {
    logout();
  };

  const getRoleName = (r) => {
    const roles = {
      admin: "Admin",
      teacher: "Teacher",
      student: "Student",
    };
    return roles[r] || r;
  };

  const roleChipClass =
    role === "admin"
      ? "bg-violet-100 text-violet-800 ring-violet-200/60"
      : role === "teacher"
        ? "bg-sky-100 text-sky-800 ring-sky-200/60"
        : "bg-emerald-100 text-emerald-800 ring-emerald-200/60";

  const linkClass = ({ isActive }) =>
    [
      "inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
      isActive
        ? "bg-white text-indigo-700 shadow-sm shadow-indigo-900/10 ring-1 ring-indigo-200/80"
        : "text-slate-600 hover:bg-white/80 hover:text-slate-900",
    ].join(" ");

  const visibleLinks = navLinks.filter((l) => l.show !== false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/90 bg-white/80 shadow-sm shadow-slate-900/[0.04] backdrop-blur-xl dark:border-slate-800/90 dark:bg-slate-950/80 dark:shadow-slate-950/30">
      <nav
        className="mx-auto flex h-[4.25rem] max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-8"
        aria-label="Main"
      >
        <Link
          to="/dashboard"
          onClick={() => setIsOpen(false)}
          className="group flex shrink-0 items-center gap-2.5 rounded-xl py-1 pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
        >
          <img
            src={projectLogo}
            alt="ACT School"
            className="h-10 w-auto rounded-md object-contain"
          />
          <span className="hidden text-sm font-bold tracking-tight text-slate-900 min-[380px]:block dark:text-slate-100">
            ACT School
          </span>
        </Link>

        <div className="hidden flex-1 justify-center md:flex">
          <div className="inline-flex items-center gap-0.5 rounded-xl bg-slate-100/90 p-1 ring-1 ring-slate-200/80 dark:bg-slate-900/90 dark:ring-slate-700/80">
            {visibleLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={linkClass}
              >
                {createElement(link.icon, { className: "h-4 w-4 shrink-0" })}
                <span>{link.label}</span>
              </NavLink>
            ))}
          </div>
        </div>

        <div className="hidden min-w-0 flex-1 md:block md:flex-none" />

        <div className="ml-auto hidden items-center gap-3 md:flex">
          <div className="relative">
            <button
              type="button"
              onClick={() => setNotificationsOpen((prev) => !prev)}
              className="relative inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <FiBell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span className="absolute -right-1 -top-1 rounded-full bg-danger px-1.5 text-[10px] font-bold text-white">
                  {unreadCount}
                </span>
              )}
            </button>

            <AnimatePresence>
              {notificationsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  className="absolute right-0 z-50 mt-2 w-80 rounded-xl border border-slate-200 bg-white p-3 shadow-xl dark:border-slate-700 dark:bg-slate-900"
                >
                  <p className="mb-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
                    Notifications
                  </p>
                  <div className="max-h-80 space-y-2 overflow-auto">
                    {notifications.length ? (
                      notifications.slice(0, 8).map((n) => (
                        <button
                          key={n._id}
                          type="button"
                          onClick={() => !n.read && markReadMutation.mutate(n._id)}
                          className={`w-full rounded-lg p-2 text-left transition ${
                            n.read
                              ? "bg-slate-50 text-slate-500 dark:bg-slate-800/60 dark:text-slate-400"
                              : "bg-primary-50 text-slate-700 hover:bg-primary-100 dark:bg-slate-800 dark:text-slate-100"
                          }`}
                        >
                          <p className="text-xs font-semibold">{n.title}</p>
                          <p className="line-clamp-2 text-xs opacity-80">{n.message}</p>
                        </button>
                      ))
                    ) : (
                      <p className="rounded-lg bg-slate-50 p-3 text-xs text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                        No notifications yet.
                      </p>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <div className="flex min-w-0 max-w-[14rem] items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50/80 py-1.5 pl-1.5 pr-2 dark:border-slate-700 dark:bg-slate-900/80">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-slate-700 to-slate-900 text-xs font-bold text-white shadow-sm"
              aria-hidden
            >
              {user?.avatarUrl ? (
                <img
                  src={user.avatarUrl}
                  alt={user?.name || "User"}
                  className="h-full w-full rounded-lg object-cover"
                />
              ) : (
                initials(user?.name)
              )}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                {user?.name}
              </p>
              <p
                className={`mt-0.5 inline-flex rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ring-1 ring-inset ${roleChipClass}`}
              >
                {getRoleName(role)}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-700 shadow-sm transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDark ? <FiSun className="h-4 w-4" /> : <FiMoon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <FiLogOut className="h-4 w-4" aria-hidden />
            Log out
          </button>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((o) => !o)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:bg-slate-50 md:hidden dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          aria-expanded={isOpen}
          aria-controls="mobile-nav-menu"
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          {isOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <>
            <M.button
              type="button"
              aria-label="Close mobile menu overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-40 bg-black/40 md:hidden"
            />
            <M.div
              id="mobile-nav-menu"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.24 }}
              className="fixed left-0 top-0 z-50 h-full w-80 max-w-[85vw] overflow-auto border-r border-slate-200/90 bg-white/95 p-4 backdrop-blur-xl md:hidden dark:border-slate-800/90 dark:bg-slate-950/95"
            >
              <div className="space-y-1">
              <div className="mb-4 flex items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50/90 p-3 dark:border-slate-700 dark:bg-slate-900/90">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-slate-700 to-slate-900 text-sm font-bold text-white">
                  {user?.avatarUrl ? (
                    <img
                      src={user.avatarUrl}
                      alt={user?.name || "User"}
                      className="h-full w-full rounded-xl object-cover"
                    />
                  ) : (
                    initials(user?.name)
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-slate-900 dark:text-slate-100">
                    {user?.name}
                  </p>
                  <p
                    className={`mt-1 inline-flex rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ring-1 ring-inset ${roleChipClass}`}
                  >
                    {getRoleName(role)}
                  </p>
                </div>
              </div>

              {visibleLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    [
                      "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-colors",
                      isActive
                        ? "bg-indigo-50 text-indigo-800 ring-1 ring-indigo-200/80"
                        : "text-slate-700 hover:bg-slate-100",
                    ].join(" ")
                  }
                >
                  {createElement(link.icon, {
                    className: "h-5 w-5 shrink-0 text-slate-500",
                  })}
                  {link.label}
                </NavLink>
              ))}

              <button
                type="button"
                onClick={toggleTheme}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                {isDark ? <FiSun className="h-5 w-5" /> : <FiMoon className="h-5 w-5" />}
                {isDark ? "Light mode" : "Dark mode"}
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  handleLogout();
                }}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50/80 py-3 text-sm font-semibold text-rose-700 transition hover:bg-rose-100"
              >
                <FiLogOut className="h-5 w-5" />
                Log out
              </button>
              </div>
            </M.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
