import { Link, useLocation } from "react-router-dom";
import { usePredict } from "../context/PredictContext";
import BottomNav from "./BottomNav";

export default function Layout({ children, showBottomNav }) {
  const { setOpenDrawer } = usePredict();
  const { pathname } = useLocation();
  const isDashboard = pathname === "/dashboard" || pathname.startsWith("/meal");

  return (
    <div className="min-h-screen bg-app-gradient dark:bg-app-gradient">
      <header className="fixed top-0 left-0 right-0 z-40 backdrop-blur-xl bg-black/80 border-b border-orange-500/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-8">
                <Link to="/" className="flex items-center gap-3 block">
                <div className="h-9 w-9 rounded-lg bg-orange-500 flex items-center justify-center shadow-lg shadow-orange-500/30">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <div>
                  <p className="font-display font-semibold text-white text-sm">Predictor.</p>
                  <p className="text-[10px] uppercase tracking-widest text-white/50">Smart Analytics</p>
                </div>
              </Link>
              <nav className="flex items-center gap-6">
                <Link
                  to="/"
                  className={`text-sm font-medium transition-colors ${pathname === "/" ? "text-orange-400" : "text-white/70 hover:text-orange-400"}`}
                >
                  Home
                </Link>
                <Link
                  to="/dashboard"
                  className={`text-sm font-medium transition-colors ${pathname === "/dashboard" || pathname.startsWith("/meal") ? "text-orange-400" : "text-white/70 hover:text-orange-400"}`}
                >
                  Dashboard
                </Link>
              </nav>
              </div>
              <button
                className="h-10 w-10 rounded-xl border border-orange-500/20 bg-black/40 flex items-center justify-center hover:bg-orange-500/10 transition-colors"
                aria-label="Notifications"
              >
                <svg className="w-5 h-5 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </button>
            </div>
          </div>
        </header>
      <main className={`pt-16 min-h-screen bg-black ${isDashboard ? "pb-24" : ""}`}>{children}</main>
      {isDashboard && showBottomNav !== false && <BottomNav onPlus={() => setOpenDrawer(true)} />}
    </div>
  );
}
