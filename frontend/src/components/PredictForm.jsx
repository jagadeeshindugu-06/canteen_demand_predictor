import { useState } from "react";
import { motion } from "framer-motion";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const MEALS = ["Breakfast", "Lunch", "Dinner"];
const WEATHER = ["Sunny", "Rainy", "Cloudy"];
const FOOD_ITEMS = ["Biryani", "Meals", "Snacks", "Tea", "Coffee", "Juice"];

export default function PredictForm({ onSubmit, loading, variant = "light" }) {
  const [dayOfWeek, setDayOfWeek] = useState("Monday");
  const [mealTime, setMealTime] = useState("Lunch");
  const [weather, setWeather] = useState("Sunny");
  const [specialEvent, setSpecialEvent] = useState(false);
  const [foodItem, setFoodItem] = useState("Biryani");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      dayOfWeek,
      mealTime,
      weather,
      specialEvent,
      foodItem,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={
        variant === "dark"
          ? "rounded-2xl"
          : "p-6 rounded-2xl backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 shadow-xl"
      }
    >
      {variant !== "dark" && (
        <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white mb-4">
          Predict Demand
        </h2>
      )}
      <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label
            className={
              variant === "dark"
                ? "block text-sm font-medium text-white/70 mb-1"
                : "block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1"
            }
          >
            Day of Week
          </label>
          <select
            value={dayOfWeek}
            onChange={(e) => setDayOfWeek(e.target.value)}
            className={
              variant === "dark"
                ? "w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/40 focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
                : "w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            }
          >
            {DAYS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label
            className={
              variant === "dark"
                ? "block text-sm font-medium text-white/70 mb-1"
                : "block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1"
            }
          >
            Meal Time
          </label>
          <select
            value={mealTime}
            onChange={(e) => setMealTime(e.target.value)}
            className={
              variant === "dark"
                ? "w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
                : "w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            }
          >
            {MEALS.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label
            className={
              variant === "dark"
                ? "block text-sm font-medium text-white/70 mb-1"
                : "block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1"
            }
          >
            Weather
          </label>
          <select
            value={weather}
            onChange={(e) => setWeather(e.target.value)}
            className={
              variant === "dark"
                ? "w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
                : "w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            }
          >
            {WEATHER.map((w) => (
              <option key={w} value={w}>
                {w}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label
            className={
              variant === "dark"
                ? "block text-sm font-medium text-white/70 mb-1"
                : "block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1"
            }
          >
            Special Event
          </label>
          <div className="flex items-center gap-3 pt-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                checked={!specialEvent}
                onChange={() => setSpecialEvent(false)}
                className={variant === "dark" ? "text-orange-500 focus:ring-orange-400" : "text-emerald-600 focus:ring-emerald-500"}
              />
              <span className={variant === "dark" ? "text-white/70" : "text-slate-600 dark:text-slate-300"}>No</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                checked={specialEvent}
                onChange={() => setSpecialEvent(true)}
                className={variant === "dark" ? "text-orange-500 focus:ring-orange-400" : "text-emerald-600 focus:ring-emerald-500"}
              />
              <span className={variant === "dark" ? "text-white/70" : "text-slate-600 dark:text-slate-300"}>Yes</span>
            </label>
          </div>
        </div>
        <div>
          <label
            className={
              variant === "dark"
                ? "block text-sm font-medium text-white/70 mb-1"
                : "block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1"
            }
          >
            Food Item
          </label>
          <select
            value={foodItem}
            onChange={(e) => setFoodItem(e.target.value)}
            className={
              variant === "dark"
                ? "w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
                : "w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            }
          >
            {FOOD_ITEMS.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2 lg:col-span-1 flex items-end">
          <button
            type="submit"
            disabled={loading}
            className={
              variant === "dark"
                ? "w-full rounded-xl bg-orange-500 hover:bg-orange-400 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold transition-colors flex items-center justify-center gap-2"
                : "w-full px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold transition-colors flex items-center justify-center gap-2"
            }
          >
            {loading ? (
              <>
                <svg
                  className="animate-spin h-5 w-5"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Predicting...
              </>
            ) : (
              "Predict Demand"
            )}
          </button>
        </div>
      </form>
    </motion.div>
  );
}
