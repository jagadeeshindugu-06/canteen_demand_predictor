import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

export default function PredictResult({ result, variant = "light" }) {
  const { predicted_demand, food_item, confidence_range } = result;
  const [low, high] = confidence_range || [predicted_demand - 20, predicted_demand + 20];
  const isDark = variant === "dark";

  const chartData = [
    { name: "Low est.", value: low },
    { name: "Predicted", value: predicted_demand },
    { name: "High est.", value: high },
  ];

  const cardClass = isDark ? "card-glass p-5" : "p-6 rounded-2xl backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 shadow-xl";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cardClass}
    >
      <h2 className={`font-display text-lg font-semibold mb-4 ${isDark ? "text-white" : "text-slate-900 dark:text-white"}`}>
        Prediction Result
      </h2>
      <div className="flex flex-col md:flex-row md:items-center gap-8">
        <div className="flex-1">
          <p className={isDark ? "text-white/60 mb-1" : "text-slate-600 dark:text-slate-300 mb-1"}>Predicted demand for</p>
          <p className={`font-display text-2xl font-bold mb-2 ${isDark ? "text-orange-400" : "text-orange-500"}`}>
            {food_item}
          </p>
          <p className={`text-4xl sm:text-5xl font-bold ${isDark ? "text-white" : "text-slate-900 dark:text-white"}`}>
            {predicted_demand}{" "}
            <span className={`text-xl font-normal ${isDark ? "text-white/50" : "text-slate-500 dark:text-slate-400"}`}>plates</span>
          </p>
          <p className={`mt-2 text-sm ${isDark ? "text-white/50" : "text-slate-500 dark:text-slate-400"}`}>
            Confidence range: {low} – {high} plates
          </p>
        </div>
        <div className="w-full md:w-64 h-48">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 20, left: 50 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-600" />
              <XAxis type="number" className="text-xs" />
              <YAxis type="category" dataKey="name" width={60} className="text-xs" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--tw-bg-opacity)",
                  borderRadius: "0.5rem",
                  border: "1px solid var(--tw-border-color)",
                }}
              />
              <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                {chartData.map((entry, i) => (
                  <Cell
                    key={entry.name}
                    fill={i === 1 ? "#f97316" : i === 0 ? "#fb923c" : "#fdba74"}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </motion.div>
  );
}
