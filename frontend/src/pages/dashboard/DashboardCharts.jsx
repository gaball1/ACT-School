import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend,
} from "recharts";
import { M, PanelCard } from "./dashboardShared";
import { FiBarChart2, FiPieChart } from "react-icons/fi";

export function AdminDashboardCharts({
  activityTrend,
  activityStatusPie,
  userRoleMix,
}) {
  return (
    <div className="mb-10 grid gap-6 lg:grid-cols-2">
      <PanelCard title="Activity trend" icon={FiBarChart2}>
        <div className="h-72 px-2 py-4">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={activityTrend} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 12 }} width={32} />
              <Tooltip
                contentStyle={{
                  borderRadius: 12,
                  border: "1px solid rgb(226 232 240)",
                }}
              />
              <Line
                type="monotone"
                dataKey="activities"
                stroke="#2563eb"
                strokeWidth={2}
                dot={{ fill: "#f59e0b", r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </PanelCard>
      <PanelCard title="Activity status" icon={FiPieChart}>
        <div className="h-72 px-2 py-4">
          {activityStatusPie.length ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={activityStatusPie}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={88}
                  paddingAngle={2}
                >
                  {activityStatusPie.map((entry) => (
                    <Cell key={entry.name} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="flex h-full items-center justify-center text-sm text-slate-500">
              No activity data yet.
            </p>
          )}
        </div>
      </PanelCard>
      {userRoleMix.length > 0 ? (
        <M.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2"
        >
          <PanelCard title="Users by role" icon={FiPieChart}>
            <div className="h-64 px-2 py-4">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={userRoleMix}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={88}
                    label
                  >
                    {userRoleMix.map((entry) => (
                      <Cell key={entry.name} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </PanelCard>
        </M.div>
      ) : null}
    </div>
  );
}

export function TeacherDashboardCharts({ myActivityTrend }) {
  return (
    <div className="mb-10">
      <PanelCard title="Your activities over time" icon={FiBarChart2}>
        <div className="h-72 px-2 py-4">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={myActivityTrend} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 12 }} width={32} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="activities"
                stroke="#ea580c"
                strokeWidth={2}
                dot={{ fill: "#0c1e3d", r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </PanelCard>
    </div>
  );
}

export function StudentDashboardCharts({ attendanceBars }) {
  const hasData = attendanceBars.some((b) => b.count > 0);
  return (
    <div className="mb-10">
      <PanelCard title="Attendance breakdown" icon={FiBarChart2}>
        <div className="h-72 px-2 py-4">
          {hasData ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attendanceBars} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12 }} width={32} />
                <Tooltip />
                <Bar dataKey="count" fill="#2563eb" radius={[8, 8, 0, 0]} name="Sessions" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="flex h-full items-center justify-center text-sm text-slate-500">
              Join activities and check in to see your attendance chart.
            </p>
          )}
        </div>
      </PanelCard>
    </div>
  );
}
