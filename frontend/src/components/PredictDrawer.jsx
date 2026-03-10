import { motion, AnimatePresence } from "framer-motion";
import PredictForm from "./PredictForm";

export default function PredictDrawer({ open, onClose, onSubmit, loading }) {
  return (
    <AnimatePresence>
      {open && (
        <div key="drawer" className="fixed inset-0 z-40">
          <motion.button
            type="button"
            aria-label="Close"
            className="fixed inset-0 z-40 bg-black/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="fixed z-50 left-0 right-0 bottom-0"
            initial={{ y: 500 }}
            animate={{ y: 0 }}
            exit={{ y: 500 }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
          >
            <div className="max-w-3xl mx-auto px-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <div className="card-glass border-white/10 overflow-hidden">
                <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-white/50">Predict</p>
                    <h3 className="font-display text-lg font-semibold text-white">New Forecast</h3>
                  </div>
                  <button
                    onClick={onClose}
                    className="h-9 w-9 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors flex items-center justify-center"
                    type="button"
                  >
                    <svg className="w-5 h-5 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <div className="p-5">
                  <PredictForm onSubmit={onSubmit} loading={loading} variant="dark" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

