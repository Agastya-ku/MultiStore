import React from 'react';
import { Link } from 'react-router-dom';
import { MarketingNavbar } from '../../components/layout/MarketingNavbar';
import { Footer } from '../../components/Footer';
import { MerchantBenefits } from '../../components/MerchantBenefits';
import { MerchantDashboard } from '../../components/MerchantDashboard';
import { QRSection } from '../../components/QRSection';
import forShopkeepersBg from '../../assets/for_shopkeepers_background.jpg';
import { Store, ArrowRight, CheckCircle2 } from 'lucide-react';

export const ForShopkeepersPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#FAF9F5] text-slate-900 flex flex-col font-sans">
      <MarketingNavbar />

      <main className="flex-1">
        {/* Page Hero with Evening Market Street Background (Full Picture Clearly Visible, Gemini Logo Removed) */}
        <section className="relative min-h-[75vh] lg:min-h-[85vh] flex items-center justify-center pt-28 pb-20 text-center text-white overflow-hidden">
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url(${forShopkeepersBg})`
            }}
          />

          {/* Minimal, crystal-clear subtle shading (Full street scene remains vividly visible) */}
          <div className="absolute inset-0 bg-black/25" />
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/50 to-transparent pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />

          {/* Floating Hero Content with High-Legibility Shadows (No Dark Box Container) */}
          <div className="relative z-10 max-w-4xl mx-auto px-4 my-auto space-y-6 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/40 backdrop-blur-md text-white text-xs font-black uppercase tracking-widest border border-white/25 shadow-xl">
              <Store className="w-3.5 h-3.5 text-emerald-400" />
              <span>Merchant Operating System</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight font-['Outfit'] drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
              Your shop deserves <br />
              <span className="text-emerald-400 drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]">a digital storefront.</span>
            </h1>

            <p className="text-base sm:text-xl md:text-2xl text-white max-w-2xl mx-auto font-medium leading-relaxed drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)]">
              Turn your counter into an automated pre-order hub. You control your products, prices, and stock availability with zero commission deductions.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/merchant/onboarding"
                className="px-7 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-sm rounded-xl shadow-2xl transition-all hover:scale-[1.03] border border-emerald-400/40"
              >
                Start 50 Free Orders Trial
              </Link>
              <Link
                to="/merchant/dashboard"
                className="px-7 py-3.5 bg-black/40 hover:bg-black/60 backdrop-blur-md text-white font-bold text-sm rounded-xl border border-white/30 shadow-xl transition-all hover:scale-[1.02]"
              >
                Open Live Merchant Console
              </Link>
            </div>

            {/* Value Props Pills */}
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3 sm:gap-5 text-xs sm:text-sm font-bold text-white">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-black/40 backdrop-blur-md border border-white/20 shadow-lg drop-shadow-md">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Zero Commission (0%)</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-black/40 backdrop-blur-md border border-white/20 shadow-lg drop-shadow-md">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Direct UPI to Your Bank</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-black/40 backdrop-blur-md border border-white/20 shadow-lg drop-shadow-md">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Acrylic Counter QR Kit</span>
              </div>
            </div>
          </div>
        </section>

        {/* Live Merchant Dashboard Console Demonstration */}
        <MerchantDashboard />

        {/* Physical QR Acrylic Standee Section */}
        <QRSection />

        {/* 7 Merchant Benefits Grid */}
        <MerchantBenefits />

        {/* Onboarding Callout Banner */}
        <section className="py-20 bg-slate-900 text-white border-t border-slate-800 text-center">
          <div className="max-w-3xl mx-auto px-4 space-y-4">
            <h2 className="text-3xl font-black font-['Outfit']">
              Ready to bring your physical counter online?
            </h2>
            <p className="text-sm text-slate-400 max-w-md mx-auto">
              Complete our 6-step setup wizard in under 3 minutes. Receive your customized acrylic counter QR kit.
            </p>
            <div className="pt-2">
              <Link
                to="/merchant/onboarding"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs rounded-xl shadow-xl transition-all hover:scale-105"
              >
                <span>Launch 6-Step Store Onboarding</span>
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
