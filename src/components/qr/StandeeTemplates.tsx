import React from 'react';
import { QRCodeGenerator } from './QRCodeGenerator';
import type { Shop } from '../../types';
import { BrandLogo } from '../ui/BrandLogo';
import { Zap } from 'lucide-react';

interface StandeeProps {
  shop: Shop;
  storeUrl: string;
}

// 1. A5 ACRYLIC DESK STANDEE (For Billing Counters)
export const A5AcrylicStandee: React.FC<StandeeProps> = ({ shop, storeUrl }) => {
  return (
    <div className="w-full max-w-sm mx-auto bg-slate-950 text-white rounded-[32px] p-6 sm:p-8 border-4 border-slate-800 shadow-2xl space-y-6 text-center relative overflow-hidden print:border-none print:shadow-none print:p-4 print:bg-white print:text-black">
      
      {/* Decorative Brand Top Banner */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800 print:border-slate-300">
        <BrandLogo variant="light" size="sm" showTagline={false} />
        <span className="px-2.5 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800 text-[10px] font-black uppercase font-mono print:text-emerald-800">
          COUNTER STANDEE
        </span>
      </div>

      {/* Store Header */}
      <div className="space-y-1">
        <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-amber-400 print:text-amber-800 block">
          ⚡ SKIP THE COUNTER WAIT
        </span>
        <div className="flex items-center justify-center gap-2">
          <span className="text-3xl">{shop.imageEmoji}</span>
          <h2 className="text-2xl font-black font-['Outfit'] text-white print:text-black">
            {shop.name}
          </h2>
        </div>
        <p className="text-xs text-slate-400 print:text-slate-600">
          {shop.category} Store · Sector 7, Jodhpur
        </p>
      </div>

      {/* High-Contrast Scannable QR Matrix */}
      <div className="p-4 bg-white rounded-3xl inline-block shadow-xl border-4 border-slate-200">
        <QRCodeGenerator
          value={storeUrl}
          size={180}
          centerEmoji={shop.imageEmoji}
          fgColor="#0F172A"
          bgColor="#FFFFFF"
        />
      </div>

      {/* 3 Core Value Propositions */}
      <div className="space-y-2 text-left bg-slate-900/90 rounded-2xl p-4 border border-slate-800 print:bg-slate-100 print:border-slate-300">
        <div className="flex items-center gap-2.5 text-xs font-bold text-slate-200 print:text-slate-900">
          <div className="w-5 h-5 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center text-[10px]">
            💜
          </div>
          <span>1. Scan once to save to My Shops</span>
        </div>

        <div className="flex items-center gap-2.5 text-xs font-bold text-slate-200 print:text-slate-900">
          <div className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center text-[10px]">
            ⚡
          </div>
          <span>2. Order ahead on your commute</span>
        </div>

        <div className="flex items-center gap-2.5 text-xs font-bold text-slate-200 print:text-slate-900">
          <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-[10px]">
            ✓
          </div>
          <span>3. Collect packed parcel in 15 seconds</span>
        </div>
      </div>

      {/* Bottom Zero Fee Pledge */}
      <div className="pt-1 flex items-center justify-between text-[10px] font-mono text-emerald-400 print:text-emerald-800 font-bold border-t border-slate-800/80 print:border-slate-200">
        <span>0% Commission</span>
        <span>·</span>
        <span>Direct Store Pay</span>
        <span>·</span>
        <span>Local First</span>
      </div>

    </div>
  );
};

// 2. A4 STOREFRONT WINDOW & WALL POSTER (For Glass Doors & Walls)
export const A4WindowPoster: React.FC<StandeeProps> = ({ shop, storeUrl }) => {
  return (
    <div className="w-full max-w-md mx-auto bg-[#FAF9F5] text-slate-900 rounded-[36px] p-8 border-4 border-emerald-600 shadow-2xl space-y-6 text-center relative overflow-hidden print:border-none print:shadow-none print:p-4 print:bg-white">
      
      {/* Top Banner */}
      <div className="space-y-1">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-700 text-white text-xs font-black uppercase tracking-wider">
          <Zap className="w-3.5 h-3.5" />
          <span>ORDER BEFORE YOU ARRIVE</span>
        </div>
        <h1 className="text-3xl font-black font-['Outfit'] text-slate-900 mt-2">
          {shop.name}
        </h1>
        <p className="text-xs text-slate-500">
          Official Digital Storefront on MultiStore
        </p>
      </div>

      {/* Giant QR Matrix Canvas */}
      <div className="p-5 bg-white rounded-3xl inline-block shadow-lg border-2 border-slate-200">
        <QRCodeGenerator
          value={storeUrl}
          size={210}
          centerEmoji={shop.imageEmoji}
          fgColor="#065F46"
          bgColor="#FFFFFF"
        />
      </div>

      {/* 3 Step Visual Loop Cards */}
      <div className="grid grid-cols-3 gap-2 text-center text-xs">
        <div className="p-3 bg-white rounded-2xl border border-slate-200 space-y-1">
          <span className="text-base">📱</span>
          <h4 className="font-extrabold text-[11px] text-slate-900 leading-tight">1. Scan & Save</h4>
          <p className="text-[9px] text-slate-500">Add to My Shops</p>
        </div>

        <div className="p-3 bg-white rounded-2xl border border-slate-200 space-y-1">
          <span className="text-base">🚶</span>
          <h4 className="font-extrabold text-[11px] text-slate-900 leading-tight">2. On My Way</h4>
          <p className="text-[9px] text-slate-500">Tell shopkeeper ETA</p>
        </div>

        <div className="p-3 bg-white rounded-2xl border border-slate-200 space-y-1">
          <span className="text-base">⚡</span>
          <h4 className="font-extrabold text-[11px] text-slate-900 leading-tight">3. 15s Pickup</h4>
          <p className="text-[9px] text-slate-500">No waiting in line</p>
        </div>
      </div>

      {/* Bottom Footer Note */}
      <div className="pt-3 border-t border-slate-200 text-xs font-bold text-slate-600 flex items-center justify-center gap-2">
        <span>No app download required. Scans directly in your phone camera!</span>
      </div>

    </div>
  );
};

// 3. POCKET BAG-INSERT HANDOUT CARD (3.5" x 2" Loyalty Handout)
export const PocketHandoutCard: React.FC<StandeeProps> = ({ shop, storeUrl }) => {
  return (
    <div className="w-full max-w-xs mx-auto bg-slate-900 text-white rounded-2xl p-4 border border-slate-800 shadow-xl space-y-3 print:bg-white print:text-black print:border-slate-300">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xl">{shop.imageEmoji}</span>
          <div>
            <h4 className="font-black text-xs text-white font-['Outfit'] print:text-black">
              {shop.name}
            </h4>
            <span className="text-[9px] text-emerald-400 font-mono block print:text-emerald-800">
              Sector 7, Jodhpur
            </span>
          </div>
        </div>

        <span className="px-2 py-0.5 rounded bg-rose-950 text-rose-300 text-[9px] font-bold">
          ❤️ Save Store
        </span>
      </div>

      <div className="flex items-center gap-3 bg-slate-950 p-2.5 rounded-xl border border-slate-800 print:bg-slate-50 print:border-slate-200">
        <QRCodeGenerator
          value={storeUrl}
          size={70}
          centerEmoji={shop.imageEmoji}
          fgColor="#0F172A"
          bgColor="#FFFFFF"
        />

        <div className="space-y-1 text-left text-[10px] text-slate-300 print:text-slate-700">
          <p className="font-bold leading-tight">
            Order before you leave home. Ready when you arrive!
          </p>
          <span className="text-[9px] font-mono text-amber-400 block print:text-amber-800">
            0% fee · Direct Counter Pay
          </span>
        </div>
      </div>
    </div>
  );
};
