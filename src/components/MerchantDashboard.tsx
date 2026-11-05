import React, { useState } from 'react';
import {
  Plus,
  Edit2,
  Check,
  X,
  Sparkles,
  TrendingUp,
  Clock,
  Package
} from 'lucide-react';
import { MERCHANT_STORE_METRICS } from '../data/orders';

export const MerchantDashboard: React.FC = () => {
  // Live editable state for merchant dashboard demonstration
  const [orders, setOrders] = useState([
    {
      id: 'ord-1048',
      orderNumber: '#1048',
      customer: 'Rahul Sharma',
      itemsCount: 4,
      total: 273,
      eta: 'Arriving in 5 min',
      status: 'pending',
      items: 'Milk 1L ×2, Curd 500g ×1, Bread ×1, Paneer ×1'
    },
    {
      id: 'ord-1047',
      orderNumber: '#1047',
      customer: 'Priya Mehta',
      itemsCount: 2,
      total: 438,
      eta: 'Arriving in 12 min',
      status: 'packing',
      items: 'Cow Milk 1L ×1, Desi Ghee 500ml ×1'
    }
  ]);

  const [products, setProducts] = useState([
    { id: 'p1', name: 'Full Cream Milk (1L)', price: 58, inStock: true, category: 'Dairy' },
    { id: 'p2', name: 'Fresh Set Curd (500g)', price: 40, inStock: true, category: 'Dairy' },
    { id: 'p3', name: 'Desi Butter / Makkhan (250g)', price: 58, inStock: false, category: 'Dairy' },
    { id: 'p4', name: 'Fresh Paneer (200g)', price: 90, inStock: true, category: 'Dairy' }
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [newProductName, setNewProductName] = useState('');
  const [newProductPrice, setNewProductPrice] = useState('');
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [editPriceValue, setEditPriceValue] = useState<string>('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleOrderAction = (orderId: string) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id === orderId) {
          const nextStatus = o.status === 'pending' ? 'packing' : 'ready';
          showToast(`Order ${o.orderNumber} updated to ${nextStatus === 'packing' ? 'Packing' : 'Ready for Pickup'}!`);
          return { ...o, status: nextStatus };
        }
        return o;
      })
    );
  };

  const toggleProductStock = (id: string) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === id) {
          const nextStock = !p.inStock;
          showToast(`${p.name} marked as ${nextStock ? 'In Stock 🟢' : 'Out of Stock 🔴'}`);
          return { ...p, inStock: nextStock };
        }
        return p;
      })
    );
  };

  const handlePriceSave = (id: string) => {
    const numPrice = Number(editPriceValue);
    if (!isNaN(numPrice) && numPrice > 0) {
      setProducts((prev) =>
        prev.map((p) => (p.id === id ? { ...p, price: numPrice } : p))
      );
      showToast(`Price updated to ₹${numPrice}!`);
      setEditingProductId(null);
    }
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProductName || !newProductPrice) return;
    const newP = {
      id: `p-${Date.now()}`,
      name: newProductName,
      price: Number(newProductPrice),
      inStock: true,
      category: 'Dairy'
    };
    setProducts([newP, ...products]);
    setNewProductName('');
    setNewProductPrice('');
    setShowAddModal(false);
    showToast(`Added "${newProductName}" to catalog!`);
  };

  return (
    <section id="shopkeepers" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-50 text-purple-900 text-xs font-extrabold uppercase tracking-widest border border-purple-200">
            <span>Built For Indian Shopkeepers</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight font-['Outfit']">
            Your shop deserves a digital storefront.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Simple tools for local shopkeepers. No complicated POS systems, no costly hardware.
            Run your store from any basic phone or tablet in a few taps.
          </p>
        </div>

        {/* Big Merchant Operating System Mockup */}
        <div className="max-w-5xl mx-auto bg-[#130B29] text-white rounded-3xl p-6 sm:p-8 border border-purple-900/60 shadow-2xl space-y-6">
          
          {/* Top Merchant Dashboard Navigation Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-purple-900/80">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-purple-700/30 border border-purple-500/40 flex items-center justify-center text-purple-300 font-extrabold text-lg">
                SD
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-extrabold text-white font-['Outfit']">
                    {MERCHANT_STORE_METRICS.storeName}
                  </h3>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    🟢 Counter Open
                  </span>
                </div>
                <p className="text-xs text-purple-300/70">
                  {MERCHANT_STORE_METRICS.location} · Merchant: {MERCHANT_STORE_METRICS.merchantName}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-white bg-purple-600 hover:bg-purple-500 rounded-xl transition-colors shadow-sm cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Product</span>
              </button>
            </div>
          </div>

          {/* Today's Key Metrics Overview */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-4 rounded-2xl bg-[#1F123D]/80 border border-purple-900/80">
              <span className="text-[10px] font-bold text-purple-300 uppercase tracking-wider block">
                TODAY'S ORDERS
              </span>
              <div className="text-2xl font-black text-white font-mono mt-1">17</div>
              <span className="text-[10px] text-purple-300 font-semibold flex items-center gap-1 mt-1">
                <TrendingUp className="w-3 h-3 text-purple-400" /> +4 vs yesterday
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-[#1F123D]/80 border border-purple-900/80">
              <span className="text-[10px] font-bold text-purple-300 uppercase tracking-wider block">
                CUSTOMERS
              </span>
              <div className="text-2xl font-black text-white font-mono mt-1">13</div>
              <span className="text-[10px] text-amber-400 font-semibold mt-1 block">
                68% repeat regulars
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-[#1F123D]/80 border border-purple-900/80">
              <span className="text-[10px] font-bold text-purple-300 uppercase tracking-wider block">
                TODAY'S SALES
              </span>
              <div className="text-2xl font-black text-emerald-400 font-mono mt-1">
                ₹4,380
              </div>
              <span className="text-[10px] text-purple-300/60 mt-1 block">
                Zero commission cut
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-[#1F123D]/80 border border-purple-900/80">
              <span className="text-[10px] font-bold text-purple-300 uppercase tracking-wider block">
                AVG. PACK TIME
              </span>
              <div className="text-2xl font-black text-white font-mono mt-1">2.4 min</div>
              <span className="text-[10px] text-purple-300 font-semibold mt-1 block">
                Fast & ready
              </span>
            </div>
          </div>

          {/* Toast Notification for Merchant Action */}
          {toastMessage && (
            <div className="p-3 rounded-xl bg-purple-500/20 border border-purple-500/40 text-purple-200 text-xs font-semibold flex items-center gap-2 animate-in fade-in">
              <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
              <span>{toastMessage}</span>
            </div>
          )}

          {/* Main Dashboard Split: Live Orders vs Product Catalog Control */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Left: Incoming Orders Queue (5 Cols) */}
            <div className="lg:col-span-5 space-y-3">
              <div className="flex items-center justify-between pb-1">
                <h4 className="text-xs font-extrabold text-purple-200 uppercase tracking-wider flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  <span>Incoming Pre-Orders ({orders.length})</span>
                </h4>
                <span className="text-[10px] text-purple-400/80">Auto-Refreshed</span>
              </div>

              <div className="space-y-3">
                {orders.map((ord) => (
                  <div
                    key={ord.id}
                    className="p-4 rounded-2xl bg-[#1F123D] border border-purple-900 space-y-3 hover:border-purple-700 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-amber-400 text-sm">
                          {ord.orderNumber}
                        </span>
                        <span className="text-xs font-bold text-white">{ord.customer}</span>
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30">
                        {ord.eta}
                      </span>
                    </div>

                    <p className="text-[11px] text-purple-200 bg-[#120824] p-2 rounded-lg border border-purple-950 font-mono">
                      {ord.items}
                    </p>

                    <div className="flex items-center justify-between pt-1 text-xs">
                      <div>
                        <span className="text-purple-300/70 text-[10px] block">TOTAL AMOUNT</span>
                        <span className="font-bold text-emerald-400 font-mono">₹{ord.total}</span>
                      </div>

                      <button
                        onClick={() => handleOrderAction(ord.id)}
                        className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                          ord.status === 'pending'
                            ? 'bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-sm'
                            : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm'
                        }`}
                      >
                        {ord.status === 'pending' ? 'Accept & Pack' : '✓ Mark as Ready'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Product & Price Control Catalog (7 Cols) */}
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center justify-between pb-1">
                <h4 className="text-xs font-extrabold text-purple-200 uppercase tracking-wider flex items-center gap-1.5">
                  <Package className="w-3.5 h-3.5 text-purple-400" />
                  <span>Store Catalog & Instant Stock Toggle</span>
                </h4>
                <span className="text-[10px] text-purple-400/80">Tap to edit price / stock</span>
              </div>

              <div className="space-y-2.5">
                {products.map((prod) => (
                  <div
                    key={prod.id}
                    className="p-3.5 rounded-2xl bg-[#1F123D]/80 border border-purple-900/80 flex items-center justify-between gap-3 hover:border-purple-700 transition-colors"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-white">{prod.name}</span>
                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-purple-950 text-purple-300">
                          {prod.category}
                        </span>
                      </div>

                      {/* Editing Price Mode */}
                      {editingProductId === prod.id ? (
                        <div className="flex items-center gap-1.5 mt-1">
                          <span className="text-xs text-purple-300">₹</span>
                          <input
                            type="number"
                            value={editPriceValue}
                            onChange={(e) => setEditPriceValue(e.target.value)}
                            className="w-16 px-1.5 py-0.5 bg-[#120824] border border-purple-500 rounded text-xs text-white font-mono"
                          />
                          <button
                            onClick={() => handlePriceSave(prod.id)}
                            className="p-1 rounded bg-purple-600 text-white hover:bg-purple-500"
                          >
                            <Check className="w-3 h-3" />
                          </button>
                          <button
                            onClick={() => setEditingProductId(null)}
                            className="p-1 rounded bg-slate-800 text-slate-400 hover:bg-slate-700"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-sm font-black text-purple-300 font-mono">
                            ₹{prod.price}
                          </span>
                          <button
                            onClick={() => {
                              setEditingProductId(prod.id);
                              setEditPriceValue(String(prod.price));
                            }}
                            className="text-[10px] text-purple-400 hover:text-white flex items-center gap-0.5 underline cursor-pointer"
                          >
                            <Edit2 className="w-2.5 h-2.5" /> Edit Price
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Stock Switch Toggle */}
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => toggleProductStock(prod.id)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                          prod.inStock
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30'
                            : 'bg-rose-500/20 text-rose-300 border border-rose-500/40 hover:bg-rose-500/30'
                        }`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full ${
                            prod.inStock ? 'bg-emerald-400' : 'bg-rose-400'
                          }`}
                        ></span>
                        <span>{prod.inStock ? 'In Stock' : 'Out of Stock'}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Simple Merchant Control Manifesto Banner */}
          <div className="pt-4 border-t border-purple-900/80 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-purple-300/80">
            <p>
              <strong className="text-white">You are the store master:</strong> You control your catalog. You control your prices. You control what customers can order.
            </p>
            <span className="text-[11px] font-mono text-purple-300 shrink-0">
              No Commissions · Direct Customer Relationship
            </span>
          </div>

        </div>

      </div>

      {/* Add Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#130B29] text-white rounded-3xl p-6 max-w-md w-full border border-purple-800 shadow-2xl space-y-4 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-purple-900">
              <h3 className="text-base font-extrabold text-white">Add New Product to Storefront</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-purple-300 hover:text-white p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddProduct} className="space-y-3.5">
              <div>
                <label className="text-xs font-bold text-purple-300 block mb-1">
                  Product Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Buffalo Milk 1L, Farm Ghee 1kg"
                  value={newProductName}
                  onChange={(e) => setNewProductName(e.target.value)}
                  required
                  className="w-full px-3 py-2 bg-[#1F123D] border border-purple-800 rounded-xl text-xs text-white focus:outline-none focus:border-purple-400"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-purple-300 block mb-1">
                  Price (₹ INR)
                </label>
                <input
                  type="number"
                  placeholder="e.g. 64"
                  value={newProductPrice}
                  onChange={(e) => setNewProductPrice(e.target.value)}
                  required
                  className="w-full px-3 py-2 bg-[#1F123D] border border-purple-800 rounded-xl text-xs text-white focus:outline-none focus:border-purple-400"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-xs font-bold text-purple-300 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white font-extrabold text-xs rounded-xl shadow-sm cursor-pointer"
                >
                  Save to Storefront
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
