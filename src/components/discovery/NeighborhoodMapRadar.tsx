import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { MapPin, Star, Heart, ArrowRight, Navigation } from 'lucide-react';

interface MapRadarProps {
  selectedCategory: string;
}

export const NeighborhoodMapRadar: React.FC<MapRadarProps> = ({ selectedCategory }) => {
  const { shops, savedShopIds, saveShop, unsaveShop } = useApp();
  const [selectedShopId, setSelectedShopId] = useState<string>(shops[0]?.id || 'shree-dairy');

  // Simulated coordinate offsets on the radar canvas for Sector 7, Jodhpur
  const pinPositions: Record<string, { top: string; left: string }> = {
    'shree-dairy': { top: '38%', left: '56%' }, // 250m Northeast
    'mahesh-kirana': { top: '68%', left: '35%' }, // 500m Southwest
    'fresh-basket': { top: '24%', left: '28%' }, // 700m Northwest
    'sharma-dairy': { top: '46%', left: '44%' } // 150m West
  };

  const filteredShops = shops.filter((s) =>
    selectedCategory === 'All' ? true : s.category === selectedCategory
  );

  const activeShop = shops.find((s) => s.id === selectedShopId) || shops[0];
  const isSaved = savedShopIds.includes(activeShop.id);

  return (
    <div className="space-y-4">
      
      {/* Radar Map Canvas */}
      <div className="relative w-full aspect-[4/3] sm:aspect-[16/9] bg-slate-950 rounded-3xl border-4 border-slate-800 overflow-hidden shadow-2xl flex items-center justify-center p-4">
        
        {/* Radar Background Grid & Street Lines */}
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#10B981_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"></div>
        <div className="absolute w-full h-[1px] bg-slate-800 top-1/2 left-0 pointer-events-none"></div>
        <div className="absolute h-full w-[1px] bg-slate-800 left-1/2 top-0 pointer-events-none"></div>

        {/* Concentric Walking Radius Rings */}
        <div className="absolute w-36 h-36 rounded-full border border-emerald-500/30 flex items-center justify-center pointer-events-none">
          <span className="absolute top-1 text-[8px] font-mono font-bold text-emerald-400/60 uppercase">
            200m
          </span>
        </div>
        <div className="absolute w-72 h-72 rounded-full border border-emerald-500/20 flex items-center justify-center pointer-events-none">
          <span className="absolute top-1 text-[8px] font-mono font-bold text-emerald-400/60 uppercase">
            500m
          </span>
        </div>
        <div className="absolute w-108 h-108 rounded-full border border-slate-800/80 flex items-center justify-center pointer-events-none hidden sm:flex">
          <span className="absolute top-1 text-[8px] font-mono font-bold text-slate-500 uppercase">
            800m Max Radius
          </span>
        </div>

        {/* Central User Location Pin */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
          <div className="relative flex items-center justify-center">
            <div className="w-8 h-8 rounded-full bg-emerald-500/20 animate-ping absolute"></div>
            <div className="w-4 h-4 rounded-full bg-emerald-500 border-2 border-white shadow-lg z-10"></div>
          </div>
          <span className="text-[9px] font-black font-mono text-emerald-300 bg-slate-900/90 px-2 py-0.5 rounded-full mt-1 shadow-xs border border-emerald-500/30">
            You (Sector 7)
          </span>
        </div>

        {/* Interactive Store Pins */}
        {filteredShops.map((shop) => {
          const pos = pinPositions[shop.id] || { top: '50%', left: '50%' };
          const isSelected = selectedShopId === shop.id;

          return (
            <button
              key={shop.id}
              onClick={() => setSelectedShopId(shop.id)}
              className={`absolute z-30 transform -translate-x-1/2 -translate-y-1/2 transition-all cursor-pointer group focus:outline-none`}
              style={{ top: pos.top, left: pos.left }}
              title={shop.name}
            >
              <div
                className={`p-2 rounded-2xl flex items-center gap-1.5 shadow-xl transition-all ${
                  isSelected
                    ? 'bg-emerald-600 text-white scale-125 ring-4 ring-emerald-400/40 z-40'
                    : 'bg-slate-900/95 text-slate-200 border border-slate-700 hover:scale-110 hover:border-emerald-500'
                }`}
              >
                <span className="text-sm leading-none">{shop.imageEmoji}</span>
                <span className="text-[10px] font-extrabold max-w-[80px] truncate hidden sm:inline">
                  {shop.name.split(' ')[0]}
                </span>
                <span className="text-[8px] font-mono opacity-80">{shop.distance}</span>
              </div>
            </button>
          );
        })}

        {/* Radar Status Badge */}
        <div className="absolute top-4 left-4 z-20 flex items-center gap-2 bg-slate-900/90 border border-slate-800 px-3 py-1.5 rounded-2xl text-[11px] font-bold text-white shadow-lg">
          <Navigation className="w-3.5 h-3.5 text-emerald-400 animate-spin" />
          <span>Sector 7 Radar (800m Walkable)</span>
        </div>
      </div>

      {/* Selected Store Preview Card Drawer */}
      {activeShop && (
        <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-md space-y-3 animate-in slide-in-from-bottom-2">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-2xl shrink-0 shadow-2xs">
                {activeShop.imageEmoji}
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-black text-slate-900 font-['Outfit']">
                    {activeShop.name}
                  </h3>
                  <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-900 text-[10px] font-bold">
                    {activeShop.category}
                  </span>
                </div>

                <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                  <span>{activeShop.address} ({activeShop.distance})</span>
                </p>

                <div className="flex items-center gap-2 text-xs text-slate-600 pt-1">
                  <span className="flex items-center gap-0.5 font-bold text-amber-600">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    {activeShop.rating}
                  </span>
                  <span>·</span>
                  <span className="text-emerald-700 font-bold">
                    {activeShop.isOpen ? 'Open Now' : 'Closed'}
                  </span>
                  <span>·</span>
                  <span className="text-slate-400 font-mono text-[11px]">
                    {activeShop.products.length} live items
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                if (isSaved) unsaveShop(activeShop.id);
                else saveShop(activeShop.id);
              }}
              className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
                isSaved
                  ? 'bg-rose-50 text-rose-600 border-rose-200'
                  : 'bg-slate-50 text-slate-400 hover:text-slate-700 border-slate-200'
              }`}
            >
              <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
            </button>
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs text-slate-500 font-medium">
              Average pack time: <strong>2.4 min</strong>
            </span>

            <Link
              to={`/shop/${activeShop.id}`}
              className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs rounded-xl shadow-xs flex items-center gap-1 transition-transform hover:scale-102"
            >
              <span>Open Store Catalog</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      )}

    </div>
  );
};
