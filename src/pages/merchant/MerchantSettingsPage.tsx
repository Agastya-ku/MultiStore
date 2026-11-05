import React, { useState } from 'react';
import { MerchantLayout } from '../../components/layout/MerchantLayout';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/ui/Button';
import { Sparkles, Check } from 'lucide-react';

export const MerchantSettingsPage: React.FC = () => {
  const { currentMerchantShop, updateShopStatus, updateShopDetails } = useApp();

  const [name, setName] = useState(currentMerchantShop.name);
  const [address, setAddress] = useState(currentMerchantShop.address);
  const [phone, setPhone] = useState(currentMerchantShop.phone);
  const [hours, setHours] = useState(currentMerchantShop.openingHours);
  const [toast, setToast] = useState<string | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateShopDetails(currentMerchantShop.id, {
      name,
      address,
      phone,
      openingHours: hours
    });
    setToast('Store settings saved successfully!');
    setTimeout(() => setToast(null), 2500);
  };

  return (
    <MerchantLayout>
      <div className="space-y-6 max-w-2xl mx-auto">
        
        {/* Header */}
        <div>
          <h1 className="text-2xl font-black text-slate-900 font-['Outfit']">
            Store Counter Settings
          </h1>
          <p className="text-xs text-slate-500">
            Manage your store information, counter operating hours, and alert preferences
          </p>
        </div>

        {/* Toast */}
        {toast && (
          <div className="p-3 bg-purple-700 text-white rounded-2xl text-xs font-bold flex items-center gap-2 shadow-lg animate-in fade-in">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>{toast}</span>
          </div>
        )}

        {/* Store Active Status Card */}
        <div className="bg-white border border-purple-100 rounded-3xl p-5 space-y-4 shadow-2xs">
          <h3 className="text-sm font-extrabold text-slate-900 font-['Outfit']">
            Pre-Order Acceptance Status
          </h3>

          <div className="flex items-center justify-between p-3.5 bg-[#FAF8FF] rounded-2xl border border-purple-100">
            <div className="flex items-center gap-2.5">
              <span
                className={`w-3 h-3 rounded-full ${
                  currentMerchantShop.isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'
                }`}
              ></span>
              <div>
                <span className="text-xs font-bold text-slate-900 block">
                  {currentMerchantShop.isOpen ? 'Store is OPEN for Pre-Orders' : 'Store is PAUSED'}
                </span>
                <span className="text-[11px] text-slate-500">
                  {currentMerchantShop.isOpen ? 'Customers can view catalog and send pre-orders' : 'Customers will see store as temporarily paused'}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => updateShopStatus(currentMerchantShop.id, !currentMerchantShop.isOpen)}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer transition-colors ${
                currentMerchantShop.isOpen
                  ? 'bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100'
                  : 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
              }`}
            >
              {currentMerchantShop.isOpen ? 'Pause Store' : 'Open Store'}
            </button>
          </div>
        </div>

        {/* Profile Form */}
        <form onSubmit={handleSave} className="bg-white border border-purple-100 rounded-3xl p-6 space-y-4 text-xs shadow-2xs">
          <h3 className="text-sm font-extrabold text-slate-900 font-['Outfit']">
            Store Profile & Contact
          </h3>

          <div>
            <label className="font-bold text-slate-700 block mb-1">Store / Shop Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-2.5 bg-[#FAF8FF] border border-purple-200 rounded-xl text-slate-900 font-bold focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">Store Address</label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full p-2.5 bg-[#FAF8FF] border border-purple-200 rounded-xl text-slate-900 font-semibold focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="font-bold text-slate-700 block mb-1">WhatsApp / Phone</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full p-2.5 bg-[#FAF8FF] border border-purple-200 rounded-xl text-slate-900 font-mono focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Operating Hours</label>
              <input
                type="text"
                value={hours}
                onChange={(e) => setHours(e.target.value)}
                className="w-full p-2.5 bg-[#FAF8FF] border border-purple-200 rounded-xl text-slate-900 font-semibold focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>

          <div className="pt-3 flex justify-end">
            <Button
              type="submit"
              variant="primary"
              leftIcon={<Check className="w-4 h-4" />}
            >
              Save Store Changes
            </Button>
          </div>
        </form>

      </div>
    </MerchantLayout>
  );
};
