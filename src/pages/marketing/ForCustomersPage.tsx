import React from 'react';
import { Link } from 'react-router-dom';
import { MarketingNavbar } from '../../components/layout/MarketingNavbar';
import { Footer } from '../../components/Footer';
import { CustomerBenefits } from '../../components/CustomerBenefits';
import { MyShopsDemo } from '../../components/MyShopsDemo';
import { OnMyWayDemo } from '../../components/OnMyWayDemo';
import forCustomersBg from '../../assets/for_customers_background.jpg';
import { Heart, ArrowRight, CheckCircle2 } from 'lucide-react';

export const ForCustomersPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#FAF9F5] text-slate-900 flex flex-col font-sans">
      <MarketingNavbar />

      <main className="flex-1">
        {/* Page Hero with Local Marketplace Background (Full Picture Clearly Visible, Gemini Logo Removed) */}
        <section className="relative min-h-[75vh] lg:min-h-[85vh] flex items-center justify-center pt-28 pb-20 text-center text-white overflow-hidden">
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url(${forCustomersBg})`
            }}
          />

          {/* Minimal, crystal-clear subtle shading (Full street scene remains vividly visible) */}
          <div className="absolute inset-0 bg-black/25" />
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/50 to-transparent pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />

          {/* Floating Hero Content with High-Legibility Shadows (No Dark Box Container) */}
          <div className="relative z-10 max-w-4xl mx-auto px-4 my-auto space-y-6 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/40 backdrop-blur-md text-white text-xs font-black uppercase tracking-widest border border-white/25 shadow-xl">
              <Heart className="w-3.5 h-3.5 fill-purple-400 text-purple-400" />
              <span>Built For Everyday Shoppers</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight font-['Outfit'] drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
              Your daily essentials. <br />
              <span className="text-emerald-400 drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]">Ready before you arrive.</span>
            </h1>

            <p className="text-base sm:text-xl md:text-2xl text-white max-w-2xl mx-auto font-medium leading-relaxed drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)]">
              Connect directly with your favorite dairy, kirana, and vegetable stalls. Reorder your regular basket in 2 taps, and collect without queueing.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/shops"
                className="px-7 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-sm rounded-xl shadow-2xl transition-all hover:scale-[1.03] border border-emerald-400/40"
              >
                Explore Nearby Shops
              </Link>
              <Link
                to="/my-shops"
                className="px-7 py-3.5 bg-black/40 hover:bg-black/60 backdrop-blur-md text-white font-bold text-sm rounded-xl border border-white/30 shadow-xl transition-all hover:scale-[1.02]"
              >
                Open My Shops Collection
              </Link>
            </div>

            {/* Value Props Pills */}
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3 sm:gap-5 text-xs sm:text-sm font-bold text-white">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-black/40 backdrop-blur-md border border-white/20 shadow-lg drop-shadow-md">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Daily Dairy & Kirana</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-black/40 backdrop-blur-md border border-white/20 shadow-lg drop-shadow-md">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Fresh Vegetable Stalls</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-black/40 backdrop-blur-md border border-white/20 shadow-lg drop-shadow-md">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>2-Tap Express Reorder</span>
              </div>
            </div>
          </div>
        </section>

        {/* Customer Benefits 4 Cards */}
        <CustomerBenefits />

        {/* My Shops Interactive Component */}
        <MyShopsDemo />

        {/* On My Way Signature Demo */}
        <OnMyWayDemo />

        {/* Final CTA */}
        <section className="py-20 bg-white border-t border-slate-200 text-center">
          <div className="max-w-3xl mx-auto px-4 space-y-4">
            <h2 className="text-3xl font-black text-slate-900 font-['Outfit']">
              Try it today in your neighborhood
            </h2>
            <p className="text-sm text-slate-600">
              No account creation required just to browse verified local stores and live counter prices.
            </p>
            <div className="pt-2">
              <Link
                to="/shops"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-emerald-700 hover:bg-emerald-800 text-white font-black text-xs rounded-xl shadow-lg"
              >
                <span>Launch Customer Experience</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
