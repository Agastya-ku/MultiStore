import React, { useState } from 'react';
import {
  Search,
  MapPin,
  Heart,
  Repeat,
  ShoppingBag,
  Star,
  Sparkles,
  Check,
  Clock,
  QrCode,
  Store
} from 'lucide-react';
import { SHOPS_DATA, type ShopItem } from '../data/shops';

interface PhoneMockupProps {
  onOrderAgain?: (shopName: string, items: string[], total: number) => void;
  onOpenQrScanner?: () => void;
  className?: string;
}

export const PhoneMockup: React.FC<PhoneMockupProps> = ({
  onOrderAgain,
  onOpenQrScanner,
  className = ''
}) => {
  const [activeTab, setActiveTab] = useState<'home' | 'saved' | 'orders'>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [orderedShopId, setOrderedShopId] = useState<string | null>(null);
  const [savedShopIds, setSavedShopIds] = useState<string[]>(['shree-dairy', 'mahesh-kirana']);
  const [cartBadge, setCartBadge] = useState<number>(0);
  const [activeToast, setActiveToast] = useState<string | null>(null);

  const handleOrderClick = (shop: ShopItem) => {
    setOrderedShopId(shop.id);
    setCartBadge(prev => prev + (shop.usualOrder?.itemCount || 2));
    setActiveToast(`Parcel ordered at ${shop.name}! Arriving in 5-10 min.`);

    if (onOrderAgain && shop.usualOrder) {
      onOrderAgain(shop.name, shop.usualOrder.items, shop.usualOrder.total);
    }

    setTimeout(() => {
      setOrderedShopId(null);
    }, 2400);

    setTimeout(() => {
      setActiveToast(null);
    }, 3800);
  };

  const toggleSaveShop = (shopId: string) => {
    if (savedShopIds.includes(shopId)) {
      setSavedShopIds(savedShopIds.filter(id => id !== shopId));
      setActiveToast('Removed from My Shops');
    } else {
      setSavedShopIds([...savedShopIds, shopId]);
      setActiveToast('❤️ Added to My Shops');
    }
    setTimeout(() => setActiveToast(null), 2500);
  };

  return (
    <div className={`relative mx-auto w-[330px] sm:w-[360px] md:w-[380px] select-none ${className}`}>
      {/* Phone Hardware Outer Frame */}
      <div className="relative bg-[#18181B] rounded-[48px] p-3.5 shadow-2xl border-[4px] border-[#27272A] ring-1 ring-white/20">
        {/* Hardware side buttons */}
        <div className="absolute -left-[7px] top-28 w-[3px] h-9 bg-zinc-700 rounded-l-sm"></div>
        <div className="absolute -left-[7px] top-40 w-[3px] h-12 bg-zinc-700 rounded-l-sm"></div>
        <div className="absolute -right-[7px] top-32 w-[3px] h-14 bg-zinc-700 rounded-r-sm"></div>

        {/* Screen Bezel and Display Area */}
        <div className="relative bg-[#FBFBF9] rounded-[40px] overflow-hidden border border-zinc-200/60 shadow-inner flex flex-col h-[650px] text-slate-800">
          
          {/* Dynamic Island / Notch */}
          <div className="relative z-30 pt-3 px-6 bg-[#FAF9F5] flex items-center justify-between text-xs font-semibold text-slate-800">
            <span className="text-[12px] font-bold tracking-tight">9:41</span>
            <div className="w-24 h-5 bg-black rounded-full flex items-center justify-center gap-2 px-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-[9px] text-white font-medium">MultiStore</span>
            </div>
            <div className="flex items-center gap-1.5 text-[11px]">
              <span>5G</span>
              <div className="w-5 h-2.5 border border-slate-700 rounded-sm p-0.5 flex items-center">
                <div className="w-3.5 h-full bg-slate-800 rounded-2xs"></div>
              </div>
            </div>
          </div>

          {/* App Header */}
          <div className="px-4 pt-3 pb-2 bg-[#FAF9F5] border-b border-slate-100 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-1 text-[11px] text-slate-500 font-medium">
                <MapPin className="w-3 h-3 text-emerald-600 shrink-0" />
                <span className="font-semibold text-slate-700">Near Jodhpur</span>
                <span className="text-slate-400">· Sector 7</span>
              </div>
              <h2 className="text-base font-extrabold text-slate-900 tracking-tight flex items-center gap-1.5">
                Good evening <span className="animate-bounce">👋</span>
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={onOpenQrScanner}
                title="Scan QR"
                className="w-8 h-8 rounded-full bg-white border border-slate-200 shadow-xs flex items-center justify-center text-slate-700 hover:text-emerald-700 hover:border-emerald-300 transition-colors cursor-pointer"
              >
                <QrCode className="w-4 h-4" />
              </button>
              <div className="relative w-8 h-8 rounded-full bg-emerald-700 text-white font-bold text-xs flex items-center justify-center shadow-sm">
                AS
                {cartBadge > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-400 text-slate-950 text-[9px] font-black flex items-center justify-center ring-2 ring-white">
                    {cartBadge}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Toast Notification for In-app Interaction */}
          {activeToast && (
            <div className="absolute top-16 left-4 right-4 z-40 bg-slate-900 text-white px-3 py-2 rounded-xl text-xs font-semibold shadow-lg flex items-center gap-2 animate-in fade-in slide-in-from-top-3 duration-200">
              <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="truncate flex-1">{activeToast}</span>
              <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            </div>
          )}

          {/* Scrollable Main Screen Content */}
          <div className="flex-1 overflow-y-auto px-4 py-3 space-y-4 no-scrollbar">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search shops, products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600/30 focus:border-emerald-600 shadow-xs"
              />
            </div>

            {/* Quick Filter Badges */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
              {['🥛 Dairy', '🛒 Kirana', '🥦 Veggies', '🍞 Bakery', '⚡ Pre-order'].map((chip, idx) => (
                <span
                  key={idx}
                  className={`text-[10px] font-semibold px-2.5 py-1 rounded-full whitespace-nowrap cursor-pointer transition-colors ${
                    idx === 0
                      ? 'bg-emerald-800 text-white shadow-xs'
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {chip}
                </span>
              ))}
            </div>

            {/* Section: "My Shops" */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-1.5">
                  <Heart className="w-3.5 h-3.5 text-purple-600 fill-purple-600" />
                  <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">
                    My Shops
                  </h3>
                  <span className="text-[10px] px-1.5 py-0.2 bg-emerald-100 text-emerald-800 rounded-full font-bold">
                    {savedShopIds.length} Saved
                  </span>
                </div>
                <span className="text-[11px] font-semibold text-emerald-700 hover:underline cursor-pointer">
                  See all
                </span>
              </div>

              <div className="space-y-2.5">
                {/* Card 1: Shree Dairy */}
                <div className="bg-white rounded-2xl p-3 border border-slate-200 shadow-xs hover:border-emerald-300 transition-all">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-extrabold text-xs text-slate-900">Shree Dairy</span>
                        <span className="text-[9px] px-1.5 py-0.2 bg-emerald-50 text-emerald-700 font-bold rounded">
                          250m · Open
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-500 mt-0.5">
                        🥛 Full Cream Milk + Curd + Bread
                      </p>
                    </div>
                    <button
                      onClick={() => toggleSaveShop('shree-dairy')}
                      aria-label="Save shop"
                      className="text-purple-600 p-1 cursor-pointer"
                    >
                      <Heart className="w-3.5 h-3.5 fill-purple-600" />
                    </button>
                  </div>

                  <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-1 text-[10px] text-slate-600">
                      <Repeat className="w-3 h-3 text-emerald-600" />
                      <span className="font-medium">Your usual order: <strong className="text-slate-900">₹138</strong></span>
                    </div>
                    <button
                      onClick={() => handleOrderClick(SHOPS_DATA[0])}
                      className={`px-3 py-1 text-[10px] font-bold rounded-lg flex items-center gap-1 transition-all cursor-pointer ${
                        orderedShopId === 'shree-dairy'
                          ? 'bg-emerald-600 text-white'
                          : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-700 hover:text-white border border-emerald-200'
                      }`}
                    >
                      {orderedShopId === 'shree-dairy' ? (
                        <>
                          <Check className="w-2.5 h-2.5" />
                          <span>Ordered!</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-2.5 h-2.5" />
                          <span>Order Again</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Card 2: Mahesh Kirana */}
                <div className="bg-white rounded-2xl p-3 border border-slate-200 shadow-xs hover:border-emerald-300 transition-all">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-extrabold text-xs text-slate-900">Mahesh Kirana</span>
                        <span className="text-[9px] px-1.5 py-0.2 bg-emerald-50 text-emerald-700 font-bold rounded">
                          600m · Open
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-500 mt-0.5">
                        🌾 Rice + Toor Dal + Chai Masala
                      </p>
                    </div>
                    <button
                      onClick={() => toggleSaveShop('mahesh-kirana')}
                      aria-label="Save shop"
                      className="text-purple-600 p-1 cursor-pointer"
                    >
                      <Heart className="w-3.5 h-3.5 fill-purple-600" />
                    </button>
                  </div>

                  <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-1 text-[10px] text-slate-600">
                      <Clock className="w-3 h-3 text-amber-600" />
                      <span className="font-medium">Last order: <strong className="text-slate-900">₹438</strong></span>
                    </div>
                    <button
                      onClick={() => handleOrderClick(SHOPS_DATA[1])}
                      className={`px-3 py-1 text-[10px] font-bold rounded-lg flex items-center gap-1 transition-all cursor-pointer ${
                        orderedShopId === 'mahesh-kirana'
                          ? 'bg-emerald-600 text-white'
                          : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-700 hover:text-white border border-emerald-200'
                      }`}
                    >
                      {orderedShopId === 'mahesh-kirana' ? (
                        <>
                          <Check className="w-2.5 h-2.5" />
                          <span>Ordered!</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-2.5 h-2.5" />
                          <span>Order Again</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Section: "Nearby Shops" */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-1.5">
                  <Store className="w-3.5 h-3.5 text-emerald-700" />
                  <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">
                    Nearby Shops
                  </h3>
                </div>
                <span className="text-[10px] text-slate-500">Live prices</span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {/* Nearby 1: Sharma Dairy */}
                <div className="bg-white rounded-xl p-2.5 border border-slate-200 shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-slate-900 truncate">Sharma Dairy</span>
                      <div className="flex items-center gap-0.5 text-[9px] font-bold text-amber-600">
                        <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
                        <span>4.7</span>
                      </div>
                    </div>
                    <p className="text-[9px] text-slate-500 mt-0.5">150m · Dairy & Paneer</p>
                  </div>
                  <div className="mt-2 pt-1.5 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[10px] font-bold text-emerald-800">Milk ₹58</span>
                    <span className="text-[9px] font-semibold text-slate-400">1L</span>
                  </div>
                </div>

                {/* Nearby 2: Fresh Basket */}
                <div className="bg-white rounded-xl p-2.5 border border-slate-200 shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-slate-900 truncate">Fresh Basket</span>
                      <div className="flex items-center gap-0.5 text-[9px] font-bold text-amber-600">
                        <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
                        <span>4.6</span>
                      </div>
                    </div>
                    <p className="text-[9px] text-slate-500 mt-0.5">500m · Vegetables</p>
                  </div>
                  <div className="mt-2 pt-1.5 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[10px] font-bold text-emerald-800">Tomato ₹40</span>
                    <span className="text-[9px] font-semibold text-slate-400">1kg</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom App Navigation Bar */}
          <div className="px-4 py-2.5 bg-white border-t border-slate-200 flex items-center justify-around text-[10px] font-semibold text-slate-400">
            <button
              onClick={() => setActiveTab('home')}
              className={`flex flex-col items-center gap-0.5 cursor-pointer ${
                activeTab === 'home' ? 'text-emerald-700' : 'hover:text-slate-700'
              }`}
            >
              <Store className="w-4 h-4" />
              <span>Explore</span>
            </button>

            <button
              onClick={() => setActiveTab('saved')}
              className={`flex flex-col items-center gap-0.5 cursor-pointer ${
                activeTab === 'saved' ? 'text-emerald-700' : 'hover:text-slate-700'
              }`}
            >
              <Heart className="w-4 h-4" />
              <span>My Shops</span>
            </button>

            <button
              onClick={() => setActiveTab('orders')}
              className={`flex flex-col items-center gap-0.5 relative cursor-pointer ${
                activeTab === 'orders' ? 'text-emerald-700' : 'hover:text-slate-700'
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Orders</span>
              {cartBadge > 0 && (
                <span className="absolute -top-1 right-1 w-2 h-2 rounded-full bg-emerald-600"></span>
              )}
            </button>

            <button
              onClick={onOpenQrScanner}
              className="flex flex-col items-center gap-0.5 hover:text-slate-700 cursor-pointer"
            >
              <QrCode className="w-4 h-4" />
              <span>Scan QR</span>
            </button>
          </div>

          {/* Home indicator bar */}
          <div className="py-1 bg-white flex justify-center">
            <div className="w-28 h-1 bg-slate-300 rounded-full"></div>
          </div>

        </div>
      </div>
    </div>
  );
};
