import React, { useState, useEffect } from 'react';
import { useParams, Link, useSearchParams } from 'react-router-dom';
import { CustomerAppLayout } from '../../components/layout/CustomerAppLayout';
import { useApp } from '../../context/AppContext';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import {
  MapPin,
  Star,
  Heart,
  Clock,
  ArrowLeft,
  ShoppingBag,
  Plus,
  Minus,
  Search,
  Sparkles,
  Phone
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const ShopDetailPage: React.FC = () => {
  const { shopId } = useParams<{ shopId: string }>();
  const [searchParams] = useSearchParams();
  const { shops, savedShopIds, saveShop, unsaveShop, cart, addToCart, updateCartQuantity } = useApp();
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchItem, setSearchItem] = useState<string>('');
  const [toast, setToast] = useState<string | null>(null);

  const shop = shops.find((s) =>
    s.id === shopId ||
    s.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') === shopId ||
    (shopId === 'shree-dairy' && (s.name.toLowerCase().includes('shree') || s.id === 'b0000000-0000-0000-0000-000000000001')) ||
    (shopId === 'mahesh-kirana' && (s.name.toLowerCase().includes('mahesh') || s.id === 'b0000000-0000-0000-0000-000000000002'))
  ) || shops[0];

  const isSaved =
    savedShopIds.includes(shop.id) ||
    (shop.id === 'b0000000-0000-0000-0000-000000000001' && savedShopIds.includes('shree-dairy')) ||
    (shop.id === 'b0000000-0000-0000-0000-000000000002' && savedShopIds.includes('mahesh-kirana')) ||
    (shop.id === 'shree-dairy' && savedShopIds.includes('b0000000-0000-0000-0000-000000000001')) ||
    (shop.id === 'mahesh-kirana' && savedShopIds.includes('b0000000-0000-0000-0000-000000000002'));

  // If customer landed via QR scan link, auto-save shop and display confirmation
  useEffect(() => {
    if (searchParams.get('source') === 'qr_standee' && !isSaved) {
      saveShop(shop.id);
      try {
        confetti({ particleCount: 40, spread: 60, origin: { y: 0.6 } });
      } catch {}
      setToast(`Scanned via Counter QR! ❤️ ${shop.name} saved to My Shops`);
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [searchParams, shop.id, shop.name, isSaved, saveShop]);

  const categories = ['All', ...new Set(shop.products.map((p) => p.category))];

  const filteredProducts = shop.products.filter((p) => {
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    const matchesSearch = !searchItem || p.name.toLowerCase().includes(searchItem.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleToggleSave = () => {
    if (isSaved) {
      unsaveShop(shop.id);
      setToast(`Removed from My Shops`);
    } else {
      saveShop(shop.id);
      try {
        confetti({ particleCount: 30, spread: 50, origin: { y: 0.6 } });
      } catch {}
      setToast(`❤️ ${shop.name} saved to My Shops!`);
    }
    setTimeout(() => setToast(null), 2500);
  };

  const getProductQuantityInCart = (productId: string) => {
    const item = cart.items.find((i) => i.productId === productId);
    return item ? item.quantity : 0;
  };

  const totalCartCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CustomerAppLayout>
      <div className="space-y-6">
        
        {/* Back Link */}
        <Link
          to="/shops"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to All Nearby Stores</span>
        </Link>

        {/* Store Profile Card */}
        <Card variant="white" padding="md" className="space-y-4 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-3xl shadow-sm shrink-0">
                {shop.imageEmoji}
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h1 className="text-xl sm:text-2xl font-black text-slate-900 font-['Outfit']">
                    {shop.name}
                  </h1>
                  <Badge variant="emerald" size="sm">
                    {shop.category} Store
                  </Badge>
                </div>

                <p className="text-xs text-slate-500 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                  <span>{shop.address} ({shop.distance} away)</span>
                </p>

                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 pt-1">
                  <span className="flex items-center gap-1 text-amber-600 font-bold">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    {shop.rating} ({shop.reviewCount} reviews)
                  </span>
                  <span>·</span>
                  <span className="flex items-center gap-1 text-slate-500">
                    <Clock className="w-3.5 h-3.5" />
                    {shop.openingHours}
                  </span>
                  <span>·</span>
                  <span className="flex items-center gap-1 text-slate-500 font-mono text-[11px]">
                    <Phone className="w-3 h-3 text-emerald-700" />
                    {shop.phone}
                  </span>
                </div>
              </div>
            </div>

            {/* Save to My Shops Button */}
            <button
              onClick={handleToggleSave}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs transition-all border shadow-2xs cursor-pointer self-start ${
                isSaved
                  ? 'bg-purple-50 text-purple-900 border-purple-200 shadow-xs'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <Heart className={`w-4 h-4 ${isSaved ? 'fill-purple-600 text-purple-600' : ''}`} />
              <span>{isSaved ? 'Saved in My Shops' : 'Save to My Shops'}</span>
            </button>

          </div>

          {/* Store status banner */}
          <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-1.5 font-bold">
              <span className={`w-2 h-2 rounded-full ${shop.isOpen ? 'bg-emerald-500' : 'bg-rose-500'}`}></span>
              <span className={shop.isOpen ? 'text-emerald-800' : 'text-rose-700'}>
                {shop.isOpen ? 'Accepting Pre-Orders for Pickup' : 'Store Currently Closed'}
              </span>
            </div>

            <span className="text-slate-400 text-[11px]">
              Live counter rates with 0% delivery fee
            </span>
          </div>
        </Card>

        {/* Toast */}
        {toast && (
          <div className="p-3.5 bg-slate-900 text-white rounded-2xl text-xs font-bold shadow-xl animate-in fade-in flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>{toast}</span>
            </div>
            <Link to="/my-shops" className="text-amber-400 hover:underline">
              Go to My Shops →
            </Link>
          </div>
        )}

        {/* Category Filter Tabs & Store Search */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-3">
            {/* Category tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 flex-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`text-xs font-bold px-3.5 py-1.5 rounded-xl transition-all border whitespace-nowrap cursor-pointer ${
                    activeCategory === cat
                      ? 'bg-emerald-700 text-white border-emerald-700 shadow-xs'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* In-store Search Bar */}
            <div className="relative w-44 sm:w-56 shrink-0">
              <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search catalog..."
                value={searchItem}
                onChange={(e) => setSearchItem(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-emerald-600"
              />
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-500 font-semibold px-1">
            <span>{filteredProducts.length} products in this category</span>
            <span>Live store counter rate</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {filteredProducts.map((product) => {
              const qty = getProductQuantityInCart(product.id);
              return (
                <div
                  key={product.id}
                  className={`p-4 rounded-3xl bg-white border transition-all flex flex-col justify-between shadow-xs ${
                    product.inStock
                      ? 'border-slate-200 hover:border-emerald-300 hover:shadow-sm'
                      : 'border-slate-200 bg-slate-50/70 opacity-75'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-3">
                        {product.imageUrl ? (
                          <img
                            src={product.imageUrl}
                            alt={product.name}
                            className="w-10 h-10 object-cover rounded-xl border border-slate-100 shrink-0"
                            onError={(e) => {
                              (e.target as HTMLElement).style.display = 'none';
                            }}
                          />
                        ) : (
                          <span className="text-3xl shrink-0">{product.imageEmoji}</span>
                        )}
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 leading-snug">
                            {product.name}
                          </h4>
                          <span className="text-[11px] text-slate-500 font-medium">
                            Unit: {product.unit}
                          </span>
                        </div>
                      </div>

                      {product.popularityTag && (
                        <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 shrink-0">
                          {product.popularityTag}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <div className="text-base font-black text-slate-900 font-['Outfit']">
                        ₹{product.price}
                      </div>
                      <span className="text-[10px] text-slate-400 block font-mono">
                        {product.updatedAt}
                      </span>
                    </div>

                    <div>
                      {!product.inStock ? (
                        <span className="text-[11px] font-bold text-rose-700 bg-rose-50 px-2.5 py-1 rounded-lg border border-rose-200">
                          Out of Stock
                        </span>
                      ) : qty > 0 ? (
                        <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-300 rounded-xl p-1 shadow-2xs">
                          <button
                            onClick={() => updateCartQuantity(product.id, qty - 1)}
                            className="w-7 h-7 rounded-lg bg-white text-emerald-800 font-bold flex items-center justify-center hover:bg-emerald-100 cursor-pointer shadow-2xs"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-xs font-black text-emerald-900 px-1 font-mono">
                            {qty}
                          </span>
                          <button
                            onClick={() => updateCartQuantity(product.id, qty + 1)}
                            className="w-7 h-7 rounded-lg bg-emerald-700 text-white font-bold flex items-center justify-center hover:bg-emerald-800 cursor-pointer shadow-2xs"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => addToCart(product, 1)}
                          className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs rounded-xl shadow-xs transition-transform hover:scale-102 flex items-center gap-1 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Floating Cart Checkout Bar */}
        {totalCartCount > 0 && (
          <div className="sticky bottom-20 md:bottom-6 z-40 bg-slate-900 text-white p-4 rounded-3xl shadow-2xl border border-slate-700 flex items-center justify-between animate-in slide-in-from-bottom-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-amber-400">
                  {totalCartCount} items from {cart.shopName}
                </span>
              </div>
              <div className="text-base font-black font-['Outfit']">
                Total: ₹{cartSubtotal}
              </div>
            </div>

            <Link
              to="/cart"
              className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs rounded-2xl shadow-md flex items-center gap-1.5 transition-all hover:scale-105"
            >
              <span>Review & Set Arrival ETA</span>
              <ShoppingBag className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}

      </div>
    </CustomerAppLayout>
  );
};
