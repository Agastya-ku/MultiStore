import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CustomerAppLayout } from '../../components/layout/CustomerAppLayout';
import { useApp } from '../../context/AppContext';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { ProductPriceComparison } from '../../components/discovery/ProductPriceComparison';
import { NeighborhoodMapRadar } from '../../components/discovery/NeighborhoodMapRadar';
import {
  Search,
  MapPin,
  Star,
  Heart,
  Repeat,
  ArrowRight,
  Sparkles,
  Store,
  X,
  Layers,
  Map
} from 'lucide-react';
import confetti from 'canvas-confetti';
import type { Shop } from '../../types';

export const ShopsDirectoryPage: React.FC = () => {
  const { shops, savedShopIds, saveShop, unsaveShop, repeatUsualOrder } = useApp();
  
  // Navigation & Search State
  const [activeTab, setActiveTab] = useState<'stores' | 'products' | 'map'>('stores');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [maxDistanceMeters, setMaxDistanceMeters] = useState<number>(800);
  const [openOnly, setOpenOnly] = useState<boolean>(false);
  const [toast, setToast] = useState<string | null>(null);

  const categories = ['All', 'Dairy', 'Kirana', 'Produce', 'Bakery', 'Sweets'];

  // Switch to product comparison automatically if user searches a specific grocery term
  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    const groceryKeywords = ['milk', 'dahi', 'paneer', 'atta', 'bread', 'tea', 'curd', 'egg', 'tomato', 'potato', 'rice', 'dal', 'butter', 'ghee'];
    const isSpecificItem = groceryKeywords.some((kw) => query.toLowerCase().includes(kw));
    if (isSpecificItem && activeTab === 'stores') {
      setActiveTab('products');
    }
  };

  // Filtered Shops List
  const filteredShops = shops.filter((shop: Shop) => {
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !query ||
      shop.name.toLowerCase().includes(query) ||
      shop.address.toLowerCase().includes(query) ||
      shop.category.toLowerCase().includes(query) ||
      shop.products.some((p) => p.name.toLowerCase().includes(query));

    const matchesCat = selectedCategory === 'All' || shop.category === selectedCategory;
    const matchesOpen = !openOnly || shop.isOpen;

    const distNum = parseInt(shop.distance.replace(/[^0-9]/g, '')) || 500;
    const matchesDist = distNum <= maxDistanceMeters;

    return matchesSearch && matchesCat && matchesOpen && matchesDist;
  }).sort((a, b) => {
    const distA = parseInt(a.distance.replace(/[^0-9]/g, '')) || 500;
    const distB = parseInt(b.distance.replace(/[^0-9]/g, '')) || 500;
    return distA - distB;
  });

  const handleToggleSave = (e: React.MouseEvent, shopId: string, shopName: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (savedShopIds.includes(shopId)) {
      unsaveShop(shopId);
      setToast(`Removed ${shopName} from My Shops`);
    } else {
      saveShop(shopId);
      try {
        confetti({ particleCount: 30, spread: 50, origin: { y: 0.6 } });
      } catch {}
      setToast(`❤️ ${shopName} saved to My Shops!`);
    }
    setTimeout(() => setToast(null), 2500);
  };

  const handleRepeatOrder = (e: React.MouseEvent, shopId: string, shopName: string) => {
    e.preventDefault();
    e.stopPropagation();
    repeatUsualOrder(shopId);
    try {
      confetti({ particleCount: 40, spread: 60, origin: { y: 0.6 } });
    } catch {}
    setToast(`Usual order from ${shopName} loaded in Cart!`);
    setTimeout(() => setToast(null), 2500);
  };

  return (
    <CustomerAppLayout>
      <div className="space-y-6">
        
        {/* Top Header & Search Banner */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 font-['Outfit'] tracking-tight">
                Neighborhood Discovery
              </h1>
              <p className="text-xs text-slate-500">
                Sector 7, Jodhpur · Find shops, compare prices, and order ahead without line waiting
              </p>
            </div>

            <Link
              to="/my-shops"
              className="self-start sm:self-auto text-xs font-extrabold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 px-3.5 py-1.5 rounded-xl border border-emerald-200 shadow-2xs flex items-center gap-1.5"
            >
              <Heart className="w-3.5 h-3.5 fill-purple-600 text-purple-600" />
              <span>My Saved Shops ({savedShopIds.length})</span>
            </Link>
          </div>

          {/* Search Input */}
          <div className="relative">
            <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search products or stores (e.g. 'Milk', 'Paneer', 'Atta', 'Eggs', 'Shree Dairy')..."
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="w-full pl-10 pr-10 py-3 bg-white border border-slate-200 rounded-2xl text-xs sm:text-sm font-semibold text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600/30 focus:border-emerald-600 shadow-xs transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-2.5 p-1 text-slate-400 hover:text-slate-700 bg-slate-100 rounded-lg cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Discovery View Mode Tabs */}
          <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
            <button
              onClick={() => setActiveTab('stores')}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'stores'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <Store className="w-3.5 h-3.5" />
              <span>Nearby Stores ({filteredShops.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('products')}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'products'
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Compare Local Prices</span>
              {searchQuery && (
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('map')}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'map'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <Map className="w-3.5 h-3.5" />
              <span>Map Radar</span>
            </button>
          </div>

          {/* Filter Bar: Category, Distance, Open Now */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
            
            {/* Category Chips */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 flex-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-xs font-bold px-3.5 py-1.5 rounded-xl transition-all border whitespace-nowrap cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-emerald-700 text-white border-emerald-700 shadow-xs'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {cat === 'All' ? '🏪 All' : cat}
                </button>
              ))}
            </div>

            {/* Distance & Open Filter Chips */}
            <div className="flex items-center gap-2 shrink-0 text-xs">
              
              {/* Distance selector */}
              <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-slate-200 font-bold text-[11px]">
                <span className="text-slate-400 px-1">Dist:</span>
                {[300, 600, 800].map((m) => (
                  <button
                    key={m}
                    onClick={() => setMaxDistanceMeters(m)}
                    className={`px-2 py-0.5 rounded-lg transition-colors cursor-pointer ${
                      maxDistanceMeters === m
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {m < 800 ? `<${m}m` : '800m'}
                  </button>
                ))}
              </div>

              {/* Open Now Toggle */}
              <button
                onClick={() => setOpenOnly(!openOnly)}
                className={`px-3 py-1.5 rounded-xl font-bold border transition-colors cursor-pointer flex items-center gap-1 text-[11px] ${
                  openOnly
                    ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${openOnly ? 'bg-emerald-600' : 'bg-slate-400'}`}></span>
                <span>Open Now</span>
              </button>

            </div>

          </div>
        </div>

        {/* Toast Alert */}
        {toast && (
          <div className="p-3.5 bg-slate-900 text-white rounded-2xl text-xs font-bold flex items-center justify-between shadow-xl animate-in fade-in">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>{toast}</span>
            </div>
            <Link to="/cart" className="text-amber-400 hover:underline">
              View Cart →
            </Link>
          </div>
        )}

        {/* ======================================================== */}
        {/* VIEW TAB 1: STORES DIRECTORY */}
        {/* ======================================================== */}
        {activeTab === 'stores' && (
          <div className="space-y-4">
            {filteredShops.length > 0 ? (
              filteredShops.map((shop) => {
                const isSaved = savedShopIds.includes(shop.id);
                return (
                  <Card
                    key={shop.id}
                    variant="white"
                    padding="md"
                    className="hover:border-emerald-300 hover:shadow-md transition-all space-y-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      
                      <Link to={`/shop/${shop.id}`} className="flex items-start gap-3.5 group flex-1">
                        <div className="w-13 h-13 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-3xl shrink-0 group-hover:scale-105 transition-transform shadow-2xs">
                          {shop.imageEmoji}
                        </div>

                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <h3 className="text-base sm:text-lg font-black text-slate-900 group-hover:text-emerald-800 transition-colors font-['Outfit']">
                              {shop.name}
                            </h3>
                            <Badge variant="emerald" size="sm">
                              {shop.category}
                            </Badge>
                          </div>

                          <p className="text-xs text-slate-500 flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                            <span>{shop.address}</span>
                          </p>

                          <div className="flex items-center gap-2.5 text-xs text-slate-500 pt-0.5">
                            <span className="font-bold text-emerald-700">
                              {shop.distance} away
                            </span>
                            <span>·</span>
                            <span className="flex items-center gap-1 font-bold text-amber-600">
                              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                              {shop.rating} ({shop.reviewCount} reviews)
                            </span>
                            <span>·</span>
                            <span className={shop.isOpen ? 'text-emerald-700 font-bold' : 'text-rose-600 font-bold'}>
                              {shop.isOpen ? 'Open Now' : 'Closed'}
                            </span>
                          </div>
                        </div>
                      </Link>

                      {/* Save to My Shops Heart Button */}
                      <button
                        onClick={(e) => handleToggleSave(e, shop.id, shop.name)}
                        className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
                          isSaved
                            ? 'bg-purple-50 border-purple-200 text-purple-700 shadow-2xs'
                            : 'bg-slate-50 border-slate-200 text-slate-400 hover:text-slate-700 hover:bg-slate-100'
                        }`}
                        title={isSaved ? 'Remove from My Shops' : 'Save to My Shops'}
                      >
                        <Heart className={`w-4 h-4 ${isSaved ? 'fill-purple-600 text-purple-600' : ''}`} />
                      </button>

                    </div>

                    {/* Habitual Repeat Basket Preview */}
                    {shop.usualOrder ? (
                      <div className="p-3.5 bg-[#FAF9F5] rounded-2xl border border-slate-200/90 text-xs space-y-2.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">
                            HABITUAL REPEAT BASKET
                          </span>
                          <span className="font-mono font-black text-slate-900 text-sm">
                            ₹{shop.usualOrder.total}
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                          {shop.usualOrder.items.map((it, idx) => (
                            <span
                              key={idx}
                              className="bg-white px-2.5 py-1 rounded-xl border border-slate-200 text-slate-700 font-semibold text-[11px]"
                            >
                              {it}
                            </span>
                          ))}
                        </div>

                        <div className="pt-1 flex items-center justify-between">
                          <button
                            onClick={(e) => handleRepeatOrder(e, shop.id, shop.name)}
                            className="px-3.5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs rounded-xl flex items-center gap-1.5 shadow-xs transition-transform hover:scale-102 cursor-pointer"
                          >
                            <Repeat className="w-3.5 h-3.5" />
                            <span>Order Again (₹{shop.usualOrder.total})</span>
                          </button>

                          <Link
                            to={`/shop/${shop.id}`}
                            className="text-xs font-bold text-slate-700 hover:text-emerald-800 flex items-center gap-1"
                          >
                            <span>Browse Full Menu</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    ) : (
                      <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-xs text-slate-500 font-medium">
                          {shop.products.length} live products listed
                        </span>
                        <Link
                          to={`/shop/${shop.id}`}
                          className="px-4 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-extrabold text-xs rounded-xl border border-emerald-200 flex items-center gap-1 transition-colors"
                        >
                          <span>Open Store</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    )}
                  </Card>
                );
              })
            ) : (
              <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 space-y-3">
                <Store className="w-10 h-10 mx-auto text-slate-300" />
                <h3 className="text-base font-extrabold text-slate-900 font-['Outfit']">
                  No shops matching your filters
                </h3>
                <p className="text-xs text-slate-500">
                  Try widening your distance filter to 800m or reset category.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All');
                    setMaxDistanceMeters(800);
                    setOpenOnly(false);
                  }}
                  className="px-4 py-2 bg-slate-900 text-white text-xs font-bold rounded-xl cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </div>
        )}

        {/* ======================================================== */}
        {/* VIEW TAB 2: PRODUCT SEARCH & LOCAL PRICE COMPARISON */}
        {/* ======================================================== */}
        {activeTab === 'products' && (
          <ProductPriceComparison
            searchQuery={searchQuery}
            selectedCategory={selectedCategory}
            maxDistanceMeters={maxDistanceMeters}
            openOnly={openOnly}
          />
        )}

        {/* ======================================================== */}
        {/* VIEW TAB 3: NEIGHBORHOOD MAP RADAR */}
        {/* ======================================================== */}
        {activeTab === 'map' && (
          <NeighborhoodMapRadar selectedCategory={selectedCategory} />
        )}

      </div>
    </CustomerAppLayout>
  );
};
