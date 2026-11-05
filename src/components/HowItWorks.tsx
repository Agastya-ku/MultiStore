import React, { useState } from 'react';
import {
  Compass,
  QrCode,
  ShoppingBag,
  CheckCircle2,
  MapPin,
  ArrowRight,
  Package,
  Check
} from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(1);
  const [step2Scanned, setStep2Scanned] = useState<boolean>(false);
  const [step3EtaSelected, setStep3EtaSelected] = useState<string>('5-10 min');
  const [step3Ordered, setStep3Ordered] = useState<boolean>(false);

  return (
    <section id="how-it-works" className="py-24 bg-[#FAF8FF] relative overflow-hidden">
      
      {/* Subtle background glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl -z-10 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-200/30 rounded-full blur-3xl -z-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-50 text-purple-900 text-xs font-extrabold uppercase tracking-widest border border-purple-200">
            <span>The 4-Step Experience</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight font-['Outfit']">
            From local shop to pickup in minutes.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            A frictionless neighborhood flow designed for real people on their daily commute.
            No waiting in store, no delivery markup.
          </p>
        </div>

        {/* Step Selector Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto mb-12">
          {[
            { num: 1, tag: 'DISCOVER', title: 'Find shops around you', icon: Compass },
            { num: 2, tag: 'SAVE', title: "Scan once. It's yours.", icon: QrCode },
            { num: 3, tag: 'ORDER', title: "Order on your way", icon: ShoppingBag },
            { num: 4, tag: 'PICK UP', title: 'Walk in. Pick up. Walk out.', icon: CheckCircle2 },
          ].map((item) => {
            const Icon = item.icon;
            const isActive = activeStep === item.num;
            return (
              <button
                key={item.num}
                onClick={() => setActiveStep(item.num)}
                className={`p-4 rounded-2xl text-left transition-all duration-300 border relative cursor-pointer ${
                  isActive
                    ? 'bg-white border-purple-600 shadow-md shadow-purple-950/10 ring-2 ring-purple-600/20'
                    : 'bg-white/80 border-purple-100 hover:border-purple-300 hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`text-[11px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md ${
                      isActive
                        ? 'bg-purple-700 text-white'
                        : 'bg-purple-50 text-purple-900'
                    }`}
                  >
                    Step 0{item.num}
                  </span>
                  <Icon
                    className={`w-4 h-4 ${
                      isActive ? 'text-purple-700' : 'text-slate-400'
                    }`}
                  />
                </div>
                <div className="text-xs font-extrabold text-slate-900 leading-tight">
                  {item.tag}
                </div>
                <div className="text-[11px] text-slate-500 font-medium truncate mt-0.5">
                  {item.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Step Visual Showcase */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border border-purple-100 shadow-xl relative min-h-[420px] flex items-center">
          
          {/* Step 1: Discover */}
          {activeStep === 1 && (
            <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-8 items-center animate-in fade-in duration-300">
              <div className="md:col-span-6 space-y-4">
                <span className="text-xs font-bold text-purple-700 uppercase tracking-wider">
                  Step 01 · Discovery
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight font-['Outfit']">
                  Find hidden gems in your own lane.
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Discover reliable dairy counters, organic vegetable stalls, and neighborhood kirana stores you walk past every single day. See their real ratings, walking distance, and verified stock.
                </p>
                <div className="pt-2 flex items-center gap-2">
                  <button
                    onClick={() => setActiveStep(2)}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold rounded-xl shadow-sm transition-colors cursor-pointer"
                  >
                    <span>Next: How to Save a Store</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="md:col-span-6">
                <div className="bg-[#FAF8FF] rounded-2xl p-4 border border-purple-100 shadow-sm space-y-2.5">
                  <div className="flex items-center justify-between pb-2 border-b border-purple-100 text-xs">
                    <span className="font-extrabold text-slate-900 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-purple-700" />
                      Live Radar · 800m Radius
                    </span>
                    <span className="text-purple-800 font-bold text-[10px]">3 Stores Open</span>
                  </div>

                  <div className="space-y-2">
                    <div className="p-2.5 rounded-xl bg-white border border-purple-100 flex items-center justify-between hover:border-purple-300 transition-colors">
                      <div className="flex items-center gap-2.5">
                        <span className="text-lg">🥛</span>
                        <div>
                          <p className="text-xs font-extrabold text-slate-900">Shree Dairy</p>
                          <p className="text-[10px] text-slate-500">Fresh Milk & Paneer · 2 min walk</p>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-purple-900 bg-purple-100 px-2 py-0.5 rounded-md">
                        250m
                      </span>
                    </div>

                    <div className="p-2.5 rounded-xl bg-white border border-purple-100 flex items-center justify-between hover:border-purple-300 transition-colors">
                      <div className="flex items-center gap-2.5">
                        <span className="text-lg">🛒</span>
                        <div>
                          <p className="text-xs font-extrabold text-slate-900">Mahesh Kirana</p>
                          <p className="text-[10px] text-slate-500">Daily Groceries & Spices · 5 min walk</p>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-purple-900 bg-purple-100 px-2 py-0.5 rounded-md">
                        500m
                      </span>
                    </div>

                    <div className="p-2.5 rounded-xl bg-white border border-purple-100 flex items-center justify-between hover:border-purple-300 transition-colors">
                      <div className="flex items-center gap-2.5">
                        <span className="text-lg">🥦</span>
                        <div>
                          <p className="text-xs font-extrabold text-slate-900">Fresh Basket</p>
                          <p className="text-[10px] text-slate-500">Farm Greens & Fruits · 7 min walk</p>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-purple-900 bg-purple-100 px-2 py-0.5 rounded-md">
                        700m
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Save */}
          {activeStep === 2 && (
            <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-8 items-center animate-in fade-in duration-300">
              <div className="md:col-span-6 space-y-4">
                <span className="text-xs font-bold text-purple-700 uppercase tracking-wider">
                  Step 02 · QR Connection
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight font-['Outfit']">
                  Scan once. It's yours forever.
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Scan the shop's physical QR counter standee once with your phone. It binds the store directly to your personal My Shops network. No searching, no remembering names.
                </p>
                <div className="pt-2 flex items-center gap-2">
                  <button
                    onClick={() => setActiveStep(3)}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold rounded-xl shadow-sm transition-colors cursor-pointer"
                  >
                    <span>Next: How Pre-Order Works</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="md:col-span-6 flex justify-center">
                <div className="bg-[#FAF8FF] rounded-2xl p-5 border border-purple-100 shadow-md max-w-xs w-full text-center space-y-3">
                  <div className="p-4 bg-white rounded-xl border border-dashed border-purple-300 relative group cursor-pointer" onClick={() => setStep2Scanned(true)}>
                    <QrCode className="w-24 h-24 mx-auto text-slate-900" />
                    <div className="absolute inset-0 bg-purple-900/10 rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="bg-purple-950 text-white text-[10px] font-bold px-2 py-1 rounded">Click to Scan</span>
                    </div>
                  </div>
                  <div className="text-xs font-extrabold text-slate-900">
                    Shree Dairy Counter QR
                  </div>
                  <button
                    onClick={() => setStep2Scanned(!step2Scanned)}
                    className={`w-full py-2 px-3 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                      step2Scanned
                        ? 'bg-purple-100 text-purple-900 border border-purple-300'
                        : 'bg-purple-700 hover:bg-purple-800 text-white shadow-sm'
                    }`}
                  >
                    {step2Scanned ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>✓ Shree Dairy added to My Shops</span>
                      </>
                    ) : (
                      <>
                        <QrCode className="w-3.5 h-3.5" />
                        <span>Simulate Phone QR Scan</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Order */}
          {activeStep === 3 && (
            <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-8 items-center animate-in fade-in duration-300">
              <div className="md:col-span-6 space-y-4">
                <span className="text-xs font-bold text-purple-700 uppercase tracking-wider">
                  Step 03 · Pre-Order On The Way
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight font-['Outfit']">
                  Order while you're on your way.
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Select your usual items or fresh essentials before leaving work or the bus stop. Tell the store "I'm arriving in 5–10 minutes" so they pack it while you commute.
                </p>
                <div className="pt-2 flex items-center gap-2">
                  <button
                    onClick={() => setActiveStep(4)}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold rounded-xl shadow-sm transition-colors cursor-pointer"
                  >
                    <span>Next: Zero-Wait Pickup</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="md:col-span-6">
                <div className="bg-[#FAF8FF] rounded-2xl p-4 border border-purple-100 shadow-md max-w-sm mx-auto space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-purple-100">
                    <span className="text-xs font-extrabold text-slate-900">Your Cart (Shree Dairy)</span>
                    <span className="text-xs font-bold text-purple-800">Total: ₹138</span>
                  </div>

                  <div className="space-y-1.5 text-xs text-slate-700">
                    <div className="flex justify-between py-1 border-b border-purple-50">
                      <span>🥛 Full Cream Milk (1L)</span>
                      <span className="font-bold">₹56</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-purple-50">
                      <span>🥣 Thick Set Curd (500g)</span>
                      <span className="font-bold">₹40</span>
                    </div>
                    <div className="flex justify-between py-1">
                      <span>🍞 Fresh Multigrain Bread</span>
                      <span className="font-bold">₹42</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-purple-100">
                    <p className="text-[10px] font-bold text-slate-500 mb-1.5">WHEN ARE YOU ARRIVING?</p>
                    <div className="grid grid-cols-2 gap-1.5 mb-2">
                      {['5-10 min', '15-20 min'].map((eta) => (
                        <button
                          key={eta}
                          onClick={() => setStep3EtaSelected(eta)}
                          className={`py-1.5 text-[11px] font-bold rounded-lg border transition-colors cursor-pointer ${
                            step3EtaSelected === eta
                              ? 'bg-purple-100 text-purple-950 border-purple-400'
                              : 'bg-white text-slate-600 border-slate-200'
                          }`}
                        >
                          Arriving in {eta}
                        </button>
                      ))}
                    </div>

                    <button
                      onClick={() => setStep3Ordered(true)}
                      className={`w-full py-2.5 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                        step3Ordered
                          ? 'bg-purple-900 text-white'
                          : 'bg-purple-700 hover:bg-purple-800 text-white shadow-md'
                      }`}
                    >
                      {step3Ordered ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Order Sent! Shopkeeper Packing</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-4 h-4" />
                          <span>I'm Arriving in {step3EtaSelected} · Prepare Order</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Pick Up */}
          {activeStep === 4 && (
            <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-8 items-center animate-in fade-in duration-300">
              <div className="md:col-span-6 space-y-4">
                <span className="text-xs font-bold text-purple-700 uppercase tracking-wider">
                  Step 04 · Zero-Wait Pickup
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight font-['Outfit']">
                  Walk in. Pick up. Walk out.
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  No queue, no waiting for slicing or billing. Your parcel is packed and tagged. Show your quick 4-character pickup code, grab your bag, and be on your way in under 15 seconds.
                </p>
                <div className="pt-2 flex items-center gap-2">
                  <a
                    href="#on-my-way"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold rounded-xl shadow-sm transition-colors"
                  >
                    <span>Try On My Way Interactive Demo</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="md:col-span-6">
                <div className="bg-[#FAF8FF] rounded-2xl p-5 border border-purple-100 shadow-md max-w-sm mx-auto space-y-4 text-center">
                  
                  {/* Status Timeline */}
                  <div className="flex items-center justify-between px-2 text-[10px] font-bold text-slate-500 border-b border-purple-100 pb-3">
                    <div className="flex flex-col items-center gap-1 text-purple-700">
                      <div className="w-5 h-5 rounded-full bg-purple-100 flex items-center justify-center font-bold">✓</div>
                      <span>Received</span>
                    </div>
                    <div className="w-6 h-0.5 bg-purple-200"></div>
                    <div className="flex flex-col items-center gap-1 text-purple-700">
                      <div className="w-5 h-5 rounded-full bg-purple-100 flex items-center justify-center font-bold">✓</div>
                      <span>Packed</span>
                    </div>
                    <div className="w-6 h-0.5 bg-purple-200"></div>
                    <div className="flex flex-col items-center gap-1 text-purple-700">
                      <div className="w-5 h-5 rounded-full bg-purple-700 text-white flex items-center justify-center font-bold animate-pulse">✓</div>
                      <span className="text-slate-900 font-extrabold">Ready</span>
                    </div>
                  </div>

                  {/* Pickup Code Box */}
                  <div className="p-3 bg-white rounded-xl border border-purple-200 shadow-2xs">
                    <span className="text-[10px] font-bold text-purple-700 uppercase tracking-widest block">
                      YOUR PICKUP CODE
                    </span>
                    <span className="text-3xl font-black text-slate-950 tracking-wider font-mono">
                      LC-2048
                    </span>
                    <p className="text-[11px] text-purple-900 font-medium mt-0.5">
                      Show at Shree Dairy Counter
                    </p>
                  </div>

                  <p className="text-xs text-slate-600 font-semibold flex items-center justify-center gap-1.5">
                    <Package className="w-4 h-4 text-purple-700" />
                    <span>Your bag is packed with 3 items (₹138)</span>
                  </p>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
