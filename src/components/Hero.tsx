import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Store, CheckCircle2, ChevronDown } from 'lucide-react';
import heroBgImage from '../assets/hero_indian_store_cinematic.jpg';

export const Hero: React.FC = () => {
  const scrollToDemo = () => {
    const demoSection = document.getElementById('product-demo');
    if (demoSection) {
      demoSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[calc(100vh-5rem)] flex flex-col justify-between pt-12 pb-8 sm:pt-16 sm:pb-12 md:pt-20 md:pb-14 overflow-hidden bg-slate-950">
      
      {/* ========================================================================= */}
      {/* 📸 FULL-WIDTH BRIGHT AUTHENTIC INDIAN STORE BACKGROUND (NO PURPLE SHADE)   */}
      {/* ========================================================================= */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        
        {/* Layer 1: Bright, High-Resolution Indian Neighborhood Store Photograph */}
        <img 
          src={heroBgImage} 
          alt="Authentic Indian local neighborhood shops"
          className="absolute inset-0 w-full h-full object-cover object-center scale-100"
          loading="eager"
        />

        {/* Layer 2: Light Neutral Exposure Overlay (Keeps image bright and natural, NO purple) */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/65"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-transparent to-black/35"></div>
      </div>

      {/* Top Spacer */}
      <div></div>

      {/* ========================================================================= */}
      {/* CENTERED HERO STORYTELLING & CTAS                                         */}
      {/* ========================================================================= */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 sm:space-y-7 relative z-10">
        
        {/* Top Pill Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/40 border border-white/20 text-white text-xs sm:text-sm font-bold tracking-wide shadow-xl backdrop-blur-md">
          <span>Discover Local</span>
          <span className="text-purple-300">·</span>
          <span>Save More</span>
          <span className="text-purple-300">·</span>
          <span className="font-extrabold text-white">Order Before You Arrive</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.08] font-['Outfit'] drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
          Your local shops, <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-pink-100 to-amber-200">
            always with you.
          </span>
        </h1>

        {/* Supporting Text */}
        <p className="text-base sm:text-lg md:text-xl text-white/95 leading-relaxed max-w-2xl mx-auto font-medium drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
          Discover nearby shops, save the ones you trust, and order before you arrive.
          Your local shop prepares your order while you're on the way.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
          <Link
            to="/shops"
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-4 text-xs sm:text-sm font-extrabold text-purple-950 bg-white hover:bg-purple-50 active:bg-purple-100 rounded-2xl shadow-2xl shadow-black/50 transition-all hover:scale-[1.02] cursor-pointer"
          >
            <span>Explore Local Shops</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            to="/merchant/onboarding"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-4 text-xs sm:text-sm font-bold text-white bg-purple-700/80 hover:bg-purple-700 active:bg-purple-800 border border-purple-400/40 rounded-2xl shadow-xl backdrop-blur-md transition-all hover:text-white cursor-pointer"
          >
            <Store className="w-4 h-4 text-purple-200" />
            <span>Bring My Shop Online</span>
          </Link>
        </div>

        {/* Trust Guarantees */}
        <div className="pt-2 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs sm:text-sm font-semibold text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>No delivery markup</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>No long queues</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Just order, arrive & pick up</span>
          </div>
        </div>

      </div>

      {/* ========================================================================= */}
      {/* SCROLL DOWN INDICATOR (Bottom Center)                                     */}
      {/* ========================================================================= */}
      <div className="flex flex-col items-center justify-center pt-8 sm:pt-10 relative z-10">
        <button
          onClick={scrollToDemo}
          className="group flex flex-col items-center gap-2 text-white/90 hover:text-white transition-all cursor-pointer focus:outline-none"
          aria-label="Scroll to see how it works"
        >
          {/* Animated Mouse Icon */}
          <div className="w-6 h-10 rounded-full border-2 border-white/60 group-hover:border-white flex items-start justify-center p-1 transition-colors backdrop-blur-xs">
            <div className="w-1.5 h-2.5 bg-white rounded-full animate-bounce mt-1"></div>
          </div>
          
          <span className="text-xs font-semibold tracking-wide text-white/90 group-hover:text-white drop-shadow-md">
            Scroll down to see how it works
          </span>
          
          <ChevronDown className="w-4 h-4 animate-bounce text-white -mt-1" />
        </button>
      </div>

    </section>
  );
};
