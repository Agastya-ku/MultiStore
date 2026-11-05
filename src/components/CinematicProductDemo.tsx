import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Store,
  QrCode,
  Heart,
  Repeat,
  ShoppingBag,
  Clock,
  CheckCircle2,
  Package,
  Sparkles,
  MapPin
} from 'lucide-react';

interface SceneData {
  id: number;
  chapter: '01 Discover' | '02 Save' | '03 Order' | '04 Pickup';
  chapterIndex: number;
  title: string;
  subtitle: string;
  durationMs: number;
}

const SCENES: SceneData[] = [
  {
    id: 1,
    chapter: '01 Discover',
    chapterIndex: 0,
    title: 'User opens MultiStore',
    subtitle: 'Verified local shops appear in walking distance',
    durationMs: 2600
  },
  {
    id: 2,
    chapter: '01 Discover',
    chapterIndex: 0,
    title: 'Scans physical shop QR',
    subtitle: 'Point camera at the acrylic counter standee',
    durationMs: 2400
  },
  {
    id: 3,
    chapter: '02 Save',
    chapterIndex: 1,
    title: 'Shree Dairy added to My Shops',
    subtitle: 'Instant link created between customer & trusted store',
    durationMs: 2400
  },
  {
    id: 4,
    chapter: '02 Save',
    chapterIndex: 1,
    title: 'Opens My Shops collection',
    subtitle: 'Sees usual habits: Milk + Curd + Bread (₹138)',
    durationMs: 2600
  },
  {
    id: 5,
    chapter: '03 Order',
    chapterIndex: 2,
    title: 'Taps "Order Again"',
    subtitle: '1-Tap habitual basket pre-loaded in under 2 seconds',
    durationMs: 2200
  },
  {
    id: 6,
    chapter: '03 Order',
    chapterIndex: 2,
    title: '"I\'m on my way — arriving in 5 min"',
    subtitle: 'Order dispatched with live travel ETA to shopkeeper',
    durationMs: 2500
  },
  {
    id: 7,
    chapter: '04 Pickup',
    chapterIndex: 3,
    title: 'Merchant terminal receives order',
    subtitle: 'Shree Dairy counter gets instant order alert #1048',
    durationMs: 2400
  },
  {
    id: 8,
    chapter: '04 Pickup',
    chapterIndex: 3,
    title: 'Merchant taps "Accept & Pack"',
    subtitle: 'Shopkeeper prepares sealed parcel while customer travels',
    durationMs: 2400
  },
  {
    id: 9,
    chapter: '04 Pickup',
    chapterIndex: 3,
    title: 'Status: Received → Packing → Ready',
    subtitle: 'Live preparation progress synced in real time',
    durationMs: 2500
  },
  {
    id: 10,
    chapter: '04 Pickup',
    chapterIndex: 3,
    title: '"Ready for pickup" — Code: LC-2048',
    subtitle: 'Customer phone displays verified token before arriving',
    durationMs: 2600
  },
  {
    id: 11,
    chapter: '04 Pickup',
    chapterIndex: 3,
    title: 'Walk in. Pick up parcel. Walk out.',
    subtitle: 'Customer gives code LC-2048, takes bag & leaves with 0 wait',
    durationMs: 3200
  }
];

const TOTAL_DURATION_MS = SCENES.reduce((acc, s) => acc + s.durationMs, 0);

const CHAPTERS = [
  { name: '01 Discover', startIndex: 0 },
  { name: '02 Save', startIndex: 2 },
  { name: '03 Order', startIndex: 4 },
  { name: '04 Pickup', startIndex: 6 }
];

export const CinematicProductDemo: React.FC = () => {
  const [currentSceneIdx, setCurrentSceneIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [elapsedTimeMs, setElapsedTimeMs] = useState<number>(0);
  const timerRef = useRef<number | null>(null);

  // Check prefers-reduced-motion
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setIsPlaying(false);
    }
  }, []);

  // Main playback loop ticker
  useEffect(() => {
    if (!isPlaying) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    const interval = 100;
    timerRef.current = window.setInterval(() => {
      setElapsedTimeMs((prev) => {
        const next = prev + interval;
        if (next >= TOTAL_DURATION_MS) {
          setCurrentSceneIdx(0);
          return 0; // Loop seamlessly
        }

        let accumulated = 0;
        for (let i = 0; i < SCENES.length; i++) {
          accumulated += SCENES[i].durationMs;
          if (next < accumulated) {
            setCurrentSceneIdx(i);
            break;
          }
        }
        return next;
      });
    }, interval);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying]);

  const currentScene = SCENES[currentSceneIdx];

  const jumpToScene = (idx: number) => {
    let accumulated = 0;
    for (let i = 0; i < idx; i++) {
      accumulated += SCENES[i].durationMs;
    }
    setCurrentSceneIdx(idx);
    setElapsedTimeMs(accumulated);
  };

  const jumpToChapter = (chapterIdx: number) => {
    jumpToScene(CHAPTERS[chapterIdx].startIndex);
  };

  const handleRestart = () => {
    setCurrentSceneIdx(0);
    setElapsedTimeMs(0);
    setIsPlaying(true);
  };

  const progressPercent = (elapsedTimeMs / TOTAL_DURATION_MS) * 100;

  return (
    <div className="relative mx-auto flex justify-center items-center select-none">
      
      {/* Soft Purple Ambient Radial Glow behind the smartphone */}
      <div className="absolute -inset-10 bg-gradient-to-tr from-purple-500/20 via-violet-400/25 to-indigo-500/20 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse-glow"></div>

      {/* ========================================================================= */}
      {/* 📱 REALISTIC PREMIUM SMARTPHONE DEVICE FRAME                               */}
      {/* ========================================================================= */}
      <div className="relative w-[340px] sm:w-[380px] md:w-[410px] bg-[#1E1B4B] rounded-[52px] p-[10px] sm:p-[12px] shadow-[0_25px_70px_-15px_rgba(46,16,101,0.45),0_10px_30px_-5px_rgba(46,16,101,0.2)] border-2 border-purple-400/30 ring-1 ring-white/15">
        
        {/* Subtle Metallic Edge Highlight */}
        <div className="absolute inset-0 rounded-[52px] border border-white/20 pointer-events-none"></div>

        {/* Dynamic Island / Speaker Pill */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-28 h-4 bg-black rounded-full z-40 flex items-center justify-between px-2.5 shadow-inner pointer-events-none">
          <span className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-slate-800"></span>
          <span className="w-2 h-2 rounded-full bg-purple-950/80"></span>
        </div>

        {/* ========================================================================= */}
        {/* 📺 SMARTPHONE RETINA DISPLAY SCREEN                                       */}
        {/* ========================================================================= */}
        <div className="relative bg-[#0F0C20] text-white rounded-[42px] overflow-hidden flex flex-col justify-between min-h-[640px] sm:min-h-[690px] border border-slate-900 shadow-inner">
          
          {/* Top Status Bar & Scrubber */}
          <div className="pt-6 px-4 pb-2 bg-gradient-to-b from-[#181135] to-[#0F0C20] border-b border-purple-950/60 space-y-2.5">
            
            {/* Top Status Title & Playback Controls */}
            <div className="flex items-center justify-between text-xs pt-1">
              <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-200 border border-purple-400/30 text-[10px] font-extrabold tracking-wide">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-ping"></span>
                <span>Scene {currentScene.id}/11</span>
              </div>

              {/* Play / Pause / Replay Buttons */}
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="flex items-center gap-1 px-2.5 py-1 bg-purple-950/80 hover:bg-purple-900 text-purple-200 rounded-lg text-[10px] font-bold border border-purple-800/60 transition-colors cursor-pointer"
                  aria-label={isPlaying ? 'Pause demo' : 'Play demo'}
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-3 h-3 text-amber-400" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3 h-3 text-purple-300 fill-purple-300" />
                      <span>Play</span>
                    </>
                  )}
                </button>

                <button
                  onClick={handleRestart}
                  className="p-1 bg-purple-950/80 hover:bg-purple-900 text-purple-300 rounded-lg border border-purple-800/60 transition-colors cursor-pointer"
                  title="Replay from Scene 1"
                  aria-label="Restart demo"
                >
                  <RotateCcw className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* 4-Chapter Progress Pills */}
            <div className="grid grid-cols-4 gap-1">
              {CHAPTERS.map((ch, idx) => {
                const isCurrentChapter = currentScene.chapterIndex === idx;
                return (
                  <button
                    key={ch.name}
                    onClick={() => jumpToChapter(idx)}
                    className={`py-1 px-1 rounded-lg text-center transition-all cursor-pointer ${
                      isCurrentChapter
                        ? 'bg-purple-600 text-white font-extrabold shadow-sm'
                        : currentScene.chapterIndex > idx
                        ? 'bg-purple-950/80 text-purple-300 font-semibold'
                        : 'bg-slate-900/80 text-slate-500'
                    }`}
                  >
                    <span className="text-[9px] font-mono tracking-wider block truncate">
                      {ch.name.split(' ')[1]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Continuous timeline scrubber */}
            <div className="w-full bg-slate-900 h-1 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-purple-500 via-violet-400 to-pink-400 transition-all duration-100 rounded-full"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>

            {/* Active Scene Title / Subtitle Banner */}
            <div className="bg-[#181232] rounded-xl p-2 border border-purple-900/60 flex items-center justify-between gap-2 shadow-2xs">
              <div className="min-w-0">
                <h4 className="text-[11px] font-black text-white truncate font-['Outfit']">
                  {currentScene.title}
                </h4>
                <p className="text-[9px] text-purple-200/70 truncate">
                  {currentScene.subtitle}
                </p>
              </div>
              <span className="text-[8px] font-mono font-bold text-purple-300 bg-purple-950 px-1.5 py-0.5 rounded border border-purple-800/80 shrink-0">
                LIVE
              </span>
            </div>

          </div>

          {/* ========================================================================= */}
          {/* 🎬 11-SCENE PRODUCT WALKTHROUGH VIEWPORT                                   */}
          {/* ========================================================================= */}
          <div className="flex-1 p-3.5 flex flex-col justify-center overflow-hidden">

            {/* SCENE 1: User Opens App & Nearby Shops Appear */}
            {currentScene.id === 1 && (
              <div className="animate-in fade-in zoom-in-95 duration-300 space-y-2.5">
                <div className="bg-[#FAF8FF] text-slate-900 rounded-3xl p-3.5 shadow-md border border-purple-100 space-y-2.5">
                  <div className="flex items-center justify-between text-xs pb-1.5 border-b border-purple-100">
                    <div className="flex items-center gap-1 text-slate-600 text-[10px]">
                      <MapPin className="w-3 h-3 text-purple-700" />
                      <span className="font-bold text-slate-900">Sector 7, Jodhpur</span>
                    </div>
                    <span className="text-[9px] font-mono text-purple-900 bg-purple-100 px-1.5 py-0.5 rounded-full font-bold">
                      GPS Active
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] text-slate-500">Good evening 👋</span>
                    <h3 className="text-xs sm:text-sm font-black font-['Outfit'] text-slate-900">
                      Find shops in your lane
                    </h3>
                  </div>

                  <div className="space-y-1.5">
                    <div className="p-2 bg-white rounded-xl border border-purple-200 shadow-2xs flex items-center justify-between ring-2 ring-purple-600/30">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">🥛</span>
                        <div>
                          <p className="text-[11px] font-extrabold text-slate-900">Shree Dairy</p>
                          <p className="text-[9px] text-slate-500">250m · Milk ₹56 · Open</p>
                        </div>
                      </div>
                      <span className="text-[9px] font-bold bg-purple-50 text-purple-900 px-1.5 py-0.5 rounded">
                        2 min walk
                      </span>
                    </div>

                    <div className="p-2 bg-white rounded-xl border border-slate-100 shadow-2xs flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">🛒</span>
                        <div>
                          <p className="text-[11px] font-extrabold text-slate-900">Mahesh Kirana</p>
                          <p className="text-[9px] text-slate-500">500m · Groceries · Open</p>
                        </div>
                      </div>
                      <span className="text-[9px] font-bold bg-purple-50 text-purple-900 px-1.5 py-0.5 rounded">
                        5 min walk
                      </span>
                    </div>

                    <div className="p-2 bg-white rounded-xl border border-slate-100 shadow-2xs flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">🥦</span>
                        <div>
                          <p className="text-[11px] font-extrabold text-slate-900">Fresh Basket</p>
                          <p className="text-[9px] text-slate-500">700m · Produce · Open</p>
                        </div>
                      </div>
                      <span className="text-[9px] font-bold bg-purple-50 text-purple-900 px-1.5 py-0.5 rounded">
                        7 min walk
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SCENE 2: Scanning Physical Shop QR Standee */}
            {currentScene.id === 2 && (
              <div className="animate-in fade-in duration-300 space-y-2.5 text-center">
                <div className="bg-[#181135] text-white rounded-3xl p-4 border border-purple-800/80 shadow-md space-y-3">
                  <div className="flex items-center justify-between text-[10px] text-purple-300/80 pb-1">
                    <span>Camera Viewfinder</span>
                    <span className="text-purple-400 font-mono animate-pulse">● SCANNING</span>
                  </div>

                  <div className="relative bg-[#0F0C20] p-4 rounded-2xl border-2 border-dashed border-purple-400 overflow-hidden flex flex-col items-center justify-center">
                    <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-gradient-to-r from-transparent via-purple-400 to-transparent shadow-[0_0_15px_#A855F7] animate-bounce"></div>

                    <div className="bg-white text-slate-900 p-3 rounded-xl shadow-xl space-y-1 max-w-[160px]">
                      <span className="text-[8px] font-bold text-purple-900 uppercase block">
                        COUNTER QR STANDEE
                      </span>
                      <h4 className="text-[11px] font-black font-['Outfit']">SHREE DAIRY</h4>
                      <QrCode className="w-16 h-16 mx-auto text-slate-900" />
                      <span className="text-[7px] text-slate-500 font-mono block">Scan to Save Store</span>
                    </div>
                  </div>

                  <p className="text-[10px] text-purple-200 font-bold flex items-center justify-center gap-1">
                    <Sparkles className="w-3 h-3 text-amber-400" />
                    <span>Physical QR detected! Binding store...</span>
                  </p>
                </div>
              </div>
            )}

            {/* SCENE 3: "Shree Dairy added to My Shops" */}
            {currentScene.id === 3 && (
              <div className="animate-in fade-in zoom-in-95 duration-300 space-y-2.5 text-center">
                <div className="bg-white text-slate-900 rounded-3xl p-4 shadow-md border border-purple-100 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-purple-100 text-purple-600 mx-auto flex items-center justify-center shadow-md animate-bounce">
                    <Heart className="w-6 h-6 fill-purple-600 text-purple-600" />
                  </div>

                  <div className="space-y-0.5">
                    <span className="text-[9px] font-extrabold uppercase tracking-widest text-purple-900 bg-purple-50 px-2 py-0.5 rounded-full border border-purple-200">
                      ✓ Connection Verified
                    </span>
                    <h3 className="text-xs sm:text-sm font-black text-slate-900 font-['Outfit'] mt-1">
                      Shree Dairy added to My Shops!
                    </h3>
                    <p className="text-[10px] text-slate-500">
                      Saved to your personal neighborhood list.
                    </p>
                  </div>

                  <div className="p-2 bg-[#FAF8FF] rounded-xl border border-purple-100 text-xs font-semibold flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span>🥛</span>
                      <span className="font-extrabold text-[11px]">Shree Dairy</span>
                    </div>
                    <span className="text-[9px] text-emerald-800 font-bold bg-emerald-50 px-1.5 py-0.5 rounded">
                      Open · 250m
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* SCENE 4: User Opens My Shops & Sees Usual Order */}
            {currentScene.id === 4 && (
              <div className="animate-in fade-in duration-300 space-y-2.5">
                <div className="bg-[#FAF8FF] text-slate-900 rounded-3xl p-3.5 shadow-md border border-purple-100 space-y-2.5">
                  <div className="flex items-center justify-between pb-1.5 border-b border-purple-100">
                    <div className="flex items-center gap-1 text-[11px] font-black uppercase text-slate-900">
                      <Heart className="w-3 h-3 fill-purple-600 text-purple-600" />
                      <span>My Shops Collection</span>
                    </div>
                    <span className="text-[8px] bg-purple-100 text-purple-900 px-1.5 py-0.5 rounded-full font-bold">
                      Favorites
                    </span>
                  </div>

                  <div className="p-2.5 bg-white rounded-xl border-2 border-purple-500 shadow-xs space-y-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-[11px] font-extrabold text-slate-900">🥛 Shree Dairy</h4>
                        <p className="text-[9px] text-slate-500">Sector 7 Market · 250m</p>
                      </div>
                      <span className="text-[8px] font-bold text-emerald-800 bg-emerald-50 px-1.5 py-0.5 rounded">
                        Open Now
                      </span>
                    </div>

                    <div className="p-2 bg-purple-50/50 rounded-lg border border-purple-100 text-[10px] space-y-0.5">
                      <span className="text-[8px] font-bold text-purple-700 uppercase block">HABIT BASKET</span>
                      <div className="flex justify-between text-slate-700">
                        <span>• Full Cream Milk 1L</span>
                        <span className="font-bold">₹56</span>
                      </div>
                      <div className="flex justify-between text-slate-700">
                        <span>• Set Dahi 500g</span>
                        <span className="font-bold">₹40</span>
                      </div>
                      <div className="flex justify-between text-slate-700">
                        <span>• Bread 400g</span>
                        <span className="font-bold">₹42</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-0.5">
                      <span className="text-[11px] font-black text-slate-900">Total: ₹138</span>
                      <span className="text-[9px] text-purple-700 font-bold">Ready to tap</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SCENE 5: User Taps "Order Again" */}
            {currentScene.id === 5 && (
              <div className="animate-in fade-in duration-300 space-y-2.5">
                <div className="bg-[#FAF8FF] text-slate-900 rounded-3xl p-3.5 shadow-md border border-purple-100 space-y-3">
                  <div className="p-3 bg-white rounded-xl border-2 border-purple-600 shadow-md space-y-2.5">
                    <div className="flex justify-between items-center text-[11px]">
                      <span className="font-extrabold text-slate-900">Shree Dairy</span>
                      <span className="font-black text-purple-800">₹138</span>
                    </div>

                    <div className="relative">
                      <div className="w-full py-2 bg-purple-700 text-white font-extrabold text-[11px] rounded-xl shadow-md flex items-center justify-center gap-1.5 ring-4 ring-purple-400/40 scale-105 transition-transform">
                        <Repeat className="w-3 h-3 animate-spin" />
                        <span>Tapping "Order Again" (₹138)</span>
                      </div>

                      <div className="absolute right-4 -bottom-2 w-6 h-6 rounded-full bg-white shadow-xl border-2 border-purple-600 flex items-center justify-center animate-ping pointer-events-none">
                        <span className="w-2 h-2 bg-purple-600 rounded-full"></span>
                      </div>
                    </div>
                  </div>

                  <div className="p-2 bg-purple-50 rounded-xl border border-purple-200 text-[10px] text-purple-950 text-center font-bold">
                    ✓ Usual basket loaded! Set arrival ETA next.
                  </div>
                </div>
              </div>
            )}

            {/* SCENE 6: "I'm on my way — arriving in 5 min" */}
            {currentScene.id === 6 && (
              <div className="animate-in fade-in duration-300 space-y-2.5">
                <div className="bg-[#FAF8FF] text-slate-900 rounded-3xl p-3.5 shadow-md border border-purple-100 space-y-3">
                  <div className="text-center space-y-0.5">
                    <span className="text-[9px] font-extrabold text-purple-900 bg-purple-100 px-2 py-0.5 rounded-full uppercase">
                      ON MY WAY COMMUTE
                    </span>
                    <h4 className="text-xs font-black font-['Outfit']">When are you arriving?</h4>
                  </div>

                  <div className="space-y-1.5">
                    <div className="w-full py-2 px-3 bg-purple-900 text-white font-black text-[11px] rounded-xl shadow-md flex items-center justify-between border border-purple-700 ring-2 ring-purple-500/30">
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-amber-300" />
                        <span>Arriving in 5–10 min</span>
                      </div>
                      <span className="bg-amber-400 text-slate-950 text-[9px] font-black px-1.5 py-0.5 rounded">
                        SELECTED
                      </span>
                    </div>

                    <button className="w-full py-2 bg-gradient-to-r from-purple-700 to-indigo-700 text-white font-black text-[11px] rounded-xl shadow-md flex items-center justify-center gap-1.5">
                      <ShoppingBag className="w-3 h-3" />
                      <span>Dispatched! Store Alerted</span>
                    </button>
                  </div>

                  <p className="text-[9px] text-slate-500 text-center font-medium">
                    Shopkeeper packing your milk & bread ahead.
                  </p>
                </div>
              </div>
            )}

            {/* SCENE 7: Merchant Dashboard Receives Order */}
            {currentScene.id === 7 && (
              <div className="animate-in fade-in duration-300 space-y-2.5">
                <div className="bg-[#181135] text-white rounded-3xl p-3.5 border border-purple-700 shadow-md space-y-2.5">
                  <div className="flex items-center justify-between pb-1.5 border-b border-purple-900">
                    <div className="flex items-center gap-1.5">
                      <Store className="w-3.5 h-3.5 text-purple-400" />
                      <span className="text-[11px] font-extrabold font-['Outfit']">Shree Dairy Counter</span>
                    </div>
                    <span className="px-1.5 py-0.5 bg-rose-500/25 text-rose-300 border border-rose-500/40 text-[9px] font-bold rounded animate-pulse">
                      🔔 INCOMING ORDER
                    </span>
                  </div>

                  <div className="p-2.5 bg-[#0F0C20] rounded-xl border border-purple-800/80 space-y-1.5">
                    <div className="flex justify-between text-[11px]">
                      <span className="font-mono font-black text-amber-400">#1048</span>
                      <span className="font-bold text-white">Rahul S.</span>
                      <span className="text-[9px] font-bold text-rose-300 bg-rose-950 px-1.5 py-0.5 rounded">
                        ETA: ~5 min
                      </span>
                    </div>

                    <p className="text-[10px] font-mono text-purple-200 bg-purple-950/60 p-1.5 rounded">
                      1× Milk 1L, 1× Dahi 500g, 1× Bread (₹138)
                    </p>

                    <div className="text-right">
                      <span className="text-[11px] font-mono text-emerald-400 font-bold">Total: ₹138</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SCENE 8: Merchant Taps "Accept & Pack" */}
            {currentScene.id === 8 && (
              <div className="animate-in fade-in duration-300 space-y-2.5">
                <div className="bg-[#181135] text-white rounded-3xl p-3.5 border border-purple-800 shadow-md space-y-2.5">
                  <div className="p-2.5 bg-[#0F0C20] rounded-xl border border-purple-900 space-y-2">
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="font-mono font-black text-amber-400">#1048 · Rahul S.</span>
                      <span className="text-purple-300">ETA 5 min</span>
                    </div>

                    <div className="relative">
                      <div className="w-full py-2 bg-amber-400 text-slate-950 font-black text-[11px] rounded-xl shadow-md flex items-center justify-center gap-1.5 ring-4 ring-amber-300/40 scale-105">
                        <Package className="w-3.5 h-3.5" />
                        <span>Merchant: "Accept & Pack"</span>
                      </div>

                      <div className="absolute right-4 -bottom-1.5 w-6 h-6 rounded-full bg-white shadow-xl border-2 border-amber-500 flex items-center justify-center animate-ping pointer-events-none">
                        <span className="w-2 h-2 bg-amber-500 rounded-full"></span>
                      </div>
                    </div>
                  </div>

                  <p className="text-[10px] text-emerald-400 text-center font-semibold">
                    ✓ Order accepted! Sealing fresh items in parcel.
                  </p>
                </div>
              </div>
            )}

            {/* SCENE 9: Status Progression */}
            {currentScene.id === 9 && (
              <div className="animate-in fade-in duration-300 space-y-2.5">
                <div className="bg-[#181135] text-white rounded-3xl p-4 border border-purple-800 shadow-md space-y-3">
                  <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-purple-300 text-center">
                    Live Status Progression
                  </h4>

                  <div className="flex items-center justify-between text-xs px-1">
                    <div className="flex flex-col items-center gap-0.5 text-purple-300">
                      <div className="w-6 h-6 rounded-full bg-purple-900 border border-purple-500 flex items-center justify-center text-[10px] font-bold">✓</div>
                      <span className="text-[8px]">Received</span>
                    </div>
                    <div className="flex-1 h-0.5 bg-purple-600 mx-1"></div>
                    <div className="flex flex-col items-center gap-0.5 text-purple-300">
                      <div className="w-6 h-6 rounded-full bg-purple-900 border border-purple-500 flex items-center justify-center text-[10px] font-bold">✓</div>
                      <span className="text-[8px]">Packing</span>
                    </div>
                    <div className="flex-1 h-0.5 bg-purple-600 mx-1"></div>
                    <div className="flex flex-col items-center gap-0.5 text-emerald-400">
                      <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px] font-black animate-pulse">✓</div>
                      <span className="text-[8px] font-bold text-white">Ready</span>
                    </div>
                  </div>

                  <div className="p-2 bg-purple-950/80 rounded-xl border border-purple-700/60 text-center text-[10px] text-purple-200 font-bold">
                    ⚡ Shopkeeper packed parcel in 2.1 minutes.
                  </div>
                </div>
              </div>
            )}

            {/* SCENE 10: Customer Screen "Ready for Pickup" */}
            {currentScene.id === 10 && (
              <div className="animate-in fade-in zoom-in-95 duration-300 space-y-2.5 text-center">
                <div className="bg-white text-slate-900 rounded-3xl p-4 shadow-md border border-purple-100 space-y-2.5">
                  <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-700 mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                  </div>

                  <div>
                    <span className="text-[9px] font-extrabold uppercase tracking-widest text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full">
                      READY FOR PICKUP
                    </span>
                    <h3 className="text-xs sm:text-sm font-black font-['Outfit'] text-slate-900 mt-1">
                      Your Shree Dairy Parcel is Ready
                    </h3>
                  </div>

                  <div className="p-3 bg-[#FAF8FF] rounded-2xl border-2 border-purple-600 space-y-0.5">
                    <span className="text-[8px] font-bold text-purple-700 uppercase tracking-wider block">
                      SHOW THIS CODE AT STORE COUNTER
                    </span>
                    <div className="text-2xl sm:text-3xl font-black font-mono text-slate-900 tracking-widest">
                      LC-2048
                    </div>
                    <span className="text-[10px] text-slate-600 font-bold block">
                      3 items packed · Pay ₹138
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* SCENE 11: Final Message & Parcel Collection */}
            {currentScene.id === 11 && (
              <div className="animate-in fade-in zoom-in-95 duration-300 text-center space-y-3">
                <div className="p-5 bg-gradient-to-br from-[#1E0A3C] via-[#2E1065] to-[#130924] rounded-3xl border border-purple-500/80 shadow-xl space-y-3">
                  <div className="w-12 h-12 rounded-full bg-purple-500/20 text-purple-200 mx-auto flex items-center justify-center border border-purple-400/40">
                    <Package className="w-6 h-6 text-purple-300" />
                  </div>

                  <div className="space-y-0.5">
                    <span className="text-[8px] font-mono font-bold text-amber-300 uppercase tracking-widest">
                      15-SECOND COUNTER PICKUP
                    </span>
                    <h3 className="text-base font-black font-['Outfit'] text-white">
                      Parcel Collected. Zero Wait.
                    </h3>
                    <p className="text-[10px] text-purple-200/80 max-w-xs mx-auto">
                      Customer gave code <strong className="text-white font-mono">LC-2048</strong>, collected sealed bag, and headed home.
                    </p>
                  </div>

                  <div className="pt-2 border-t border-purple-900">
                    <p className="text-xs font-extrabold text-amber-300 font-['Outfit']">
                      Order before you arrive. Pick up without the wait.
                    </p>
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* Bottom Scene Jumper Dots */}
          <div className="p-2.5 bg-[#181135] border-t border-purple-950/80 flex items-center justify-between">
            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar max-w-[280px]">
              {SCENES.map((s, idx) => (
                <button
                  key={s.id}
                  onClick={() => jumpToScene(idx)}
                  className={`px-1.5 py-0.5 rounded text-[8px] font-mono font-bold transition-all cursor-pointer ${
                    currentSceneIdx === idx
                      ? 'bg-purple-500 text-white font-black scale-110 shadow-xs'
                      : 'bg-slate-900 text-slate-400 hover:bg-purple-950 hover:text-purple-200'
                  }`}
                >
                  S{s.id}
                </button>
              ))}
            </div>

            <span className="text-[8px] font-mono text-purple-300/70">
              60fps
            </span>
          </div>

        </div>

      </div>

    </div>
  );
};
