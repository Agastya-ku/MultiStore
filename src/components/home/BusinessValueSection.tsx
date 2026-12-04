import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  CheckCircle2, 
  TrendingUp, 
  ShoppingBag, 
  Heart, 
  Sparkles, 
  Store, 
  Clock, 
  Tag, 
  PhoneCall, 
  X 
} from 'lucide-react';

export const BusinessValueSection: React.FC = () => {
  const [isExpertModalOpen, setIsExpertModalOpen] = useState(false);
  const [expertFormSubmitted, setExpertFormSubmitted] = useState(false);
  const [shopName, setShopName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Kirana & Grocery');

  const handleExpertSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shopName || !contactPhone) return;
    setExpertFormSubmitted(true);
    setTimeout(() => {
      setIsExpertModalOpen(false);
      setExpertFormSubmitted(false);
      setShopName('');
      setContactPhone('');
    }, 2500);
  };

  return (
    <section className="py-20 sm:py-28 bg-gradient-to-b from-[#FAF8FF] via-white to-[#FAF8FF] relative overflow-hidden border-b border-purple-100/80">
      {/* Background Soft Glow Orbs */}
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-indigo-100/40 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          
          {/* ========================================================================= */}
          {/* LEFT COLUMN: BUSINESS VALUE STORYTELLING & CTAS (5 COLS)                  */}
          {/* ========================================================================= */}
          <div className="lg:col-span-5 space-y-6 sm:space-y-8 text-left">
            
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100/80 border border-purple-200/90 text-purple-900 text-xs font-black uppercase tracking-widest shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-purple-700" />
              <span>TOGETHER, WE GROW</span>
            </div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight leading-[1.12] font-['Outfit']">
              Get set in minutes and <br />
              delight the <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-700 via-purple-600 to-indigo-700">
                Neighbourhood
              </span>
            </h2>

            {/* Body */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              MultiStore helps local businesses build a digital presence and lets nearby customers discover, order, and interact with them directly.
            </p>

            {/* 3 Pillar Value Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-white border border-purple-100 shadow-2xs">
                <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center font-bold shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-black text-slate-900 font-['Outfit']">5-Min Counter Setup</h4>
                  <p className="text-[11px] text-slate-500">Instant QR standee kit</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-white border border-purple-100 shadow-2xs">
                <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center font-bold shrink-0">
                  <Tag className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-black text-slate-900 font-['Outfit']">0% Order Commission</h4>
                  <p className="text-[11px] text-slate-500">Keep 100% of profits</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsExpertModalOpen(true)}
                className="px-7 py-4 bg-purple-700 hover:bg-purple-800 active:bg-purple-900 text-white font-black text-sm sm:text-base rounded-2xl shadow-lg shadow-purple-950/15 hover:shadow-purple-950/25 transition-all hover:scale-[1.02] flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Talk to an Expert</span>
              </button>

              <Link
                to="/merchant/onboarding"
                className="px-6 py-4 bg-white hover:bg-purple-50/70 border border-purple-200 text-purple-950 font-bold text-sm sm:text-base rounded-2xl shadow-2xs hover:border-purple-300 transition-all flex items-center justify-center gap-2"
              >
                <span>Register Your Shop</span>
                <ArrowRight className="w-4 h-4 text-purple-700" />
              </Link>
            </div>

            {/* Trust Quote */}
            <div className="pt-2 flex items-center gap-2 text-xs font-semibold text-slate-500">
              <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0" />
              <span>Free acrylic counter standee & digital catalog support included</span>
            </div>

          </div>

          {/* ========================================================================= */}
          {/* RIGHT COLUMN: PROFESSIONAL MERCHANT VISUAL + FLOATING SAAS UI CARDS (7 COLS) */}
          {/* ========================================================================= */}
          <div className="lg:col-span-7 relative">
            
            {/* Visual Frame Container */}
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              
              {/* Main Local Shopkeeper Digital Counter Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-purple-100/90 bg-slate-900 group">
                <img
                  src={`${import.meta.env.BASE_URL}images/merchant_digital_counter.jpg`}
                  alt="Friendly Indian shopkeeper managing store pre-orders on laptop counter"
                  className="w-full h-[380px] sm:h-[460px] object-cover object-center group-hover:scale-102 transition-transform duration-700"
                  loading="lazy"
                />
                
                {/* Gentle Gradient Scrim at top and bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A0B2E]/70 via-transparent to-transparent pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-b from-[#1A0B2E]/30 via-transparent to-transparent pointer-events-none" />

                {/* Bottom Overlay Label */}
                <div className="absolute bottom-4 left-4 right-4 sm:left-6 sm:right-6 flex items-center justify-between text-white/90">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-xs font-bold tracking-wide">MultiStore Counter OS · Active</span>
                  </div>
                  <span className="text-[10px] font-mono text-purple-200 bg-purple-950/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-purple-400/30">
                    Live Storefront
                  </span>
                </div>
              </div>

              {/* ===================================================================== */}
              {/* FLOATING UI CARDS (Subtle Shadows, Rounded Corners, Real Data)        */}
              {/* ===================================================================== */}

              {/* CARD 1: Orders Received (Top-Left / Floating) */}
              <div className="sm:absolute -top-6 -left-4 lg:-left-6 mt-4 sm:mt-0 bg-white/95 backdrop-blur-md p-3.5 sm:p-4 rounded-2xl border border-purple-100 shadow-xl shadow-purple-950/10 flex items-center gap-3 z-20 animate-in fade-in slide-in-from-left-4 duration-500 hover:scale-105 transition-transform">
                <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-800 flex items-center justify-center font-black shrink-0">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                      Live Counter
                    </span>
                  </div>
                  <h4 className="text-sm sm:text-base font-black text-slate-900 font-['Outfit']">
                    +28 Orders Received
                  </h4>
                  <p className="text-[11px] font-bold text-emerald-700">₹4,890 packed before arrival</p>
                </div>
              </div>

              {/* CARD 2: Fresh Groceries & Daily Essentials Pill (Top-Right / Floating) */}
              <div className="sm:absolute top-8 -right-4 lg:-right-6 mt-3 sm:mt-0 bg-white/95 backdrop-blur-md px-3.5 py-2.5 rounded-2xl border border-purple-100 shadow-lg shadow-purple-950/10 flex items-center gap-2.5 z-20 hover:scale-105 transition-transform">
                <span className="text-base">🥛</span>
                <div>
                  <span className="text-[10px] font-black text-purple-700 uppercase tracking-wide block">
                    Daily Essentials
                  </span>
                  <span className="text-xs font-black text-slate-900">
                    Fresh Groceries & Provisions
                  </span>
                </div>
                <span className="text-[9px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full ml-1">
                  100% In-Stock
                </span>
              </div>

              {/* CARD 3: Local Offers & 0% Commission (Mid-Right / Floating) */}
              <div className="sm:absolute top-36 -right-4 lg:-right-4 mt-3 sm:mt-0 bg-gradient-to-r from-purple-700 to-indigo-700 text-white px-3.5 py-2.5 rounded-2xl shadow-lg shadow-purple-950/20 flex items-center gap-2 z-20 hover:scale-105 transition-transform">
                <Tag className="w-4 h-4 text-purple-200" />
                <div>
                  <span className="text-[9px] font-mono uppercase tracking-wider text-purple-200 block">
                    Direct Commerce
                  </span>
                  <span className="text-xs font-bold">
                    Local Offers · 0% Fee
                  </span>
                </div>
              </div>

              {/* CARD 4: More Customers & More Growth (Bottom-Right / Floating) */}
              <div className="sm:absolute -bottom-6 -right-4 lg:-right-6 mt-4 sm:mt-0 bg-white/95 backdrop-blur-md p-3.5 sm:p-4 rounded-2xl border border-purple-100 shadow-xl shadow-purple-950/10 flex items-center gap-3 z-20 hover:scale-105 transition-transform">
                <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center font-bold shrink-0">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                    Growth Engine
                  </span>
                  <h4 className="text-sm font-black text-slate-900 font-['Outfit']">
                    +140 Regular Shoppers
                  </h4>
                  <div className="flex items-center gap-1.5 text-[11px] text-emerald-700 font-bold">
                    <span>↑ 34% Repeat Footfall</span>
                  </div>
                </div>
              </div>

              {/* CARD 5: Small Mobile UI Card Showing Nearby Stores (Bottom-Left / Floating) */}
              <div className="sm:absolute -bottom-8 left-2 sm:-left-6 mt-4 sm:mt-0 bg-white/95 backdrop-blur-md p-3 sm:p-3.5 rounded-2xl border border-purple-200 shadow-2xl shadow-purple-950/15 max-w-[260px] z-20 hover:scale-105 transition-transform">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-purple-100 text-left">
                  <div className="flex items-center gap-1.5">
                    <Store className="w-3.5 h-3.5 text-purple-700" />
                    <span className="text-[10px] font-black uppercase text-slate-800 tracking-wide">
                      Stores Near You
                    </span>
                  </div>
                  <span className="text-[9px] font-bold text-purple-700 bg-purple-50 px-1.5 py-0.2 rounded-full">
                    800m
                  </span>
                </div>

                {/* Mini List */}
                <div className="space-y-1.5 text-left">
                  <div className="flex items-center justify-between p-1.5 rounded-lg bg-purple-50/50 hover:bg-purple-50 transition-colors">
                    <div className="flex items-center gap-1.5 truncate">
                      <span className="text-xs">🥛</span>
                      <div className="truncate">
                        <span className="text-[11px] font-extrabold text-slate-900 block truncate">Shree Dairy</span>
                        <span className="text-[9px] text-slate-500 block">250m · Open</span>
                      </div>
                    </div>
                    <Heart className="w-3.5 h-3.5 fill-purple-600 text-purple-600 shrink-0" />
                  </div>

                  <div className="flex items-center justify-between p-1.5 rounded-lg bg-purple-50/50 hover:bg-purple-50 transition-colors">
                    <div className="flex items-center gap-1.5 truncate">
                      <span className="text-xs">🌾</span>
                      <div className="truncate">
                        <span className="text-[11px] font-extrabold text-slate-900 block truncate">Mahesh Kirana</span>
                        <span className="text-[9px] text-slate-500 block">400m · Open</span>
                      </div>
                    </div>
                    <Heart className="w-3.5 h-3.5 fill-purple-600 text-purple-600 shrink-0" />
                  </div>
                </div>

                <div className="pt-2 mt-1.5 border-t border-purple-100 text-[10px] font-extrabold text-purple-800 flex items-center justify-between">
                  <span>1-Tap Order Ahead</span>
                  <span className="text-emerald-700">✓ Ready in 15s</span>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>

      {/* ========================================================================= */}
      {/* "TALK TO AN EXPERT" CONSULTATION MODAL                                    */}
      {/* ========================================================================= */}
      {isExpertModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="relative w-full max-w-md bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-purple-100 space-y-5 animate-in zoom-in-95 duration-200 text-left">
            <button
              onClick={() => setIsExpertModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase text-purple-700 bg-purple-50 px-2.5 py-0.5 rounded-full">
                <Sparkles className="w-3 h-3" />
                <span>MultiStore Merchant Partner</span>
              </div>
              <h3 className="text-xl font-black text-slate-900 font-['Outfit']">
                Talk to a Neighborhood Expert
              </h3>
              <p className="text-xs text-slate-500">
                Get a free consultation on setting up your store's digital catalog and QR counter kit.
              </p>
            </div>

            {expertFormSubmitted ? (
              <div className="p-6 bg-purple-50 rounded-2xl border border-purple-200 text-center space-y-2">
                <CheckCircle2 className="w-10 h-10 text-purple-700 mx-auto" />
                <h4 className="text-sm font-black text-purple-950 font-['Outfit']">
                  Consultation Request Received!
                </h4>
                <p className="text-xs text-purple-800">
                  Our neighborhood specialist will call you at <strong>{contactPhone}</strong> within 15 minutes.
                </p>
              </div>
            ) : (
              <form onSubmit={handleExpertSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    Your Shop Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Laxmi General Stores"
                    value={shopName}
                    onChange={(e) => setShopName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-600/20 focus:border-purple-600"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    Mobile Number (WhatsApp)
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +91 98765 43210"
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-600/20 focus:border-purple-600"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    Store Type
                  </label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-600/20 focus:border-purple-600 bg-white"
                  >
                    <option>Kirana & Grocery</option>
                    <option>Dairy & Milk Provisions</option>
                    <option>Bakery & Confectionery</option>
                    <option>Fresh Produce & Fruits</option>
                    <option>Pharmacy & Personal Care</option>
                  </select>
                </div>

                <div className="pt-2 flex items-center gap-3">
                  <button
                    type="submit"
                    className="flex-1 py-3 bg-purple-700 hover:bg-purple-800 text-white font-extrabold rounded-xl shadow-md transition-all cursor-pointer text-center"
                  >
                    Request Callback
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsExpertModalOpen(false)}
                    className="px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>
      )}

    </section>
  );
};
