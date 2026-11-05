import React, { useState, useEffect } from 'react';
import { MerchantLayout } from '../../components/layout/MerchantLayout';
import { useApp } from '../../context/AppContext';
import {
  Package,
  CheckCircle2,
  XCircle,
  Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';
import type { OrderStatus } from '../../types';
import { orderService } from '../../services';

export const MerchantOrdersPage: React.FC = () => {
  const { currentMerchantShop, orders, updateOrderStatus } = useApp();
  const [filter, setFilter] = useState<string>('All');
  const [dateFilter, setDateFilter] = useState<'All' | 'Today' | 'Yesterday' | 'This Week' | 'This Month'>('All');
  const [toast, setToast] = useState<string | null>(null);

  // Live incoming order alert for merchant
  useEffect(() => {
    if (!currentMerchantShop?.id) return;
    const unsubscribe = orderService.subscribeToShopOrders(currentMerchantShop.id, {
      onNewOrder: (newOrder) => {
        setToast(`🔔 New Order #${newOrder.orderNumber || newOrder.token} Received from ${newOrder.customerName}!`);
        try {
          confetti({ particleCount: 40, spread: 60, origin: { y: 0.6 } });
        } catch {}
        setTimeout(() => setToast(null), 4000);
      }
    });
    return () => {
      unsubscribe();
    };
  }, [currentMerchantShop?.id]);

  const isMatchingShop = (orderShopId: string) => {
    return (
      orderShopId === currentMerchantShop.id ||
      (currentMerchantShop.id === 'shree-dairy' && orderShopId === 'b0000000-0000-0000-0000-000000000001') ||
      (currentMerchantShop.id === 'b0000000-0000-0000-0000-000000000001' && orderShopId === 'shree-dairy') ||
      (currentMerchantShop.id === 'mahesh-kirana' && orderShopId === 'b0000000-0000-0000-0000-000000000002') ||
      (currentMerchantShop.id === 'b0000000-0000-0000-0000-000000000002' && orderShopId === 'mahesh-kirana')
    );
  };

  const shopOrders = orders.filter((o) => isMatchingShop(o.shopId));

  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const startOfYesterday = startOfToday - 24 * 60 * 60 * 1000;
  const startOfWeek = startOfToday - 7 * 24 * 60 * 60 * 1000;
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).getTime();

  const filteredOrders = shopOrders.filter((o) => {
    // 1. Status Filter
    if (filter === 'Active' && !['PLACED', 'ACCEPTED', 'PACKING', 'READY'].includes(o.status)) return false;
    if (filter === 'Completed' && o.status !== 'PICKED_UP') return false;
    if (filter === 'Cancelled' && o.status !== 'CANCELLED') return false;
    if (filter !== 'All' && filter !== 'Active' && filter !== 'Completed' && filter !== 'Cancelled' && o.status !== filter) return false;

    // 2. Date Horizon Filter (Today, Yesterday, This Week, This Month)
    const rawTime = (o as any)._rawCreatedAt || (o as any).created_at || o.createdAt;
    const orderTime = new Date(rawTime).getTime();
    const validTime = isNaN(orderTime) ? Date.now() : orderTime;

    if (dateFilter === 'Today') return validTime >= startOfToday;
    if (dateFilter === 'Yesterday') return validTime >= startOfYesterday && validTime < startOfToday;
    if (dateFilter === 'This Week') return validTime >= startOfWeek;
    if (dateFilter === 'This Month') return validTime >= startOfMonth;

    return true;
  });

  const handleStatusChange = (orderId: string, newStatus: OrderStatus) => {
    updateOrderStatus(orderId, newStatus);
    if (newStatus === 'READY' || newStatus === 'PICKED_UP') {
      try {
        confetti({ particleCount: 35, spread: 50, origin: { y: 0.6 } });
      } catch {}
    }
    setToast(`Order updated to: ${newStatus}`);
    setTimeout(() => setToast(null), 2500);
  };

  return (
    <MerchantLayout>
      <div className="space-y-6">
        
        {/* Header & Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-900 font-['Outfit']">
              Store Order Management
            </h1>
            <p className="text-xs text-slate-500">
              Live orders and date-filtered historical sales ({filteredOrders.length} orders)
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            {/* Date Filters: Today, Yesterday, This Week, This Month */}
            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar bg-purple-50 p-1 rounded-2xl border border-purple-200 shadow-2xs">
              {(['All', 'Today', 'Yesterday', 'This Week', 'This Month'] as const).map((d) => (
                <button
                  key={d}
                  onClick={() => setDateFilter(d)}
                  className={`text-[11px] font-extrabold px-2.5 py-1 rounded-xl transition-all whitespace-nowrap cursor-pointer ${
                    dateFilter === d
                      ? 'bg-purple-800 text-white shadow-xs font-black'
                      : 'text-purple-900 hover:bg-purple-100/80'
                  }`}
                >
                  {d === 'All' ? 'All Time' : d}
                </button>
              ))}
            </div>

            {/* Status Filter Pills */}
            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar bg-white p-1 rounded-2xl border border-purple-100 shadow-2xs">
              {['All', 'Active', 'PLACED', 'PACKING', 'READY', 'Completed', 'Cancelled'].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`text-xs font-bold px-3 py-1.5 rounded-xl transition-all whitespace-nowrap cursor-pointer ${
                    filter === f
                      ? 'bg-purple-700 text-white shadow-2xs font-extrabold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-purple-50'
                  }`}
                >
                  {f === 'PLACED' ? 'New (Placed)' : f}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Toast */}
        {toast && (
          <div className="p-3 bg-purple-700 text-white rounded-2xl text-xs font-bold flex items-center gap-2 shadow-lg animate-in fade-in">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>{toast}</span>
          </div>
        )}

        {/* Orders List */}
        <div className="space-y-4">
          {filteredOrders.length > 0 ? (
            filteredOrders.map((order) => {
              const isPlaced = order.status === 'PLACED';
              const isPacking = order.status === 'ACCEPTED' || order.status === 'PACKING';
              const isReady = order.status === 'READY';
              const isPickedUp = order.status === 'PICKED_UP';
              const isCancelled = order.status === 'CANCELLED';

              return (
                <div
                  key={order.id}
                  className="bg-white rounded-3xl p-5 sm:p-6 border border-purple-100 space-y-4 shadow-2xs hover:border-purple-200 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-purple-100">
                    <div className="flex items-center gap-3">
                      <span className="font-mono font-black text-purple-900 bg-purple-50 px-2 py-0.5 rounded-lg text-base border border-purple-200">
                        #{order.orderNumber || order.token}
                      </span>
                      <div>
                        <h3 className="text-sm font-extrabold text-slate-900">
                          {order.customerName}
                        </h3>
                        <span className="text-xs text-slate-500 font-mono">
                          {order.customerPhone ? `${order.customerPhone} · ` : ''}Placed at {order.createdAt}
                        </span>
                        {order.notes && (
                          <div className="text-[11px] text-amber-800 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200 font-medium inline-block mt-0.5">
                            Note: {order.notes}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2.5 py-1 rounded-xl text-xs font-black uppercase ${
                          isPlaced
                            ? 'bg-amber-50 text-amber-900 border border-amber-200'
                            : isPacking
                            ? 'bg-purple-50 text-purple-900 border border-purple-200'
                            : isReady
                            ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                            : isPickedUp
                            ? 'bg-slate-100 text-slate-600'
                            : 'bg-rose-50 text-rose-700 border border-rose-200'
                        }`}
                      >
                        {order.status}
                      </span>

                      <span className="font-mono font-black text-base text-slate-900">
                        ₹{order.subtotal}
                      </span>
                    </div>
                  </div>

                  {/* Items list */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                    {order.items.map((it, idx) => (
                      <div
                        key={idx}
                        className="p-2.5 bg-[#FAF8FF] rounded-xl border border-purple-100 flex items-center justify-between"
                      >
                        <span className="flex items-center gap-2 text-slate-800">
                          <span>{it.imageEmoji}</span>
                          <span className="font-bold">{it.quantity}× {it.productName}</span>
                        </span>
                        <span className="text-slate-600 font-bold">₹{it.price * it.quantity}</span>
                      </div>
                    ))}
                  </div>

                  {/* Action Bar */}
                  <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
                      <span>Pickup Code:</span>
                      <strong className="text-purple-950 text-sm bg-purple-50 px-2 py-0.5 rounded-lg border border-purple-200">
                        {order.pickupCode}
                      </strong>
                    </div>

                    <div className="flex items-center gap-2">
                      {isPlaced && (
                        <>
                          <button
                            onClick={async () => {
                              await handleStatusChange(order.id, 'ACCEPTED');
                            }}
                            className="px-4 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs rounded-xl cursor-pointer shadow-2xs"
                          >
                            Accept Order
                          </button>
                          <button
                            onClick={() => handleStatusChange(order.id, 'CANCELLED')}
                            className="px-3 py-2 bg-white hover:bg-rose-50 text-rose-700 border border-rose-200 text-xs font-bold rounded-xl cursor-pointer"
                          >
                            Cancel
                          </button>
                        </>
                      )}

                      {order.status === 'ACCEPTED' && (
                        <button
                          onClick={() => handleStatusChange(order.id, 'PACKING')}
                          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-black text-xs rounded-xl cursor-pointer shadow-2xs flex items-center gap-1.5"
                        >
                          <Package className="w-3.5 h-3.5" />
                          <span>Start Packing</span>
                        </button>
                      )}

                      {order.status === 'PACKING' && (
                        <button
                          onClick={() => handleStatusChange(order.id, 'READY')}
                          className="px-4 py-2 bg-purple-700 hover:bg-purple-800 text-white font-black text-xs rounded-xl cursor-pointer flex items-center gap-1.5 shadow-2xs"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Mark Ready at Counter</span>
                        </button>
                      )}

                      {isReady && (
                        <button
                          onClick={() => handleStatusChange(order.id, 'PICKED_UP')}
                          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs rounded-xl cursor-pointer flex items-center gap-1.5 shadow-2xs"
                        >
                          <Package className="w-3.5 h-3.5" />
                          <span>Confirm Customer Picked Up</span>
                        </button>
                      )}

                      {isPickedUp && (
                        <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          <span>Collected in 15 seconds</span>
                        </span>
                      )}

                      {isCancelled && (
                        <span className="text-xs font-bold text-rose-600 flex items-center gap-1">
                          <XCircle className="w-4 h-4" />
                          <span>Order Cancelled</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="bg-white rounded-3xl p-10 text-center border border-purple-100 space-y-2 shadow-2xs">
              <Package className="w-10 h-10 text-purple-300 mx-auto" />
              <h3 className="text-sm font-black text-slate-900">No orders matching filter</h3>
            </div>
          )}
        </div>

      </div>
    </MerchantLayout>
  );
};
