import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";

const COLORS = ["#f97316", "#fb923c", "#fdba74", "#fed7aa", "#10b981", "#34d399", "#6ee7b7"];

export default function ChartsSection({ data, variant = "light" }) {
  const { byDay, byMeal, trends } = data;
  const isDark = variant === "dark";
  const cardClass = isDark ? "card-glass p-5" : "p-6 rounded-2xl backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 shadow-xl";
  const titleClass = isDark ? "font-display text-lg font-semibold text-white mb-4" : "font-display text-lg font-semibold text-slate-900 dark:text-white mb-4";
  const gridStroke = isDark ? "rgba(255,255,255,0.06)" : undefined;
  const tickFill = isDark ? "rgba(255,255,255,0.5)" : undefined;
  const barFill = "#f97316";
  const lineStroke = "#f97316";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="space-y-6"
    >
      {/* Demand by Day */}
      <div className={cardClass}>
        <h2 className={titleClass}>
          Demand by Day of Week
        </h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={byDay} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} className={!isDark ? "stroke-slate-200 dark:stroke-slate-600" : ""} />
              <XAxis dataKey="day" tick={{ fill: tickFill, fontSize: 11 }} />
              <YAxis tick={{ fill: tickFill, fontSize: 11 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: isDark ? "rgba(15,15,20,0.95)" : undefined,
                  borderRadius: "0.5rem",
                  border: isDark ? "1px solid rgba(255,255,255,0.1)" : undefined,
                  color: isDark ? "#fff" : undefined,
                }}
              />
              <Bar dataKey="demand" fill={barFill} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className={cardClass}>
        <h2 className={titleClass}>
          Demand by Meal Time
        </h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={byMeal}
                dataKey="demand"
                nameKey="meal"
                cx="50%"
                cy="50%"
                outerRadius={80}
                label={({ meal, demand }) => `${meal}: ${demand}`}
              >
                {byMeal.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className={cardClass}>
        <h2 className={titleClass}>
          Historical Demand Trends
        </h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trends} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} className={!isDark ? "stroke-slate-200 dark:stroke-slate-600" : ""} />
              <XAxis dataKey="date" tick={{ fill: tickFill, fontSize: 11 }} />
              <YAxis tick={{ fill: tickFill, fontSize: 11 }} />
              <Tooltip contentStyle={isDark ? { backgroundColor: "rgba(15,15,20,0.95)", borderRadius: "0.5rem", border: "1px solid rgba(255,255,255,0.1)", color: "#fff" } : undefined} />
              <Line
                type="monotone"
                dataKey="demand"
                stroke={lineStroke}
                strokeWidth={2}
                dot={{ fill: lineStroke }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </motion.div>
  );
}
