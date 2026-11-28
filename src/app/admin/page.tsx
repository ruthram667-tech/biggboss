'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import {
  Package,
  ShoppingBag,
  IndianRupee,
  Plus,
  Trash2,
  Store,
  ClipboardList,
  ShieldCheck,
  AlertCircle,
  Tag,
} from 'lucide-react';
import { useStore, type OrderRecord } from '@/context/StoreContext';
import { BRANCHES, type Product } from '@/lib/constants';

type AdminTab = 'products' | 'stock' | 'orders';

const CATEGORY_OPTIONS = [
  { value: 'shirts', label: 'Shirts' },
  { value: 'pants', label: 'Pants' },
  { value: 'tshirts', label: 'T-Shirts' },
  { value: 'jackets', label: 'Jackets' },
  { value: 'kurta', label: 'Kurta' },
] as const;

const ORDER_STATUSES: OrderRecord['status'][] = [
  'Pending',
  'Packed',
  'Shipped',
  'Delivered',
];

const STATUS_STYLES: Record<OrderRecord['status'], string> = {
  Pending: 'border-amber-200 bg-amber-50 text-amber-800',
  Packed: 'border-blue-200 bg-blue-50 text-blue-800',
  Shipped: 'border-purple-200 bg-purple-50 text-purple-800',
  Delivered: 'border-emerald-200 bg-emerald-50 text-emerald-800',
};

const DEFAULT_IMAGE_URL =
  'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80';

export default function AdminPage() {
  const { products, setProducts, orders, updateOrderStatus, user } = useStore();

  const [activeTab, setActiveTab] = useState<AdminTab>('products');
  const [selectedStockProductId, setSelectedStockProductId] = useState<string>('all');

  // New Product form state
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState<string>('shirts');
  const [newPrice, setNewPrice] = useState('');
  const [newOldPrice, setNewOldPrice] = useState('');
  const [newImage, setNewImage] = useState('');
  const [formMessage, setFormMessage] = useState('');

  const totalProducts = products.length;
  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);

  const handlePriceChange = (productId: string, rawValue: string) => {
    const parsed = Number(rawValue);
    if (Number.isNaN(parsed) || parsed < 0) return;

    setProducts((prev) =>
      prev.map((product) =>
        product.id === productId ? { ...product, price: parsed } : product
      )
    );
  };

  const handleDeleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((product) => product.id !== productId));
  };

  const handleAddProduct = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormMessage('');

    const trimmedName = newName.trim();
    const parsedPrice = Number(newPrice);
    const parsedOldPrice = newOldPrice ? Number(newOldPrice) : parsedPrice;

    if (!trimmedName || Number.isNaN(parsedPrice) || parsedPrice <= 0) {
      setFormMessage('Please enter a valid product name and selling price.');
      return;
    }

    const initialBranchStock = BRANCHES.reduce<Record<string, number>>((acc, branch) => {
      acc[branch.name] = 5;
      return acc;
    }, {});

    const createdProduct: Product = {
      id: `bb-${Date.now()}`,
      name: trimmedName,
      category: newCategory,
      price: parsedPrice,
      oldPrice:
        Number.isNaN(parsedOldPrice) || parsedOldPrice < parsedPrice
          ? parsedPrice
          : parsedOldPrice,
      image: newImage.trim() || DEFAULT_IMAGE_URL,
      badge: 'NEW',
      sizes: newCategory === 'pants' ? ['30', '32', '34', '36'] : ['S', 'M', 'L', 'XL'],
      colors: ['Black', 'Charcoal'],
      branchStock: initialBranchStock,
    };

    setProducts((prev) => [createdProduct, ...prev]);
    setNewName('');
    setNewCategory('shirts');
    setNewPrice('');
    setNewOldPrice('');
    setNewImage('');
    setFormMessage(`Added "${createdProduct.name}" to catalog.`);
  };

  const handleStockChange = (productId: string, branchName: string, rawValue: string) => {
    const parsed = Number(rawValue);
    if (Number.isNaN(parsed)) return;
    const safeQty = Math.max(0, Math.floor(parsed));

    setProducts((prev) =>
      prev.map((product) =>
        product.id === productId
          ? {
              ...product,
              branchStock: {
                ...(product.branchStock ?? {}),
                [branchName]: safeQty,
              },
            }
          : product
      )
    );
  };

  const stockProducts =
    selectedStockProductId === 'all'
      ? products
      : products.filter((p) => p.id === selectedStockProductId);

  return (
    <section className="min-h-[80vh] bg-[#F5F5F5] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Top Bar */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl bg-[#1C1C1E] p-6 text-white shadow-sm sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#E2A93B]">
              <ShieldCheck className="h-4 w-4" />
              BIGG BOSS MENSWEAR
            </div>
            <h1 className="mt-1 text-2xl font-extrabold tracking-wide text-white sm:text-3xl">
              Admin Dashboard
            </h1>
            <p className="mt-1 text-xs text-[#C0C0C0]">
              Manage catalog pricing, stock across all 6 Tamil Nadu branches, and customer orders.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {user?.isAdmin ? (
              <div className="inline-flex items-center gap-2 rounded-xl border border-[#E2A93B]/40 bg-white/5 px-4 py-2 text-xs">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span className="font-semibold text-white">{user.name}</span>
                <span className="rounded-full bg-[#E2A93B] px-2 py-0.5 text-[10px] font-bold uppercase text-[#1C1C1E]">
                  Admin
                </span>
              </div>
            ) : (
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E2A93B] bg-[#E2A93B]/15 px-4 py-2 text-xs font-bold text-[#E2A93B] transition hover:bg-[#E2A93B] hover:text-[#1C1C1E]"
              >
                <AlertCircle className="h-4 w-4" />
                Sign in as Admin
              </Link>
            )}
          </div>
        </div>

        {/* 3 Stats Cards */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#E5E5E5] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                Total Products
              </p>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1C1C1E] text-[#E2A93B]">
                <Package className="h-5 w-5" />
              </div>
            </div>
            <p className="mt-3 text-3xl font-extrabold text-[#1C1C1E]">
              {totalProducts}
            </p>
            <p className="mt-1 text-xs text-gray-500">Active styles in catalog</p>
          </div>

          <div className="rounded-2xl border border-[#E5E5E5] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                Total Orders
              </p>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1C1C1E] text-[#E2A93B]">
                <ShoppingBag className="h-5 w-5" />
              </div>
            </div>
            <p className="mt-3 text-3xl font-extrabold text-[#1C1C1E]">
              {totalOrders}
            </p>
            <p className="mt-1 text-xs text-gray-500">Across online & town orders</p>
          </div>

          <div className="rounded-2xl border border-[#E5E5E5] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                Total Revenue
              </p>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E2A93B] text-[#1C1C1E]">
                <IndianRupee className="h-5 w-5" />
              </div>
            </div>
            <p className="mt-3 text-3xl font-extrabold text-[#1C1C1E]">
              ₹{totalRevenue.toLocaleString('en-IN')}
            </p>
            <p className="mt-1 text-xs text-gray-500">Gross order value</p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2 rounded-2xl border border-[#E5E5E5] bg-white p-2 shadow-sm">
          <button
            type="button"
            onClick={() => setActiveTab('products')}
            className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition sm:flex-initial ${
              activeTab === 'products'
                ? 'bg-[#1C1C1E] text-[#E2A93B]'
                : 'text-gray-600 hover:bg-[#F5F5F5] hover:text-[#1C1C1E]'
            }`}
          >
            <Tag className="h-4 w-4" />
            Products &amp; Prices
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('stock')}
            className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition sm:flex-initial ${
              activeTab === 'stock'
                ? 'bg-[#1C1C1E] text-[#E2A93B]'
                : 'text-gray-600 hover:bg-[#F5F5F5] hover:text-[#1C1C1E]'
            }`}
          >
            <Store className="h-4 w-4" />
            Branch Stock
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('orders')}
            className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition sm:flex-initial ${
              activeTab === 'orders'
                ? 'bg-[#1C1C1E] text-[#E2A93B]'
                : 'text-gray-600 hover:bg-[#F5F5F5] hover:text-[#1C1C1E]'
            }`}
          >
            <ClipboardList className="h-4 w-4" />
            Orders
          </button>
        </div>

        {/* TAB 1: Products & Prices */}
        {activeTab === 'products' && (
          <div className="space-y-6">
            {/* Add New Product Form */}
            <div className="rounded-2xl border border-[#E5E5E5] bg-white p-6 shadow-sm">
              <h2 className="mb-4 flex items-center gap-2 text-base font-extrabold text-[#1C1C1E]">
                <Plus className="h-4 w-4 text-[#E2A93B]" />
                Add New Product
              </h2>

              <form onSubmit={handleAddProduct} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
                <div className="lg:col-span-2">
                  <label
                    htmlFor="prod-name"
                    className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-gray-600"
                  >
                    Product Name
                  </label>
                  <input
                    id="prod-name"
                    type="text"
                    required
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="e.g. Royal Gold Silk Shirt"
                    className="w-full rounded-xl border border-[#E5E5E5] bg-[#F5F5F5] px-3.5 py-2.5 text-sm text-[#1C1C1E] outline-none transition focus:border-[#E2A93B] focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="prod-category"
                    className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-gray-600"
                  >
                    Category
                  </label>
                  <select
                    id="prod-category"
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full rounded-xl border border-[#E5E5E5] bg-[#F5F5F5] px-3.5 py-2.5 text-sm text-[#1C1C1E] outline-none transition focus:border-[#E2A93B] focus:bg-white"
                  >
                    {CATEGORY_OPTIONS.map((cat) => (
                      <option key={cat.value} value={cat.value}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="prod-price"
                    className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-gray-600"
                  >
                    Price (₹)
                  </label>
                  <input
                    id="prod-price"
                    type="number"
                    min={1}
                    required
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    placeholder="899"
                    className="w-full rounded-xl border border-[#E5E5E5] bg-[#F5F5F5] px-3.5 py-2.5 text-sm text-[#1C1C1E] outline-none transition focus:border-[#E2A93B] focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="prod-old-price"
                    className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-gray-600"
                  >
                    MRP / Old Price (₹)
                  </label>
                  <input
                    id="prod-old-price"
                    type="number"
                    min={1}
                    value={newOldPrice}
                    onChange={(e) => setNewOldPrice(e.target.value)}
                    placeholder="1499"
                    className="w-full rounded-xl border border-[#E5E5E5] bg-[#F5F5F5] px-3.5 py-2.5 text-sm text-[#1C1C1E] outline-none transition focus:border-[#E2A93B] focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="prod-image"
                    className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-gray-600"
                  >
                    Image URL
                  </label>
                  <input
                    id="prod-image"
                    type="url"
                    value={newImage}
                    onChange={(e) => setNewImage(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full rounded-xl border border-[#E5E5E5] bg-[#F5F5F5] px-3.5 py-2.5 text-sm text-[#1C1C1E] outline-none transition focus:border-[#E2A93B] focus:bg-white"
                  />
                </div>

                <div className="flex items-end sm:col-span-2 lg:col-span-6">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#1C1C1E] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#E2A93B] transition hover:bg-[#E2A93B] hover:text-[#1C1C1E]"
                  >
                    <Plus className="h-4 w-4" />
                    Add Product
                  </button>
                  {formMessage && (
                    <span className="ml-4 text-xs font-semibold text-emerald-700">
                      {formMessage}
                    </span>
                  )}
                </div>
              </form>
            </div>

            {/* Products Table */}
            <div className="overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white shadow-sm">
              <div className="border-b border-[#E5E5E5] px-6 py-4">
                <h2 className="text-base font-extrabold text-[#1C1C1E]">
                  Catalog Pricing ({products.length})
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[680px] text-left text-sm">
                  <thead className="bg-[#F5F5F5] text-[11px] font-bold uppercase tracking-wider text-gray-600">
                    <tr>
                      <th className="px-6 py-3.5">Product</th>
                      <th className="px-4 py-3.5">Category</th>
                      <th className="px-4 py-3.5">Selling Price (₹)</th>
                      <th className="px-4 py-3.5">MRP (₹)</th>
                      <th className="px-6 py-3.5 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E5E5]">
                    {products.map((product) => (
                      <tr key={product.id} className="hover:bg-[#F5F5F5]/60">
                        <td className="px-6 py-3.5">
                          <div className="flex items-center gap-3">
                            <img
                              src={product.image || DEFAULT_IMAGE_URL}
                              alt={product.name}
                              className="h-12 w-12 rounded-lg border border-[#E5E5E5] object-cover"
                            />
                            <div>
                              <p className="font-semibold text-[#1C1C1E]">
                                {product.name}
                              </p>
                              <p className="text-xs text-gray-400">ID: {product.id}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="inline-block rounded-full bg-[#1C1C1E] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#E2A93B]">
                            {product.category}
                          </span>
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="inline-flex items-center rounded-lg border border-[#E5E5E5] bg-white px-2.5 py-1 focus-within:border-[#E2A93B]">
                            <span className="mr-1 text-xs font-bold text-gray-500">₹</span>
                            <input
                              type="number"
                              min={0}
                              aria-label={`Price for ${product.name}`}
                              value={product.price}
                              onChange={(e) =>
                                handlePriceChange(product.id, e.target.value)
                              }
                              className="w-24 bg-transparent text-sm font-bold text-[#1C1C1E] outline-none"
                            />
                          </div>
                        </td>
                        <td className="px-4 py-3.5 text-gray-500 line-through">
                          ₹{product.oldPrice.toLocaleString('en-IN')}
                        </td>
                        <td className="px-6 py-3.5 text-right">
                          <button
                            type="button"
                            onClick={() => handleDeleteProduct(product.id)}
                            aria-label={`Delete ${product.name}`}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-600 hover:text-white"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}

                    {products.length === 0 && (
                      <tr>
                        <td
                          colSpan={5}
                          className="px-6 py-10 text-center text-sm text-gray-500"
                        >
                          No products in catalog. Use the form above to add one.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Branch Stock */}
        {activeTab === 'stock' && (
          <div className="overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white shadow-sm">
            <div className="flex flex-col justify-between gap-4 border-b border-[#E5E5E5] px-6 py-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-base font-extrabold text-[#1C1C1E]">
                  Showroom Stock Matrix
                </h2>
                <p className="text-xs text-gray-500">
                  Update live inventory across all {BRANCHES.length} showrooms.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <label
                  htmlFor="stock-product-filter"
                  className="text-xs font-bold uppercase tracking-wider text-gray-600"
                >
                  Product:
                </label>
                <select
                  id="stock-product-filter"
                  value={selectedStockProductId}
                  onChange={(e) => setSelectedStockProductId(e.target.value)}
                  className="rounded-xl border border-[#E5E5E5] bg-[#F5F5F5] px-3.5 py-2 text-xs font-semibold text-[#1C1C1E] outline-none transition focus:border-[#E2A93B] focus:bg-white"
                >
                  <option value="all">All Products ({products.length})</option>
                  {products.map((product) => (
                    <option key={product.id} value={product.id}>
                      {product.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-left text-sm">
                <thead className="bg-[#F5F5F5] text-[11px] font-bold uppercase tracking-wider text-gray-600">
                  <tr>
                    <th className="px-6 py-3.5">Product</th>
                    {BRANCHES.map((branch) => (
                      <th key={branch.name} className="px-3 py-3.5 text-center">
                        {branch.name}
                      </th>
                    ))}
                    <th className="px-4 py-3.5 text-center">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E5E5]">
                  {stockProducts.map((product) => {
                    const totalUnits = BRANCHES.reduce(
                      (sum, branch) =>
                        sum + (product.branchStock?.[branch.name] ?? 0),
                      0
                    );

                    return (
                      <tr key={product.id} className="hover:bg-[#F5F5F5]/60">
                        <td className="px-6 py-3.5">
                          <div className="flex items-center gap-3">
                            <img
                              src={product.image || DEFAULT_IMAGE_URL}
                              alt={product.name}
                              className="h-10 w-10 rounded-lg border border-[#E5E5E5] object-cover"
                            />
                            <div>
                              <p className="font-semibold text-[#1C1C1E]">
                                {product.name}
                              </p>
                              <p className="text-[11px] uppercase text-gray-400">
                                {product.category}
                              </p>
                            </div>
                          </div>
                        </td>

                        {BRANCHES.map((branch) => {
                          const qty = product.branchStock?.[branch.name] ?? 0;
                          return (
                            <td key={branch.name} className="px-3 py-3.5 text-center">
                              <input
                                type="number"
                                min={0}
                                aria-label={`${product.name} stock at ${branch.name}`}
                                value={qty}
                                onChange={(e) =>
                                  handleStockChange(
                                    product.id,
                                    branch.name,
                                    e.target.value
                                  )
                                }
                                className={`w-16 rounded-lg border px-2 py-1.5 text-center text-xs font-bold outline-none transition focus:border-[#E2A93B] ${
                                  qty === 0
                                    ? 'border-red-200 bg-red-50 text-red-700'
                                    : 'border-[#E5E5E5] bg-white text-[#1C1C1E]'
                                }`}
                              />
                            </td>
                          );
                        })}

                        <td className="px-4 py-3.5 text-center">
                          <span className="inline-block rounded-full bg-[#1C1C1E] px-3 py-1 text-xs font-bold text-[#E2A93B]">
                            {totalUnits}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: Orders */}
        {activeTab === 'orders' && (
          <div className="overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white shadow-sm">
            <div className="border-b border-[#E5E5E5] px-6 py-4">
              <h2 className="text-base font-extrabold text-[#1C1C1E]">
                Customer Orders ({orders.length})
              </h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="bg-[#F5F5F5] text-[11px] font-bold uppercase tracking-wider text-gray-600">
                  <tr>
                    <th className="px-6 py-3.5">Order ID</th>
                    <th className="px-4 py-3.5">Customer</th>
                    <th className="px-4 py-3.5">Town</th>
                    <th className="px-4 py-3.5">Payment Method</th>
                    <th className="px-4 py-3.5">Total (₹)</th>
                    <th className="px-6 py-3.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E5E5]">
                  {orders.map((order) => (
                    <tr key={order.id} className="hover:bg-[#F5F5F5]/60">
                      <td className="px-6 py-4">
                        <p className="font-bold text-[#1C1C1E]">{order.id}</p>
                        <p className="text-xs text-gray-400">{order.createdAt}</p>
                      </td>
                      <td className="px-4 py-4">
                        <p className="font-semibold text-[#1C1C1E]">
                          {order.customerName}
                        </p>
                        <p className="text-xs text-gray-500">{order.phone}</p>
                      </td>
                      <td className="px-4 py-4 font-medium text-[#1C1C1E]">
                        {order.town}
                      </td>
                      <td className="px-4 py-4 text-xs font-semibold text-gray-600">
                        {order.paymentMethod}
                      </td>
                      <td className="px-4 py-4 font-bold text-[#1C1C1E]">
                        ₹{order.total.toLocaleString('en-IN')}
                      </td>
                      <td className="px-6 py-4">
                        <select
                          aria-label={`Order status for ${order.id}`}
                          value={order.status}
                          onChange={(e) =>
                            updateOrderStatus(
                              order.id,
                              e.target.value as OrderRecord['status']
                            )
                          }
                          className={`rounded-xl border px-3 py-1.5 text-xs font-bold outline-none transition focus:ring-2 focus:ring-[#E2A93B] ${
                            STATUS_STYLES[order.status]
                          }`}
                        >
                          {ORDER_STATUSES.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}

                  {orders.length === 0 && (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-6 py-10 text-center text-sm text-gray-500"
                      >
                        No orders recorded yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
