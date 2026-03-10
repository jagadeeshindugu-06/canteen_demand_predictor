import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { uploadCSV, trainModel } from "../api/client";

export default function UploadCSV({ onSuccess, variant = "light" }) {
  const isDark = variant === "dark";
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [trainLoading, setTrainLoading] = useState(false);
  const inputRef = useRef(null);

  const handleFileChange = (e) => {
    const f = e.target.files?.[0];
    setFile(f || null);
    setMessage(null);
  };

  const handleUpload = async () => {
    if (!file) {
      setMessage({ type: "error", text: "Please select a CSV file" });
      return;
    }
    setLoading(true);
    setMessage(null);
    try {
      const res = await uploadCSV(file);
      setMessage({ type: "success", text: res.message || `Uploaded ${res.count} records` });
      setFile(null);
      if (inputRef.current) inputRef.current.value = "";
      onSuccess?.();
    } catch (err) {
      setMessage({
        type: "error",
        text: err.response?.data?.detail || err.message || "Upload failed",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleTrain = async () => {
    setTrainLoading(true);
    setMessage(null);
    try {
      const res = await trainModel();
      setMessage({ type: "success", text: res.message || "Model trained successfully" });
    } catch (err) {
      setMessage({
        type: "error",
        text: err.response?.data?.detail || err.message || "Training failed",
      });
    } finally {
      setTrainLoading(false);
    }
  };

  const cardClass = isDark ? "card-glass p-5" : "p-6 rounded-2xl backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 shadow-xl";
  const titleClass = isDark ? "font-display text-lg font-semibold text-white mb-4" : "font-display text-lg font-semibold text-slate-900 dark:text-white mb-4";
  const descClass = isDark ? "text-sm text-white/60 mb-4" : "text-sm text-slate-500 dark:text-slate-400 mb-4";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 }}
      className={cardClass}
    >
      <h2 className={titleClass}>
        Upload Historical Data
      </h2>
      <p className={descClass}>
        Upload a CSV with columns: date, day, meal_time, weather, event, food_item, quantity_sold
      </p>
      <input
        ref={inputRef}
        type="file"
        accept=".csv"
        onChange={handleFileChange}
        className={`block w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 ${isDark ? "text-white/80 file:bg-orange-500/30 file:text-orange-300" : "text-slate-600 dark:text-slate-300 file:bg-emerald-50 dark:file:bg-emerald-900/30 file:text-emerald-600 dark:file:text-emerald-400"}`}
      />
      <div className="mt-4 flex flex-col gap-2">
        <button
          onClick={handleUpload}
          disabled={loading || !file}
          className={`w-full px-4 py-2.5 rounded-xl disabled:opacity-60 disabled:cursor-not-allowed text-white font-medium transition-colors ${isDark ? "bg-orange-500 hover:bg-orange-400" : "bg-emerald-600 hover:bg-emerald-700"}`}
        >
          {loading ? "Uploading..." : "Upload CSV"}
        </button>
        <button
          onClick={handleTrain}
          disabled={trainLoading}
          className={`w-full px-4 py-2.5 rounded-xl disabled:opacity-60 font-medium transition-colors ${isDark ? "bg-white/5 hover:bg-white/10 text-white/80" : "bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-200"}`}
        >
          {trainLoading ? "Training..." : "Retrain Model"}
        </button>
      </div>
      {message && (
        <p
          className={`mt-4 text-sm ${
            message.type === "success"
              ? isDark ? "text-orange-400" : "text-orange-500"
              : "text-red-400"
          }`}
        >
          {message.text}
        </p>
      )}
    </motion.div>
  );
}
