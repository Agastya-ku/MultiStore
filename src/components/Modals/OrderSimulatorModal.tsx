import React, { useState } from 'react';
import {
  X,
  ShoppingBag,
  CheckCircle2,
  Sparkles,
  Package,
  Store,
  RotateCcw
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface OrderSimulatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const OrderSimulatorModal: React.FC<OrderSimulatorModalProps> = ({
  isOpen,
  onClose
}) => {
  const [step, setStep] = useState<'cart' | 'travel' | 'ready'>('cart');
  const [eta, setEta] = useState<string>('6 min');

  if (!isOpen) return null;

  const triggerOrder = () => {
    setStep('travel');
    setTimeout(() => {
      setStep('ready');
      try {
        confetti({
          particleCount: 70,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch {
        // ignore
      }
    }, 2800);
  };

  const handleReset = () => {
    setStep('cart');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#FAF9F5] rounded-3xl p-6 sm:p-8 max-w-md w-full border border-slate-200 shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-slate-900 font-['Outfit']">
                10-Second Pre-Order Simulator
              </h3>
              <p className="text-[11px] text-slate-500">Experience order ahead & zero queue pickup</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step 1: Cart & ETA Selection */}
        {step === 'cart' && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-900">
                  <Store className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Shree Dairy (250m away)</span>
                </div>
                <span className="text-xs font-bold text-emerald-700">Total: ₹138</span>
              </div>

              <div className="space-y-1.5 text-xs text-slate-600">
                <div className="flex justify-between py-1 border-b border-slate-50">
                  <span>🥛 Full Cream Milk 1L</span>
                  <span className="font-bold text-slate-900">₹56</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-50">
                  <span>🥣 Set Dahi 500g</span>
                  <span className="font-bold text-slate-900">₹40</span>
                </div>
                <div className="flex justify-between py-1">
                  <span>🍞 Fresh Multigrain Bread</span>
                  <span className="font-bold text-slate-900">₹42</span>
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                WHEN WILL YOU REACH THE COUNTER?
              </label>
              <div className="grid grid-cols-3 gap-2">
                {['5 min', '6 min', '10 min'].map((time) => (
                  <button
                    key={time}
                    onClick={() => setEta(time)}
                    className={`py-2 text-xs font-bold rounded-xl border transition-all ${
                      eta === time
                        ? 'bg-emerald-700 text-white border-emerald-700 shadow-xs'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    Arriving in {time}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={triggerOrder}
              className="w-full py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Hit "Prepare My Order"</span>
            </button>
          </div>
        )}

        {/* Step 2: Commuting & Packing in progress */}
        {step === 'travel' && (
          <div className="py-8 text-center space-y-4 animate-in fade-in duration-300">
            <div className="w-16 h-16 rounded-full bg-amber-100 text-amber-700 mx-auto flex items-center justify-center animate-bounce">
              <Package className="w-8 h-8" />
            </div>
            <div>
              <h4 className="text-base font-extrabold text-slate-900">
                Shree Dairy received your order!
              </h4>
              <p className="text-xs text-slate-600 mt-1">
                Shopkeeper is packing your parcel while you are traveling ({eta})...
              </p>
            </div>
            <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
              <div className="bg-emerald-600 h-full w-2/3 animate-pulse"></div>
            </div>
          </div>
        )}

        {/* Step 3: Order Ready & Pickup Code */}
        {step === 'ready' && (
          <div className="space-y-4 text-center animate-in fade-in duration-300">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-800 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-7 h-7" />
            </div>

            <div>
              <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-widest block mb-0.5">
                READY FOR INSTANT PICKUP
              </span>
              <h4 className="text-lg font-black text-slate-900 font-['Outfit']">
                Walk into Shree Dairy & Collect
              </h4>
            </div>

            {/* Token Card */}
            <div className="p-4 bg-white rounded-2xl border-2 border-emerald-600 shadow-sm space-y-1">
              <span className="text-[10px] text-slate-400 font-bold uppercase">YOUR PICKUP TOKEN</span>
              <div className="text-3xl font-black font-mono text-slate-900 tracking-wider">
                LC-2048
              </div>
              <p className="text-xs text-slate-500">Show to shopkeeper Ramesh Patel</p>
            </div>

            <div className="pt-2 flex items-center justify-between gap-3">
              <button
                onClick={handleReset}
                className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Simulate again</span>
              </button>

              <button
                onClick={onClose}
                className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl shadow-xs"
              >
                Done
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
