import React, { useState } from 'react';
import { Store, X, Check, QrCode, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

interface MerchantDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MerchantDemoModal: React.FC<MerchantDemoModalProps> = ({
  isOpen,
  onClose
}) => {
  const [storeName, setStoreName] = useState('Shree Dairy');
  const [category, setCategory] = useState('Dairy');
  const [city, setCity] = useState('Jodhpur');
  const [isCreated, setIsCreated] = useState(false);

  if (!isOpen) return null;

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    setIsCreated(true);
    try {
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.6 }
      });
    } catch {
      // ignore
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#FAF9F5] rounded-3xl p-6 sm:p-8 max-w-md w-full border border-slate-200 shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
              <Store className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-slate-900 font-['Outfit']">
                Onboard Your Local Shop
              </h3>
              <p className="text-[11px] text-slate-500">First 50 orders free · Live in 2 minutes</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!isCreated ? (
          <form onSubmit={handleCreate} className="space-y-3.5">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Shop / Business Name
              </label>
              <input
                type="text"
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 font-semibold focus:outline-none focus:border-emerald-600 shadow-2xs"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 font-semibold focus:outline-none focus:border-emerald-600 shadow-2xs"
                >
                  <option value="Dairy">Dairy & Milk</option>
                  <option value="Kirana">Kirana & Provisions</option>
                  <option value="Bakery">Bakery & Snacks</option>
                  <option value="Vegetables">Vegetables & Fruits</option>
                  <option value="Sweets">Sweets & Farsan</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  City / Area
                </label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  required
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 font-semibold focus:outline-none focus:border-emerald-600 shadow-2xs"
                />
              </div>
            </div>

            <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-[11px] text-emerald-900 space-y-1">
              <p className="font-bold">✓ Included in Free Trial:</p>
              <p className="text-emerald-800">
                • Store Web Link & Printable QR Standee PDF <br />
                • First 50 orders free (zero commissions) <br />
                • Real-time stock toggle & instant price editor
              </p>
            </div>

            <div className="pt-2 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-bold text-slate-500 hover:text-slate-800"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5"
              >
                <span>Generate Storefront & QR</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        ) : (
          <div className="text-center space-y-4 animate-in fade-in duration-300">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-800 mx-auto flex items-center justify-center">
              <Check className="w-6 h-6" />
            </div>

            <div>
              <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider block">
                STOREFRONT LIVE
              </span>
              <h4 className="text-lg font-black text-slate-900 font-['Outfit']">
                {storeName} is ready on MultiStore!
              </h4>
              <p className="text-xs text-slate-500 mt-1">
                Your permanent QR code and digital terminal are activated.
              </p>
            </div>

            <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm flex items-center justify-around">
              <div className="text-center">
                <QrCode className="w-16 h-16 mx-auto text-slate-900" />
                <span className="text-[10px] font-mono text-slate-500 mt-1 block">
                  MULTISTORE-{storeName.toUpperCase().replace(/\s+/g, '')}-QR
                </span>
              </div>
            </div>

            <button
              onClick={() => {
                onClose();
                const el = document.getElementById('shopkeepers');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl shadow-sm"
            >
              Open Merchant Dashboard
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
