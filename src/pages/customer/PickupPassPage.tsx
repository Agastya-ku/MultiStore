import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CustomerAppLayout } from '../../components/layout/CustomerAppLayout';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/ui/Button';
import {
  QrCode,
  CheckCircle2,
  Store,
  MapPin,
  ArrowLeft,
  PackageCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';
import type { Order } from '../../types';
import { orderService } from '../../services';

export const PickupPassPage: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const { orders, updateOrderStatus } = useApp();
  const [collected, setCollected] = useState(false);
  const [fetchedOrder, setFetchedOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (orderId && !orders.find((o) => o.id === orderId)) {
      orderService.getOrderById(orderId).then((ord) => {
        if (ord) setFetchedOrder(ord);
      });
    }
  }, [orderId, orders]);

  // Real-time synchronization: subscribe to live status updates by merchant
  useEffect(() => {
    const targetId = orderId || (orders[0]?.id);
    if (!targetId) return;

    const unsubscribe = orderService.subscribeToOrder(targetId, {
      onStatusChange: (updatedOrder) => {
        setFetchedOrder(updatedOrder);
        if (updatedOrder.status === 'PICKED_UP') {
          setCollected(true);
        }
      },
      onReconnect: () => {
        orderService.getOrderById(targetId).then((ord) => {
          if (ord) setFetchedOrder(ord);
        });
      }
    });

    return () => {
      unsubscribe();
    };
  }, [orderId, orders]);

  const order = fetchedOrder || orders.find((o) => o.id === orderId) || orders[0];

  const handleConfirmPickup = () => {
    setCollected(true);
    updateOrderStatus(order.id, 'PICKED_UP');
    try {
      confetti({
        particleCount: 90,
        spread: 80,
        origin: { y: 0.6 }
      });
    } catch {}
  };

  return (
    <CustomerAppLayout>
      <div className="space-y-6 max-w-md mx-auto text-center">
        
        {/* Back Link */}
        <div className="text-left">
          <Link
            to={`/order/${order.id}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Live Status Tracker</span>
          </Link>
        </div>

        {/* Digital Pickup Pass Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-emerald-600 shadow-2xl space-y-6 relative overflow-hidden">
          
          {/* Top Pass Header */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-700 text-white flex items-center justify-center font-bold text-xs shadow-sm">
                <Store className="w-4 h-4" />
              </div>
              <div className="text-left">
                <h2 className="text-xs font-black uppercase text-slate-900 tracking-wider">
                  MultiStore PICKUP PASS
                </h2>
                <span className="text-[10px] text-emerald-700 font-bold block">
                  Verified Counter Token
                </span>
              </div>
            </div>

            <span className="px-3 py-1 bg-emerald-100 text-emerald-900 text-[10px] font-black rounded-full uppercase">
              {order.status}
            </span>
          </div>

          {/* Big Pickup Code */}
          <div className="p-5 bg-[#FAF9F5] rounded-2xl border border-slate-200 space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
              SHOW THIS CODE AT STORE COUNTER
            </span>
            <div className="text-5xl font-black font-mono text-slate-900 tracking-widest py-1">
              {order.pickupCode}
            </div>
            <p className="text-xs text-slate-600 font-semibold">
              Order #{order.token} · {order.items.length} items packed
            </p>
          </div>

          {/* QR Code for Storekeeper Scanner */}
          <div className="p-4 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 inline-block">
            <QrCode className="w-36 h-36 mx-auto text-slate-900" />
            <span className="text-[9px] font-mono text-slate-400 block mt-1">
              Storekeeper scan verified
            </span>
          </div>

          {/* Store & Handover Instructions */}
          <div className="p-4 bg-slate-50 rounded-2xl text-xs text-left space-y-1.5 border border-slate-100">
            <div className="flex items-center gap-1.5 font-bold text-slate-900">
              <MapPin className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
              <span>{order.shopName} Counter</span>
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              Quote code <strong className="text-slate-900 font-mono">{order.pickupCode}</strong>, collect your sealed parcel, and pay <strong className="text-slate-900">₹{order.subtotal}</strong> by UPI/Cash.
            </p>
          </div>

          {/* Handover Complete Button */}
          {collected || order.status === 'PICKED_UP' ? (
            <div className="p-4 bg-emerald-50 text-emerald-900 rounded-2xl border border-emerald-200 text-xs font-black flex items-center justify-center gap-2 animate-in zoom-in-95">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>✓ Order Picked Up & Completed!</span>
            </div>
          ) : (
            <Button
              variant="primary"
              size="lg"
              fullWidth
              onClick={handleConfirmPickup}
              leftIcon={<PackageCheck className="w-4 h-4" />}
            >
              Confirm Order Picked Up
            </Button>
          )}

        </div>

        {/* Back to Home / My Shops */}
        <div className="flex items-center justify-center gap-4 text-xs text-slate-500 font-semibold">
          <Link to="/shops" className="hover:text-slate-900">
            Explore More Stores
          </Link>
          <span>·</span>
          <Link to="/my-shops" className="text-emerald-700 font-bold hover:underline">
            Go to My Shops
          </Link>
        </div>

      </div>
    </CustomerAppLayout>
  );
};
