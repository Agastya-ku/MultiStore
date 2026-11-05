import React from 'react';
import { HeroProductDemo } from './HeroProductDemo';
import { Button } from '../ui/Button';
import {
  Store,
  ArrowRight,
  ShieldCheck,
  Zap,
  MapPin,
  Heart,
  Clock
} from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-12 pb-20 sm:pt-16 sm:pb-28 overflow-hidden bg-gradient-to-b from-[#FAF9F5] via-[#FAF9F5] to-[#F4F3ED] border-b border-slate-200">
      
      {/* Background Decorative Ambient Radial Gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-tr from-emerald-500/10 via-teal-500/5 to-amber-500/10 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="absolute top-12 left-10 w-72 h-72 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Value Pill */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-xs hover:border-emerald-300 transition-all cursor-pointer">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-xs font-bold text-slate-800">
              Piloting Live in Sector 7, Jodhpur
            </span>
            <span className="text-[11px] font-extrabold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200/60">
              0% Delivery Fee
            </span>
          </div>
        </div>

        {/* 2-Column Hero Grid: Left Copy & Right Phone Demo Centerpiece */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Core Positioning & Promise */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            <div className="space-y-3">
              <span className="text-xs sm:text-sm font-black uppercase tracking-widest text-emerald-800 font-mono block">
                HYPERLOCAL PRE-ORDER PLATFORM
              </span>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.08] font-['Outfit']">
                Your local shops, <br />
                <span className="bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-700 bg-clip-text text-transparent">
                  always with you.
                </span>
              </h1>
            </div>

            <p className="text-base sm:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
              <strong className="text-slate-900 font-semibold">Discover nearby shops.</strong> Save your favorites. Order before you arrive. Pick up without waiting.
            </p>

            {/* 4 Core Value Bullets */}
            <div className="grid grid-cols-2 gap-3 max-w-lg mx-auto lg:mx-0 pt-2 text-left">
              <div className="flex items-center gap-2 p-2.5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs">
                <div className="w-7 h-7 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center font-bold text-xs shrink-0">
                  <MapPin className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs font-bold text-slate-800">
                  Discover within 800m
                </span>
              </div>

              <div className="flex items-center gap-2 p-2.5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs">
                <div className="w-7 h-7 rounded-xl bg-purple-50 text-purple-800 flex items-center justify-center font-bold text-xs shrink-0">
                  <Heart className="w-3.5 h-3.5 fill-purple-600 text-purple-600" />
                </div>
                <span className="text-xs font-bold text-slate-800">
                  Personal My Shops
                </span>
              </div>

              <div className="flex items-center gap-2 p-2.5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs">
                <div className="w-7 h-7 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center font-bold text-xs shrink-0">
                  <Clock className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs font-bold text-slate-800">
                  Order on your commute
                </span>
              </div>

              <div className="flex items-center gap-2 p-2.5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs">
                <div className="w-7 h-7 rounded-xl bg-blue-50 text-blue-800 flex items-center justify-center font-bold text-xs shrink-0">
                  <Zap className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs font-bold text-slate-800">
                  Zero counter waiting
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-3 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
              <Button
                to="/shops"
                variant="primary"
                size="lg"
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                Explore Nearby Stores
              </Button>

              <Button
                to="/merchant/onboarding"
                variant="secondary"
                size="lg"
                leftIcon={<Store className="w-4 h-4 text-emerald-700" />}
              >
                Register Your Shop
              </Button>
            </div>

            {/* Trust Footer line */}
            <div className="pt-2 flex items-center justify-center lg:justify-start gap-6 text-xs text-slate-500 font-medium">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>100% direct to store</span>
              </span>
              <span>·</span>
              <span>Zero markups on shelf prices</span>
            </div>

          </div>

          {/* Right Column: The 4-Scene Cinematic Phone UI Centerpiece */}
          <div className="lg:col-span-5 flex justify-center">
            <HeroProductDemo />
          </div>

        </div>

      </div>
    </section>
  );
};
