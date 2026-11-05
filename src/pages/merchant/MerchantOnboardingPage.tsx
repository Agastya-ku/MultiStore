import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MarketingNavbar } from '../../components/layout/MarketingNavbar';
import { Footer } from '../../components/layout/Footer';
import { useApp } from '../../context/AppContext';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import {
  Clock,
  QrCode,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Download
} from 'lucide-react';
import confetti from 'canvas-confetti';
import type { Shop, Product } from '../../types';

interface StarterTemplateItem {
  name: string;
  price: number;
  unit: string;
  inStock: boolean;
  category: string;
  imageEmoji: string;
}

export const MerchantOnboardingPage: React.FC = () => {
  const { addShop, setCurrentMerchantShopId } = useApp();
  const navigate = useNavigate();

  const [step, setStep] = useState<number>(1);
  const totalSteps = 6;

  // Form State
  const [storeName, setStoreName] = useState('Aggarwal Dairy & Sweets');
  const [category, setCategory] = useState<'Dairy' | 'Kirana' | 'Produce' | 'Bakery' | 'Sweets'>('Dairy');
  const [address, setAddress] = useState('Plot 42, Main Market, Sector 7, Jodhpur');
  const [phone, setPhone] = useState('+91 98290 88990');
  const [openingHours, setOpeningHours] = useState('6:00 AM – 10:00 PM');
  const [imageEmoji, setImageEmoji] = useState('🥛');

  // Starter catalog templates
  const starterCatalogTemplates: Record<string, StarterTemplateItem[]> = {
    Dairy: [
      { name: 'Fresh Full Cream Milk', price: 58, unit: '1L Pouch', inStock: true, category: 'Milk', imageEmoji: '🥛' },
      { name: 'Fresh Set Dahi / Curd', price: 42, unit: '500g Container', inStock: true, category: 'Curd', imageEmoji: '🥣' },
      { name: 'Malai Paneer Fresh Slab', price: 115, unit: '250g', inStock: true, category: 'Paneer', imageEmoji: '🧈' },
      { name: 'Desi Cow Ghee Jar', price: 650, unit: '1kg', inStock: true, category: 'Ghee', imageEmoji: '🏺' }
    ],
    Kirana: [
      { name: 'Sharbati Whole Wheat Atta', price: 295, unit: '5kg Bag', inStock: true, category: 'Flour', imageEmoji: '🌾' },
      { name: 'Unpolished Toor Dal', price: 175, unit: '1kg', inStock: true, category: 'Pulses', imageEmoji: '🍲' },
      { name: 'Premium Royal Basmati Rice', price: 130, unit: '1kg', inStock: true, category: 'Rice', imageEmoji: '🍚' },
      { name: 'Tata Salt Vaccum Evaporated', price: 28, unit: '1kg Pouch', inStock: true, category: 'Spices', imageEmoji: '🧂' }
    ],
    Produce: [
      { name: 'Desi Hybrid Tomatoes', price: 35, unit: '1kg', inStock: true, category: 'Vegetables', imageEmoji: '🍅' },
      { name: 'Pahari Golden Potatoes', price: 28, unit: '1kg', inStock: true, category: 'Vegetables', imageEmoji: '🥔' },
      { name: 'Fresh Nasik Red Onions', price: 40, unit: '1kg', inStock: true, category: 'Vegetables', imageEmoji: '🧅' }
    ],
    Bakery: [
      { name: '100% Whole Wheat Brown Bread', price: 45, unit: '400g Loaf', inStock: true, category: 'Bread', imageEmoji: '🍞' },
      { name: 'Fresh Pav Buns (Pack of 6)', price: 30, unit: '6 pcs', inStock: true, category: 'Buns', imageEmoji: '🥖' }
    ],
    Sweets: [
      { name: 'Sponge Rasgulla (Fresh Tin)', price: 180, unit: '500g', inStock: true, category: 'Sweets', imageEmoji: '🍬' },
      { name: 'Kaju Katli Diamond Cuts', price: 420, unit: '500g Box', inStock: true, category: 'Sweets', imageEmoji: '✨' }
    ]
  };

  const [catalogItems, setCatalogItems] = useState<StarterTemplateItem[]>(starterCatalogTemplates.Dairy);

  const handleCategoryChange = (cat: 'Dairy' | 'Kirana' | 'Produce' | 'Bakery' | 'Sweets') => {
    setCategory(cat);
    const emojiMap: Record<string, string> = {
      Dairy: '🥛',
      Kirana: '🛒',
      Produce: '🥬',
      Bakery: '🍞',
      Sweets: '🍬'
    };
    setImageEmoji(emojiMap[cat] || '🏪');
    setCatalogItems(starterCatalogTemplates[cat] || starterCatalogTemplates.Dairy);
  };

  const handleUpdatePrice = (index: number, newPrice: number) => {
    const updated = [...catalogItems];
    updated[index].price = newPrice;
    setCatalogItems(updated);
  };

  const handleLaunchStore = () => {
    const newShopId = `shop-${Date.now().toString().slice(-4)}`;
    const products: Product[] = catalogItems.map((it, idx) => ({
      id: `p-${newShopId}-${idx + 1}`,
      shopId: newShopId,
      shopName: storeName,
      name: it.name,
      price: it.price,
      unit: it.unit,
      inStock: it.inStock,
      category: it.category,
      imageEmoji: it.imageEmoji,
      updatedAt: 'Just now'
    }));

    const newShop: Shop = {
      id: newShopId,
      name: storeName,
      category: category,
      address: address,
      distance: '150m',
      rating: 5.0,
      reviewCount: 1,
      isOpen: true,
      openingHours: openingHours,
      phone: phone,
      qrCodeUrl: `/qr/${newShopId}.svg`,
      imageEmoji: imageEmoji,
      products: products,
      usualOrder: {
        items: [products[0]?.name || 'Item 1', products[1]?.name || 'Item 2'],
        itemCount: 2,
        total: (products[0]?.price || 50) + (products[1]?.price || 40),
        lastOrderedDate: 'New store'
      }
    };

    addShop(newShop);
    setCurrentMerchantShopId(newShopId);

    try {
      confetti({
        particleCount: 100,
        spread: 90,
        origin: { y: 0.6 }
      });
    } catch {}

    setStep(6);
  };

  return (
    <div className="min-h-screen bg-[#FAF8FF] text-slate-900 flex flex-col font-sans">
      <MarketingNavbar />

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-10 space-y-8">
        
        {/* Wizard Header & Stepper */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-black uppercase text-purple-900 tracking-wider">
                MERCHANT ONBOARDING WIZARD
              </span>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 font-['Outfit']">
                {step === 1 && '1. Store Details & Category'}
                {step === 2 && '2. Daily Counter Hours'}
                {step === 3 && '3. Starter Product Catalog'}
                {step === 4 && '4. Review Counter Rates'}
                {step === 5 && '5. Counter Standee QR Kit'}
                {step === 6 && '🎉 Store Counter is Live!'}
              </h1>
            </div>

            <span className="text-xs font-mono font-bold text-slate-500 bg-white px-3 py-1 rounded-xl border border-purple-100 shadow-2xs">
              Step {step} of {totalSteps}
            </span>
          </div>

          {/* Stepper Progress Bar */}
          <div className="w-full bg-purple-100 h-2 rounded-full overflow-hidden">
            <div
              className="h-full bg-purple-700 transition-all duration-300"
              style={{ width: `${(step / totalSteps) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* STEP 1: STORE DETAILS */}
        {step === 1 && (
          <Card variant="white" padding="lg" className="space-y-4 shadow-sm border-purple-100">
            <div className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Store / Shop Name</label>
                <input
                  type="text"
                  value={storeName}
                  onChange={(e) => setStoreName(e.target.value)}
                  className="w-full p-3 bg-[#FAF8FF] border border-purple-200 rounded-xl font-bold text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="e.g. Shree Dairy & Sweets"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Store Category</label>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {(['Dairy', 'Kirana', 'Produce', 'Bakery', 'Sweets'] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handleCategoryChange(cat)}
                      className={`p-3 rounded-xl border text-center font-bold text-xs cursor-pointer transition-all ${
                        category === cat
                          ? 'bg-purple-700 text-white border-purple-700 shadow-sm'
                          : 'bg-[#FAF8FF] text-slate-700 border-purple-100 hover:bg-purple-50'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Physical Store Address</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full p-3 bg-[#FAF8FF] border border-purple-200 rounded-xl font-semibold text-slate-900 text-xs focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">WhatsApp / Phone Number</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full p-3 bg-[#FAF8FF] border border-purple-200 rounded-xl font-semibold text-slate-900 text-xs focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <Button
                variant="primary"
                onClick={() => setStep(2)}
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                Continue to Operating Hours
              </Button>
            </div>
          </Card>
        )}

        {/* STEP 2: OPERATING HOURS */}
        {step === 2 && (
          <Card variant="white" padding="lg" className="space-y-5 shadow-sm border-purple-100">
            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-700 block">Daily Counter Operating Hours</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  '6:00 AM – 10:00 PM',
                  '7:00 AM – 9:00 PM',
                  '8:00 AM – 11:00 PM'
                ].map((hrs) => (
                  <button
                    key={hrs}
                    type="button"
                    onClick={() => setOpeningHours(hrs)}
                    className={`p-4 rounded-2xl border text-center font-bold text-xs cursor-pointer transition-all ${
                      openingHours === hrs
                        ? 'bg-purple-700 text-white border-purple-700 shadow-md'
                        : 'bg-[#FAF8FF] text-slate-700 border-purple-100 hover:bg-purple-50'
                    }`}
                  >
                    <Clock className="w-5 h-5 mx-auto mb-1.5 opacity-80" />
                    <span>{hrs}</span>
                  </button>
                ))}
              </div>

              <div className="p-3.5 bg-purple-50 rounded-2xl border border-purple-200 text-xs text-purple-950 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-purple-700 shrink-0" />
                <span>You can pause orders anytime with 1-tap from the counter dashboard during rush.</span>
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between">
              <Button variant="secondary" onClick={() => setStep(1)} leftIcon={<ArrowLeft className="w-4 h-4" />}>
                Back
              </Button>
              <Button variant="primary" onClick={() => setStep(3)} rightIcon={<ArrowRight className="w-4 h-4" />}>
                Select Starter Catalog
              </Button>
            </div>
          </Card>
        )}

        {/* STEP 3: STARTER CATALOG */}
        {step === 3 && (
          <Card variant="white" padding="lg" className="space-y-4 shadow-sm border-purple-100">
            <div className="space-y-2">
              <h3 className="font-extrabold text-sm text-slate-900">
                Pre-Loaded Items for {category}
              </h3>
              <p className="text-xs text-slate-500">
                We've pre-filled standard neighborhood items for your store. You can customize prices in the next step.
              </p>
            </div>

            <div className="space-y-2 divide-y divide-purple-100">
              {catalogItems.map((item, idx) => (
                <div key={idx} className="pt-2 first:pt-0 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{item.imageEmoji}</span>
                    <div>
                      <span className="font-extrabold text-slate-900 block">{item.name}</span>
                      <span className="text-slate-500 font-medium">{item.unit}</span>
                    </div>
                  </div>
                  <span className="font-mono font-black text-slate-900 text-sm">₹{item.price}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 flex items-center justify-between">
              <Button variant="secondary" onClick={() => setStep(2)} leftIcon={<ArrowLeft className="w-4 h-4" />}>
                Back
              </Button>
              <Button variant="primary" onClick={() => setStep(4)} rightIcon={<ArrowRight className="w-4 h-4" />}>
                Review & Edit Prices
              </Button>
            </div>
          </Card>
        )}

        {/* STEP 4: REVIEW PRICES */}
        {step === 4 && (
          <Card variant="white" padding="lg" className="space-y-4 shadow-sm border-purple-100">
            <div className="space-y-1">
              <h3 className="font-extrabold text-sm text-slate-900">
                Adjust Your Store Counter Rates
              </h3>
              <p className="text-xs text-slate-500">
                Tap and update prices so shoppers see exact counter rates.
              </p>
            </div>

            <div className="space-y-3">
              {catalogItems.map((item, idx) => (
                <div key={idx} className="p-3 bg-[#FAF8FF] rounded-2xl border border-purple-100 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl">{item.imageEmoji}</span>
                    <div>
                      <span className="font-extrabold text-xs text-slate-900 block">{item.name}</span>
                      <span className="text-[11px] text-slate-500 font-mono">{item.unit}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-slate-500 font-mono">₹</span>
                    <input
                      type="number"
                      value={item.price}
                      onChange={(e) => handleUpdatePrice(idx, Number(e.target.value))}
                      className="w-20 p-2 bg-white border border-purple-200 rounded-xl font-mono font-black text-sm text-slate-900 text-center focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 flex items-center justify-between">
              <Button variant="secondary" onClick={() => setStep(3)} leftIcon={<ArrowLeft className="w-4 h-4" />}>
                Back
              </Button>
              <Button variant="primary" onClick={() => setStep(5)} rightIcon={<ArrowRight className="w-4 h-4" />}>
                Generate Acrylic QR Kit
              </Button>
            </div>
          </Card>
        )}

        {/* STEP 5: QR STANDEE GENERATION */}
        {step === 5 && (
          <Card variant="white" padding="lg" className="space-y-6 text-center shadow-sm border-purple-100">
            <div className="space-y-1">
              <h3 className="font-extrabold text-base text-slate-900 font-['Outfit']">
                Your Counter QR Standee is Ready!
              </h3>
              <p className="text-xs text-slate-500">
                Shoppers scan this acrylic standee on your billing desk to save your shop and place pre-orders.
              </p>
            </div>

            {/* Standee Preview Mockup */}
            <div className="p-6 bg-[#130B29] text-white rounded-3xl max-w-xs mx-auto space-y-4 border-4 border-purple-900 shadow-2xl">
              <div className="space-y-0.5">
                <span className="text-[9px] font-mono text-purple-300 font-black uppercase">
                  ORDER BEFORE YOU ARRIVE
                </span>
                <h4 className="font-black text-base text-white font-['Outfit']">
                  {storeName}
                </h4>
              </div>

              <div className="p-3 bg-white rounded-2xl inline-block shadow-inner">
                <QrCode className="w-32 h-32 text-slate-900 mx-auto" />
              </div>

              <div className="space-y-1 text-center">
                <div className="text-[10px] font-bold text-purple-200">
                  Scan to save to My Shops & order in 15 seconds
                </div>
                <div className="text-[8px] font-mono text-purple-300 font-bold">
                  Powered by MultiStore · 0% Fee
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
              <Button variant="secondary" onClick={() => setStep(4)} leftIcon={<ArrowLeft className="w-4 h-4" />}>
                Back
              </Button>
              <Button
                variant="primary"
                size="lg"
                onClick={handleLaunchStore}
                rightIcon={<Sparkles className="w-4 h-4" />}
              >
                Launch Store Counter Now 🚀
              </Button>
            </div>
          </Card>
        )}

        {/* STEP 6: STORE LAUNCHED CELEBRATION */}
        {step === 6 && (
          <Card variant="white" padding="lg" className="text-center space-y-6 shadow-xl py-12 border-purple-100">
            <div className="w-16 h-16 rounded-full bg-purple-100 text-purple-900 mx-auto flex items-center justify-center shadow-lg">
              <CheckCircle2 className="w-10 h-10 text-purple-700" />
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-['Outfit']">
                {storeName} is Now Live!
              </h2>
              <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                Your digital storefront is active in Sector 7, Jodhpur. Customers can now discover your catalog, save your store, and send pre-orders.
              </p>
            </div>

            <div className="p-4 bg-purple-50 rounded-2xl border border-purple-200 max-w-sm mx-auto text-xs font-bold text-purple-950 space-y-1">
              <span>0% Commission · Instant Counter Direct Pay</span>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button
                variant="primary"
                size="lg"
                onClick={() => navigate('/merchant/dashboard')}
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                Open Live Counter Console
              </Button>
              <Button
                to="/merchant/qr"
                variant="secondary"
                size="lg"
                leftIcon={<Download className="w-4 h-4" />}
              >
                Download Standee PDF
              </Button>
            </div>
          </Card>
        )}

      </main>

      <Footer />
    </div>
  );
};
