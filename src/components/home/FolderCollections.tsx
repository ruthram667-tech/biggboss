'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import { FolderOpen, Search, X } from 'lucide-react';
import {
  SHIRT_FOLDERS,
  PANT_FOLDERS,
  normalizeFolderSlug,
  getFolderLabel,
  type FolderItem,
} from '@/lib/constants';
import { useStore } from '@/context/StoreContext';
import ProductCard from '@/components/ProductCard';

export default function FolderCollections() {
  const { products, trackFolderView } = useStore();
  const [activeGroup, setActiveGroup] = useState<'shirts' | 'pants'>('shirts');
  const [selectedFolder, setSelectedFolder] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const folders: FolderItem[] = activeGroup === 'shirts' ? SHIRT_FOLDERS : PANT_FOLDERS;

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      return products.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          (p.subCategory &&
            (p.subCategory.toLowerCase().includes(q) ||
              getFolderLabel(p.subCategory).toLowerCase().includes(q))) ||
          (p.fabric && p.fabric.toLowerCase().includes(q))
      );
    }

    return products.filter((p) => {
      if (p.category !== activeGroup) return false;
      if (
        selectedFolder &&
        normalizeFolderSlug(p.subCategory) !== normalizeFolderSlug(selectedFolder)
      ) {
        return false;
      }
      return true;
    });
  }, [products, searchQuery, activeGroup, selectedFolder]);

  const handleFolderClick = (folder: FolderItem) => {
    setSearchQuery('');
    const next = selectedFolder === folder.id ? null : folder.id;
    setSelectedFolder(next);
    if (next) {
      trackFolderView(folder.id);
    }
  };

  return (
    <section className="bg-[#F5F5F5] py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold uppercase tracking-wide md:text-4xl">
            BROWSE BY STYLE FOLDER
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            Open any Shirt or Pant folder below, or search directly by style &amp; fabric
          </p>
          <div className="mx-auto mt-4 h-1 w-20 bg-[#E2A93B]" />
        </div>

        {/* Prominent Direct Search Bar */}
        <div className="mx-auto mt-8 max-w-2xl">
          <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-sm focus-within:border-[#E2A93B]">
            <Search className="h-5 w-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Plain Shirt, Checked, Lycra Pant, Baggy, Jeans, Cotton..."
              className="w-full text-sm text-[#1C1C1E] placeholder:text-gray-400 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-[#1C1C1E]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Shirts / Pants Folder Tabs */}
        <div className="mt-8 flex justify-center gap-3">
          {(['shirts', 'pants'] as const).map((group) => (
            <button
              key={group}
              type="button"
              onClick={() => {
                setActiveGroup(group);
                setSelectedFolder(null);
              }}
              className={`rounded-full px-6 py-2.5 text-xs font-extrabold uppercase tracking-widest transition ${
                activeGroup === group
                  ? 'bg-[#1C1C1E] text-[#E2A93B] shadow-md'
                  : 'bg-white text-[#1C1C1E] hover:bg-gray-100'
              }`}
            >
              {group === 'shirts' ? 'Shirts Folders (4)' : 'Pants Folders (5)'}
            </button>
          ))}
        </div>

        {/* Visual Folder Cards */}
        <div
          className={`mt-8 grid gap-4 ${
            activeGroup === 'shirts'
              ? 'grid-cols-2 lg:grid-cols-4'
              : 'grid-cols-2 md:grid-cols-3 lg:grid-cols-5'
          }`}
        >
          {folders.map((folder) => {
            const isSelected =
              Boolean(selectedFolder) &&
              normalizeFolderSlug(selectedFolder ?? '') === normalizeFolderSlug(folder.id) &&
              !searchQuery;
            const count = products.filter(
              (p) =>
                p.category === folder.category &&
                normalizeFolderSlug(p.subCategory) === normalizeFolderSlug(folder.id)
            ).length;

            return (
              <button
                key={folder.id}
                type="button"
                onClick={() => handleFolderClick(folder)}
                className={`group relative overflow-hidden rounded-xl border-2 text-left transition-all ${
                  isSelected
                    ? 'border-[#E2A93B] shadow-lg ring-2 ring-[#E2A93B]/30'
                    : 'border-transparent bg-white shadow-sm hover:border-[#E2A93B]/60 hover:shadow-md'
                }`}
              >
                <div className="relative h-36 w-full overflow-hidden bg-gray-200">
                  <Image
                    src={folder.image}
                    alt={folder.label}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                  <div className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-[#1C1C1E]/85 px-2.5 py-1 text-[10px] font-bold uppercase text-[#E2A93B]">
                    <FolderOpen className="h-3 w-3" />
                    <span>{count} Styles</span>
                  </div>
                </div>
                <div className="bg-white p-3">
                  <p className="text-sm font-extrabold uppercase text-[#1C1C1E]">
                    {folder.label}
                  </p>
                  <p className="mt-0.5 line-clamp-1 text-xs text-gray-500">
                    {folder.tagline}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Filtered Outfits Grid */}
        <div className="mt-10">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="text-lg font-extrabold uppercase tracking-wider text-[#1C1C1E]">
              {searchQuery
                ? `Search Results (${filteredProducts.length})`
                : selectedFolder
                ? `${getFolderLabel(selectedFolder)} (${filteredProducts.length})`
                : `All ${activeGroup === 'shirts' ? 'Shirts' : 'Pants'} (${filteredProducts.length})`}
            </h3>
            {selectedFolder && !searchQuery && (
              <button
                type="button"
                onClick={() => setSelectedFolder(null)}
                className="text-xs font-bold uppercase tracking-wider text-[#E2A93B] hover:underline"
              >
                Show All {activeGroup}
              </button>
            )}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="rounded-xl bg-white p-10 text-center text-sm text-gray-500">
              No outfits found matching your selection.
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
