import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MerchantLayout } from '../../components/layout/MerchantLayout';
import { useApp } from '../../context/AppContext';
import {
  Package,
  CheckCircle2,
  Zap,
  ArrowRight,
  Phone,
  Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';
import type { OrderStatus } from '../../types';

export const MerchantDashboardPage: React.FC = () => {
  const { currentMerchantShop, orders, updateOrderStatus, toggleProductStock } = useApp();
  const [toast, setToast] = useState<string | null>(null);

  const shopOrders = orders.filter((o) => o.shopId === currentMerchantShop.id);
  const activeOrders = shopOrders.filter((o) =>
    ['PLACED', 'ACCEPTED', 'PACKING', 'READY'].includes(o.status)
  );

  const todayRevenue = shopOrders
    .filter((o) => o.status === 'PICKED_UP' || o.status === 'READY')
    .reduce((sum, o) => sum + o.subtotal, 0);

  const handleAdvanceStatus = (orderId: string, currentStatus: OrderStatus) => {
    let nextStatus: OrderStatus = 'ACCEPTED';
    if (currentStatus === 'PLACED') nextStatus = 'PACKING';
    else if (currentStatus === 'ACCEPTED' || currentStatus === 'PACKING') nextStatus = 'READY';
    else if (currentStatus === 'READY') nextStatus = 'PICKED_UP';

    updateOrderStatus(orderId, nextStatus);

    if (nextStatus === 'READY' || nextStatus === 'PICKED_UP') {
      try {
        confetti({ particleCount: 30, spread: 50, origin: { y: 0.6 } });
      } catch {}
    }

    setToast(`Order updated to: ${nextStatus}`);
    setTimeout(() => setToast(null), 2500);
  };

  return (
    <MerchantLayout>
      <div className="space-y-8">
        
        {/* Top Header & Store Status */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">{currentMerchantShop.imageEmoji}</span>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 font-['Outfit'] tracking-tight">
                {currentMerchantShop.name} Counter Console
              </h1>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Sector 7, Jodhpur · Fast-action pre-order terminal
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/merchant/qr"
              className="px-3 py-2 bg-white hover:bg-purple-50 text-slate-800 rounded-xl text-xs font-bold border border-purple-200 flex items-center gap-1.5 transition-colors shadow-2xs"
            >
              <span>A5 Standee Kit</span>
            </Link>
            <Link
              to="/merchant/products"
              className="px-3.5 py-2 bg-purple-700 hover:bg-purple-800 text-white rounded-xl text-xs font-black shadow-md flex items-center gap-1.5 transition-transform hover:scale-102 cursor-pointer"
            >
              <span>+ Add Product</span>
            </Link>
          </div>
        </div>

        {/* Toast Alert */}
        {toast && (
          <div className="p-3.5 bg-purple-700 text-white rounded-2xl text-xs font-extrabold flex items-center gap-2 shadow-xl animate-in fade-in">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>{toast}</span>
          </div>
        )}

        {/* 4 Metric Cards (Clean White / Light Lavender with Soft Shadows) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
          <div className="bg-white border border-purple-100 rounded-3xl p-4 sm:p-5 space-y-1 shadow-2xs hover:border-purple-200 transition-colors">
            <span className="text-[10px] font-extrabold uppercase text-slate-500 tracking-wider">ACTIVE PRE-ORDERS</span>
            <div className="text-2xl sm:text-3xl font-black text-amber-600 font-mono">
              {activeOrders.length}
            </div>
            <span className="text-[11px] text-slate-500 block font-medium">Queue to pack</span>
          </div>

          <div className="bg-white border border-purple-100 rounded-3xl p-4 sm:p-5 space-y-1 shadow-2xs hover:border-purple-200 transition-colors">
            <span className="text-[10px] font-extrabold uppercase text-slate-500 tracking-wider">TODAY'S COUNTER SALES</span>
            <div className="text-2xl sm:text-3xl font-black text-slate-900 font-mono">
              ₹{todayRevenue}
            </div>
            <span className="text-[11px] text-emerald-700 font-bold block">100% Direct Cash/UPI</span>
          </div>

          <div className="bg-white border border-purple-100 rounded-3xl p-4 sm:p-5 space-y-1 shadow-2xs hover:border-purple-200 transition-colors">
            <span className="text-[10px] font-extrabold uppercase text-slate-500 tracking-wider">REPEAT SHOPPER RATE</span>
            <div className="text-2xl sm:text-3xl font-black text-purple-700 font-mono">
              74%
            </div>
            <span className="text-[11px] text-slate-500 block font-medium">From My Shops</span>
          </div>

          <div className="bg-white border border-purple-100 rounded-3xl p-4 sm:p-5 space-y-1 shadow-2xs hover:border-purple-200 transition-colors">
            <span className="text-[10px] font-extrabold uppercase text-slate-500 tracking-wider">AVG PACK SPEED</span>
            <div className="text-2xl sm:text-3xl font-black text-slate-900 font-mono">
              2.4 min
            </div>
            <span className="text-[11px] text-purple-700 font-bold block">Ahead of customer ETA</span>
          </div>
        </div>

        {/* MAIN SECTION: ACTIVE PRE-ORDER QUEUE WITH GIANT ACTION BUTTONS */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-600 animate-ping"></span>
              <h2 className="text-lg font-black text-slate-900 font-['Outfit']">
                Active Pre-Order Queue ({activeOrders.length})
              </h2>
            </div>
            <Link
              to="/merchant/orders"
              className="text-xs font-bold text-purple-700 hover:text-purple-900 flex items-center gap-1 hover:underline"
            >
              <span>View All Order History</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {activeOrders.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeOrders.map((order) => {
                const isPlaced = order.status === 'PLACED';
                const isPacking = order.status === 'ACCEPTED' || order.status === 'PACKING';
                const isReady = order.status === 'READY';

                return (
                  <div
                    key={order.id}
                    className={`bg-white rounded-3xl p-5 border-2 transition-all space-y-4 shadow-md ${
                      isPlaced
                        ? 'border-amber-400 bg-amber-50/20'
                        : isPacking
                        ? 'border-purple-500 bg-purple-50/20'
                        : 'border-emerald-500 bg-emerald-50/20'
                    }`}
                  >
                    {/* Header Info */}
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-black text-purple-900 bg-purple-100 px-2 py-0.5 rounded-md">
                            #{order.token}
                          </span>
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider bg-slate-100 text-slate-700">
                            {order.status}
                          </span>
                        </div>
                        <h3 className="text-base font-extrabold text-slate-900 mt-1">
                          {order.customerName}
                        </h3>
                        <span className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                          <Phone className="w-3 h-3 text-purple-700" />
                          <span>{order.customerPhone}</span>
                        </span>
                      </div>

                      <div className="text-right">
                        <span className="px-2.5 py-1 bg-rose-50 text-rose-800 border border-rose-200 text-xs font-black rounded-xl inline-block animate-pulse">
                          ⚡ Arriving ~{order.estimatedArrivalMinutes}m
                        </span>
                        <div className="text-sm font-mono font-black text-slate-900 mt-1">
                          Collect: ₹{order.subtotal}
                        </div>
                      </div>
                    </div>

                    {/* Items Checklist Box */}
                    <div className="p-3 bg-[#FAF8FF] rounded-2xl border border-purple-100 space-y-1.5 text-xs font-mono">
                      {order.items.map((it, idx) => (
                        <div key={idx} className="flex items-center justify-between text-slate-800">
                          <span className="flex items-center gap-2">
                            <span>{it.imageEmoji}</span>
                            <span className="font-bold">{it.quantity}× {it.productName}</span>
                            <span className="text-[10px] text-slate-500 font-sans">({it.unit})</span>
                          </span>
                          <span className="text-slate-600 font-bold">₹{it.price * it.quantity}</span>
                        </div>
                      ))}
                    </div>

                    {/* LARGE ACTION BUTTON */}
                    <div>
                      {isPlaced && (
                        <button
                          onClick={() => handleAdvanceStatus(order.id, order.status)}
                          className="w-full py-3.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm rounded-2xl shadow-md transition-transform hover:scale-101 flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <Zap className="w-4 h-4" />
                          <span>Accept & Start Packing</span>
                        </button>
                      )}

                      {isPacking && (
                        <button
                          onClick={() => handleAdvanceStatus(order.id, order.status)}
                          className="w-full py-3.5 bg-purple-700 hover:bg-purple-800 text-white font-black text-sm rounded-2xl shadow-md transition-transform hover:scale-101 flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Mark Packed & Ready on Counter</span>
                        </button>
                      )}

                      {isReady && (
                        <button
                          onClick={() => handleAdvanceStatus(order.id, order.status)}
                          className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm rounded-2xl shadow-md transition-transform hover:scale-101 flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <Package className="w-4 h-4" />
                          <span>Confirm Customer Handover (Token: {order.pickupCode})</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-10 text-center border border-purple-100 space-y-3 shadow-2xs">
              <Package className="w-12 h-12 text-purple-300 mx-auto" />
              <h3 className="text-base font-black text-slate-900 font-['Outfit']">
                Counter Queue is Clear!
              </h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                No pending pre-orders. When nearby shoppers tap "Order Again", orders will chime and appear here with arrival timers.
              </p>
            </div>
          )}
        </div>

        {/* QUICK RUSH-HOUR STOCK TOGGLE SWITCHBOARD */}
        <div className="space-y-4 pt-4 border-t border-purple-100">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-black text-slate-900 font-['Outfit']">
                Rush-Hour Stock Switchboard
              </h2>
              <p className="text-xs text-slate-500">
                1-tap toggle to immediately update in-stock / out-of-stock for shoppers
              </p>
            </div>

            <Link
              to="/merchant/inventory"
              className="text-xs font-bold text-purple-700 hover:text-purple-900 hover:underline"
            >
              Full Switchboard →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {currentMerchantShop.products.slice(0, 4).map((p) => (
              <div
                key={p.id}
                className="bg-white border border-purple-100 rounded-2xl p-3.5 flex items-center justify-between gap-2 shadow-2xs hover:border-purple-200 transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-2xl">{p.imageEmoji}</span>
                  <div>
                    <h4 className="text-xs font-extrabold text-slate-900 truncate max-w-[110px]">
                      {p.name}
                    </h4>
                    <span className="font-mono text-[11px] text-slate-500">₹{p.price}</span>
                  </div>
                </div>

                <button
                  onClick={() => toggleProductStock(currentMerchantShop.id, p.id)}
                  className={`px-2.5 py-1.5 rounded-xl font-extrabold text-[10px] cursor-pointer transition-colors border ${
                    p.inStock
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                      : 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100'
                  }`}
                >
                  {p.inStock ? '🟢 In Stock' : '🔴 Out'}
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>
    </MerchantLayout>
  );
};
