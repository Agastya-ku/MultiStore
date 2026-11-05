import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Star, Compass, ArrowRight } from 'lucide-react';

export const NearbyDiscoveryMap: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedShopId, setSelectedShopId] = useState<string>('shree');

  const nearbyList = [
    {
      id: 'shree',
      name: 'Shree Dairy',
      category: 'Dairy',
      distance: '250m',
      rating: 4.8,
      reviews: 342,
      topItem: 'Full Cream Milk ₹56',
      emoji: '🥛',
      pos: { x: '48%', y: '42%' }
    },
    {
      id: 'mahesh',
      name: 'Mahesh Kirana',
      category: 'Kirana',
      distance: '500m',
      rating: 4.6,
      reviews: 512,
      topItem: 'Sharbati Atta ₹215',
      emoji: '🛒',
      pos: { x: '68%', y: '30%' }
    },
    {
      id: 'fresh',
      name: 'Fresh Basket Daily Greens',
      category: 'Fruits',
      distance: '700m',
      rating: 4.9,
      reviews: 198,
      topItem: 'Desi Tomatoes ₹40',
      emoji: '🥦',
      pos: { x: '30%', y: '65%' }
    },
    {
      id: 'bakery',
      name: 'Bakery House & Cakes',
      category: 'Bakery',
      distance: '900m',
      rating: 4.7,
      reviews: 280,
      topItem: 'Multigrain Bread ₹42',
      emoji: '🍞',
      pos: { x: '72%', y: '72%' }
    }
  ];

  const categories = ['All', 'Dairy', 'Kirana', 'Bakery', 'Fruits', 'Pharmacy', 'Stationery'];

  const filtered = nearbyList.filter(
    (s) => selectedCategory === 'All' || s.category === selectedCategory
  );

  const activeShop = nearbyList.find((s) => s.id === selectedShopId) || nearbyList[0];

  return (
    <section className="py-24 bg-[#FAF9F5] border-b border-slate-200 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-50 text-teal-800 text-xs font-extrabold uppercase tracking-widest border border-teal-200">
            <Compass className="w-3.5 h-3.5 text-teal-700" />
            <span>Hyperlocal Neighborhood Map</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight font-['Outfit']">
            There's probably a great local shop <br className="hidden sm:block" />
            you haven't discovered yet.
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            Within 800 meters of your doorstep are specialized local businesses with exceptional fresh produce and provisions.
          </p>

          {/* Category Filter Chips */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs font-semibold px-3 py-1.5 rounded-xl transition-all border cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-emerald-700 text-white border-emerald-700 shadow-xs'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Visual Map-Style Interactive Radar Canvas */}
        <div className="max-w-5xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left: Custom SVG Radar / Map Simulation */}
          <div className="lg:col-span-7 relative h-80 sm:h-96 bg-[#FAF9F5] rounded-3xl border border-slate-200 overflow-hidden flex items-center justify-center">
            {/* Concentric Radar Rings */}
            <div className="absolute w-28 h-28 rounded-full border border-emerald-500/20"></div>
            <div className="absolute w-52 h-52 rounded-full border border-emerald-500/20 border-dashed"></div>
            <div className="absolute w-80 h-80 rounded-full border border-emerald-500/15"></div>
            <div className="absolute w-[420px] h-[420px] rounded-full border border-slate-300/30"></div>

            {/* User Center Pulse (Home / Office Location) */}
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-6 h-6 rounded-full bg-emerald-600 border-4 border-white shadow-lg flex items-center justify-center">
                <span className="w-2 h-2 rounded-full bg-white animate-ping"></span>
              </div>
              <span className="text-[10px] font-black bg-slate-900 text-white px-2 py-0.5 rounded-md mt-1 shadow-md">
                You Are Here
              </span>
            </div>

            {/* Interactive Store Pins */}
            {filtered.map((shop) => (
              <div
                key={shop.id}
                onClick={() => setSelectedShopId(shop.id)}
                className={`absolute z-20 cursor-pointer transform -translate-x-1/2 -translate-y-1/2 transition-all hover:scale-110 ${
                  selectedShopId === shop.id ? 'scale-110 ring-4 ring-emerald-500/30 rounded-2xl' : ''
                }`}
                style={{ left: shop.pos.x, top: shop.pos.y }}
              >
                <div className={`p-2 rounded-2xl shadow-lg border flex items-center gap-1.5 ${
                  selectedShopId === shop.id
                    ? 'bg-slate-900 text-white border-slate-800'
                    : 'bg-white text-slate-800 border-slate-200'
                }`}>
                  <span className="text-base">{shop.emoji}</span>
                  <div className="text-left hidden sm:block">
                    <span className="text-[10px] font-black block leading-none">{shop.name}</span>
                    <span className="text-[9px] text-slate-400 font-bold">{shop.distance}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Selected Store Feature Card */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-6 bg-[#FAF9F5] rounded-3xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-3xl">{activeShop.emoji}</span>
                <div>
                  <h3 className="text-lg font-black text-slate-900 font-['Outfit']">
                    {activeShop.name}
                  </h3>
                  <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                    {activeShop.category} Store
                  </span>
                </div>
              </div>

              <div className="space-y-1 text-xs text-slate-600 pt-1">
                <div className="flex items-center gap-2">
                  <span className="flex items-center gap-1 text-emerald-700 font-bold">
                    <MapPin className="w-3.5 h-3.5" />
                    {activeShop.distance} away
                  </span>
                  <span>·</span>
                  <span className="flex items-center gap-1 text-amber-600 font-bold">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    {activeShop.rating} ({activeShop.reviews} reviews)
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 pt-1">
                  Popular item: <strong>{activeShop.topItem}</strong>
                </p>
              </div>

              <div className="pt-2 border-t border-slate-200/60 flex items-center gap-2">
                <Link
                  to="/shops"
                  className="w-full py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs rounded-xl shadow-xs text-center flex items-center justify-center gap-1.5"
                >
                  <span>Open in Customer App</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <p className="text-[11px] text-slate-400 text-center">
              Click any store pin on the radar map to inspect distance & live prices.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
