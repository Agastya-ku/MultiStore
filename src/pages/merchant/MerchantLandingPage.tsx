import React from 'react';
import { Link } from 'react-router-dom';
import { Store, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const MerchantLandingPage: React.FC = () => {
  const { shops, currentMerchantShopId, setCurrentMerchantShopId } = useApp();

  return (
    <div className="min-h-screen bg-[#FAF8FF] text-slate-900 flex flex-col justify-center items-center p-4 sm:p-8 font-sans">
      
      <div className="max-w-2xl w-full bg-white rounded-3xl p-8 sm:p-10 border border-purple-100 shadow-xl space-y-8 text-center">
        
        {/* Brand */}
        <div className="flex flex-col items-center gap-2">
          <div className="w-14 h-14 rounded-2xl bg-purple-700 text-white flex items-center justify-center shadow-lg">
            <Store className="w-7 h-7" />
          </div>
          <span className="text-2xl font-black text-slate-900 tracking-tight font-['Outfit']">
            MultiStore Merchant OS
          </span>
          <p className="text-xs text-slate-500 max-w-sm">
            The lightweight operating system for physical retail counters.
          </p>
        </div>

        {/* Quick Launch Active Store Console */}
        <div className="p-5 bg-[#FAF8FF] rounded-2xl border border-purple-100 space-y-3 text-left">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            SELECT STORE CONSOLE TO OPEN:
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {shops.slice(0, 4).map((s) => (
              <button
                key={s.id}
                onClick={() => setCurrentMerchantShopId(s.id)}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  currentMerchantShopId === s.id
                    ? 'bg-purple-50 border-purple-600 ring-2 ring-purple-500/20'
                    : 'bg-white border-purple-100 hover:bg-purple-50'
                }`}
              >
                <div className="flex items-center gap-2 font-extrabold text-xs text-slate-900">
                  <span>{s.imageEmoji}</span>
                  <span className="truncate">{s.name}</span>
                </div>
                <span className="text-[10px] text-slate-500 block mt-0.5">
                  {s.products.length} products · Sector 7
                </span>
              </button>
            ))}
          </div>

          <div className="pt-2">
            <Link
              to="/merchant/dashboard"
              className="w-full py-3.5 bg-purple-700 hover:bg-purple-800 text-white font-extrabold text-xs rounded-xl shadow-md flex items-center justify-center gap-2 transition-all hover:scale-102"
            >
              <span>Launch Dashboard Console</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Or Onboard a new store */}
        <div className="pt-4 border-t border-purple-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="text-left">
            <span className="font-bold text-slate-900 block">Want to register a new shop?</span>
            <span className="text-slate-500 text-[11px]">6-step setup takes less than 3 minutes.</span>
          </div>

          <Link
            to="/merchant/onboarding"
            className="px-4 py-2 bg-purple-950 hover:bg-purple-900 text-white font-bold rounded-xl whitespace-nowrap shadow-xs"
          >
            Start New Onboarding →
          </Link>
        </div>

        <div className="pt-2 flex justify-center gap-4 text-xs text-slate-400">
          <Link to="/" className="hover:underline hover:text-purple-700">Marketing Home</Link>
          <span>·</span>
          <Link to="/shops" className="hover:underline hover:text-purple-700">Customer App</Link>
        </div>

      </div>

    </div>
  );
};
