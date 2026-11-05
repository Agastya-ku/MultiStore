import React, { useState } from 'react';
import {
  Clock,
  MapPin,
  CheckCircle2,
  Store,
  RotateCcw,
  Zap,
  UserCheck
} from 'lucide-react';

export const OnMyWayDemo: React.FC = () => {
  const [orderStage, setOrderStage] = useState<'initial' | 'ordered' | 'packing' | 'ready'>('initial');
  const [selectedShop, setSelectedShop] = useState<'shree' | 'mahesh'>('shree');

  const startFlow = () => {
    setOrderStage('ordered');
    setTimeout(() => {
      setOrderStage('packing');
    }, 1800);
    setTimeout(() => {
      setOrderStage('ready');
    }, 4200);
  };

  const resetFlow = () => {
    setOrderStage('initial');
  };

  return (
    <section id="on-my-way" className="py-24 bg-white relative overflow-hidden">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-gradient-to-r from-purple-100/40 via-violet-50/50 to-indigo-100/30 rounded-full blur-3xl -z-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-50 text-purple-900 text-xs font-extrabold uppercase tracking-widest border border-purple-200">
            <Zap className="w-3.5 h-3.5 fill-purple-600 text-purple-600" />
            <span>Signature Startup Feature</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight font-['Outfit']">
            Don't wait at the shop. <br className="hidden sm:block" />
            Order on your way.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Leave work, hit "Prepare My Order", and walk home. Your local shopkeeper packs your bag while you commute.
          </p>
        </div>

        {/* Interactive Dual Terminal Simulator Container */}
        <div className="max-w-5xl mx-auto bg-[#FAF8FF] rounded-3xl p-6 sm:p-10 border border-purple-100 shadow-xl relative">
          
          {/* Header Bar with Time & Scenario context */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 mb-8 border-b border-purple-100">
            <div className="flex items-center gap-3">
              <div className="px-3 py-1 rounded-xl bg-purple-950 text-white font-mono text-xs font-bold flex items-center gap-1.5 shadow-sm">
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                <span>6:32 PM</span>
              </div>
              <div>
                <p className="text-xs font-extrabold text-slate-900">Scenario: Evening Commute</p>
                <p className="text-[11px] text-slate-500">Leaving office, heading towards home in Sector 7</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={resetFlow}
                className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-white border border-purple-200 rounded-lg shadow-2xs hover:bg-purple-50 cursor-pointer transition-colors"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset Simulation</span>
              </button>
            </div>
          </div>

          {/* Dual Screen Display: Left Customer Phone UI vs Right Shopkeeper Terminal UI */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            
            {/* 1. CUSTOMER PERSPECTIVE */}
            <div className="bg-white rounded-2xl p-5 sm:p-6 border border-purple-100 shadow-md flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-purple-100 text-purple-900 flex items-center justify-center font-bold text-xs">
                      1
                    </div>
                    <span className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">
                      Customer App (Rahul)
                    </span>
                  </div>
                  <span className="text-[10px] font-bold text-purple-900 bg-purple-50 px-2 py-0.5 rounded">
                    Heading Home
                  </span>
                </div>

                {/* State: Initial State */}
                {orderStage === 'initial' && (
                  <div className="space-y-4 animate-in fade-in duration-200">
                    <div className="p-3 bg-purple-50/60 rounded-xl border border-purple-100 text-xs text-slate-700">
                      <p className="font-bold text-purple-950 flex items-center gap-1.5 mb-1">
                        <MapPin className="w-3.5 h-3.5 text-purple-700" />
                        You are 6 minutes away from your saved stores
                      </p>
                      <p className="text-[11px] text-slate-600">Select where you want to collect your evening groceries.</p>
                    </div>

                    <div className="space-y-2">
                      <div
                        onClick={() => setSelectedShop('shree')}
                        className={`p-3 rounded-xl border cursor-pointer transition-all ${
                          selectedShop === 'shree'
                            ? 'border-purple-600 bg-purple-50/50 ring-1 ring-purple-600/30'
                            : 'border-slate-200 bg-white hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-extrabold text-slate-900">🥛 Shree Dairy</span>
                          <span className="font-bold text-purple-800">6 min walk</span>
                        </div>
                        <p className="text-[10px] text-slate-500 mt-1">
                          Usual: Milk 1L + Curd 500g + Bread (₹138)
                        </p>
                      </div>

                      <div
                        onClick={() => setSelectedShop('mahesh')}
                        className={`p-3 rounded-xl border cursor-pointer transition-all ${
                          selectedShop === 'mahesh'
                            ? 'border-purple-600 bg-purple-50/50 ring-1 ring-purple-600/30'
                            : 'border-slate-200 bg-white hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-extrabold text-slate-900">🛒 Mahesh Kirana</span>
                          <span className="font-bold text-purple-800">9 min walk</span>
                        </div>
                        <p className="text-[10px] text-slate-500 mt-1">
                          Usual: Rice + Eggs + Tea Pack (₹438)
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* State: In-flight / Packing / Ready */}
                {orderStage !== 'initial' && (
                  <div className="space-y-4 animate-in fade-in duration-300">
                    <div className="p-4 bg-purple-50 rounded-xl border border-purple-200 text-center space-y-2">
                      <span className="text-[10px] font-extrabold text-purple-900 uppercase tracking-widest">
                        {orderStage === 'ready' ? 'READY FOR PICKUP' : 'ORDER SENT TO SHOP'}
                      </span>
                      <h4 className="text-base font-extrabold text-slate-900">
                        {selectedShop === 'shree' ? 'Shree Dairy' : 'Mahesh Kirana'}
                      </h4>
                      <p className="text-xs text-slate-600">
                        {orderStage === 'ready'
                          ? 'Your parcel is sealed at the counter. Show code to collect.'
                          : 'Ramesh Patel received your order. Arriving in ~6 minutes.'}
                      </p>
                    </div>

                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between text-xs">
                      <div>
                        <span className="text-slate-500 block text-[10px]">PICKUP CODE</span>
                        <span className="font-mono font-black text-slate-900 text-lg">LC-2048</span>
                      </div>
                      <div className="text-right">
                        <span className="text-slate-500 block text-[10px]">TOTAL TO PAY</span>
                        <span className="font-bold text-slate-900">₹{selectedShop === 'shree' ? '138' : '438'}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Action Button at bottom */}
              <div className="pt-4 mt-4 border-t border-slate-100">
                {orderStage === 'initial' ? (
                  <button
                    onClick={startFlow}
                    className="w-full py-3 px-4 bg-purple-700 hover:bg-purple-800 active:bg-purple-900 text-white font-extrabold text-xs rounded-xl shadow-md shadow-purple-950/15 flex items-center justify-center gap-2 transition-all hover:scale-[1.02] cursor-pointer"
                  >
                    <Zap className="w-4 h-4" />
                    <span>Prepare My Order (Arriving in 6 min)</span>
                  </button>
                ) : (
                  <div className="text-center text-xs font-bold text-purple-900 flex items-center justify-center gap-1.5 py-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Notification sent to shop counter</span>
                  </div>
                )}
              </div>
            </div>

            {/* 2. SHOPKEEPER TERMINAL PERSPECTIVE */}
            <div className="bg-[#130B29] text-white rounded-2xl p-5 sm:p-6 shadow-xl border border-purple-900/60 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-purple-900/80">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-purple-500/20 text-purple-300 flex items-center justify-center font-bold text-xs border border-purple-500/30">
                      2
                    </div>
                    <span className="text-xs font-extrabold text-purple-100 uppercase tracking-wider">
                      Shopkeeper Console (Shree Dairy)
                    </span>
                  </div>
                  <span className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                    <span>ONLINE</span>
                  </span>
                </div>

                {orderStage === 'initial' ? (
                  <div className="py-10 text-center space-y-2 text-purple-300/70">
                    <Store className="w-10 h-10 mx-auto text-purple-400/50" />
                    <p className="text-xs font-semibold">Waiting for incoming neighborhood pre-orders...</p>
                    <p className="text-[10px] text-purple-300/50">
                      Click "Prepare My Order" on the left to simulate instant counter dispatch.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3.5 animate-in fade-in duration-300">
                    {/* Incoming Order Card */}
                    <div className="p-3.5 bg-[#1F123D] rounded-xl border border-purple-800/80 space-y-2.5">
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-amber-400">#1048</span>
                          <span className="font-extrabold text-white">Rahul Sharma</span>
                        </div>
                        <span className="px-2 py-0.5 bg-rose-500/20 border border-rose-500/30 text-rose-300 font-bold text-[10px] rounded-md animate-pulse">
                          Arriving in ~6 min
                        </span>
                      </div>

                      <div className="text-[11px] text-purple-200 space-y-1 bg-[#120824] p-2.5 rounded-lg border border-purple-950 font-mono">
                        <div className="flex justify-between">
                          <span>1× Full Cream Milk (1L)</span>
                          <span className="text-purple-300 font-mono">₹56</span>
                        </div>
                        <div className="flex justify-between">
                          <span>1× Set Dahi / Curd (500g)</span>
                          <span className="text-purple-300 font-mono">₹40</span>
                        </div>
                        <div className="flex justify-between">
                          <span>1× Multigrain Bread</span>
                          <span className="text-purple-300 font-mono">₹42</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-xs pt-1">
                        <span className="text-purple-300">Total: <strong className="text-white">₹138</strong></span>
                        <span className="text-[11px] font-mono text-emerald-400">Token: LC-2048</span>
                      </div>
                    </div>

                    {/* Packing Status Progress Bar */}
                    <div className="p-3 rounded-xl bg-[#1F123D]/60 border border-purple-900 space-y-2">
                      <div className="flex justify-between text-[11px]">
                        <span className="text-purple-300">Preparation Status:</span>
                        <span className="font-bold text-amber-400">
                          {orderStage === 'ordered' && 'Order Received'}
                          {orderStage === 'packing' && 'Packing Items into Bag...'}
                          {orderStage === 'ready' && '✓ Ready at Pickup Counter'}
                        </span>
                      </div>
                      <div className="w-full h-2 bg-purple-950 rounded-full overflow-hidden">
                        <div
                          className={`h-full transition-all duration-1000 ${
                            orderStage === 'ordered'
                              ? 'w-1/3 bg-amber-500'
                              : orderStage === 'packing'
                              ? 'w-2/3 bg-amber-400'
                              : 'w-full bg-emerald-500'
                          }`}
                        ></div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Status Outcome Indicator */}
              <div className="pt-4 mt-4 border-t border-purple-900/80 text-center">
                {orderStage === 'ready' ? (
                  <div className="flex items-center justify-center gap-2 text-xs font-bold text-emerald-400">
                    <UserCheck className="w-4 h-4" />
                    <span>Customer arrives, takes packed parcel & departs without queue!</span>
                  </div>
                ) : (
                  <span className="text-[11px] text-purple-300/70">
                    Lightweight terminal alerts shopkeeper with sound & buzzer
                  </span>
                )}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
