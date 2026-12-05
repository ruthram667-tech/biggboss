'use client';

import { useState, useMemo, useEffect, type FormEvent } from 'react';
import Link from 'next/link';
import {
  TrendingUp,
  Package,
  ShoppingBag,
  ShieldAlert,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { SHIRT_FOLDERS, PANT_FOLDERS, type Product } from '@/lib/constants';
import AdminSkeleton from '@/components/admin/AdminSkeleton';
import AdminHeroAndKpis from '@/components/admin/AdminHeroAndKpis';
import AnalyticsTab from '@/components/admin/AnalyticsTab';
import ProductsTab from '@/components/admin/ProductsTab';
import OrdersTab from '@/components/admin/OrdersTab';

const SUBCATEGORY_OPTIONS: Record<string, string[]> = {
  shirts: SHIRT_FOLDERS.map((f) => f.id),
  pants: PANT_FOLDERS.map((f) => f.id),
  tshirts: ['Oversized Tees', 'Polo Tees', 'Crewneck Tees'],
  jackets: ['Bomber Jackets', 'Denim Jackets', 'Utility Jackets', 'Windbreakers'],
  kurta: ['Cotton Kurtas', 'Festive Kurtas', 'Casual Kurtas'],
};

export default function AdminDashboardPage() {
  const {
    user,
    logout,
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    orders,
    updateOrderStatus,
    visitorCount,
    folderViews,
  } = useStore();

  // Verify the owner session with the server (a localStorage flag alone is not trusted).
  const [serverVerified, setServerVerified] = useState<boolean | null>(null);
  useEffect(() => {
    fetch('/api/admin/session')
      .then((r) => r.json())
      .then((d) => setServerVerified(Boolean(d.isAdmin)))
      .catch(() => setServerVerified(false));
  }, []);

  const [activeTab, setActiveTab] = useState<'analytics' | 'products' | 'orders'>('analytics');
  const [selectedAnalyticsCat, setSelectedAnalyticsCat] = useState<
    'shirts' | 'pants' | 'tshirts'
  >('shirts');

  // Add Product Form State
  const [name, setName] = useState('');
  const [category, setCategory] = useState<'shirts' | 'pants' | 'tshirts' | 'jackets' | 'kurta'>(
    'shirts'
  );
  const [subCategory, setSubCategory] = useState('Plain Shirts');
  const [price, setPrice] = useState('899');
  const [oldPrice, setOldPrice] = useState('1499');
  const [sizesInput, setSizesInput] = useState('S, M, L, XL, XXL');
  const [imageUrl, setImageUrl] = useState(
    'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80'
  );
  const [branchStockInput, setBranchStockInput] = useState<Record<string, number>>({
    Periyakulam: 10,
    Bodi: 8,
    Batlagundu: 12,
    Aandipatti: 6,
    Chinnamanur: 7,
    Theni: 15,
  });
  const [addedToast, setAddedToast] = useState(false);

  const totalRevenue = useMemo(
    () => orders.reduce((sum, o) => sum + o.total, 0),
    [orders]
  );

  const pendingOrders = useMemo(
    () => orders.filter((o) => o.status === 'Pending').length,
    [orders]
  );

  // 3-Option Category View Analytics (Shirts, Pants, T-Shirts)
  const categoryStats = useMemo(() => {
    const primary: Array<'shirts' | 'pants' | 'tshirts'> = ['shirts', 'pants', 'tshirts'];
    const stats = primary.map((cat) => {
      const catProducts = products.filter((p) => p.category === cat);
      const totalViews = catProducts.reduce((sum, p) => sum + (p.views ?? 0), 0);
      return {
        category: cat,
        label: cat === 'tshirts' ? 'T-Shirts' : cat.charAt(0).toUpperCase() + cat.slice(1),
        views: totalViews,
        count: catProducts.length,
      };
    });
    const maxViews = Math.max(...stats.map((s) => s.views), 0);
    return stats.map((s) => ({ ...s, isHighest: s.views === maxViews && maxViews > 0 }));
  }, [products]);

  const drilledProducts = useMemo(() => {
    return products
      .filter((p) => p.category === selectedAnalyticsCat)
      .sort((a, b) => (b.views ?? 0) - (a.views ?? 0));
  }, [products, selectedAnalyticsCat]);

  const drilledFolders = useMemo(() => {
    if (selectedAnalyticsCat === 'shirts') {
      return SHIRT_FOLDERS.map((f) => ({
        name: f.label,
        views: folderViews[f.id] ?? 0,
      }));
    }
    if (selectedAnalyticsCat === 'pants') {
      return PANT_FOLDERS.map((f) => ({
        name: f.label,
        views: folderViews[f.id] ?? 0,
      }));
    }
    return [];
  }, [selectedAnalyticsCat, folderViews]);

  const handleImageFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setImageUrl(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleCreateProduct = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newProduct: Product = {
      id: `bb-${Date.now()}`,
      name: name.trim(),
      category,
      subCategory,
      price: Number(price) || 799,
      oldPrice: Number(oldPrice) || 1299,
      image: imageUrl.trim(),
      badge: 'NEW',
      sizes: sizesInput
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      colors: ['Black', 'White'],
      views: 1,
      branchStock: { ...branchStockInput },
    };

    addProduct(newProduct);
    setName('');
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 3000);
  };

  // Loading skeleton while server session check runs
  if (serverVerified === null) {
    return <AdminSkeleton />;
  }

  if (!user?.isAdmin || serverVerified !== true) {
    return (
      <div className="min-h-[75vh] bg-[#FAFAF8] px-4 py-20">
        <div className="mx-auto max-w-md rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-md">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#0B0B0C] text-[#E2A93B]">
            <ShieldAlert className="h-7 w-7" />
          </div>
          <h1 className="text-2xl font-extrabold uppercase tracking-tight text-[#1C1C1E]">
            Owner Access Required
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Please sign in with the store owner account to view live analytics and manage inventory.
          </p>
          <Link
            href="/login"
            className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#E2A93B] px-6 py-3 text-xs font-extrabold uppercase tracking-widest text-[#1C1C1E] transition hover:bg-[#F5D68A] focus:outline-none focus:ring-2 focus:ring-[#E2A93B]"
          >
            Go to Owner Login
          </Link>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'analytics' as const, label: 'Analytics', icon: TrendingUp, count: null },
    { id: 'products' as const, label: 'Products', icon: Package, count: products.length },
    { id: 'orders' as const, label: 'Orders', icon: ShoppingBag, count: orders.length },
  ];

  const handleQuickAddProduct = () => {
    setActiveTab('products');
    setTimeout(() => {
      document.getElementById('add-product-form')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#FAFAF8] pb-28 md:pb-20">
      <AdminHeroAndKpis
        visitorCount={visitorCount}
        totalRevenue={totalRevenue}
        totalOrders={orders.length}
        pendingOrders={pendingOrders}
        listedProducts={products.length}
        onAddProductClick={handleQuickAddProduct}
        onOrdersClick={() => setActiveTab('orders')}
        onSignOut={logout}
      />

      {/* Main Content Container */}
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        {/* 3) NAVIGATION PILL TABS */}
        <nav
          aria-label="Dashboard sections"
          className="mb-6 flex flex-nowrap items-center gap-2.5 overflow-x-auto pb-1 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider transition focus:outline-none focus:ring-2 focus:ring-[#E2A93B] cursor-pointer ${
                  isActive
                    ? 'bg-[#0B0B0C] text-[#E2A93B] shadow-md'
                    : 'border border-gray-200 bg-white text-[#1C1C1E] hover:border-[#E2A93B]'
                }`}
              >
                <Icon className={`h-4 w-4 ${isActive ? 'text-[#E2A93B]' : 'text-gray-500'}`} />
                <span>{tab.label}</span>
                {tab.count !== null && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-extrabold ${
                      isActive
                        ? 'bg-[#E2A93B] text-[#1C1C1E]'
                        : 'bg-gray-100 text-[#1C1C1E]'
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* 4) ANALYTICS TAB */}
        {activeTab === 'analytics' && (
          <AnalyticsTab
            categoryStats={categoryStats}
            selectedAnalyticsCat={selectedAnalyticsCat}
            onSelectCategory={setSelectedAnalyticsCat}
            drilledProducts={drilledProducts}
            drilledFolders={drilledFolders}
          />
        )}

        {/* 5) PRODUCTS TAB */}
        {activeTab === 'products' && (
          <ProductsTab
            products={products}
            name={name}
            setName={setName}
            category={category}
            onCategoryChange={(nextCat) => {
              setCategory(nextCat);
              setSubCategory(SUBCATEGORY_OPTIONS[nextCat][0]);
            }}
            subCategory={subCategory}
            setSubCategory={setSubCategory}
            subCategoryOptions={SUBCATEGORY_OPTIONS[category]}
            price={price}
            setPrice={setPrice}
            oldPrice={oldPrice}
            setOldPrice={setOldPrice}
            sizesInput={sizesInput}
            setSizesInput={setSizesInput}
            imageUrl={imageUrl}
            setImageUrl={setImageUrl}
            branchStockInput={branchStockInput}
            setBranchStockInput={setBranchStockInput}
            addedToast={addedToast}
            onImageFile={handleImageFile}
            onCreateProduct={handleCreateProduct}
            onUpdateProduct={updateProduct}
            onDeleteProduct={deleteProduct}
          />
        )}

        {/* 6) ORDERS TAB */}
        {activeTab === 'orders' && (
          <OrdersTab
            orders={orders}
            onUpdateStatus={updateOrderStatus}
          />
        )}
      </div>
    </div>
  );
}
