import React from 'react';
import { Link } from 'react-router-dom';
import { MarketingNavbar } from '../../components/layout/MarketingNavbar';
import { Footer } from '../../components/Footer';
import { Store } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#FAF9F5] text-slate-900 flex flex-col font-sans">
      <MarketingNavbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="pt-20 pb-16 text-center max-w-4xl mx-auto px-4 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-extrabold uppercase tracking-widest border border-emerald-200">
            <span>Our Mission & Vision</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight font-['Outfit']">
            Empowering the stores <br />
            <span className="text-emerald-700">that power our neighborhoods.</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            We believe physical retail is the backbone of Indian communities. MultiStore builds technology that empowers independent shopkeepers rather than replacing them with dark warehouses.
          </p>
        </section>

        {/* Narrative Section */}
        <section className="py-16 bg-white border-y border-slate-200">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              <div className="space-y-4">
                <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider block">
                  THE HYPERLOCAL REALITY
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-['Outfit']">
                  Why 10-minute delivery is flawed for daily habits
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Most people already walk or commute past 5 great shops every day. You already know your dairy owner, trust your grocer's spices, and prefer fresh local greens.
                </p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Delivery companies charge delivery fees, platform fees, and inflate shelf prices to subsidize delivery riders. MultiStore solves the real friction: <strong>the waiting time at the counter</strong>.
                </p>
              </div>

              <div className="p-8 bg-[#FAF9F5] rounded-3xl border border-slate-200 space-y-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
                    <Store className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900">Neighborhood Ownership</h3>
                    <p className="text-[11px] text-slate-500">100% of revenue stays in your community</p>
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  When you order ahead via MultiStore, the shopkeeper receives 100% of the sale with 0% platform deductions. You get your usual items packed fresh in 15 seconds.
                </p>
              </div>
            </div>

            {/* Core Values */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6">
              <div className="p-6 rounded-2xl bg-[#FAF9F5] border border-slate-200 space-y-2">
                <h4 className="text-sm font-extrabold text-slate-900">1. Simplicity First</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  No bloated app catalogs. Only your 3–5 favorite local stores with 1-tap habitual repeat.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#FAF9F5] border border-slate-200 space-y-2">
                <h4 className="text-sm font-extrabold text-slate-900">2. Merchant Autonomy</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Store owners control their own prices, items, opening hours, and stock availability directly.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#FAF9F5] border border-slate-200 space-y-2">
                <h4 className="text-sm font-extrabold text-slate-900">3. Zero Delivery Chaos</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Direct pickup on your way home eliminates crushed parcels, cold foods, and delayed riders.
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* Join CTA */}
        <section className="py-20 text-center max-w-3xl mx-auto px-4 space-y-5">
          <h2 className="text-3xl font-black text-slate-900 font-['Outfit']">
            Be part of the neighborhood commerce revolution
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              to="/shops"
              className="px-6 py-3.5 bg-emerald-700 hover:bg-emerald-800 text-white font-black text-xs rounded-xl shadow-md"
            >
              Explore Local Stores →
            </Link>
            <Link
              to="/merchant/onboarding"
              className="px-6 py-3.5 bg-white hover:bg-slate-50 text-slate-800 font-bold text-xs rounded-xl border border-slate-200"
            >
              Partner as a Merchant
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
