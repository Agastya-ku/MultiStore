import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { CustomerAppLayout } from '../../components/layout/CustomerAppLayout';
import { useApp } from '../../context/AppContext';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import {
  QrCode,
  Store
} from 'lucide-react';
import type { Order, OrderStatus } from '../../types';
import { orderService } from '../../services';

export const OrderStatusPage: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const { orders, updateOrderStatus } = useApp();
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

  const getStepIndex = (status: OrderStatus) => {
    switch (status) {
      case 'PLACED':
        return 0;
      case 'ACCEPTED':
        return 1;
      case 'PACKING':
        return 2;
      case 'READY':
        return 3;
      case 'PICKED_UP':
        return 4;
      default:
        return 0;
    }
  };

  const currentStep = getStepIndex(order.status);

  const steps = [
    { label: 'Order Sent', desc: 'Shopkeeper alerted' },
    { label: 'Accepted', desc: 'Store acknowledged' },
    { label: 'Packing', desc: 'Items bagged at counter' },
    { label: 'Ready', desc: 'Sealed & waiting' },
    { label: 'Picked Up', desc: 'Handed over' }
  ];

  return (
    <CustomerAppLayout>
      <div className="space-y-6 max-w-2xl mx-auto">
        
        {/* Top Live Progress Header */}
        <Card variant="white" padding="lg" className="text-center space-y-5 shadow-md">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-extrabold uppercase tracking-widest border border-emerald-200">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            <span>Live Order Tracking</span>
          </div>

          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 font-['Outfit']">
              {order.status === 'READY'
                ? 'Your Order is Ready for Pickup!'
                : order.status === 'PICKED_UP'
                ? 'Order Picked Up & Completed ✓'
                : order.status === 'PACKING'
                ? 'Shopkeeper is Packing Your Parcel'
                : 'Order Sent to Store Counter'}
            </h1>
            <p className="text-xs text-slate-500">
              {order.shopName} · Estimated arrival: ~{order.estimatedArrivalMinutes} minutes
            </p>
          </div>

          {/* Large Token & Code Header */}
          <div className="p-4 sm:p-5 bg-[#FAF9F5] rounded-3xl border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
            <div>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">
                YOUR PICKUP CODE
              </span>
              <span className="font-mono font-black text-3xl text-slate-900 tracking-wider">
                {order.pickupCode}
              </span>
            </div>

            <Button
              to={`/pickup/${order.id}`}
              variant="primary"
              size="md"
              leftIcon={<QrCode className="w-4 h-4" />}
            >
              Open Pickup Pass
            </Button>
          </div>

          {/* 5-Stage Step Progression Stepper */}
          <div className="pt-2 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold px-1">
              {steps.map((step, idx) => {
                const isPassed = currentStep >= idx;
                const isCurrent = currentStep === idx;
                return (
                  <div key={idx} className="flex flex-col items-center gap-1.5 flex-1">
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black transition-all ${
                        isPassed
                          ? 'bg-emerald-600 text-white shadow-sm ring-2 ring-emerald-400/30'
                          : 'bg-slate-100 text-slate-400'
                      } ${isCurrent ? 'scale-110' : ''}`}
                    >
                      {isPassed ? '✓' : idx + 1}
                    </div>
                    <span
                      className={`text-[10px] text-center hidden sm:block ${
                        isPassed ? 'text-slate-900 font-bold' : 'text-slate-400'
                      }`}
                    >
                      {step.label}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-600 transition-all duration-700"
                style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Live Simulation Controls to test all stages */}
          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-center gap-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase">
              Simulate Store Progress:
            </span>
            {(['PLACED', 'ACCEPTED', 'PACKING', 'READY', 'PICKED_UP'] as OrderStatus[]).map((st) => (
              <button
                key={st}
                onClick={() => updateOrderStatus(order.id, st)}
                className={`text-[10px] font-bold px-2.5 py-1 rounded-lg border cursor-pointer transition-colors ${
                  order.status === st
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

        </Card>

        {/* Order Details & Bill Summary */}
        <Card variant="white" padding="md" className="space-y-4 shadow-xs">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Store className="w-4 h-4 text-emerald-700" />
              <h3 className="text-sm font-extrabold text-slate-900">
                {order.shopName}
              </h3>
            </div>
            <span className="text-xs text-slate-500 font-mono">
              Ordered at {order.createdAt}
            </span>
          </div>

          {/* Items breakdown */}
          <div className="space-y-2.5 text-xs text-slate-700 divide-y divide-slate-50">
            {order.items.map((it, idx) => (
              <div key={idx} className="pt-2 first:pt-0 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="text-xl">{it.imageEmoji}</span>
                  <div>
                    <span className="font-bold text-slate-900 block leading-tight">
                      {it.quantity}× {it.productName}
                    </span>
                    <span className="text-[10px] text-slate-400">{it.unit}</span>
                  </div>
                </div>
                <span className="font-mono font-bold text-slate-900 text-xs sm:text-sm">
                  ₹{it.price * it.quantity}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs sm:text-sm">
            <span className="text-slate-600 font-semibold">Total to Pay at Counter:</span>
            <span className="text-xl font-black text-slate-900 font-['Outfit']">
              ₹{order.subtotal}
            </span>
          </div>
        </Card>

      </div>
    </CustomerAppLayout>
  );
};
