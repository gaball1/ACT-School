import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { FiCheckCircle, FiAlertCircle, FiInfo } from "react-icons/fi";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { useAuth } from "./contexts/AuthContext";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import Dashboard from "./pages/Dashboard";
import ActivitiesPage from "./pages/ActivitiesPage";
import UsersPage from "./pages/UsersPage";
import AttendancePage from "./pages/AttendancePage";
import ProfilePage from "./pages/ProfilePage";
import ChatbotPage from "./pages/ChatbotPage";
import ProtectedRoute from "./components/Layout/ProtectedRoute";
import { PageSkeleton } from "./components/UI/Skeleton";
import ErrorBoundary from "./components/UI/ErrorBoundary";

function App() {
  const { loading, isAuthenticated } = useAuth();
  const location = useLocation();

  if (loading) {
    return <PageSkeleton />;
  }

  return (
    <>
      <Toaster
        position="top-center"
        reverseOrder={false}
        toastOptions={{
          duration: 3600,
          style: {
            fontFamily:
              '"DM Sans", "Inter", system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
            borderRadius: "14px",
            padding: "12px 16px",
            boxShadow: "0 12px 30px -8px rgb(15 23 42 / 0.2)",
          },
          classNames: {
            toast:
              "!bg-white dark:!bg-slate-900 !text-slate-800 dark:!text-slate-100 !border !border-slate-200/90 dark:!border-slate-700",
            success: "!border-l-4 !border-l-emerald-500",
            error: "!border-l-4 !border-l-red-500",
            loading: "!border-l-4 !border-l-sky-500",
          },
          success: {
            iconTheme: { primary: "#10b981", secondary: "#ffffff" },
            icon: <FiCheckCircle className="text-emerald-500" aria-hidden />,
          },
          error: {
            iconTheme: { primary: "#ef4444", secondary: "#ffffff" },
            icon: <FiAlertCircle className="text-red-500" aria-hidden />,
          },
          loading: {
            iconTheme: { primary: "#0ea5e9", secondary: "#ffffff" },
            icon: <FiInfo className="text-sky-500" aria-hidden />,
          },
        }}
      />
      <ErrorBoundary key={location.pathname} fallback={<PageSkeleton />}>
        <AnimatePresence mode="wait">
          <Motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <Routes location={location}>
              <Route
                path="/"
                element={
                  isAuthenticated ? (
                    <Navigate to="/dashboard" replace />
                  ) : (
                    <LandingPage />
                  )
                }
              />
              <Route
                path="/login"
                element={
                  isAuthenticated ? (
                    <Navigate to="/dashboard" replace />
                  ) : (
                    <LoginPage />
                  )
                }
              />
              <Route
                path="/signup"
                element={
                  isAuthenticated ? (
                    <Navigate to="/dashboard" replace />
                  ) : (
                    <SignupPage />
                  )
                }
              />

              <Route element={<ProtectedRoute />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/activities" element={<ActivitiesPage />} />
                <Route path="/chatbot" element={<ChatbotPage />} />
                <Route path="/users" element={<UsersPage />} />
                <Route path="/attendance" element={<AttendancePage />} />
                <Route path="/profile" element={<ProfilePage />} />
              </Route>

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Motion.div>
        </AnimatePresence>
      </ErrorBoundary>
    </>
  );
}

export default App;
