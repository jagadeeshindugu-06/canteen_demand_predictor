import { Link, useLocation } from "react-router-dom";

function Icon({ name, active }) {
  const cls = active ? "text-orange-400" : "text-white/60";
  switch (name) {
    case "dash":
      return (
        <svg className={`w-5 h-5 ${cls}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 13h6V4H4v9zm0 7h6v-5H4v5zm10 0h6V11h-6v9zm0-18v7h6V2h-6z" />
        </svg>
      );
    case "log":
      return (
        <svg className={`w-5 h-5 ${cls}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3M5 11h14M7 21h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      );
    case "stock":
      return (
        <svg className={`w-5 h-5 ${cls}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3v18h18M7 15l3-3 4 4 6-8" />
        </svg>
      );
    case "settings":
      return (
        <svg className={`w-5 h-5 ${cls}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35A1.724 1.724 0 005.38 9.17c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.573-1.066z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      );
    default:
      return null;
  }
}

export default function BottomNav({ onPlus }) {
  const { pathname } = useLocation();
  const isDash = pathname === "/dashboard";
  const isLog = pathname.startsWith("/meal");

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      <div className="max-w-3xl mx-auto px-4">
        <div className="card-glass-soft flex items-center justify-between px-6 py-3">
          <Link to="/dashboard" className="flex flex-col items-center gap-1 text-white/70 hover:text-orange-400 transition-colors">
            <Icon name="dash" active={isDash} />
            <span className={`text-[10px] ${isDash ? "text-orange-400" : ""}`}>DASH</span>
          </Link>

          <Link to="/meal/demo" className="flex flex-col items-center gap-1 text-white/70 hover:text-orange-400 transition-colors">
            <Icon name="log" active={isLog} />
            <span className={`text-[10px] ${isLog ? "text-orange-400" : ""}`}>LOG</span>
          </Link>

          <button
            onClick={onPlus}
            className="relative -mt-8 h-14 w-14 rounded-2xl bg-orange-500 hover:bg-orange-400 shadow-[0_18px_45px_rgba(249,115,22,0.35)] flex items-center justify-center transition-colors"
            aria-label="Open prediction form"
          >
            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v14m7-7H5" />
            </svg>
          </button>

          <button className="flex flex-col items-center gap-1 w-full text-white/50 hover:text-orange-400 transition-colors" type="button">
            <Icon name="stock" active={false} />
            <span className="text-[10px]">STOCK</span>
          </button>

          <button className="flex flex-col items-center gap-1 w-full text-white/50 hover:text-orange-400 transition-colors" type="button">
            <Icon name="settings" active={false} />
            <span className="text-[10px]">SETUP</span>
          </button>
        </div>
      </div>
    </div>
  );
}

