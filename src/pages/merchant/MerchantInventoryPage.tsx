import React, { useState } from 'react';
import { MerchantLayout } from '../../components/layout/MerchantLayout';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, XCircle, Search, Sparkles } from 'lucide-react';

export const MerchantInventoryPage: React.FC = () => {
  const { currentMerchantShop, toggleProductStock, updateShopStatus } = useApp();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'All' | 'InStock' | 'OutOfStock'>('All');
  const [toast, setToast] = useState<string | null>(null);

  const filteredProducts = currentMerchantShop.products.filter((p) => {
    const matchesSearch = !search || p.name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter =
      filter === 'All' ||
      (filter === 'InStock' && p.inStock) ||
      (filter === 'OutOfStock' && !p.inStock);
    return matchesSearch && matchesFilter;
  });

  const handleToggle = (productId: string, name: string, currentStock: boolean) => {
    toggleProductStock(currentMerchantShop.id, productId);
    setToast(`${name} marked ${!currentStock ? '🟢 In Stock' : '🔴 Out of Stock'}`);
    setTimeout(() => setToast(null), 2000);
  };

  const inStockCount = currentMerchantShop.products.filter((p) => p.inStock).length;
  const outOfStockCount = currentMerchantShop.products.filter((p) => !p.inStock).length;

  return (
    <MerchantLayout>
      <div className="space-y-6">
        
        {/* Header & Rush Hour Emergency Switch */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-900 font-['Outfit']">
              Rush-Hour Stock Switchboard
            </h1>
            <p className="text-xs text-slate-500">
              Giant 1-tap toggles to prevent out-of-stock complaints during evening peak rush
            </p>
          </div>

          {/* Rush Hour Pause Switch */}
          <div className="flex items-center gap-3 p-2.5 bg-white rounded-2xl border border-purple-100 shadow-2xs self-start">
            <span className="text-xs font-extrabold text-slate-800">
              {currentMerchantShop.isOpen ? '⚡ Counter Rush Active' : '⏸️ Orders Paused'}
            </span>
            <button
              onClick={() => updateShopStatus(currentMerchantShop.id, !currentMerchantShop.isOpen)}
              className={`px-3 py-1.5 rounded-xl font-black text-xs cursor-pointer transition-colors ${
                currentMerchantShop.isOpen
                  ? 'bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100'
                  : 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
              }`}
            >
              {currentMerchantShop.isOpen ? 'Pause All Pre-Orders' : 'Resume Pre-Orders'}
            </button>
          </div>
        </div>

        {/* Toast */}
        {toast && (
          <div className="p-3 bg-purple-700 text-white rounded-2xl text-xs font-bold flex items-center gap-2 shadow-lg animate-in fade-in">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>{toast}</span>
          </div>
        )}

        {/* Quick Stats & Filters */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setFilter('All')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                filter === 'All'
                  ? 'bg-purple-700 text-white border-purple-700 shadow-2xs font-extrabold'
                  : 'bg-white text-slate-700 border-purple-100 hover:bg-purple-50'
              }`}
            >
              All Items ({currentMerchantShop.products.length})
            </button>
            <button
              onClick={() => setFilter('InStock')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                filter === 'InStock'
                  ? 'bg-emerald-700 text-white border-emerald-700 shadow-2xs font-extrabold'
                  : 'bg-white text-slate-700 border-purple-100 hover:bg-purple-50'
              }`}
            >
              🟢 In Stock ({inStockCount})
            </button>
            <button
              onClick={() => setFilter('OutOfStock')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                filter === 'OutOfStock'
                  ? 'bg-rose-700 text-white border-rose-700 shadow-2xs font-extrabold'
                  : 'bg-white text-slate-700 border-purple-100 hover:bg-purple-50'
              }`}
            >
              🔴 Out of Stock ({outOfStockCount})
            </button>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-purple-400" />
            <input
              type="text"
              placeholder="Quick search item..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 bg-white border border-purple-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 shadow-2xs"
            />
          </div>
        </div>

        {/* GIANT TACTILE SWITCHBOARD GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className={`rounded-3xl p-5 border-2 transition-all flex flex-col justify-between space-y-4 shadow-2xs ${
                product.inStock
                  ? 'bg-white border-purple-100 hover:border-purple-300'
                  : 'bg-slate-50 border-rose-200 opacity-80'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{product.imageEmoji}</span>
                  <div>
                    <h3 className="text-sm font-black text-slate-900 font-['Outfit']">
                      {product.name}
                    </h3>
                    <span className="text-xs text-slate-500 font-mono">
                      {product.unit} · ₹{product.price}
                    </span>
                  </div>
                </div>

                <span
                  className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md ${
                    product.inStock ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-rose-50 text-rose-800 border border-rose-200'
                  }`}
                >
                  {product.inStock ? 'AVAILABLE' : 'SOLDOUT'}
                </span>
              </div>

              {/* GIANT 1-TAP ACTION BUTTON */}
              <button
                onClick={() => handleToggle(product.id, product.name, product.inStock)}
                className={`w-full py-3 rounded-2xl font-black text-xs cursor-pointer transition-all shadow-sm flex items-center justify-center gap-2 ${
                  product.inStock
                    ? 'bg-rose-600 hover:bg-rose-700 text-white'
                    : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                }`}
              >
                {product.inStock ? (
                  <>
                    <XCircle className="w-4 h-4" />
                    <span>Tap to Mark OUT OF STOCK</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Tap to Mark BACK IN STOCK</span>
                  </>
                )}
              </button>
            </div>
          ))}
        </div>

      </div>
    </MerchantLayout>
  );
};
