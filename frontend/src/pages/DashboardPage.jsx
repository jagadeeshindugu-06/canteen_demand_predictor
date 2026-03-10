import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import PredictForm from "../components/PredictForm";
import PredictResult from "../components/PredictResult";
import PredictDrawer from "../components/PredictDrawer";
import ChartsSection from "../components/ChartsSection";
import UploadCSV from "../components/UploadCSV";
import { usePredict } from "../context/PredictContext";
import { predictDemand, getInsights, getCharts } from "../api/client";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceDot,
} from "recharts";

const FOOD_ICONS = {
  Biryani: "🍛",
  Meals: "🍱",
  Snacks: "🥐",
  Tea: "🍵",
  Coffee: "☕",
  Juice: "🧃",
  default: "🥗",
};

function getDemandLevel(avg) {
  if (!avg || avg < 50) return "Low";
  if (avg < 100) return "Medium";
  if (avg < 150) return "Medium-High";
  return "High";
}

export default function DashboardPage() {
  const { openDrawer, setOpenDrawer } = usePredict();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [insights, setInsights] = useState(null);
  const [chartData, setChartData] = useState({ byDay: [], byMeal: [], trends: [] });
  const [uploaded, setUploaded] = useState(0);
  const [lastInput, setLastInput] = useState({ weather: "Sunny", event: "None" });

  const handlePredict = async (formData) => {
    setLoading(true);
    setError(null);
    setResult(null);
    setLastInput({
      weather: formData.weather,
      event: formData.specialEvent ? "Special Event" : "None",
    });
    try {
      const res = await predictDemand(formData);
      setResult(res);
      setOpenDrawer(false);
    } catch (err) {
      setError(err.response?.data?.detail || err.message || "Prediction failed");
    } finally {
      setLoading(false);
    }
  };

  const loadInsights = async () => {
    try {
      const data = await getInsights();
      setInsights(data);
    } catch {
      setInsights({ most_demanded_item: "N/A", peak_demand_day: "N/A", average_demand: 0 });
    }
  };

  const loadCharts = async () => {
    try {
      const [byDay, byMeal, trends] = await Promise.all([
        getCharts("demand-by-day"),
        getCharts("demand-by-meal"),
        getCharts("trends"),
      ]);
      setChartData({ byDay: byDay || [], byMeal: byMeal || [], trends: trends || [] });
    } catch {
      setChartData({ byDay: [], byMeal: [], trends: [] });
    }
  };

  useEffect(() => {
    loadInsights();
    loadCharts();
  }, [uploaded]);

  const onUploadSuccess = () => {
    setUploaded((u) => u + 1);
  };

  const avg = Number(insights?.average_demand || 0);
  const demandLevel = getDemandLevel(avg);

  const forecastData = chartData.trends.length
    ? chartData.trends.map((d, i) => ({
        time: d.date?.slice(5) || `Day ${i + 1}`,
        demand: d.demand,
        peak: i === chartData.trends.length - 1,
      }))
    : [
        { time: "08:00", demand: 80, peak: false },
        { time: "11:00", demand: 140, peak: false },
        { time: "12:45", demand: 185, peak: true },
        { time: "15:00", demand: 95, peak: false },
        { time: "18:00", demand: 120, peak: false },
      ];

  const topItems = [];
  if (result) {
    topItems.push({
      name: result.food_item,
      units: result.predicted_demand,
      probability: 88,
      icon: FOOD_ICONS[result.food_item] || FOOD_ICONS.default,
    });
  }
  const fallbacks = [
    { name: insights?.most_demanded_item || "Meals", units: Math.round(avg * 1.1) || 142, probability: 88, icon: FOOD_ICONS["Meals"] || "🍱" },
    { name: "Snacks", units: Math.round(avg * 0.7) || 95, probability: 74, icon: FOOD_ICONS["Snacks"] || "🥐" },
    { name: "Biryani", units: Math.round(avg) || 125, probability: 82, icon: FOOD_ICONS["Biryani"] || "🍛" },
  ];
  const seen = new Set(topItems.map((i) => i.name));
  fallbacks.forEach((f) => {
    if (!seen.has(f.name)) topItems.push(f);
  });
  const displayTopItems = topItems.slice(0, 3);

  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        {error && (
          <div className="p-4 rounded-xl bg-red-500/20 text-red-300 border border-red-500/30 text-sm">
            {error}
          </div>
        )}

        <div className="grid sm:grid-cols-2 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="card-glass p-5 relative h-full">
            <p className="text-xs uppercase tracking-wider text-white/50">Real-time Demand</p>
            <p className="text-2xl font-bold text-white mt-1">{demandLevel}</p>
            <p className="text-sm text-orange-400 mt-2 flex items-center gap-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
              +12.4% vs last hour
            </p>
            <span className="absolute top-4 right-4 text-[10px] font-semibold text-orange-400 bg-orange-500/20 px-2 py-0.5 rounded">LIVE</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
          >
            <div className="card-glass-soft p-4 flex gap-4 h-full">
            <div className="flex-1 flex items-center gap-3">
              <div className="h-12 w-12 rounded-xl bg-sky-500/20 flex items-center justify-center">
                <svg className="w-6 h-6 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                </svg>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-white/50">WEATHER</p>
                <p className="text-white/90 font-medium">{lastInput.weather} (High)</p>
              </div>
            </div>
            <div className="flex-1 flex items-center gap-3">
              <div className="h-12 w-12 rounded-xl bg-amber-500/20 flex items-center justify-center">
                <svg className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-white/50">EVENT</p>
                <p className="text-white/90 font-medium">{lastInput.event}</p>
              </div>
            </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="card-glass p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-semibold text-white">Demand Forecast</h2>
            <p className="text-xs text-white/50">Expected peak: 12:45 PM</p>
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={forecastData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="time" tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 11 }} />
                <YAxis tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(15,15,20,0.95)",
                    borderRadius: "0.5rem",
                    border: "1px solid rgba(255,255,255,0.1)",
                    color: "#fff",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="demand"
                  stroke="#f97316"
                  strokeWidth={2.5}
                  dot={false}
                  activeDot={{ r: 4, fill: "#f97316" }}
                />
                {forecastData.some((d) => d.peak) && (
                  <ReferenceDot
                    x={forecastData.find((d) => d.peak)?.time}
                    y={forecastData.find((d) => d.peak)?.demand}
                    r={6}
                    fill="#fff"
                    stroke="#f97316"
                    strokeWidth={2}
                  />
                )}
            </LineChart>
          </ResponsiveContainer>
        </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <h2 className="text-xs uppercase tracking-widest text-white/50 mb-4">TOP PREDICTED ITEMS</h2>
          <div className="space-y-3">
            {displayTopItems.map((item, i) => (
                <Link
                  key={item.name + i}
                  to={`/meal/${item.name.toLowerCase().replace(/\s+/g, "-")}`}
                  className="block card-glass-soft flex items-center gap-4 p-4 hover:bg-orange-500/10 transition-colors"
                >
                <div className="h-12 w-12 rounded-xl bg-orange-500/20 flex items-center justify-center text-2xl">
                  {item.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-white truncate">{item.name}</p>
                  <p className="text-xs text-white/50">{item.probability}% Probability</p>
                </div>
                <p className="text-lg font-bold text-orange-400">{item.units} UNITS</p>
              </Link>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <ChartsSection data={chartData} variant="dark" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <UploadCSV onSuccess={onUploadSuccess} variant="dark" />
        </motion.div>

        {result && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <PredictResult result={result} variant="dark" />
          </motion.div>
        )}
      </div>

      <PredictDrawer
        open={openDrawer}
        onClose={() => setOpenDrawer(false)}
        onSubmit={handlePredict}
        loading={loading}
      />
    </div>
  );
}
