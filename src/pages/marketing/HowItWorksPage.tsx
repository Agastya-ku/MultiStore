import React from 'react';
import { Link } from 'react-router-dom';
import { MarketingNavbar } from '../../components/layout/MarketingNavbar';
import { Footer } from '../../components/Footer';
import { HowItWorks } from '../../components/HowItWorks';
import { ShieldCheck, Zap, Heart, Sparkles, CheckCircle2 } from 'lucide-react';
import howItWorksBg from '../../assets/how_it_works_background.jpg';

export const HowItWorksPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#FAF9F5] text-slate-900 flex flex-col font-sans">
      <MarketingNavbar />

      <main className="flex-1">
        {/* Page Hero Header with Evening Local Street Background (Full Picture Clearly Visible) */}
        <section className="relative min-h-[75vh] lg:min-h-[85vh] flex items-center justify-center pt-24 pb-20 text-center text-white overflow-hidden">
          {/* Background Image (Full Picture with Gemini Watermark Completely Removed) */}
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url(${howItWorksBg})`
            }}
          />

          {/* Minimal, crystal-clear subtle shading (NO heavy multiply, NO white washout) */}
          <div className="absolute inset-0 bg-black/20" />
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/40 to-transparent pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />

          {/* Content floating directly on full picture with strong drop-shadows (NO dark box) */}
          <div className="relative z-10 max-w-4xl mx-auto px-4 my-auto space-y-6 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/40 backdrop-blur-md text-white text-xs font-black uppercase tracking-widest border border-white/25 shadow-xl">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>4-Step Local Workflow</span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-white tracking-tight font-['Outfit'] drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
              How MultiStore Works
            </h1>

            <p className="text-base sm:text-xl md:text-2xl text-white max-w-2xl mx-auto font-medium leading-relaxed drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)]">
              A friction-free bridge between your daily commute and your trusted neighborhood physical stores.
            </p>

            {/* Value Props Pills */}
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3 sm:gap-5 text-xs sm:text-sm font-bold text-white">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-black/40 backdrop-blur-md border border-white/20 shadow-lg drop-shadow-md">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Zero delivery markup</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-black/40 backdrop-blur-md border border-white/20 shadow-lg drop-shadow-md">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>No counter lines</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-black/40 backdrop-blur-md border border-white/20 shadow-lg drop-shadow-md">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>15-second pickup</span>
              </div>
            </div>
          </div>
        </section>

        {/* The 4-Step Interactive Timeline Component */}
        <HowItWorks />

        {/* Detailed Breakdown Grid */}
        <section className="py-16 bg-white border-t border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            
            <div className="text-center max-w-3xl mx-auto space-y-2">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-['Outfit']">
                Why this feels better than delivery apps
              </h2>
              <p className="text-sm text-slate-600">
                Designed to support existing retail economics rather than burning cash on dark warehouses.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-3xl bg-[#FAF9F5] border border-slate-200 space-y-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
                  <Zap className="w-5 h-5" />
                </div>
                <h3 className="text-base font-extrabold text-slate-900 font-['Outfit']">
                  Zero Delivery Surcharges
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  You already walk by the shop on your way home. You pay the authentic shelf price with zero platform markup.
                </p>
              </div>

              <div className="p-6 rounded-3xl bg-[#FAF9F5] border border-slate-200 space-y-3">
                <div className="w-10 h-10 rounded-2xl bg-purple-100 text-purple-800 flex items-center justify-center font-bold">
                  <Heart className="w-5 h-5 fill-purple-600 text-purple-600" />
                </div>
                <h3 className="text-base font-extrabold text-slate-900 font-['Outfit']">
                  Your Usual Habit Baskets
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  No searching through 10,000 items. Your daily milk, curd, and provisions are saved for 1-tap reordering.
                </p>
              </div>

              <div className="p-6 rounded-3xl bg-[#FAF9F5] border border-slate-200 space-y-3">
                <div className="w-10 h-10 rounded-2xl bg-blue-100 text-blue-800 flex items-center justify-center font-bold">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="text-base font-extrabold text-slate-900 font-['Outfit']">
                  15-Second Counter Pickup
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Your parcel is sealed and ready before you step into the store. Quote token <code className="font-bold text-slate-900">LC-2048</code> and leave.
                </p>
              </div>
            </div>

            {/* Jump into Customer App CTA */}
            <div className="p-8 bg-gradient-to-br from-emerald-800 to-teal-900 text-white rounded-3xl text-center space-y-4 shadow-xl">
              <h3 className="text-2xl font-black font-['Outfit']">
                Experience It in Your Neighborhood
              </h3>
              <p className="text-xs text-emerald-100 max-w-md mx-auto">
                Explore live local shops in Sector 7, Jodhpur right now on your device.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link
                  to="/shops"
                  className="px-6 py-3 bg-white text-emerald-900 font-black text-xs rounded-xl shadow-md hover:bg-slate-100 transition-all"
                >
                  Open Customer Experience →
                </Link>
                <Link
                  to="/merchant/onboarding"
                  className="px-6 py-3 bg-emerald-950/60 hover:bg-emerald-950 text-white border border-emerald-600/40 font-bold text-xs rounded-xl transition-all"
                >
                  Bring My Shop Online
                </Link>
              </div>
            </div>

          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
