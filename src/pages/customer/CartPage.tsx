import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CustomerAppLayout } from '../../components/layout/CustomerAppLayout';
import { useApp } from '../../context/AppContext';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import {
  Trash2,
  Plus,
  Minus,
  Clock,
  Zap,
  ShoppingBag,
  Store
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const CartPage: React.FC = () => {
  const { cart, updateCartQuantity, clearCart, placeOrder, setCartEta } = useApp();
  const [eta, setEta] = useState<number>(cart.etaMinutes || 5);
  const [note, setNote] = useState<string>('');
  const [customerName, setCustomerName] = useState<string>('Rahul Sharma');
  const [customerPhone, setCustomerPhone] = useState<string>('+91 98290 12345');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const subtotal = cart.items.reduce((sum, it) => sum + it.price * it.quantity, 0);

  const handleSelectEta = (minutes: number) => {
    setEta(minutes);
    setCartEta(minutes);
  };

  const handlePlaceOrder = async () => {
    if (!cart.shopId || cart.items.length === 0 || isSubmitting) return;

    setIsSubmitting(true);
    try {
      try {
        confetti({
          particleCount: 70,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch {
        // ignore
      }

      setCartEta(eta);
      const orderNotes = note.trim() || `Arriving in ${eta} minutes`;
      const newOrder = await placeOrder(customerName, customerPhone, orderNotes);
      if (newOrder) {
        navigate(`/order/${newOrder.id}`);
      } else {
        navigate('/shops');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  if (cart.items.length === 0) {
    return (
      <CustomerAppLayout>
        <Card variant="white" padding="lg" className="text-center space-y-4 max-w-md mx-auto my-8">
          <div className="w-16 h-16 rounded-3xl bg-emerald-50 text-emerald-700 mx-auto flex items-center justify-center">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-black text-slate-900 font-['Outfit']">
            Your Cart is Empty
          </h2>
          <p className="text-xs text-slate-500 leading-relaxed">
            Browse nearby stores or re-order from your habitual My Shops collection in 1-tap.
          </p>
          <div className="pt-2 flex flex-col gap-2">
            <Button to="/my-shops" variant="primary" fullWidth>
              Open My Shops Habit Baskets →
            </Button>
            <Button to="/shops" variant="secondary" fullWidth>
              Browse All Nearby Stores
            </Button>
          </div>
        </Card>
      </CustomerAppLayout>
    );
  }

  return (
    <CustomerAppLayout>
      <div className="space-y-6 max-w-2xl mx-auto">
        
        {/* Cart Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black text-slate-900 font-['Outfit']">
              Review Pre-Order
            </h1>
            <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
              <Store className="w-3.5 h-3.5 text-emerald-700" />
              <span>Ordering from: <strong className="text-slate-800">{cart.shopName}</strong></span>
            </p>
          </div>

          <button
            onClick={clearCart}
            className="text-xs text-rose-600 hover:text-rose-800 font-bold flex items-center gap-1 cursor-pointer p-1.5 rounded-lg hover:bg-rose-50"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear Cart</span>
          </button>
        </div>

        {/* Cart Items List */}
        <Card variant="white" padding="md" className="divide-y divide-slate-100 shadow-xs">
          {cart.items.map((item) => (
            <div key={item.productId} className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{item.imageEmoji}</span>
                <div>
                  <h3 className="text-xs sm:text-sm font-extrabold text-slate-900">
                    {item.name}
                  </h3>
                  <span className="text-[11px] text-slate-500 font-medium">
                    ₹{item.price} · {item.unit}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 bg-slate-100 rounded-xl p-1">
                  <button
                    onClick={() => updateCartQuantity(item.productId, item.quantity - 1)}
                    className="w-7 h-7 rounded-lg bg-white text-slate-700 font-bold flex items-center justify-center hover:bg-slate-200 cursor-pointer text-xs shadow-2xs"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="text-xs font-black text-slate-900 px-1 font-mono">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateCartQuantity(item.productId, item.quantity + 1)}
                    className="w-7 h-7 rounded-lg bg-emerald-700 text-white font-bold flex items-center justify-center hover:bg-emerald-800 cursor-pointer text-xs shadow-2xs"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>

                <div className="text-right w-14 font-mono font-black text-xs sm:text-sm text-slate-900">
                  ₹{item.price * item.quantity}
                </div>
              </div>
            </div>
          ))}
        </Card>

        {/* Signature "I'm on my way" ETA Selector */}
        <div className="bg-white rounded-3xl p-5 sm:p-6 border-2 border-emerald-500/50 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-2xl bg-amber-100 text-amber-900 flex items-center justify-center font-bold shadow-2xs">
                <Zap className="w-5 h-5 text-amber-700" />
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-slate-900">
                  "I'm on my way" — Arrival Timing
                </h3>
                <p className="text-[11px] text-slate-500">
                  Shopkeeper will prepare your parcel so it's packed when you reach
                </p>
              </div>
            </div>

            <span className="text-xs font-black text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
              ~{eta} min
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2.5 pt-1">
            {[5, 10, 15].map((minutes) => (
              <button
                key={minutes}
                type="button"
                onClick={() => handleSelectEta(minutes)}
                className={`py-3 px-2 rounded-2xl border text-center transition-all cursor-pointer ${
                  eta === minutes
                    ? 'bg-emerald-700 text-white border-emerald-700 shadow-md ring-2 ring-emerald-400/30'
                    : 'bg-[#FAF9F5] text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <div className="font-black text-sm sm:text-base font-['Outfit']">{minutes} mins</div>
                <div className={`text-[10px] ${eta === minutes ? 'text-emerald-100' : 'text-slate-400'}`}>
                  {minutes === 5 ? 'Almost there' : minutes === 10 ? 'Walking' : 'Commuting'}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Customer Details Form */}
        <Card variant="white" padding="md" className="space-y-3 text-xs shadow-xs">
          <h3 className="font-extrabold text-slate-900">
            Pickup Contact Info
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="font-bold text-slate-600 block mb-1">Your Name</label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-900"
              />
            </div>

            <div>
              <label className="font-bold text-slate-600 block mb-1">Phone Number</label>
              <input
                type="text"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-900"
              />
            </div>
          </div>

          <div>
            <label className="font-bold text-slate-600 block mb-1">Optional Note for Shopkeeper</label>
            <input
              type="text"
              placeholder="e.g. Please give chilled pouch, paper bag if possible"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-900 placeholder-slate-400"
            />
          </div>
        </Card>

        {/* Bill Summary & Order Button */}
        <Card variant="white" padding="md" className="space-y-4 shadow-xs">
          <div className="space-y-2 text-xs divide-y divide-slate-100">
            <div className="flex items-center justify-between text-slate-600">
              <span>Items Total ({cart.items.length} items)</span>
              <span className="font-mono font-bold text-slate-900 text-sm">₹{subtotal}</span>
            </div>
            <div className="pt-2 flex items-center justify-between text-slate-600">
              <span className="flex items-center gap-1 text-emerald-700 font-bold">
                <span>Direct Counter Pickup</span>
              </span>
              <span className="font-mono font-bold text-emerald-700">₹0 (Free)</span>
            </div>
            <div className="pt-3 flex items-center justify-between text-sm">
              <span className="font-extrabold text-slate-900">Total to pay on counter</span>
              <span className="font-mono font-black text-2xl text-slate-900 font-['Outfit']">
                ₹{subtotal}
              </span>
            </div>
          </div>

          <Button
            variant="primary"
            size="lg"
            fullWidth
            isLoading={isSubmitting}
            onClick={handlePlaceOrder}
            leftIcon={<Clock className="w-4 h-4" />}
          >
            {`Send Order & Arrive in ${eta} min`}
          </Button>

          <p className="text-[11px] text-slate-400 text-center">
            No advance online payment required. Pay by UPI or Cash when collecting at the counter.
          </p>
        </Card>

      </div>
    </CustomerAppLayout>
  );
};
