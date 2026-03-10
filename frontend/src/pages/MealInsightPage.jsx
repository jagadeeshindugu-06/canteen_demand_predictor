import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const DEMO_MEAL = {
  name: "Buddha Bowl",
  description: "Seasonal Quinoa & Roast Veggie Special",
  predicted: 320,
  trend: "+12%",
  trendLabel: "vs last week",
  confidence: 92,
  demandLevel: "HIGH DEMAND",
  ingredients: ["Organic Quinoa", "Hass Avocado", "Chickpeas", "Kale Chips", "Tahini Dressing"],
  nutrition: { cal: 450, prot: "18g", carb: "52g", fat: "22g" },
  trendData: [
    { day: "Mon", demand: 180 },
    { day: "Tue", demand: 220 },
    { day: "Wed", demand: 195 },
    { day: "Thu", demand: 240 },
    { day: "Fri", demand: 265 },
    { day: "Sat", demand: 210 },
    { day: "Sun", demand: 320 },
  ],
};

export default function MealInsightPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const meal = DEMO_MEAL;

  return (
    <div className="min-h-screen bg-black pb-20">
      <div className="max-w-2xl mx-auto px-4 py-6">
        <header className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate(-1)}
            className="h-10 w-10 rounded-xl border border-orange-500/20 bg-black/60 flex items-center justify-center hover:bg-orange-500/10 transition-colors"
            aria-label="Back"
          >
            <svg className="w-5 h-5 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="font-display text-lg font-semibold text-white">Meal Insight</h1>
          <button
            className="h-10 w-10 rounded-xl border border-orange-500/20 bg-black/60 flex items-center justify-center hover:bg-orange-500/10 transition-colors"
            aria-label="Share"
          >
            <svg className="w-5 h-5 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
          </button>
        </header>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="space-y-6"
        >
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="h-32 w-32 rounded-3xl bg-gradient-to-br from-orange-900/30 to-orange-950/30 flex items-center justify-center shadow-inner flex-shrink-0">
              <span className="text-4xl">🥗</span>
            </div>
            <div className="flex-1 text-center sm:text-left">
              <h2 className="font-display text-2xl font-bold text-white">{meal.name}</h2>
              <p className="text-white/70 mt-1">{meal.description}</p>
              <span className="inline-flex items-center gap-2 mt-3 px-3 py-1 rounded-full bg-orange-500/20 text-orange-400 text-sm font-medium">
                <span className="h-2 w-2 rounded-full bg-orange-500" />
                {meal.demandLevel}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl border border-orange-500/20 bg-black/60 p-5 shadow-sm">
              <p className="text-xs uppercase tracking-wider text-white/50">PREDICTED</p>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-4xl font-bold text-white">{meal.predicted}</span>
              </div>
              <p className="text-sm text-orange-400 mt-1">{meal.trend} {meal.trendLabel}</p>
            </div>
            <div className="rounded-2xl border border-orange-500/20 bg-black/60 p-5 shadow-sm">
              <p className="text-xs uppercase tracking-wider text-white/50">CONFIDENCE</p>
              <span className="text-4xl font-bold text-white">{meal.confidence}%</span>
              <div className="mt-2 h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                <div
                  className="h-full rounded-full bg-orange-500"
                  style={{ width: `${meal.confidence}%` }}
                />
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-orange-500/20 bg-black/60 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-semibold text-white">DEMAND TREND</h3>
              <span className="text-xs text-white/50">Past 7 Days</span>
            </div>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={meal.trendData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                  <XAxis dataKey="day" tick={{ fill: "rgba(255,255,255,0.6)", fontSize: 12 }} />
                  <YAxis tick={{ fill: "rgba(255,255,255,0.6)", fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(15, 23, 42, 0.95)",
                      borderRadius: "0.5rem",
                      border: "1px solid rgba(255,255,255,0.1)",
                      color: "#f8fafc",
                    }}
                  />
                  <Bar dataKey="demand" fill="#f97316" radius={[4, 4, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
          </div>
          </div>

          <div className="rounded-2xl border border-orange-500/20 bg-black/60 p-5 shadow-sm">
            <h3 className="font-display font-semibold text-white mb-3 flex items-center gap-2">
              <svg className="w-4 h-4 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
              </svg>
              Key Ingredients
            </h3>
            <div className="flex flex-wrap gap-2">
              {meal.ingredients.map((ing) => (
                <span
                  key={ing}
                  className="px-3 py-1.5 rounded-xl bg-orange-500/10 text-white/90 text-sm border border-orange-500/20"
                >
                  {ing}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-orange-500/20 bg-black/60 p-5 shadow-sm">
            <h3 className="font-display font-semibold text-white mb-3 flex items-center gap-2">
              <svg className="w-4 h-4 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
              </svg>
              Nutritional Info
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-xl bg-orange-500/10 border border-orange-500/20 p-3 text-center">
                <p className="text-xs text-white/50 uppercase">Cal</p>
                <p className="font-semibold text-white">{meal.nutrition.cal}</p>
              </div>
              <div className="rounded-xl bg-orange-500/10 border border-orange-500/20 p-3 text-center">
                <p className="text-xs text-white/50 uppercase">Prot</p>
                <p className="font-semibold text-white">{meal.nutrition.prot}</p>
              </div>
              <div className="rounded-xl bg-orange-500/10 border border-orange-500/20 p-3 text-center">
                <p className="text-xs text-white/50 uppercase">Carb</p>
                <p className="font-semibold text-white">{meal.nutrition.carb}</p>
              </div>
              <div className="rounded-xl bg-orange-500/10 border border-orange-500/20 p-3 text-center">
                <p className="text-xs text-white/50 uppercase">Fat</p>
                <p className="font-semibold text-white">{meal.nutrition.fat}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
