'use client';

import { useState, type FormEvent } from 'react';
import Image from 'next/image';
import {
  Plus,
  Trash2,
  Upload,
  Package,
  Pencil,
  Check,
  Eye,
} from 'lucide-react';
import { BRANCHES, getFolderLabel, type Product } from '@/lib/constants';

interface SubCategoryOption {
  id: string;
  label: string;
}

interface ProductsTabProps {
  products: Product[];
  name: string;
  setName: (v: string) => void;
  category: 'shirts' | 'pants' | 'tshirts' | 'jackets' | 'kurta';
  onCategoryChange: (v: 'shirts' | 'pants' | 'tshirts' | 'jackets' | 'kurta') => void;
  subCategory: string;
  setSubCategory: (v: string) => void;
  subCategoryOptions: SubCategoryOption[];
  price: string;
  setPrice: (v: string) => void;
  oldPrice: string;
  setOldPrice: (v: string) => void;
  sizesInput: string;
  setSizesInput: (v: string) => void;
  imageUrl: string;
  setImageUrl: (v: string) => void;
  branchStockInput: Record<string, number>;
  setBranchStockInput: React.Dispatch<React.SetStateAction<Record<string, number>>>;
  addedToast: boolean;
  onImageFile: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onCreateProduct: (e: FormEvent) => void;
  onUpdateProduct: (p: Product) => void;
  onDeleteProduct: (id: string) => void;
}

const inputClasses =
  'min-h-[44px] w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-[#1C1C1E] transition focus:border-[#E2A93B] focus:outline-none focus:ring-2 focus:ring-[#E2A93B]/25';

export default function ProductsTab({
  products,
  name,
  setName,
  category,
  onCategoryChange,
  subCategory,
  setSubCategory,
  subCategoryOptions,
  price,
  setPrice,
  oldPrice,
  setOldPrice,
  sizesInput,
  setSizesInput,
  imageUrl,
  setImageUrl,
  branchStockInput,
  setBranchStockInput,
  addedToast,
  onImageFile,
  onCreateProduct,
  onUpdateProduct,
  onDeleteProduct,
}: ProductsTabProps) {
  const [editingMobileId, setEditingMobileId] = useState<string | null>(null);

  return (
    <div className="space-y-8">
      {/* Add New Product Card */}
      <form
        id="add-product-form"
        onSubmit={onCreateProduct}
        className="rounded-2xl border border-gray-100 bg-white p-4 sm:p-6 shadow-sm space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-4">
          <h2 className="flex items-center gap-2 text-base sm:text-lg font-extrabold uppercase tracking-tight text-[#1C1C1E]">
            <Plus className="h-5 w-5 text-[#E2A93B]" />
            <span>Add New Product</span>
          </h2>
          {addedToast && (
            <div className="rounded-lg border border-green-200 bg-green-50 px-3 py-1.5 text-xs font-bold text-green-700">
              ✓ Product added and live on storefront!
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-gray-600">
              Product Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Royal Blue Plain Shirt"
              className={inputClasses}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-gray-600">
              Sizes (comma-separated)
            </label>
            <input
              type="text"
              value={sizesInput}
              onChange={(e) => setSizesInput(e.target.value)}
              className={inputClasses}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-gray-600">
              Category
            </label>
            <select
              value={category}
              onChange={(e) =>
                onCategoryChange(e.target.value as ProductsTabProps['category'])
              }
              className={inputClasses}
            >
              <option value="shirts">Shirts</option>
              <option value="pants">Pants</option>
              <option value="tshirts">T-Shirts</option>
              <option value="jackets">Jackets</option>
              <option value="kurta">Kurta</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-gray-600">
              Folder
            </label>
            <select
              value={subCategory}
              onChange={(e) => setSubCategory(e.target.value)}
              className={inputClasses}
            >
              {subCategoryOptions.map((sub) => (
                <option key={sub.id} value={sub.id}>
                  {sub.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-gray-600">
              Price (₹)
            </label>
            <input
              type="number"
              required
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className={inputClasses}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-gray-600">
              Original Price (₹)
            </label>
            <input
              type="number"
              required
              value={oldPrice}
              onChange={(e) => setOldPrice(e.target.value)}
              className={inputClasses}
            />
          </div>

          <div className="md:col-span-2">
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-gray-600">
              Image URL or Upload
            </label>
            <p className="mb-2 text-xs text-gray-500">
              Upload men&apos;s wear photos only
            </p>
            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <input
                type="text"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className={inputClasses}
              />
              <label className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg border border-gray-200 bg-[#FAFAF8] px-4 text-xs font-bold uppercase tracking-wider text-[#1C1C1E] transition hover:border-[#E2A93B]">
                <Upload className="h-4 w-4 text-[#E2A93B]" />
                <span>Upload File</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={onImageFile}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        </div>

        {/* Branch Stock Inputs (2 cols mobile, 3 cols desktop) */}
        <div>
          <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-600">
            Stock Across 6 Branches
          </label>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
            {BRANCHES.map((b) => (
              <div
                key={b.name}
                className="flex items-center justify-between gap-2 rounded-lg border border-gray-100 bg-[#FAFAF8] px-3 py-2"
              >
                <span className="truncate text-xs font-bold text-[#1C1C1E]">
                  {b.name}
                </span>
                <input
                  type="number"
                  min={0}
                  aria-label={`${b.name} stock`}
                  value={branchStockInput[b.name] ?? 0}
                  onChange={(e) =>
                    setBranchStockInput((prev) => ({
                      ...prev,
                      [b.name]: Number(e.target.value),
                    }))
                  }
                  className="min-h-[36px] w-16 rounded-lg border border-gray-200 bg-white px-2 text-right text-sm font-bold text-[#1C1C1E] focus:border-[#E2A93B] focus:outline-none focus:ring-2 focus:ring-[#E2A93B]/25"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end pt-1">
          <button
            type="submit"
            className="min-h-[44px] w-full sm:w-auto rounded-lg bg-[#E2A93B] px-8 py-3 text-xs font-extrabold uppercase tracking-widest text-[#1C1C1E] shadow-sm transition hover:bg-[#F5D68A] focus:outline-none focus:ring-2 focus:ring-[#E2A93B] cursor-pointer"
          >
            Publish Product
          </button>
        </div>
      </form>

      {/* Listed Products Section */}
      <div className="rounded-2xl border border-gray-100 bg-white p-4 sm:p-6 shadow-sm">
        <h2 className="mb-4 flex items-center gap-2 text-base sm:text-lg font-extrabold uppercase tracking-tight text-[#1C1C1E]">
          <Package className="h-5 w-5 text-[#E2A93B]" />
          <span>Manage Listed Products ({products.length})</span>
        </h2>

        {/* Desktop Table (md+) */}
        <div className="hidden md:block max-h-[560px] overflow-auto rounded-xl border border-gray-100">
          <table className="w-full text-left text-sm">
            <thead className="sticky top-0 z-10 border-b border-gray-200 bg-[#FAFAF8] text-xs uppercase tracking-wider text-gray-500">
              <tr>
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Folder</th>
                <th className="px-4 py-3">Price (₹)</th>
                <th className="px-4 py-3">Views</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {products.map((p) => (
                <tr
                  key={p.id}
                  className="even:bg-[#FAFAF8]/60 transition-colors hover:bg-[#E2A93B]/5"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-gray-100">
                        <Image
                          src={p.image}
                          alt={p.name}
                          fill
                          sizes="44px"
                          className="object-cover"
                        />
                      </div>
                      <span className="font-bold text-[#1C1C1E]">{p.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    {p.subCategory ? getFolderLabel(p.subCategory) : p.category}
                  </td>
                  <td className="px-4 py-3">
                    <input
                      type="number"
                      aria-label={`Price for ${p.name}`}
                      value={p.price}
                      onChange={(e) =>
                        onUpdateProduct({
                          ...p,
                          price: Number(e.target.value) || p.price,
                        })
                      }
                      className="min-h-[40px] w-24 rounded-lg border border-gray-200 bg-white px-2.5 py-1 text-sm font-bold text-[#1C1C1E] focus:border-[#E2A93B] focus:outline-none focus:ring-2 focus:ring-[#E2A93B]/25"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1 font-bold text-[#E2A93B]">
                      <Eye className="h-3.5 w-3.5" />
                      {p.views ?? 0}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => onDeleteProduct(p.id)}
                      aria-label={`Delete ${p.name}`}
                      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-gray-400 transition hover:bg-red-50 hover:text-red-600 focus:outline-none focus:ring-2 focus:ring-red-400 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards (< md) */}
        <div className="space-y-3 md:hidden">
          {products.map((p) => {
            const isEditing = editingMobileId === p.id;
            const stockEntries = Object.entries(p.branchStock ?? {});

            return (
              <div
                key={p.id}
                className="rounded-2xl border border-gray-100 bg-[#FAFAF8] p-3.5"
              >
                <div className="flex items-start gap-3">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-white">
                    <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-[#1C1C1E]">
                      {p.name}
                    </p>
                    <p className="mt-0.5 text-xs text-gray-500">
                      {p.subCategory ? getFolderLabel(p.subCategory) : p.category}
                    </p>
                    <div className="mt-1.5 flex items-center gap-2">
                      <span className="text-sm font-extrabold text-[#1C1C1E]">
                        ₹{p.price.toLocaleString('en-IN')}
                      </span>
                      {p.oldPrice > p.price && (
                        <span className="text-xs text-gray-400 line-through">
                          ₹{p.oldPrice.toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* 44px touch targets for Edit & Delete */}
                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() =>
                        setEditingMobileId(isEditing ? null : p.id)
                      }
                      aria-label={isEditing ? `Done editing ${p.name}` : `Edit price for ${p.name}`}
                      className={`flex h-11 w-11 items-center justify-center rounded-lg border transition cursor-pointer ${
                        isEditing
                          ? 'border-[#E2A93B] bg-[#E2A93B] text-[#1C1C1E]'
                          : 'border-gray-200 bg-white text-[#1C1C1E] hover:border-[#E2A93B]'
                      }`}
                    >
                      {isEditing ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <Pencil className="h-4 w-4" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteProduct(p.id)}
                      aria-label={`Delete ${p.name}`}
                      className="flex h-11 w-11 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {isEditing && (
                  <div className="mt-3 flex items-center gap-2 border-t border-gray-200 pt-3">
                    <label className="text-xs font-bold uppercase text-gray-600">
                      Price (₹):
                    </label>
                    <input
                      type="number"
                      value={p.price}
                      onChange={(e) =>
                        onUpdateProduct({
                          ...p,
                          price: Number(e.target.value) || p.price,
                        })
                      }
                      className="min-h-[44px] flex-1 rounded-lg border border-gray-300 bg-white px-3 text-sm font-bold text-[#1C1C1E] focus:border-[#E2A93B] focus:outline-none"
                    />
                  </div>
                )}

                {stockEntries.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5 border-t border-gray-200/70 pt-2.5">
                    {stockEntries.map(([branch, qty]) => (
                      <span
                        key={branch}
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          qty > 0
                            ? 'bg-white text-[#1C1C1E] border border-gray-200'
                            : 'bg-red-50 text-red-600 border border-red-100'
                        }`}
                      >
                        {branch}: {qty}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
