import React, { useState } from 'react';
import {
  Heart,
  Repeat,
  Sparkles,
  Check,
  QrCode
} from 'lucide-react';
import { SHOPS_DATA, type ShopItem } from '../data/shops';

interface MyShopsDemoProps {
  onOpenQrScanner?: () => void;
}

export const MyShopsDemo: React.FC<MyShopsDemoProps> = ({ onOpenQrScanner }) => {
  const [reorderedShop, setReorderedShop] = useState<string | null>(null);
  const [activeToast, setActiveToast] = useState<string | null>(null);

  const handleReorder = (shop: ShopItem) => {
    setReorderedShop(shop.id);
    setActiveToast(`Usual order from ${shop.name} queued for pickup!`);
    setTimeout(() => setReorderedShop(null), 2500);
    setTimeout(() => setActiveToast(null), 3500);
  };

  return (
    <section id="my-shops" className="py-24 bg-[#FAF8FF] relative overflow-hidden">
      
      {/* Background Soft Mesh Glow */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-1/3 -right-32 w-[600px] h-[400px] bg-purple-200/30 rounded-full blur-3xl opacity-60"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-50 text-purple-800 text-xs font-extrabold uppercase tracking-wider border border-purple-200">
            <Heart className="w-3.5 h-3.5 fill-purple-600 text-purple-600" />
            <span>Personal Saved Network</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight font-['Outfit']">
            Your favorite local shops. <br className="hidden sm:block" />
            In one place.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Every shop you scan becomes part of your personal local network.
            Your shopping habits stay connected to the shops you already trust.
          </p>
        </div>

        {/* Interactive Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-6xl mx-auto">
          
          {/* Left: Feature Points + Authentic Photography Editorial Card */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Editorial authentic local shopkeeper photo card */}
            <div className="relative rounded-3xl overflow-hidden shadow-lg border border-purple-100/80 group">
              <img 
                src={`${import.meta.env.BASE_URL}images/shopkeeper_handover.jpg`} 
                alt="Indian shopkeeper handing sealed parcel to customer"
                className="w-full h-48 object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E0A3C]/90 via-[#1E0A3C]/40 to-transparent flex flex-col justify-end p-4 text-white">
                <span className="text-[10px] font-mono uppercase text-purple-300 font-bold tracking-wider">
                  DIRECT COMMUNITY COMMERCE
                </span>
                <p className="text-xs font-extrabold text-white leading-snug">
                  Your shopkeeper packs your milk & provisions before you even arrive.
                </p>
              </div>
            </div>

            <div className="space-y-3.5">
              <div className="p-4 rounded-2xl bg-white border border-purple-100/80 shadow-2xs hover:border-purple-300 transition-colors">
                <div className="flex items-center gap-3 mb-1.5">
                  <div className="w-7 h-7 rounded-xl bg-purple-50 text-purple-800 flex items-center justify-center font-bold text-xs">
                    1
                  </div>
                  <h4 className="text-xs sm:text-sm font-extrabold text-slate-900">Zero App Clutter</h4>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  No endless catalogs of distant stores. Only the 3 to 5 neighborhood shops you genuinely use and love.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-purple-100/80 shadow-2xs hover:border-purple-300 transition-colors">
                <div className="flex items-center gap-3 mb-1.5">
                  <div className="w-7 h-7 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center font-bold text-xs">
                    2
                  </div>
                  <h4 className="text-xs sm:text-sm font-extrabold text-slate-900">1-Tap Usual Order Repeat</h4>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Always buy the same Milk + Bread on Mondays? Reorder your habitual basket with a single tap in under 3 seconds.
                </p>
              </div>
            </div>

            {onOpenQrScanner && (
              <button
                onClick={onOpenQrScanner}
                className="w-full py-3 px-4 bg-white hover:bg-purple-50/50 border border-purple-200 rounded-xl text-xs font-bold text-slate-800 flex items-center justify-center gap-2 shadow-2xs transition-colors cursor-pointer"
              >
                <QrCode className="w-4 h-4 text-purple-700" />
                <span>Simulate Scanning a New Local Store</span>
              </button>
            )}
          </div>

          {/* Right: Interactive "My Shops" App Deck Demonstration */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-xl relative">
              
              {/* Screen Top Bar */}
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-purple-50 text-purple-600">
                    <Heart className="w-4 h-4 fill-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 uppercase tracking-wide">
                      My Shops Collection
                    </h3>
                    <p className="text-[11px] text-slate-500">2 Saved Favorites · Auto-Synced</p>
                  </div>
                </div>

                <span className="text-xs font-extrabold text-purple-800 bg-purple-50 px-2.5 py-1 rounded-full border border-purple-200">
                  Ready to Reorder
                </span>
              </div>

              {/* Toast Feedback */}
              {activeToast && (
                <div className="mb-4 p-3 bg-slate-950 text-white rounded-xl text-xs font-semibold flex items-center justify-between animate-in fade-in slide-in-from-top-2 shadow-lg">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span>{activeToast}</span>
                  </div>
                  <Check className="w-4 h-4 text-emerald-400" />
                </div>
              )}

              {/* Saved Shop 1: Shree Dairy */}
              <div className="space-y-4">
                <div className="p-5 rounded-2xl bg-[#FAF8FF] border border-purple-100 hover:border-purple-300 transition-all shadow-2xs">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <Heart className="w-4 h-4 text-purple-600 fill-purple-600" />
                        <h4 className="text-base font-extrabold text-slate-900 font-['Outfit']">
                          Shree Dairy
                        </h4>
                        <span className="text-[10px] font-bold px-2 py-0.5 bg-purple-100 text-purple-900 rounded-md">
                          Open · 250m
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">
                        Sector 7 Market Complex · Your trusted dairy since 2019
                      </p>
                    </div>
                  </div>

                  {/* Usual Basket items */}
                  <div className="mt-3 p-3 bg-white rounded-xl border border-purple-100 text-xs">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                      YOUR USUAL ORDER
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-slate-700">
                      <div className="flex items-center gap-1.5 bg-purple-50/50 px-2 py-1 rounded-lg">
                        <span>🥛</span>
                        <span className="font-semibold truncate">Full Cream Milk ×1</span>
                      </div>
                      <div className="flex items-center gap-1.5 bg-purple-50/50 px-2 py-1 rounded-lg">
                        <span>🥣</span>
                        <span className="font-semibold truncate">Set Dahi 500g ×1</span>
                      </div>
                      <div className="flex items-center gap-1.5 bg-purple-50/50 px-2 py-1 rounded-lg">
                        <span>🍞</span>
                        <span className="font-semibold truncate">Multigrain Bread ×1</span>
                      </div>
                    </div>
                  </div>

                  {/* Action Reorder Button */}
                  <div className="mt-3 flex items-center justify-between pt-2 border-t border-purple-100/60">
                    <div>
                      <span className="text-xs text-slate-500 font-medium">Estimated Total: </span>
                      <span className="text-sm font-extrabold text-slate-900">₹138</span>
                    </div>

                    <button
                      onClick={() => handleReorder(SHOPS_DATA[0])}
                      className={`px-4 py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 cursor-pointer ${
                        reorderedShop === 'shree-dairy'
                          ? 'bg-purple-900 text-white'
                          : 'bg-purple-700 hover:bg-purple-800 text-white shadow-sm hover:scale-[1.02]'
                      }`}
                    >
                      {reorderedShop === 'shree-dairy' ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Order Sent to Store!</span>
                        </>
                      ) : (
                        <>
                          <Repeat className="w-3.5 h-3.5" />
                          <span>Order Again (₹138)</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Saved Shop 2: Mahesh Kirana */}
                <div className="p-5 rounded-2xl bg-[#FAF8FF] border border-purple-100 hover:border-purple-300 transition-all shadow-2xs">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <Heart className="w-4 h-4 text-purple-600 fill-purple-600" />
                        <h4 className="text-base font-extrabold text-slate-900 font-['Outfit']">
                          Mahesh Kirana & General Store
                        </h4>
                        <span className="text-[10px] font-bold px-2 py-0.5 bg-purple-100 text-purple-900 rounded-md">
                          Open · 600m
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">
                        Main Bazaar Road · Spices, Ghee, & Monthly Provisions
                      </p>
                    </div>
                  </div>

                  {/* Usual Basket items */}
                  <div className="mt-3 p-3 bg-white rounded-xl border border-purple-100 text-xs">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                      LAST ORDER REPEAT
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-slate-700">
                      <div className="flex items-center gap-1 bg-purple-50/50 px-2 py-1 rounded-lg">
                        <span>🍚</span>
                        <span className="font-semibold truncate">Basmati Rice 1kg</span>
                      </div>
                      <div className="flex items-center gap-1 bg-purple-50/50 px-2 py-1 rounded-lg">
                        <span>🍪</span>
                        <span className="font-semibold truncate">Biscuits ×2</span>
                      </div>
                      <div className="flex items-center gap-1 bg-purple-50/50 px-2 py-1 rounded-lg">
                        <span>🥚</span>
                        <span className="font-semibold truncate">Farm Eggs (6)</span>
                      </div>
                      <div className="flex items-center gap-1 bg-purple-50/50 px-2 py-1 rounded-lg">
                        <span>🥛</span>
                        <span className="font-semibold truncate">Full Milk 1L</span>
                      </div>
                    </div>
                  </div>

                  {/* Action Reorder Button */}
                  <div className="mt-3 flex items-center justify-between pt-2 border-t border-purple-100/60">
                    <div>
                      <span className="text-xs text-slate-500 font-medium">Estimated Total: </span>
                      <span className="text-sm font-extrabold text-slate-900">₹438</span>
                    </div>

                    <button
                      onClick={() => handleReorder(SHOPS_DATA[1])}
                      className={`px-4 py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 cursor-pointer ${
                        reorderedShop === 'mahesh-kirana'
                          ? 'bg-purple-900 text-white'
                          : 'bg-purple-700 hover:bg-purple-800 text-white shadow-sm hover:scale-[1.02]'
                      }`}
                    >
                      {reorderedShop === 'mahesh-kirana' ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Order Sent to Store!</span>
                        </>
                      ) : (
                        <>
                          <Repeat className="w-3.5 h-3.5" />
                          <span>Order Again (₹438)</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
