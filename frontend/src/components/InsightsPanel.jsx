import { motion } from "framer-motion";

export default function InsightsPanel({ insights }) {
  if (!insights) return null;

  const cards = [
    {
      title: "Most Demanded Item",
      value: insights.most_demanded_item || "N/A",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"
          />
        </svg>
      ),
    },
    {
      title: "Peak Demand Day",
      value: insights.peak_demand_day || "N/A",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
          />
        </svg>
      ),
    },
    {
      title: "Average Demand",
      value: Number(insights.average_demand || 0).toFixed(1),
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
          />
        </svg>
      ),
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="space-y-4"
    >
      <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
        Insights
      </h2>
      {cards.map((card, i) => (
        <div
          key={card.title}
          className="p-4 rounded-xl backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700"
        >
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400">
              {card.icon}
            </div>
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">{card.title}</p>
              <p className="font-semibold text-slate-900 dark:text-white">{card.value}</p>
            </div>
          </div>
        </div>
      ))}
      {insights.total_records != null && (
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {insights.total_records} records in database
        </p>
      )}
    </motion.div>
  );
}
