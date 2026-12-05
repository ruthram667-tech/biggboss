'use client';

import { TrendingUp, Award, Eye, FolderOpen, BarChart3 } from 'lucide-react';
import { getFolderLabel, type Product } from '@/lib/constants';

interface CategoryStat {
  category: 'shirts' | 'pants' | 'tshirts';
  label: string;
  views: number;
  count: number;
  isHighest: boolean;
}

interface FolderStat {
  name: string;
  views: number;
}

interface AnalyticsTabProps {
  categoryStats: CategoryStat[];
  selectedAnalyticsCat: 'shirts' | 'pants' | 'tshirts';
  onSelectCategory: (cat: 'shirts' | 'pants' | 'tshirts') => void;
  drilledProducts: Product[];
  drilledFolders: FolderStat[];
}

export default function AnalyticsTab({
  categoryStats,
  selectedAnalyticsCat,
  onSelectCategory,
  drilledProducts,
  drilledFolders,
}: AnalyticsTabProps) {
  const maxProductViews = Math.max(...drilledProducts.map((p) => p.views ?? 0), 1);
  const maxFolderViews = Math.max(...drilledFolders.map((f) => f.views), 1);
  const totalCatViews = Math.max(
    categoryStats.reduce((sum, s) => sum + s.views, 0),
    1
  );

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-gray-100 bg-white p-4 sm:p-6 shadow-sm">
        {/* Header + Segmented Pill Buttons */}
        <div className="flex flex-col gap-4 border-b border-gray-100 pb-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="flex items-center gap-2 text-base sm:text-lg font-extrabold uppercase tracking-tight text-[#1C1C1E]">
              <TrendingUp className="h-5 w-5 text-[#E2A93B]" />
              <span>Category View Analytics</span>
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Select a category to inspect top-viewed styles and folder performance.
            </p>
          </div>

          {/* Segmented Pill Control */}
          <div
            role="tablist"
            aria-label="Category analytics filter"
            className="inline-flex w-full sm:w-auto overflow-x-auto rounded-xl border border-gray-200 bg-[#FAFAF8] p-1"
          >
            {categoryStats.map((stat) => {
              const isSelected = selectedAnalyticsCat === stat.category;
              return (
                <button
                  key={stat.category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectCategory(stat.category)}
                  className={`flex min-h-[44px] flex-1 sm:flex-initial items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-extrabold uppercase tracking-wider transition focus:outline-none focus:ring-2 focus:ring-[#E2A93B] cursor-pointer ${
                    isSelected
                      ? 'bg-[#0B0B0C] text-[#E2A93B] shadow-sm'
                      : 'text-gray-600 hover:text-[#1C1C1E]'
                  }`}
                >
                  <span>{stat.label}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      isSelected
                        ? 'bg-[#E2A93B] text-[#1C1C1E]'
                        : 'bg-gray-200 text-gray-700'
                    }`}
                  >
                    {stat.views}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Overview Bars */}
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          {categoryStats.map((stat) => {
            const pct = Math.round((stat.views / totalCatViews) * 100);
            const isSelected = selectedAnalyticsCat === stat.category;
            return (
              <button
                key={stat.category}
                type="button"
                onClick={() => onSelectCategory(stat.category)}
                className={`rounded-2xl border p-4 text-left transition focus:outline-none focus:ring-2 focus:ring-[#E2A93B] cursor-pointer ${
                  isSelected
                    ? 'border-[#E2A93B] bg-[#E2A93B]/5 shadow-sm'
                    : 'border-gray-100 bg-[#FAFAF8] hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
                    {stat.label} &middot; {stat.count} styles
                  </span>
                  {stat.isHighest && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#E2A93B] px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-[#1C1C1E]">
                      <Award className="h-3 w-3" /> Top
                    </span>
                  )}
                </div>

                <p className="mt-2 flex items-center gap-2 text-2xl font-extrabold text-[#1C1C1E]">
                  <Eye className="h-5 w-5 text-[#E2A93B]" />
                  <span>{stat.views.toLocaleString('en-IN')}</span>
                </p>

                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-gray-200">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#1C1C1E] to-[#E2A93B] transition-all duration-500"
                    style={{ width: `${Math.max(pct, 6)}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Drill-Down Panel */}
        <div className="mt-8 grid grid-cols-1 gap-6 border-t border-gray-100 pt-6 lg:grid-cols-3">
          {/* Most Viewed Products */}
          <div className="lg:col-span-2">
            <h3 className="mb-4 flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-[#1C1C1E]">
              <BarChart3 className="h-4 w-4 text-[#E2A93B]" />
              <span>Most Viewed {selectedAnalyticsCat.toUpperCase()}</span>
            </h3>

            {drilledProducts.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-gray-200 bg-[#FAFAF8] p-8 text-center">
                <Eye className="mx-auto mb-2 h-8 w-8 text-gray-300" />
                <p className="text-sm font-bold text-[#1C1C1E]">No view data yet</p>
                <p className="mt-1 text-sm text-gray-500">
                  Product views will appear here as customers browse this category.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {drilledProducts.map((item, idx) => {
                  const views = item.views ?? 0;
                  const pct = Math.round((views / maxProductViews) * 100);
                  return (
                    <div
                      key={item.id}
                      className="rounded-xl border border-gray-100 bg-[#FAFAF8] p-3.5 sm:p-4"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0B0B0C] text-xs font-extrabold text-[#E2A93B]">
                            {idx + 1}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold text-[#1C1C1E]">
                              {item.name}
                            </p>
                            <p className="truncate text-xs text-gray-500">
                              {item.subCategory ? getFolderLabel(item.subCategory) : item.category} &middot; ₹
                              {item.price.toLocaleString('en-IN')}
                            </p>
                          </div>
                        </div>
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-extrabold text-[#1C1C1E]">
                          <Eye className="h-3.5 w-3.5 text-[#E2A93B]" />
                          {views}
                        </span>
                      </div>
                      <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-gray-200">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#1C1C1E] to-[#E2A93B]"
                          style={{ width: `${Math.max(pct, 4)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Sub-Category Folder Stats */}
          <div>
            <h3 className="mb-4 flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-[#1C1C1E]">
              <FolderOpen className="h-4 w-4 text-[#E2A93B]" />
              <span>Sub-Category Folders</span>
            </h3>

            {drilledFolders.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-gray-200 bg-[#FAFAF8] p-6 text-center">
                <FolderOpen className="mx-auto mb-2 h-7 w-7 text-gray-300" />
                <p className="text-sm font-semibold text-[#1C1C1E]">Direct Style Tracking</p>
                <p className="mt-1 text-sm text-gray-500">
                  T-Shirts are tracked directly by style in the list on the left.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {drilledFolders.map((f) => {
                  const pct = Math.round((f.views / maxFolderViews) * 100);
                  return (
                    <div
                      key={f.name}
                      className="rounded-xl border border-gray-100 bg-[#FAFAF8] p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-xs font-bold uppercase text-[#1C1C1E]">
                          {f.name}
                        </span>
                        <span className="shrink-0 text-xs font-extrabold text-[#E2A93B]">
                          {f.views} views
                        </span>
                      </div>
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-gray-200">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#1C1C1E] to-[#E2A93B]"
                          style={{ width: `${Math.max(pct, 4)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
