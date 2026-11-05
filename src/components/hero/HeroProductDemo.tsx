import React, { useState, useEffect } from 'react';
import {
  Star,
  Heart,
  Repeat,
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  Compass,
  Clock,
  QrCode,
  PackageCheck,
  Zap
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const HeroProductDemo: React.FC = () => {
  const [activeScene, setActiveScene] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [progress, setProgress] = useState<number>(0);

  // Micro-interaction states
  const [heartFilled, setHeartFilled] = useState<boolean>(false);
  const [etaSelected, setEtaSelected] = useState<number>(5);
  const [merchantAccepted, setMerchantAccepted] = useState<boolean>(false);
  const [merchantPacked, setMerchantPacked] = useState<boolean>(false);

  const sceneDurationMs = 4500; // 4.5 seconds per scene
  const totalScenes = 9;

  const scenesMeta = [
    { id: 0, title: '1. Discover', subtitle: 'Nearby shops within 800m', device: 'phone' },
    { id: 1, title: '2. Save Shop', subtitle: 'Save to My Shops collection', device: 'phone' },
    { id: 2, title: '3. Order Again', subtitle: '1-tap habitual repeat basket', device: 'phone' },
    { id: 3, title: '4. On My Way', subtitle: 'Set 5-minute arrival ETA', device: 'phone' },
    { id: 4, title: '5. Order Received', subtitle: 'Merchant tablet receives #1048', device: 'tablet' },
    { id: 5, title: '6. Shop Packing', subtitle: 'Merchant accepts & bags items', device: 'tablet' },
    { id: 6, title: '7. Marked Ready', subtitle: 'Parcel sealed at counter', device: 'tablet' },
    { id: 7, title: '8. Pickup Pass', subtitle: 'Token LC-2048 on phone', device: 'phone' },
    { id: 8, title: '9. Completed', subtitle: '15-sec pickup without waiting', device: 'phone' }
  ];

  // Main playback timer loop
  useEffect(() => {
    if (!isPlaying) return;

    const interval = 50;
    const step = (interval / sceneDurationMs) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setActiveScene((current) => (current + 1) % totalScenes);
          return 0;
        }
        return prev + step;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [isPlaying, activeScene]);

  // Scene micro-animations orchestrator
  useEffect(() => {
    if (activeScene === 1) {
      // Save shop
      setHeartFilled(false);
      const t = setTimeout(() => {
        setHeartFilled(true);
        try {
          confetti({ particleCount: 25, spread: 50, origin: { y: 0.6 } });
        } catch {}
      }, 1200);
      return () => clearTimeout(t);
    } else if (activeScene === 3) {
      // On my way ETA
      setEtaSelected(5);
    } else if (activeScene === 5) {
      // Merchant packing
      setMerchantAccepted(false);
      setMerchantPacked(false);
      const t1 = setTimeout(() => setMerchantAccepted(true), 1000);
      const t2 = setTimeout(() => setMerchantPacked(true), 2500);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    } else if (activeScene === 8) {
      // Final completed handover
      try {
        confetti({ particleCount: 60, spread: 70, origin: { y: 0.55 } });
      } catch {}
    }
  }, [activeScene]);

  const selectScene = (sceneIndex: number) => {
    setActiveScene(sceneIndex);
    setProgress(0);
  };

  const isMerchantScene = activeScene >= 4 && activeScene <= 6;

  return (
    <div className="w-full max-w-lg mx-auto flex flex-col items-center select-none">
      
      {/* Device Transition Wrapper */}
      <div className="w-full flex justify-center py-2 min-h-[540px] items-center">
        
        {/* ======================================================== */}
        {/* DEVICE FRAME: CUSTOMER PHONE (Scenes 0-3 and 7-8) */}
        {/* ======================================================== */}
        {!isMerchantScene ? (
          <div className="relative w-full max-w-[340px] sm:max-w-[360px] aspect-[9/18.5] bg-slate-950 rounded-[48px] p-3.5 shadow-2xl shadow-emerald-950/20 border-4 border-slate-800 ring-1 ring-white/10 overflow-hidden flex flex-col justify-between transition-all duration-500 animate-in zoom-in-95">
            
            {/* Dynamic Island Notch */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 z-30 flex items-center justify-between w-28 h-5 bg-black rounded-full px-2.5 shadow-inner">
              <span className="w-2 h-2 rounded-full bg-emerald-500/80 animate-pulse"></span>
              <span className="text-[9px] font-mono text-slate-400 font-bold">MultiStore</span>
              <div className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-slate-700"></div>
            </div>

            {/* Gloss highlight */}
            <div className="absolute top-0 right-0 w-44 h-full bg-gradient-to-l from-white/5 to-transparent pointer-events-none z-20"></div>

            {/* Screen Viewport */}
            <div className="relative w-full h-full bg-[#FAF9F5] rounded-[36px] overflow-hidden flex flex-col pt-8 pb-3 px-3.5 text-slate-900 text-xs">
              
              {/* Header location pill */}
              <div className="flex items-center justify-between px-2 pt-1 pb-2 border-b border-slate-200/60 text-[10px] text-slate-500 font-bold">
                <span className="flex items-center gap-1 text-emerald-800">
                  <Compass className="w-3 h-3 text-emerald-600" />
                  <span>Sector 7, Jodhpur</span>
                </span>
                <span className="font-mono text-[9px] bg-slate-100 px-1.5 py-0.5 rounded">Customer View</span>
              </div>

              {/* Scene Content Frame */}
              <div className="flex-1 flex flex-col py-2 overflow-hidden relative">
                
                {/* SCENE 0: DISCOVER NEARBY */}
                {activeScene === 0 && (
                  <div className="space-y-2.5 animate-in fade-in duration-300">
                    <div className="flex items-center justify-between px-1">
                      <div>
                        <h4 className="font-black text-sm text-slate-900 font-['Outfit']">
                          Nearby Local Stores
                        </h4>
                        <p className="text-[10px] text-slate-500">Walkable within 5–10 min</p>
                      </div>
                      <span className="text-[9px] font-bold px-2 py-0.5 bg-emerald-100 text-emerald-900 rounded-full">
                        3 Open Now
                      </span>
                    </div>

                    {/* Scanner banner */}
                    <div className="p-2.5 bg-gradient-to-r from-emerald-800 to-teal-900 text-white rounded-2xl flex items-center justify-between shadow-xs">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-lg bg-white/20 flex items-center justify-center">
                          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                        </div>
                        <div>
                          <span className="text-[10px] font-bold block leading-tight">Hyperlocal Scanner</span>
                          <span className="text-[8px] text-emerald-200">Finding trusted counters</span>
                        </div>
                      </div>
                      <span className="text-[9px] font-mono text-amber-300 font-bold">LIVE</span>
                    </div>

                    <div className="space-y-2">
                      <div className="p-2.5 bg-white rounded-2xl border-2 border-emerald-500 shadow-md">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-base">
                              🥛
                            </div>
                            <div>
                              <h5 className="font-extrabold text-[11px] text-slate-900 leading-tight">
                                Shree Dairy
                              </h5>
                              <span className="text-[9px] text-emerald-700 font-bold">
                                250m · Dairy & Fresh Paneer
                              </span>
                            </div>
                          </div>
                          <span className="text-[9px] font-bold text-amber-600 flex items-center gap-0.5">
                            <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
                            4.8
                          </span>
                        </div>
                      </div>

                      <div className="p-2.5 bg-white/80 rounded-2xl border border-slate-200 text-slate-700">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-xl bg-slate-50 flex items-center justify-center text-base">
                              🛒
                            </div>
                            <div>
                              <h5 className="font-extrabold text-[11px] text-slate-900 leading-tight">
                                Mahesh Kirana
                              </h5>
                              <span className="text-[9px] text-slate-500">500m · Atta, Dal & Tea</span>
                            </div>
                          </div>
                          <span className="text-[9px] font-bold text-slate-600">★ 4.6</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* SCENE 1: SAVE SHOP */}
                {activeScene === 1 && (
                  <div className="space-y-3 animate-in fade-in duration-300 flex flex-col justify-center h-full">
                    <div className="bg-white rounded-3xl p-4 border border-slate-200 shadow-md text-center space-y-3">
                      <div className="relative inline-block">
                        <div
                          className={`w-14 h-14 rounded-2xl flex items-center justify-center mx-auto transition-all duration-500 ${
                            heartFilled
                              ? 'bg-purple-600 text-white scale-110 shadow-lg shadow-purple-600/30'
                              : 'bg-slate-100 text-slate-400 scale-100'
                          }`}
                        >
                          <Heart className={`w-8 h-8 ${heartFilled ? 'fill-current' : ''}`} />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <h4 className="font-black text-xs text-slate-900 font-['Outfit']">
                          {heartFilled ? 'Shree Dairy Added to My Shops!' : 'Saving Shree Dairy...'}
                        </h4>
                        <p className="text-[10px] text-slate-500">
                          Permanently saved to your quick reorder collection
                        </p>
                      </div>

                      {heartFilled && (
                        <div className="p-2 bg-purple-50 border border-purple-200 rounded-xl text-[10px] font-bold text-purple-800 flex items-center justify-center gap-1.5 animate-in slide-in-from-bottom-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-purple-600" />
                          <span>Ready for 1-Tap Repeat Orders</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* SCENE 2: 1-TAP ORDER AGAIN */}
                {activeScene === 2 && (
                  <div className="space-y-2.5 animate-in fade-in duration-300">
                    <div className="flex items-center justify-between px-1">
                      <div className="flex items-center gap-1.5">
                        <Heart className="w-3.5 h-3.5 fill-purple-600 text-purple-600" />
                        <h4 className="font-black text-xs text-slate-900 font-['Outfit']">
                          My Shops Shelf
                        </h4>
                      </div>
                      <span className="text-[9px] font-bold text-slate-400">1 Saved Store</span>
                    </div>

                    <div className="p-3 bg-white rounded-2xl border-2 border-emerald-600 shadow-md space-y-2.5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <span className="text-base">🥛</span>
                          <div>
                            <h5 className="font-extrabold text-[11px] text-slate-900 leading-none">
                              Shree Dairy
                            </h5>
                            <span className="text-[9px] text-slate-400">Usual Daily Basket</span>
                          </div>
                        </div>
                        <span className="font-mono font-black text-xs text-slate-900">₹96</span>
                      </div>

                      <div className="p-2 bg-slate-50 rounded-xl text-[9px] space-y-1 font-medium text-slate-700">
                        <div className="flex justify-between">
                          <span>• 1× Full Cream Milk (1L)</span>
                          <span className="font-mono">₹56</span>
                        </div>
                        <div className="flex justify-between">
                          <span>• 1× Set Dahi / Curd (500g)</span>
                          <span className="font-mono">₹40</span>
                        </div>
                      </div>

                      <button className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-[10px] font-extrabold shadow-sm flex items-center justify-center gap-1.5 transform scale-[1.02] ring-2 ring-emerald-400/40">
                        <Repeat className="w-3 h-3" />
                        <span>Order Again (₹96)</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* SCENE 3: ON MY WAY ETA SELECTOR */}
                {activeScene === 3 && (
                  <div className="space-y-3 animate-in fade-in duration-300">
                    <div className="p-3 bg-white rounded-2xl border-2 border-emerald-500/50 shadow-md space-y-2.5">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center font-bold">
                          <Zap className="w-3.5 h-3.5 text-amber-700" />
                        </div>
                        <div>
                          <h4 className="font-black text-xs text-slate-900 font-['Outfit']">
                            I'm on my way
                          </h4>
                          <p className="text-[9px] text-slate-500">
                            Tell shopkeeper your arrival estimate
                          </p>
                        </div>
                      </div>

                      {/* 3 ETA Chips */}
                      <div className="grid grid-cols-3 gap-1.5 pt-1">
                        {[5, 10, 15].map((m) => (
                          <div
                            key={m}
                            className={`p-2 rounded-xl text-center border transition-all ${
                              etaSelected === m
                                ? 'bg-emerald-700 text-white border-emerald-700 shadow-sm ring-2 ring-emerald-400/30'
                                : 'bg-slate-50 text-slate-700 border-slate-200'
                            }`}
                          >
                            <span className="font-black text-xs block leading-none">{m}m</span>
                            <span className="text-[8px] opacity-80">
                              {m === 5 ? 'Almost there' : m === 10 ? 'Walking' : 'Commuting'}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="pt-1">
                        <button className="w-full py-2 bg-emerald-700 text-white font-extrabold text-[10px] rounded-xl shadow-md flex items-center justify-center gap-1.5 animate-pulse">
                          <Clock className="w-3 h-3" />
                          <span>Send Order (Arriving in 5 min)</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* SCENE 7: PICKUP PASS WITH TOKEN */}
                {activeScene === 7 && (
                  <div className="space-y-3 animate-in fade-in duration-300 text-center">
                    <div className="bg-white rounded-3xl p-4 border-2 border-emerald-600 shadow-xl space-y-3">
                      <div className="flex items-center justify-between pb-2 border-b border-slate-100 text-[9px]">
                        <span className="font-extrabold text-emerald-800 uppercase">
                          MultiStore PICKUP PASS
                        </span>
                        <span className="px-2 py-0.5 bg-emerald-100 text-emerald-900 font-black rounded-full">
                          READY
                        </span>
                      </div>

                      <div className="p-3 bg-[#FAF9F5] rounded-2xl border border-slate-200 space-y-0.5">
                        <span className="text-[9px] font-bold text-slate-400 uppercase">
                          COUNTER PICKUP TOKEN
                        </span>
                        <div className="text-3xl font-black font-mono text-slate-900 tracking-wider">
                          LC-2048
                        </div>
                        <span className="text-[9px] text-slate-500 font-semibold block">
                          Shree Dairy Counter · Slot #3
                        </span>
                      </div>

                      <div className="p-2 bg-slate-50 rounded-xl inline-block border border-slate-200">
                        <QrCode className="w-20 h-20 mx-auto text-slate-900" />
                      </div>

                      <div className="text-[10px] font-bold text-slate-700 bg-emerald-50 p-2 rounded-xl border border-emerald-200">
                        Quote "LC-2048", take parcel & pay ₹96
                      </div>
                    </div>
                  </div>
                )}

                {/* SCENE 8: COMPLETED ORDER */}
                {activeScene === 8 && (
                  <div className="space-y-4 animate-in fade-in duration-300 flex flex-col justify-center h-full text-center">
                    <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-xl space-y-3">
                      <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-800 mx-auto flex items-center justify-center shadow-md">
                        <CheckCircle2 className="w-7 h-7 text-emerald-700" />
                      </div>

                      <div className="space-y-1">
                        <h4 className="font-black text-sm text-slate-900 font-['Outfit']">
                          Order Collected in 15 Seconds!
                        </h4>
                        <p className="text-[10px] text-slate-500 max-w-xs mx-auto">
                          Parcel was ready before arrival. Zero waiting in line.
                        </p>
                      </div>

                      <div className="p-3 bg-gradient-to-br from-emerald-800 to-teal-900 text-white rounded-2xl text-xs font-black shadow-md space-y-0.5">
                        <span className="text-[9px] font-mono text-amber-300 block">
                          MultiStore PROMISE
                        </span>
                        <span>Order before you arrive. Pick up without waiting.</span>
                      </div>
                    </div>
                  </div>
                )}

              </div>

              {/* Bottom App Bar */}
              <div className="pt-2 border-t border-slate-200 flex items-center justify-around text-[9px] font-bold text-slate-400">
                <span className={activeScene === 0 ? 'text-emerald-700' : ''}>🏪 Shops</span>
                <span className={activeScene >= 1 && activeScene <= 3 ? 'text-purple-600 font-extrabold' : ''}>
                  💜 My Shops
                </span>
                <span className={activeScene === 7 ? 'text-emerald-700' : ''}>⚡ Pickups</span>
              </div>

            </div>

          </div>
        ) : (
          /* ======================================================== */
          /* DEVICE FRAME: MERCHANT DASHBOARD TABLET (Scenes 4, 5, 6) */
          /* ======================================================== */
          <div className="relative w-full max-w-[420px] aspect-[16/11] bg-slate-950 rounded-[36px] p-3.5 shadow-2xl shadow-emerald-950/30 border-4 border-slate-800 ring-1 ring-white/10 overflow-hidden flex flex-col justify-between transition-all duration-500 animate-in zoom-in-95">
            
            {/* Tablet Camera & Mic */}
            <div className="absolute top-2 left-1/2 -translate-x-1/2 flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-slate-800"></div>
              <div className="w-2 h-2 rounded-full bg-slate-900 border border-slate-700"></div>
            </div>

            {/* Tablet Screen Canvas */}
            <div className="relative w-full h-full bg-[#1E293B] rounded-[24px] overflow-hidden flex flex-col p-3.5 text-white text-xs">
              
              {/* Merchant OS Header Bar */}
              <div className="flex items-center justify-between pb-2 border-b border-slate-700 text-[10px]">
                <div className="flex items-center gap-1.5 font-bold">
                  <div className="w-5 h-5 rounded-lg bg-emerald-600 flex items-center justify-center text-xs">
                    🥛
                  </div>
                  <span className="font-['Outfit'] font-black text-white">Shree Dairy Counter OS</span>
                </div>

                <div className="flex items-center gap-2 font-mono text-[9px]">
                  <span className="flex items-center gap-1 text-emerald-400 font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                    ONLINE
                  </span>
                  <span className="bg-slate-800 px-2 py-0.5 rounded text-slate-300">
                    Counter Tablet
                  </span>
                </div>
              </div>

              {/* Merchant Scene Content Window */}
              <div className="flex-1 flex flex-col justify-center py-2">
                
                {/* SCENE 4: MERCHANT RECEIVES ORDER */}
                {activeScene === 4 && (
                  <div className="bg-slate-900/95 rounded-2xl p-4 border-2 border-amber-500 shadow-xl space-y-2.5 animate-in slide-in-from-top-2">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping"></span>
                        <div>
                          <span className="font-mono font-black text-amber-400 text-xs">
                            NEW PRE-ORDER #1048
                          </span>
                          <h5 className="font-extrabold text-white text-[11px]">Rahul Sharma</h5>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 bg-rose-950 text-rose-300 border border-rose-800 text-[9px] font-black rounded-lg animate-pulse">
                        ⚡ Arriving in ~5 min
                      </span>
                    </div>

                    <div className="p-2 bg-slate-800/90 rounded-xl text-[10px] font-mono text-slate-300 space-y-1">
                      <div className="flex justify-between">
                        <span>1× Full Cream Milk (1L Pouch)</span>
                        <span className="font-bold text-white">₹56</span>
                      </div>
                      <div className="flex justify-between">
                        <span>1× Fresh Set Dahi (500g)</span>
                        <span className="font-bold text-white">₹40</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[10px] pt-1 text-slate-400">
                      <span>Total Collect: <strong className="text-white">₹96</strong></span>
                      <span className="font-mono text-amber-300 font-bold">Alert Chime 🔔</span>
                    </div>
                  </div>
                )}

                {/* SCENE 5: SHOPKEEPER PACKING */}
                {activeScene === 5 && (
                  <div className="bg-slate-900 rounded-2xl p-4 border-2 border-emerald-500 shadow-xl space-y-2.5 animate-in fade-in">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-[9px] font-mono text-emerald-400 uppercase font-bold">
                          ORDER #1048 IN PROGRESS
                        </span>
                        <h5 className="font-black text-white text-xs font-['Outfit']">
                          Packing Parcel at Counter
                        </h5>
                      </div>
                      <span className="px-2 py-0.5 bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[9px] font-bold rounded-lg">
                        ⏳ 2.4 min Avg
                      </span>
                    </div>

                    {/* Checklist items */}
                    <div className="p-2.5 bg-slate-800 rounded-xl space-y-1.5 text-[10px]">
                      <div className="flex items-center justify-between font-mono text-slate-200">
                        <span className="flex items-center gap-1.5">
                          <span className={merchantAccepted ? 'text-emerald-400 font-bold' : 'text-slate-500'}>
                            {merchantAccepted ? '✓' : '○'}
                          </span>
                          <span>Full Cream Milk 1L</span>
                        </span>
                        <span className="text-[9px] text-emerald-400 font-bold">
                          {merchantAccepted ? 'Bagged' : 'Pending'}
                        </span>
                      </div>

                      <div className="flex items-center justify-between font-mono text-slate-200">
                        <span className="flex items-center gap-1.5">
                          <span className={merchantPacked ? 'text-emerald-400 font-bold' : 'text-slate-500'}>
                            {merchantPacked ? '✓' : '○'}
                          </span>
                          <span>Set Dahi 500g</span>
                        </span>
                        <span className="text-[9px] text-emerald-400 font-bold">
                          {merchantPacked ? 'Bagged' : 'Pending'}
                        </span>
                      </div>
                    </div>

                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 transition-all duration-700"
                        style={{ width: merchantPacked ? '100%' : merchantAccepted ? '60%' : '20%' }}
                      ></div>
                    </div>
                  </div>
                )}

                {/* SCENE 6: MARKED READY AT COUNTER */}
                {activeScene === 6 && (
                  <div className="bg-slate-900 rounded-2xl p-4 border-2 border-emerald-400 shadow-2xl space-y-2.5 animate-in fade-in text-center">
                    <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center font-bold">
                      <PackageCheck className="w-5 h-5 text-emerald-400" />
                    </div>

                    <div className="space-y-0.5">
                      <span className="text-[9px] font-mono text-emerald-400 font-bold uppercase">
                        STORE STATUS: READY
                      </span>
                      <h5 className="font-black text-white text-xs font-['Outfit']">
                        Parcel Placed on Pickup Shelf #3
                      </h5>
                    </div>

                    <div className="p-2 bg-slate-800 rounded-xl text-[10px] font-mono text-slate-300 flex items-center justify-between">
                      <span>Token: <strong className="text-amber-400">LC-2048</strong></span>
                      <span className="text-emerald-400 font-bold">✓ Customer Notified</span>
                    </div>

                    <span className="text-[9px] text-slate-400 block">
                      Syncing status back to customer phone...
                    </span>
                  </div>
                )}

              </div>

              {/* Tablet Bottom Bar */}
              <div className="pt-2 border-t border-slate-700 flex items-center justify-between text-[9px] text-slate-400 font-mono">
                <span>MultiStore Merchant OS v2.4</span>
                <span className="text-emerald-400">0% Commission · Instant Direct Settlement</span>
              </div>

            </div>

          </div>
        )}

      </div>

      {/* Chapter Scrubber & Playback Controls Below Device */}
      <div className="w-full max-w-md mt-4 space-y-3 px-2">
        
        {/* 9 Step Chapter Indicators */}
        <div className="grid grid-cols-9 gap-1">
          {scenesMeta.map((scene) => {
            const isCurrent = activeScene === scene.id;
            const isPassed = activeScene > scene.id;
            return (
              <button
                key={scene.id}
                onClick={() => selectScene(scene.id)}
                className="group text-left focus:outline-none cursor-pointer"
                title={`${scene.title}: ${scene.subtitle}`}
              >
                <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden mb-1">
                  <div
                    className={`h-full transition-all duration-100 ${
                      isCurrent
                        ? 'bg-emerald-700'
                        : isPassed
                        ? 'bg-emerald-600'
                        : 'bg-transparent'
                    }`}
                    style={{ width: isCurrent ? `${progress}%` : isPassed ? '100%' : '0%' }}
                  ></div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Playback Control Bar */}
        <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 cursor-pointer shadow-2xs"
              title={isPlaying ? 'Pause Demo' : 'Play Demo'}
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={() => {
                setActiveScene(0);
                setProgress(0);
                setIsPlaying(true);
              }}
              className="p-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 cursor-pointer shadow-2xs"
              title="Restart Demo"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
            <span className="text-[11px] font-extrabold text-slate-900">
              {scenesMeta[activeScene].title}:
            </span>
            <span className="text-[11px] font-medium text-slate-600 hidden sm:inline">
              {scenesMeta[activeScene].subtitle}
            </span>
          </div>

          <span className="text-[10px] font-mono font-bold text-slate-400">
            {activeScene + 1} of {totalScenes}
          </span>
        </div>

      </div>

    </div>
  );
};
