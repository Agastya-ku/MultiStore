import React, { useState } from 'react';
import { Search, MapPin, Clock, Info, ShieldCheck, Store } from 'lucide-react';
import { PRODUCTS_CATALOG, SEARCH_SAMPLE_QUERIES } from '../data/products';

export const PriceDiscovery: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>('Milk 1L');
  const [activeCategory, setActiveCategory] = useState<string>('All');

  // Filter products based on search term or category
  const filteredProducts = PRODUCTS_CATALOG.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.shopName.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <section id="price-discovery" className="py-24 bg-[#FAF8FF] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-50 text-purple-900 text-xs font-extrabold uppercase tracking-widest border border-purple-200">
            <Search className="w-3.5 h-3.5 text-purple-700" />
            <span>Local Price Discovery</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight font-['Outfit']">
            Discover better local options.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Sometimes the best shop is the one you didn't know was nearby.
            Compare real neighborhood prices updated directly by participating store owners.
          </p>

          {/* Category Filter Chips */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2">
            {(['All', 'Dairy', 'Kirana', 'Produce'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-xs font-semibold px-3.5 py-1.5 rounded-xl transition-all border cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-purple-700 text-white border-purple-700 shadow-xs'
                    : 'bg-white text-slate-700 border-purple-100 hover:bg-purple-50'
                }`}
              >
                {cat === 'All' ? 'All Categories' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Price Search Terminal */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-xl space-y-6">
          
          {/* Search Input and Filter Chips */}
          <div className="space-y-3">
            <div className="relative">
              <Search className="absolute left-4 top-3.5 w-5 h-5 text-purple-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Try searching 'Milk 1L', 'Paneer', 'Atta', 'Eggs'..."
                className="w-full pl-12 pr-4 py-3 bg-[#FAF8FF] border border-purple-100 rounded-2xl text-sm font-semibold text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-600/30 focus:border-purple-600 shadow-inner"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3.5 top-3 text-xs font-bold text-purple-700 hover:text-purple-900 bg-purple-100 px-2 py-0.5 rounded-md cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Quick Query Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Popular Searches:
              </span>
              {SEARCH_SAMPLE_QUERIES.map((query) => (
                <button
                  key={query}
                  onClick={() => setSearchTerm(query)}
                  className={`text-xs font-semibold px-3 py-1 rounded-xl transition-colors border cursor-pointer ${
                    searchTerm.toLowerCase() === query.toLowerCase()
                      ? 'bg-purple-700 text-white border-purple-700'
                      : 'bg-white text-slate-700 border-purple-100 hover:border-purple-300 hover:bg-purple-50'
                  }`}
                >
                  {query}
                </button>
              ))}
            </div>
          </div>

          {/* Results List */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between pb-2 border-b border-purple-50 text-xs text-slate-500 font-semibold">
              <span>{filteredProducts.length} local shop matches found</span>
              <span className="text-[11px] text-purple-800 flex items-center gap-1">
                <Info className="w-3 h-3 text-purple-600" />
                Live store counter rates
              </span>
            </div>

            {filteredProducts.length > 0 ? (
              filteredProducts.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl bg-[#FAF8FF] border border-purple-100 hover:border-purple-300 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-white border border-purple-100 flex items-center justify-center text-xl shrink-0 shadow-2xs">
                      {item.imageEmoji}
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-extrabold text-slate-900">{item.name}</h4>
                        {item.popularityTag && (
                          <span className="text-[10px] font-extrabold px-2 py-0.5 bg-amber-100 text-amber-900 rounded-full">
                            {item.popularityTag}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                        <span className="font-semibold text-slate-700">{item.shopName}</span>
                        <span>·</span>
                        <span className="flex items-center gap-0.5 text-purple-700 font-medium">
                          <MapPin className="w-3 h-3" />
                          {item.shopDistance}
                        </span>
                        <span>·</span>
                        <span className="text-slate-400">{item.unit}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-5 pt-2 sm:pt-0 border-t sm:border-t-0 border-purple-100">
                    <div className="text-left sm:text-right">
                      <div className="text-lg font-black text-slate-900 font-['Outfit']">
                        ₹{item.price}
                      </div>
                      <div className="flex items-center gap-1 text-[10px] text-slate-500">
                        <Clock className="w-2.5 h-2.5 text-purple-600" />
                        <span>{item.lastUpdated}</span>
                      </div>
                    </div>

                    <div className="shrink-0">
                      {item.inStock ? (
                        <span className="px-2.5 py-1 text-[11px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-lg flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                          In Stock
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 text-[11px] font-bold bg-rose-50 text-rose-800 border border-rose-200 rounded-lg flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-rose-600"></span>
                          Out of Stock
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-12 text-center text-slate-400 space-y-2">
                <Store className="w-10 h-10 mx-auto text-purple-300" />
                <p className="text-xs font-semibold">No direct product matches for "{searchTerm}"</p>
                <button
                  onClick={() => setSearchTerm('Milk 1L')}
                  className="text-xs text-purple-700 font-bold hover:underline cursor-pointer"
                >
                  Reset search to Milk 1L
                </button>
              </div>
            )}
          </div>

          {/* Explicit Transparency Guarantee Disclaimer */}
          <div className="p-3.5 rounded-xl bg-purple-50/60 border border-purple-100 flex items-start gap-2.5 text-xs text-slate-700">
            <ShieldCheck className="w-4 h-4 text-purple-700 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong className="text-slate-900">Transparent Merchant Pricing:</strong> Prices and stock availability are provided and directly maintained by participating local store owners. MultiStore does not alter store prices or guarantee lowest prices.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
