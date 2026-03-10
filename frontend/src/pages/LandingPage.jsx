import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-black">
      {/* Hero */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-950/30 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-orange-900/15 via-transparent to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight">
              Smart Canteen Demand Predictor
            </h1>
            <p className="mt-6 text-xl text-white/70 max-w-2xl mx-auto">
              Reduce food waste and prevent shortages. Use AI to forecast demand based on day, meal
              time, weather, and special events.
            </p>
            <Link
              to="/dashboard"
              className="mt-10 inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-orange-500 hover:bg-orange-400 text-white font-semibold shadow-lg shadow-orange-500/30 transition-colors"
            >
              Predict Food Demand
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Problem */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
              The Problem
            </h2>
            <p className="mt-4 text-lg text-white/70">
              Canteens and cafeterias often struggle to predict food demand. Over-preparing leads to
              waste; under-preparing causes shortages and unhappy customers. Without data-driven
              insights, planning becomes guesswork.
            </p>
          </motion.div>
        </div>
      </section>

      {/* How AI Helps */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
              How AI Predicts Demand
            </h2>
            <p className="mt-4 text-lg text-white/70 max-w-2xl mx-auto">
              Our Random Forest model learns from historical data and factors like day of week, meal
              time, weather, and special events to forecast the exact quantity you need.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Day & Time",
                desc: "Patterns vary by weekday vs weekend and breakfast vs lunch vs dinner.",
              },
              {
                title: "Weather",
                desc: "Rainy or cloudy days can increase indoor dining demand significantly.",
              },
              {
                title: "Special Events",
                desc: "Holidays, conferences, or campus events drive higher footfall.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl backdrop-blur-md bg-black/60 border border-orange-500/20 shadow-lg"
              >
                <h3 className="font-display text-lg font-semibold text-orange-400">
                  {item.title}
                </h3>
                <p className="mt-2 text-white/70">{item.desc}</p>
              </motion.div>
            ))}
          </div>
          <div className="mt-16 text-center">
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-400 text-white font-medium transition-colors"
            >
              Get Started
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
