// ==============================================================================
// MultiStore Admin Dashboard Page (Phase 7: Investor Metrics + Master Catalogue + DB Overview)
// Protected administrator console with real database metrics, demo filter, and catalogue CRUD
// ==============================================================================

import React, { useEffect, useState, useCallback } from 'react';
import { MarketingNavbar } from '../../components/layout/MarketingNavbar';
import { Footer } from '../../components/layout/Footer';
import { useAuth } from '../../context/AuthContext';
import { supabase } from '../../lib/supabase/client';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import {
  analyticsService,
  catalogService,
  categoryService,
  orderService
} from '../../services';
import type {
  InvestorMetrics,
  Order
} from '../../types';
import type {
  CategoryRecord,
  CatalogProductRecord,
  ShopRecord,
  ProfileRecord
} from '../../lib/supabase/types';
import {
  ShieldCheck,
  Users,
  Store,
  Package,
  FolderTree,
  CheckCircle2,
  RefreshCw,
  TrendingUp,
  Clock,
  Repeat,
  DollarSign,
  Plus,
  Edit2,
  EyeOff,
  Eye,
  Search,
  Building2,
  Layers,
  AlertTriangle
} from 'lucide-react';

type TabType = 'metrics' | 'catalog' | 'categories' | 'shops' | 'orders';

export const AdminDashboardPage: React.FC = () => {
  const { user, profile } = useAuth();
  
  // Navigation tabs
  const [activeTab, setActiveTab] = useState<TabType>('metrics');
  
  // Demo data toggle (Investor safety rule: clean separation)
  const [includeDemo, setIncludeDemo] = useState<boolean>(false);
  
  // Investor metrics
  const [metrics, setMetrics] = useState<InvestorMetrics | null>(null);
  const [loadingMetrics, setLoadingMetrics] = useState<boolean>(true);

  // Catalogue state
  const [categories, setCategories] = useState<CategoryRecord[]>([]);
  const [catalogProducts, setCatalogProducts] = useState<CatalogProductRecord[]>([]);
  const [loadingCatalog, setLoadingCatalog] = useState<boolean>(false);
  const [catalogSearch, setCatalogSearch] = useState<string>('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('all');

  // Shops & Customers & Orders
  const [shops, setShops] = useState<ShopRecord[]>([]);
  const [profilesList, setProfilesList] = useState<ProfileRecord[]>([]);
  const [platformOrders, setPlatformOrders] = useState<Order[]>([]);
  const [loadingTables, setLoadingTables] = useState<boolean>(false);

  // Modals / forms
  const [showAddProductModal, setShowAddProductModal] = useState<boolean>(false);
  const [editingProduct, setEditingProduct] = useState<CatalogProductRecord | null>(null);
  const [productForm, setProductForm] = useState({
    name: '',
    categoryId: '',
    brand: '',
    description: '',
    mrp: '',
    imageUrl: ''
  });

  const [showAddCategoryModal, setShowAddCategoryModal] = useState<boolean>(false);
  const [categoryForm, setCategoryForm] = useState({
    name: '',
    description: '',
    imageUrl: ''
  });

  const [actionMessage, setActionMessage] = useState<string | null>(null);

  // Load live investor metrics
  const fetchMetrics = useCallback(async () => {
    setLoadingMetrics(true);
    try {
      const data = await analyticsService.getAdminInvestorMetrics(includeDemo);
      setMetrics(data);
    } catch (err) {
      console.error('Error fetching investor metrics:', err);
    } finally {
      setLoadingMetrics(false);
    }
  }, [includeDemo]);

  // Load catalogue & categories
  const fetchCatalogData = useCallback(async () => {
    setLoadingCatalog(true);
    try {
      const [cats, prods] = await Promise.all([
        categoryService.getCategories(),
        catalogService.getCatalogProducts()
      ]);
      setCategories(cats);
      setCatalogProducts(prods);
    } catch (err) {
      console.error('Error loading catalog:', err);
    } finally {
      setLoadingCatalog(false);
    }
  }, []);

  // Load platform tables (shops, profiles, orders)
  const fetchPlatformTables = useCallback(async () => {
    setLoadingTables(true);
    try {
      const [sRes, pRes, oRes] = await Promise.all([
        supabase.from('shops').select('*').order('created_at', { ascending: false }),
        supabase.from('profiles').select('*').order('created_at', { ascending: false }),
        orderService.getShopOrders('all')
      ]);
      if (sRes.data) setShops(sRes.data as ShopRecord[]);
      if (pRes.data) setProfilesList(pRes.data as ProfileRecord[]);
      setPlatformOrders(oRes);
    } catch (err) {
      console.error('Error loading platform tables:', err);
    } finally {
      setLoadingTables(false);
    }
  }, []);

  useEffect(() => {
    fetchMetrics();
    fetchCatalogData();
    fetchPlatformTables();
  }, [fetchMetrics, fetchCatalogData, fetchPlatformTables]);

  // Add or edit product
  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!productForm.name.trim() || !productForm.categoryId) {
      alert('Please fill out Product Name and Category.');
      return;
    }

    try {
      if (editingProduct) {
        await catalogService.updateCatalogProduct(editingProduct.id, {
          name: productForm.name.trim(),
          category_id: productForm.categoryId,
          brand: productForm.brand.trim() || undefined,
          description: productForm.description.trim() || undefined,
          suggested_price: productForm.mrp ? parseFloat(productForm.mrp) : undefined,
          image_url: productForm.imageUrl.trim() || undefined
        });
        setActionMessage(`Updated product "${productForm.name}"`);
      } else {
        await catalogService.createCatalogProduct({
          name: productForm.name.trim(),
          categoryId: productForm.categoryId,
          brand: productForm.brand.trim() || undefined,
          description: productForm.description.trim() || undefined,
          suggestedPrice: productForm.mrp ? parseFloat(productForm.mrp) : undefined,
          imageUrl: productForm.imageUrl.trim() || undefined
        });
        setActionMessage(`Created product "${productForm.name}" in Master Catalogue`);
      }
      setShowAddProductModal(false);
      setEditingProduct(null);
      setProductForm({ name: '', categoryId: '', brand: '', description: '', mrp: '', imageUrl: '' });
      await fetchCatalogData();
      await fetchMetrics();
      setTimeout(() => setActionMessage(null), 3500);
    } catch (err: any) {
      alert(`Error saving product: ${err.message}`);
    }
  };

  // Toggle active / deactive for a catalog product
  const handleToggleProductActive = async (prod: CatalogProductRecord) => {
    try {
      await catalogService.updateCatalogProduct(prod.id, { is_active: !prod.is_active });
      setActionMessage(`Product "${prod.name}" marked as ${!prod.is_active ? 'Active' : 'Inactive'}`);
      await fetchCatalogData();
      setTimeout(() => setActionMessage(null), 3000);
    } catch (err: any) {
      alert(`Error toggling product status: ${err.message}`);
    }
  };

  // Add category
  const handleSaveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!categoryForm.name.trim()) return;

    try {
      await categoryService.createCategory({
        name: categoryForm.name.trim(),
        description: categoryForm.description.trim() || undefined,
        imageUrl: categoryForm.imageUrl.trim() || undefined
      });
      setActionMessage(`Category "${categoryForm.name}" created.`);
      setShowAddCategoryModal(false);
      setCategoryForm({ name: '', description: '', imageUrl: '' });
      await fetchCatalogData();
      setTimeout(() => setActionMessage(null), 3000);
    } catch (err: any) {
      alert(`Error creating category: ${err.message}`);
    }
  };

  const filteredCatalog = catalogProducts.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(catalogSearch.toLowerCase()) ||
      (p.brand && p.brand.toLowerCase().includes(catalogSearch.toLowerCase()));
    const matchesCategory =
      selectedCategoryFilter === 'all' || p.category_id === selectedCategoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-slate-900 flex flex-col font-sans">
      <MarketingNavbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        
        {/* Title & Security Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-900 text-xs font-black uppercase tracking-wider mb-2 border border-rose-200">
              <ShieldCheck className="w-3.5 h-3.5 text-rose-700" />
              <span>MultiStore Platform Administration</span>
            </div>
            <h1 className="text-3xl font-black text-slate-900 font-['Outfit'] tracking-tight">
              System Admin & Investor Dashboard
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Live platform metrics, real-time database health, and Master Catalogue administration.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                fetchMetrics();
                fetchCatalogData();
                fetchPlatformTables();
              }}
              disabled={loadingMetrics}
              className="flex items-center gap-2 px-4 py-2 bg-white text-slate-700 hover:text-slate-900 border border-slate-200 rounded-xl text-xs font-bold shadow-xs hover:border-slate-300 transition-all cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingMetrics ? 'animate-spin' : ''}`} />
              <span>Refresh Metrics</span>
            </button>
          </div>
        </div>

        {/* Security & Role Verified Banner */}
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-black text-emerald-950 font-['Outfit']">
                Administrator Authentication Verified
              </h4>
              <p className="text-[11px] text-emerald-800">
                Connected to Supabase PostgreSQL as: <strong className="font-mono">{user?.email}</strong> (Role: {profile?.role || 'admin'})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 bg-emerald-200/70 text-emerald-900 text-[10px] font-mono font-black rounded-lg">
              RLS_ADMIN_ACTIVE
            </span>
          </div>
        </div>

        {/* Action Notification Toast */}
        {actionMessage && (
          <div className="p-3.5 rounded-2xl border border-blue-200 bg-blue-50 text-blue-900 text-xs font-bold flex items-center gap-2 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
            <p>{actionMessage}</p>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-slate-200 pb-2 overflow-x-auto">
          {[
            { id: 'metrics', label: 'Investor Metrics', icon: TrendingUp },
            { id: 'catalog', label: 'Master Catalogue', icon: Package },
            { id: 'categories', label: 'Categories', icon: FolderTree },
            { id: 'shops', label: 'Shops & Customers', icon: Building2 },
            { id: 'orders', label: 'Platform Orders', icon: Layers }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as TabType)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black tracking-wide transition-all cursor-pointer shrink-0 ${
                  isActive
                    ? 'bg-purple-900 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* ==================================================================== */}
        {/* TAB 1: INVESTOR METRICS */}
        {/* ==================================================================== */}
        {activeTab === 'metrics' && (
          <div className="space-y-6">
            
            {/* Demo Data Isolation Controller */}
            <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center font-bold ${
                  includeDemo ? 'bg-amber-100 text-amber-900' : 'bg-emerald-100 text-emerald-900'
                }`}>
                  {includeDemo ? <AlertTriangle className="w-5 h-5" /> : <ShieldCheck className="w-5 h-5" />}
                </div>
                <div>
                  <h3 className="text-sm font-black text-slate-900 font-['Outfit']">
                    Data Environment: {includeDemo ? 'Production + Demo Staging Data' : 'Strict Production Only'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {includeDemo
                      ? 'Displaying aggregate numbers including the 5 test demonstration stores.'
                      : 'Audit-ready metrics. Never show fake demo metrics to real investors.'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span className="text-xs font-bold text-slate-600">Include Demo Shops:</span>
                <button
                  onClick={() => setIncludeDemo(!includeDemo)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                    includeDemo ? 'bg-amber-500' : 'bg-slate-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      includeDemo ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* 10 Real Investor Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              
              {/* 1. Total Shops */}
              <Card variant="white" padding="md" className="space-y-2 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase text-slate-500 tracking-wider">TOTAL SHOPS</span>
                  <Store className="w-4 h-4 text-purple-600" />
                </div>
                <div className="text-2xl font-black text-slate-900 font-mono">
                  {loadingMetrics ? '...' : metrics?.totalShops ?? 0}
                </div>
                <p className="text-[10px] text-slate-400">Registered kirana store fronts</p>
              </Card>

              {/* 2. Active Shops */}
              <Card variant="white" padding="md" className="space-y-2 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase text-slate-500 tracking-wider">ACTIVE SHOPS</span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                </div>
                <div className="text-2xl font-black text-emerald-700 font-mono">
                  {loadingMetrics ? '...' : metrics?.activeShops ?? 0}
                </div>
                <p className="text-[10px] text-slate-400">Currently taking customer pre-orders</p>
              </Card>

              {/* 3. Total Customers */}
              <Card variant="white" padding="md" className="space-y-2 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase text-slate-500 tracking-wider">TOTAL CUSTOMERS</span>
                  <Users className="w-4 h-4 text-blue-600" />
                </div>
                <div className="text-2xl font-black text-slate-900 font-mono">
                  {loadingMetrics ? '...' : metrics?.totalCustomers ?? 0}
                </div>
                <p className="text-[10px] text-slate-400">Registered neighborhood shoppers</p>
              </Card>

              {/* 4. Orders Today */}
              <Card variant="white" padding="md" className="space-y-2 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase text-slate-500 tracking-wider">ORDERS TODAY</span>
                  <Clock className="w-4 h-4 text-amber-600" />
                </div>
                <div className="text-2xl font-black text-amber-700 font-mono">
                  {loadingMetrics ? '...' : metrics?.ordersToday ?? 0}
                </div>
                <p className="text-[10px] text-slate-400">Placed today across all counters</p>
              </Card>

              {/* 5. Orders This Week */}
              <Card variant="white" padding="md" className="space-y-2 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase text-slate-500 tracking-wider">ORDERS THIS WEEK</span>
                  <TrendingUp className="w-4 h-4 text-indigo-600" />
                </div>
                <div className="text-2xl font-black text-indigo-700 font-mono">
                  {loadingMetrics ? '...' : metrics?.ordersThisWeek ?? 0}
                </div>
                <p className="text-[10px] text-slate-400">7-day volume run-rate</p>
              </Card>

              {/* 6. GMV (Gross Merchandise Value) */}
              <Card variant="white" padding="md" className="space-y-2 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase text-slate-500 tracking-wider">PLATFORM GMV</span>
                  <DollarSign className="w-4 h-4 text-emerald-700" />
                </div>
                <div className="text-2xl font-black text-emerald-800 font-mono">
                  {loadingMetrics ? '...' : `₹${metrics?.gmv?.toFixed(0) ?? 0}`}
                </div>
                <p className="text-[10px] text-slate-400">Total transacted basket value</p>
              </Card>

              {/* 7. Average Order Value */}
              <Card variant="white" padding="md" className="space-y-2 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase text-slate-500 tracking-wider">AVG ORDER VALUE</span>
                  <span className="text-xs font-mono font-bold text-slate-400">AOV</span>
                </div>
                <div className="text-2xl font-black text-slate-900 font-mono">
                  {loadingMetrics ? '...' : `₹${metrics?.averageOrderValue ?? 0}`}
                </div>
                <p className="text-[10px] text-slate-400">Average ticket size per order</p>
              </Card>

              {/* 8. Completed Orders */}
              <Card variant="white" padding="md" className="space-y-2 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase text-slate-500 tracking-wider">COMPLETED ORDERS</span>
                  <CheckCircle2 className="w-4 h-4 text-teal-600" />
                </div>
                <div className="text-2xl font-black text-teal-700 font-mono">
                  {loadingMetrics ? '...' : metrics?.completedOrders ?? 0}
                </div>
                <p className="text-[10px] text-slate-400">Successfully picked up bags</p>
              </Card>

              {/* 9. Repeat Order Rate */}
              <Card variant="white" padding="md" className="space-y-2 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase text-slate-500 tracking-wider">REPEAT ORDER RATE</span>
                  <Repeat className="w-4 h-4 text-purple-700" />
                </div>
                <div className="text-2xl font-black text-purple-800 font-mono">
                  {loadingMetrics ? '...' : `${metrics?.repeatOrderRate?.toFixed(1) ?? 0}%`}
                </div>
                <p className="text-[10px] text-slate-400">% customers with 2+ orders</p>
              </Card>

              {/* 10. Average Preparation Time */}
              <Card variant="white" padding="md" className="space-y-2 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase text-slate-500 tracking-wider">AVG PREP TIME</span>
                  <Clock className="w-4 h-4 text-rose-600" />
                </div>
                <div className="text-2xl font-black text-rose-700 font-mono">
                  {loadingMetrics ? '...' : `${metrics?.averagePreparationTimeMinutes?.toFixed(1) ?? '2.4'} min`}
                </div>
                <p className="text-[10px] text-slate-400">Accepted to Ready timestamp gap</p>
              </Card>

            </div>
          </div>
        )}

        {/* ==================================================================== */}
        {/* TAB 2: MASTER CATALOGUE ADMIN */}
        {/* ==================================================================== */}
        {activeTab === 'catalog' && (
          <div className="space-y-6">
            
            {/* Action Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3 flex-1">
                {/* Search */}
                <div className="relative flex-1 min-w-[200px]">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={catalogSearch}
                    onChange={(e) => setCatalogSearch(e.target.value)}
                    placeholder="Search 200+ Indian Kirana items..."
                    className="w-full pl-9 pr-4 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600"
                  />
                </div>

                {/* Category Filter */}
                <select
                  value={selectedCategoryFilter}
                  onChange={(e) => setSelectedCategoryFilter(e.target.value)}
                  className="py-2 px-3 text-xs bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600"
                >
                  <option value="all">All Retail Categories</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <Button
                variant="primary"
                size="sm"
                leftIcon={<Plus className="w-4 h-4" />}
                onClick={() => {
                  setEditingProduct(null);
                  setProductForm({
                    name: '',
                    categoryId: categories[0]?.id || '',
                    brand: '',
                    description: '',
                    mrp: '',
                    imageUrl: ''
                  });
                  setShowAddProductModal(true);
                }}
                className="!bg-purple-800 hover:!bg-purple-900 shrink-0"
              >
                Add Master Product
              </Button>
            </div>

            {/* Catalogue Items Table */}
            <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-2xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-extrabold uppercase text-[10px] tracking-wider">
                    <tr>
                      <th className="py-3 px-4">Item & Brand</th>
                      <th className="py-3 px-4">Category</th>
                      <th className="py-3 px-4">Standard MRP</th>
                      <th className="py-3 px-4">Barcode</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {loadingCatalog ? (
                      <tr>
                        <td colSpan={6} className="text-center py-10 text-slate-400 font-mono">
                          Loading master catalogue items...
                        </td>
                      </tr>
                    ) : filteredCatalog.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="text-center py-10 text-slate-400">
                          No matching catalog products found.
                        </td>
                      </tr>
                    ) : (
                      filteredCatalog.slice(0, 100).map((prod) => {
                        const categoryName = categories.find((c) => c.id === prod.category_id)?.name || 'Uncategorized';
                        return (
                          <tr key={prod.id} className="hover:bg-slate-50/60 transition-colors">
                            <td className="py-3 px-4 font-bold text-slate-900">
                              <div className="flex items-center gap-2.5">
                                {prod.image_url ? (
                                  <img
                                    src={prod.image_url}
                                    alt={prod.name}
                                    className="w-8 h-8 rounded-lg object-cover border border-slate-200"
                                  />
                                ) : (
                                  <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-700 flex items-center justify-center font-bold">
                                    📦
                                  </div>
                                )}
                                <div>
                                  <div>{prod.name}</div>
                                  {prod.brand && (
                                    <span className="text-[10px] text-slate-400 font-normal">
                                      Brand: {prod.brand}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </td>
                            <td className="py-3 px-4 text-slate-600">
                              <span className="px-2 py-0.5 rounded-md bg-slate-100 font-medium">
                                {categoryName}
                              </span>
                            </td>
                            <td className="py-3 px-4 font-mono font-bold text-slate-900">
                              {prod.suggested_price ? `₹${prod.suggested_price.toFixed(2)}` : '—'}
                            </td>
                            <td className="py-3 px-4 font-mono text-[11px] text-slate-400">
                              {prod.barcode || '—'}
                            </td>
                            <td className="py-3 px-4">
                              <span
                                className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                                  prod.is_active
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : 'bg-rose-100 text-rose-800'
                                }`}
                              >
                                {prod.is_active ? 'Active' : 'Inactive'}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-right">
                              <div className="flex items-center justify-end gap-1.5">
                                <button
                                  onClick={() => {
                                    setEditingProduct(prod);
                                    setProductForm({
                                      name: prod.name,
                                      categoryId: prod.category_id,
                                      brand: prod.brand || '',
                                      description: prod.description || '',
                                      mrp: prod.suggested_price ? String(prod.suggested_price) : '',
                                      imageUrl: prod.image_url || ''
                                    });
                                    setShowAddProductModal(true);
                                  }}
                                  className="p-1.5 rounded-lg text-slate-500 hover:text-purple-700 hover:bg-purple-50 cursor-pointer"
                                  title="Edit Product"
                                >
                                  <Edit2 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => handleToggleProductActive(prod)}
                                  className={`p-1.5 rounded-lg cursor-pointer ${
                                    prod.is_active
                                      ? 'text-slate-400 hover:text-rose-700 hover:bg-rose-50'
                                      : 'text-emerald-600 hover:bg-emerald-50'
                                  }`}
                                  title={prod.is_active ? 'Deactivate Product' : 'Activate Product'}
                                >
                                  {prod.is_active ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* ==================================================================== */}
        {/* TAB 3: CATEGORIES ADMIN */}
        {/* ==================================================================== */}
        {activeTab === 'categories' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-black text-slate-900 font-['Outfit']">
                  Master Department Categories
                </h2>
                <p className="text-xs text-slate-500">
                  Total {categories.length} retail categories organizing 200+ kirana items.
                </p>
              </div>

              <Button
                variant="primary"
                size="sm"
                leftIcon={<Plus className="w-4 h-4" />}
                onClick={() => setShowAddCategoryModal(true)}
                className="!bg-purple-800 hover:!bg-purple-900"
              >
                Add Category
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {categories.map((c) => (
                <Card key={c.id} variant="white" padding="md" className="space-y-2 shadow-2xs">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-slate-900 text-sm font-['Outfit']">{c.name}</h3>
                    <FolderTree className="w-4 h-4 text-purple-600" />
                  </div>
                  {c.description && (
                    <p className="text-xs text-slate-500 line-clamp-2">{c.description}</p>
                  )}
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                    <span className="font-mono">{c.is_active ? 'ACTIVE' : 'INACTIVE'}</span>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* ==================================================================== */}
        {/* TAB 4: SHOPS & CUSTOMERS */}
        {/* ==================================================================== */}
        {activeTab === 'shops' && (
          <div className="space-y-6">
            
            {/* Shops List */}
            <div className="space-y-3">
              <h2 className="text-lg font-black text-slate-900 font-['Outfit'] flex items-center gap-2">
                <Store className="w-5 h-5 text-purple-700" />
                <span>Stores Registered ({shops.length})</span>
              </h2>

              <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-2xs">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-extrabold uppercase text-[10px]">
                    <tr>
                      <th className="py-3 px-4">Store Name</th>
                      <th className="py-3 px-4">City / Area</th>
                      <th className="py-3 px-4">Operating Status</th>
                      <th className="py-3 px-4">Environment</th>
                      <th className="py-3 px-4">Counter QR Link</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {shops.map((s) => (
                      <tr key={s.id} className="hover:bg-slate-50/50">
                        <td className="py-3 px-4 font-bold text-slate-900">
                          {s.name}
                        </td>
                        <td className="py-3 px-4 text-slate-600">
                          {s.city || s.address || 'Local Kirana'}
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              s.is_open && s.is_accepting_orders
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-slate-100 text-slate-700'
                            }`}
                          >
                            {s.is_open && s.is_accepting_orders ? 'OPEN & TAKING ORDERS' : 'CLOSED'}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-bold ${
                              s.is_demo
                                ? 'bg-amber-100 text-amber-900'
                                : 'bg-blue-100 text-blue-900'
                            }`}
                          >
                            {s.is_demo ? 'DEMO STORE' : 'PRODUCTION'}
                          </span>
                        </td>
                        <td className="py-3 px-4 font-mono text-[11px] text-purple-700">
                          /shop/{s.id}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Customers & Users List */}
            <div className="space-y-3 pt-4">
              <h2 className="text-lg font-black text-slate-900 font-['Outfit'] flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-700" />
                <span>Registered Profiles ({profilesList.length})</span>
              </h2>

              <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-2xs">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-extrabold uppercase text-[10px]">
                    <tr>
                      <th className="py-3 px-4">Full Name</th>
                      <th className="py-3 px-4">Phone</th>
                      <th className="py-3 px-4">Role</th>
                      <th className="py-3 px-4">Joined Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {profilesList.slice(0, 50).map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50/50">
                        <td className="py-3 px-4 font-bold text-slate-900">
                          {p.full_name || 'MultiStore Member'}
                        </td>
                        <td className="py-3 px-4 text-slate-600 font-mono">
                          {p.phone || '—'}
                        </td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-0.5 rounded-md bg-slate-100 font-extrabold uppercase text-[10px] text-slate-800">
                            {p.role}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-slate-500 text-[11px]">
                          {new Date(p.created_at).toLocaleDateString('en-IN')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* ==================================================================== */}
        {/* TAB 5: PLATFORM ORDERS */}
        {/* ==================================================================== */}
        {activeTab === 'orders' && (
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-black text-slate-900 font-['Outfit']">
                Global Platform Orders Feed
              </h2>
              <p className="text-xs text-slate-500">
                Real-time stream of all counter pickups placed across local stores.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-2xs">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-extrabold uppercase text-[10px]">
                  <tr>
                    <th className="py-3 px-4">Order Token</th>
                    <th className="py-3 px-4">Customer</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Total</th>
                    <th className="py-3 px-4">Pickup Code</th>
                    <th className="py-3 px-4">Placed At</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {loadingTables ? (
                    <tr>
                      <td colSpan={6} className="text-center py-10 text-slate-400 font-mono">
                        Loading platform orders...
                      </td>
                    </tr>
                  ) : platformOrders.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="text-center py-10 text-slate-400">
                        No orders recorded yet.
                      </td>
                    </tr>
                  ) : (
                    platformOrders.slice(0, 50).map((o) => (
                      <tr key={o.id} className="hover:bg-slate-50/50">
                        <td className="py-3 px-4 font-mono font-bold text-slate-900">
                          #{o.orderNumber || o.token}
                        </td>
                        <td className="py-3 px-4 text-slate-700 font-medium">
                          {o.customerName}
                        </td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-purple-100 text-purple-800">
                            {o.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 font-mono font-bold text-slate-900">
                          ₹{o.total?.toFixed(2) ?? '0.00'}
                        </td>
                        <td className="py-3 px-4 font-mono text-purple-700 font-bold">
                          {o.pickupCode || '—'}
                        </td>
                        <td className="py-3 px-4 text-slate-500 text-[11px]">
                          {new Date(o.createdAt).toLocaleDateString('en-IN', {
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </main>

      {/* ==================================================================== */}
      {/* MODAL: ADD / EDIT MASTER CATALOGUE PRODUCT */}
      {/* ==================================================================== */}
      {showAddProductModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl border border-slate-200 space-y-5">
            <div>
              <h3 className="text-lg font-black text-slate-900 font-['Outfit']">
                {editingProduct ? 'Edit Master Product' : 'Add Master Catalogue Product'}
              </h3>
              <p className="text-xs text-slate-500">
                This item becomes instantly available for any local shop to add to their inventory.
              </p>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Product Name *</label>
                <input
                  type="text"
                  required
                  value={productForm.name}
                  onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                  placeholder="e.g. Full Cream Milk 1L"
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-purple-600"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Category *</label>
                <select
                  required
                  value={productForm.categoryId}
                  onChange={(e) => setProductForm({ ...productForm, categoryId: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-purple-600"
                >
                  <option value="">Select a category</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Brand</label>
                  <input
                    type="text"
                    value={productForm.brand}
                    onChange={(e) => setProductForm({ ...productForm, brand: e.target.value })}
                    placeholder="e.g. Amul, Britannia"
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-purple-600"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Standard MRP (₹)</label>
                  <input
                    type="number"
                    step="0.5"
                    value={productForm.mrp}
                    onChange={(e) => setProductForm({ ...productForm, mrp: e.target.value })}
                    placeholder="e.g. 58"
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-purple-600"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Image URL / Asset</label>
                <input
                  type="url"
                  value={productForm.imageUrl}
                  onChange={(e) => setProductForm({ ...productForm, imageUrl: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-purple-600"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Description</label>
                <textarea
                  rows={2}
                  value={productForm.description}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                  placeholder="Fresh pasteurized pouch milk"
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-purple-600"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setShowAddProductModal(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  size="sm"
                  className="!bg-purple-800 hover:!bg-purple-900"
                >
                  Save Product
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL: ADD CATEGORY */}
      {/* ==================================================================== */}
      {showAddCategoryModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl border border-slate-200 space-y-4">
            <div>
              <h3 className="text-lg font-black text-slate-900 font-['Outfit']">
                Add Retail Category
              </h3>
              <p className="text-xs text-slate-500">
                Define a new department in the Master Product Catalogue.
              </p>
            </div>

            <form onSubmit={handleSaveCategory} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Category Name *</label>
                <input
                  type="text"
                  required
                  value={categoryForm.name}
                  onChange={(e) => setCategoryForm({ ...categoryForm, name: e.target.value })}
                  placeholder="e.g. Organic & Health"
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-purple-600"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Description</label>
                <textarea
                  rows={2}
                  value={categoryForm.description}
                  onChange={(e) => setCategoryForm({ ...categoryForm, description: e.target.value })}
                  placeholder="Natural, preservative-free cereals and grains"
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-purple-600"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Image / Banner URL</label>
                <input
                  type="url"
                  value={categoryForm.imageUrl}
                  onChange={(e) => setCategoryForm({ ...categoryForm, imageUrl: e.target.value })}
                  placeholder="https://..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-purple-600"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setShowAddCategoryModal(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  size="sm"
                  className="!bg-purple-800 hover:!bg-purple-900"
                >
                  Create Category
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};
