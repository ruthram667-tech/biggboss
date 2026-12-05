'use client';

export default function AdminSkeleton() {
  return (
    <div className="min-h-screen bg-[#FAFAF8] pb-28">
      {/* Hero skeleton */}
      <div className="bg-[#0B0B0C] px-4 pt-8 pb-28 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl animate-pulse space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-full bg-white/10" />
              <div className="h-3 w-44 rounded bg-white/10" />
            </div>
            <div className="h-10 w-24 rounded-full bg-white/10" />
          </div>
          <div className="space-y-3 pt-2">
            <div className="h-9 w-72 max-w-full rounded bg-white/10" />
            <div className="h-4 w-80 max-w-full rounded bg-white/10" />
          </div>
          <div className="flex gap-3 pt-2">
            <div className="h-11 w-36 rounded-lg bg-[#E2A93B]/30" />
            <div className="h-11 w-32 rounded-lg bg-white/10" />
          </div>
        </div>
      </div>

      {/* Overlapping KPI skeletons */}
      <div className="mx-auto -mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="animate-pulse overflow-hidden rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
            >
              <div className="h-1 w-full rounded bg-gray-200 mb-4" />
              <div className="flex items-center justify-between">
                <div className="h-3 w-20 rounded bg-gray-200" />
                <div className="h-9 w-9 rounded-full bg-gray-200" />
              </div>
              <div className="mt-4 h-7 w-24 rounded bg-gray-200" />
              <div className="mt-2 h-3 w-28 rounded bg-gray-100" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
