'use client';

import { useState, useMemo, type FormEvent } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Users,
  IndianRupee,
  ShoppingBag,
  Package,
  TrendingUp,
  Plus,
  Trash2,
  Eye,
  Award,
  ShieldAlert,
  Upload,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { BRANCHES, SHIRT_FOLDERS, PANT_FOLDERS, type Product } from '@/lib/constants';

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
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    orders,
    updateOrderStatus,
    visitorCount,
    folderViews,
  } = useStore();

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

  if (!user?.isAdmin) {
    return (
      <div className="mx-auto max-w-lg px-4 py-24 text-center">
        <ShieldAlert className="mx-auto mb-4 h-12 w-12 text-[#E2A93B]" />
        <h1 className="text-2xl font-extrabold uppercase">Owner Access Required</h1>
        <p className="mt-2 text-sm text-gray-500">
          Please sign in with the store owner account to view live analytics and manage inventory.
        </p>
        <Link
          href="/login"
          className="mt-6 inline-block rounded-lg bg-[#1C1C1E] px-6 py-3 text-xs font-bold uppercase tracking-widest text-white hover:bg-[#E2A93B] hover:text-[#1C1C1E]"
        >
          Go to Owner Login
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F5F5] pb-20">
      {/* Admin Top Banner */}
      <div className="bg-[#1C1C1E] px-4 py-8 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#E2A93B]">
              BIGG BOSS MENSWEAR · OWNER PORTAL
            </p>
            <h1 className="mt-1 text-2xl font-extrabold uppercase md:text-3xl">
              Live Store Analytics &amp; Inventory
            </h1>
          </div>
          <div className="flex gap-2">
            {(['analytics', 'products', 'orders'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`rounded-lg px-4 py-2 text-xs font-extrabold uppercase tracking-wider transition ${
                  activeTab === tab
                    ? 'bg-[#E2A93B] text-[#1C1C1E]'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {tab === 'analytics'
                  ? 'Analytics'
                  : tab === 'products'
                  ? `Products (${products.length})`
                  : `Orders (${orders.length})`}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8">
        {/* 1. Top KPI Cards */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-xl bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-gray-500">
              <span className="text-xs font-bold uppercase">Total Visitors</span>
              <Users className="h-5 w-5 text-[#E2A93B]" />
            </div>
            <p className="mt-2 text-2xl font-extrabold text-[#1C1C1E] md:text-3xl">
              {visitorCount.toLocaleString('en-IN')}
            </p>
            <p className="mt-1 text-xs text-green-600 font-semibold">Live session tracked</p>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-gray-500">
              <span className="text-xs font-bold uppercase">Total Sales Revenue</span>
              <IndianRupee className="h-5 w-5 text-[#E2A93B]" />
            </div>
            <p className="mt-2 text-2xl font-extrabold text-[#1C1C1E] md:text-3xl">
              ₹{totalRevenue.toLocaleString('en-IN')}
            </p>
            <p className="mt-1 text-xs text-gray-500">Across all 6 branches &amp; online</p>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-gray-500">
              <span className="text-xs font-bold uppercase">Total Orders</span>
              <ShoppingBag className="h-5 w-5 text-[#E2A93B]" />
            </div>
            <p className="mt-2 text-2xl font-extrabold text-[#1C1C1E] md:text-3xl">
              {orders.length}
            </p>
            <p className="mt-1 text-xs text-gray-500">
              {orders.filter((o) => o.status === 'Pending').length} pending dispatch
            </p>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-gray-500">
              <span className="text-xs font-bold uppercase">Listed Products</span>
              <Package className="h-5 w-5 text-[#E2A93B]" />
            </div>
            <p className="mt-2 text-2xl font-extrabold text-[#1C1C1E] md:text-3xl">
              {products.length}
            </p>
            <p className="mt-1 text-xs text-gray-500">Active in storefront</p>
          </div>
        </div>

        {/* 2. 3-Option Category View Analytics (Interactive Drill-Down) */}
        {activeTab === 'analytics' && (
          <div className="mt-8 space-y-6">
            <div className="rounded-xl bg-white p-6 shadow-sm">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="flex items-center gap-2 text-lg font-extrabold uppercase">
                    <TrendingUp className="h-5 w-5 text-[#E2A93B]" />
                    <span>Category View Analytics (Click to Drill Down)</span>
                  </h2>
                  <p className="text-xs text-gray-500">
                    Click Shirts, Pants, or T-Shirts to inspect top-viewed items &amp; folder stats
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {categoryStats.map((stat) => {
                  const isSelected = selectedAnalyticsCat === stat.category;
                  return (
                    <button
                      key={stat.category}
                      type="button"
                      onClick={() => setSelectedAnalyticsCat(stat.category)}
                      className={`relative rounded-xl border-2 p-5 text-left transition ${
                        isSelected
                          ? 'border-[#E2A93B] bg-[#E2A93B]/5 shadow-md'
                          : 'border-gray-100 hover:border-gray-300'
                      }`}
                    >
                      {stat.isHighest && (
                        <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-[#E2A93B] px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-[#1C1C1E]">
                          <Award className="h-3 w-3" /> Highest Views
                        </span>
                      )}
                      <p className="text-xs font-bold uppercase text-gray-500">
                        {stat.label} ({stat.count} styles)
                      </p>
                      <p className="mt-2 flex items-center gap-2 text-3xl font-extrabold text-[#1C1C1E]">
                        <Eye className="h-6 w-6 text-[#E2A93B]" />
                        <span>{stat.views}</span>
                      </p>
                      <p className="mt-1 text-xs font-semibold text-[#E2A93B]">
                        {isSelected ? 'Viewing breakdown below ↓' : 'Click to drill down →'}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Drill-Down Panel */}
              <div className="mt-6 grid grid-cols-1 gap-6 border-t border-gray-100 pt-6 lg:grid-cols-3">
                <div className="lg:col-span-2">
                  <h3 className="mb-3 text-sm font-extrabold uppercase tracking-wider">
                    Most Viewed {selectedAnalyticsCat.toUpperCase()}
                  </h3>
                  <div className="space-y-2.5">
                    {drilledProducts.map((item, idx) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between rounded-lg bg-[#F5F5F5] px-4 py-3"
                      >
                        <div className="flex items-center gap-3">
                          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1C1C1E] text-xs font-extrabold text-[#E2A93B]">
                            {idx + 1}
                          </span>
                          <div>
                            <p className="text-sm font-bold text-[#1C1C1E]">{item.name}</p>
                            <p className="text-xs text-gray-500">
                              {item.subCategory ?? item.category} · ₹{item.price}
                            </p>
                          </div>
                        </div>
                        <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-extrabold text-[#1C1C1E] shadow-xs">
                          <Eye className="h-3.5 w-3.5 text-[#E2A93B]" />
                          {item.views ?? 0} views
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Folder Stats */}
                <div>
                  <h3 className="mb-3 text-sm font-extrabold uppercase tracking-wider">
                    Sub-Category Folder Stats
                  </h3>
                  {drilledFolders.length === 0 ? (
                    <p className="rounded-lg bg-[#F5F5F5] p-4 text-xs text-gray-500">
                      T-Shirts are tracked directly by style above.
                    </p>
                  ) : (
                    <div className="space-y-2.5">
                      {drilledFolders.map((f) => (
                        <div
                          key={f.name}
                          className="flex items-center justify-between rounded-lg border border-gray-200 px-4 py-3"
                        >
                          <span className="text-xs font-bold uppercase text-[#1C1C1E]">
                            {f.name}
                          </span>
                          <span className="text-xs font-extrabold text-[#E2A93B]">
                            {f.views} views
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 3. Add & Manage Products (CRUD) */}
        {activeTab === 'products' && (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Add Product Form */}
            <form
              onSubmit={handleCreateProduct}
              className="rounded-xl bg-white p-6 shadow-sm space-y-4 h-fit"
            >
              <h2 className="flex items-center gap-2 text-base font-extrabold uppercase">
                <Plus className="h-5 w-5 text-[#E2A93B]" />
                <span>Add New Product</span>
              </h2>

              {addedToast && (
                <div className="rounded-lg bg-green-50 p-2.5 text-xs font-bold text-green-700">
                  ✓ Product added and live on storefront!
                </div>
              )}

              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-gray-600">
                  Product Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Royal Blue Plain Shirt"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-gray-600">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => {
                      const nextCat = e.target.value as typeof category;
                      setCategory(nextCat);
                      setSubCategory(SUBCATEGORY_OPTIONS[nextCat][0]);
                    }}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                  >
                    <option value="shirts">Shirts</option>
                    <option value="pants">Pants</option>
                    <option value="tshirts">T-Shirts</option>
                    <option value="jackets">Jackets</option>
                    <option value="kurta">Kurta</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-gray-600">
                    Folder
                  </label>
                  <select
                    value={subCategory}
                    onChange={(e) => setSubCategory(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                  >
                    {SUBCATEGORY_OPTIONS[category].map((sub) => (
                      <option key={sub} value={sub}>
                        {sub}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-gray-600">
                    Price (₹)
                  </label>
                  <input
                    type="number"
                    required
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-gray-600">
                    Original Price (₹)
                  </label>
                  <input
                    type="number"
                    required
                    value={oldPrice}
                    onChange={(e) => setOldPrice(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-gray-600">
                  Sizes (comma-separated)
                </label>
                <input
                  type="text"
                  value={sizesInput}
                  onChange={(e) => setSizesInput(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-gray-600">
                  Image URL or Upload
                </label>
                <input
                  type="text"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  className="mb-2 w-full rounded-lg border border-gray-300 px-3 py-2 text-xs"
                />
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-gray-300 px-3 py-1.5 text-xs font-bold text-gray-700 hover:bg-gray-50">
                  <Upload className="h-3.5 w-3.5 text-[#E2A93B]" />
                  <span>Upload Image File</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageFile}
                    className="hidden"
                  />
                </label>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase text-gray-600">
                  Stock Across 6 Branches
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {BRANCHES.map((b) => (
                    <div key={b.name} className="flex items-center justify-between gap-2 text-xs">
                      <span className="truncate font-semibold">{b.name}</span>
                      <input
                        type="number"
                        min={0}
                        value={branchStockInput[b.name] ?? 0}
                        onChange={(e) =>
                          setBranchStockInput((prev) => ({
                            ...prev,
                            [b.name]: Number(e.target.value),
                          }))
                        }
                        className="w-14 rounded border border-gray-300 px-2 py-1 text-right"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-[#E2A93B] py-3 text-xs font-extrabold uppercase tracking-widest text-[#1C1C1E] hover:bg-[#d1992c]"
              >
                Publish Product
              </button>
            </form>

            {/* Inventory Table */}
            <div className="rounded-xl bg-white p-6 shadow-sm lg:col-span-2 overflow-x-auto">
              <h2 className="mb-4 text-base font-extrabold uppercase">
                Manage Listed Products ({products.length})
              </h2>
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-gray-200 text-gray-500 uppercase">
                    <th className="py-2 pr-3">Product</th>
                    <th className="py-2 pr-3">Folder</th>
                    <th className="py-2 pr-3">Price (₹)</th>
                    <th className="py-2 pr-3">Views</th>
                    <th className="py-2 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {products.map((p) => (
                    <tr key={p.id}>
                      <td className="py-3 pr-3">
                        <div className="flex items-center gap-2.5">
                          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded bg-gray-100">
                            <Image
                              src={p.image}
                              alt={p.name}
                              fill
                              sizes="40px"
                              className="object-cover"
                            />
                          </div>
                          <span className="font-bold text-[#1C1C1E]">{p.name}</span>
                        </div>
                      </td>
                      <td className="py-3 pr-3 text-gray-600">
                        {p.subCategory ?? p.category}
                      </td>
                      <td className="py-3 pr-3">
                        <input
                          type="number"
                          value={p.price}
                          onChange={(e) =>
                            updateProduct({ ...p, price: Number(e.target.value) || p.price })
                          }
                          className="w-20 rounded border border-gray-200 px-2 py-1 font-bold"
                        />
                      </td>
                      <td className="py-3 pr-3 font-semibold text-[#E2A93B]">
                        {p.views ?? 0}
                      </td>
                      <td className="py-3 text-right">
                        <button
                          type="button"
                          onClick={() => deleteProduct(p.id)}
                          aria-label={`Delete ${p.name}`}
                          className="rounded p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 4. Customer Orders Manager */}
        {activeTab === 'orders' && (
          <div className="mt-8 rounded-xl bg-white p-6 shadow-sm overflow-x-auto">
            <h2 className="mb-4 text-base font-extrabold uppercase">
              Customer Orders ({orders.length})
            </h2>
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-gray-200 text-gray-500 uppercase">
                  <th className="py-2 pr-3">Order ID</th>
                  <th className="py-2 pr-3">Customer</th>
                  <th className="py-2 pr-3">Items</th>
                  <th className="py-2 pr-3">Branch / Address</th>
                  <th className="py-2 pr-3">Payment</th>
                  <th className="py-2 pr-3">Total</th>
                  <th className="py-2">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td className="py-3 pr-3 font-extrabold text-[#1C1C1E]">{order.id}</td>
                    <td className="py-3 pr-3">
                      <p className="font-bold">{order.customerName}</p>
                      <p className="text-gray-500">{order.phone}</p>
                    </td>
                    <td className="py-3 pr-3">
                      {order.items.map((it, i) => (
                        <p key={i} className="text-gray-700">
                          {it.quantity}× {it.name} ({it.size})
                        </p>
                      ))}
                    </td>
                    <td className="py-3 pr-3 text-gray-600">
                      <p className="font-semibold">{order.town}</p>
                      <p className="max-w-[180px] truncate">{order.address}</p>
                    </td>
                    <td className="py-3 pr-3">{order.paymentMethod}</td>
                    <td className="py-3 pr-3 font-extrabold">
                      ₹{order.total.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3">
                      <select
                        value={order.status}
                        onChange={(e) =>
                          updateOrderStatus(
                            order.id,
                            e.target.value as typeof order.status
                          )
                        }
                        className="rounded-lg border border-gray-300 bg-white px-2.5 py-1.5 font-bold text-[#1C1C1E]"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Packed">Packed</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
