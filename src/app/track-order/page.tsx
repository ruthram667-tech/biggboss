'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import {
  Search,
  Package,
  Truck,
  CheckCircle2,
  Clock,
  MapPin,
  CreditCard,
  AlertCircle,
} from 'lucide-react';
import { useStore, type OrderRecord } from '@/context/StoreContext';

const ORDER_STEPS: {
  status: OrderRecord['status'];
  label: string;
  description: string;
  Icon: typeof Clock;
}[] = [
  { status: 'Pending', label: 'Pending', description: 'Order confirmed', Icon: Clock },
  { status: 'Packed', label: 'Packed', description: 'Ready at showroom', Icon: Package },
  { status: 'Shipped', label: 'Shipped', description: 'Out for delivery', Icon: Truck },
  { status: 'Delivered', label: 'Delivered', description: 'Received by you', Icon: CheckCircle2 },
];

export default function TrackOrderPage() {
  const { orders } = useStore();
  const [query, setQuery] = useState('');
  const [searchedId, setSearchedId] = useState<string | null>(null);

  const lookupOrder = (idToFind: string): OrderRecord | undefined => {
    const normalized = idToFind.trim().toLowerCase();
    if (!normalized) return undefined;
    return orders.find((order) => order.id.toLowerCase() === normalized);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!query.trim()) return;
    setSearchedId(query.trim());
  };

  const handleQuickSelect = (orderId: string) => {
    setQuery(orderId);
    setSearchedId(orderId);
  };

  const matchedOrder = searchedId ? lookupOrder(searchedId) : undefined;
  const currentStepIndex = matchedOrder
    ? ORDER_STEPS.findIndex((step) => step.status === matchedOrder.status)
    : -1;

  return (
    <div className="bg-white text-[#1C1C1E]">
      {/* Header */}
      <section className="bg-[#1C1C1E] text-white">
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#E2A93B] mb-3">
            Order Lookup
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-wide mb-3">
            Track Your Order
          </h1>
          <p className="text-sm sm:text-base text-white/75 max-w-xl mx-auto">
            Enter your BIGG BOSS MENSWEAR Order ID to check live packing and delivery status.
          </p>
        </div>
      </section>

      {/* Main Lookup Area */}
      <section className="max-w-4xl mx-auto px-4 py-16 space-y-8">
        <div className="rounded-xl border border-neutral-200 bg-white p-6 sm:p-8 shadow-sm">
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1C1C1E]/45" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Enter Order ID (e.g. BB-1042)"
                aria-label="Order ID"
                className="w-full rounded-md border border-neutral-300 bg-white py-3 pl-10 pr-4 text-sm text-[#1C1C1E] placeholder:text-neutral-400 focus:border-[#E2A93B] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="rounded-md bg-[#1C1C1E] px-6 py-3 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#E2A93B] hover:text-[#1C1C1E]"
            >
              Track Order
            </button>
          </form>

          {/* Sample Order Chips */}
          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#1C1C1E]/70">
            <span>Try sample Order IDs:</span>
            {orders.slice(0, 4).map((order) => (
              <button
                key={order.id}
                type="button"
                onClick={() => handleQuickSelect(order.id)}
                className="rounded-full border border-neutral-300 bg-neutral-50 px-3 py-1 font-semibold text-[#1C1C1E] transition-colors hover:border-[#E2A93B] hover:bg-[#E2A93B]/15"
              >
                {order.id}
              </button>
            ))}
          </div>
        </div>

        {/* Empty Search Result */}
        {searchedId && !matchedOrder && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-6 flex items-start gap-3">
            <AlertCircle className="h-5 w-5 shrink-0 text-red-600 mt-0.5" />
            <div>
              <h2 className="text-base font-bold text-[#1C1C1E]">
                No Order Found for &ldquo;{searchedId}&rdquo;
              </h2>
              <p className="text-sm text-[#1C1C1E]/75 mt-1">
                Please double-check your Order ID (for example, <span className="font-semibold">BB-1042</span> or{' '}
                <span className="font-semibold">BB-1041</span>) or{' '}
                <Link href="/contact" className="font-semibold underline hover:text-[#E2A93B]">
                  contact our support team
                </Link>{' '}
                for assistance.
              </p>
            </div>
          </div>
        )}

        {/* Order Details */}
        {matchedOrder && (
          <div className="rounded-xl border border-neutral-200 bg-white overflow-hidden shadow-sm">
            {/* Top Summary Banner */}
            <div className="bg-[#1C1C1E] px-6 py-5 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#E2A93B] font-bold">
                  Order #{matchedOrder.id}
                </p>
                <p className="text-sm text-white/75 mt-0.5">
                  Placed on {matchedOrder.createdAt}
                </p>
              </div>
              <span className="inline-flex w-fit items-center rounded-full bg-[#E2A93B] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#1C1C1E]">
                {matchedOrder.status}
              </span>
            </div>

            <div className="p-6 sm:p-8 space-y-8">
              {/* 4-Step Progress Tracker */}
              <div>
                <h2 className="text-sm font-bold text-[#1C1C1E] mb-5">Live Status</h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {ORDER_STEPS.map(({ status, label, description, Icon }, idx) => {
                    const isCompleted = idx <= currentStepIndex;
                    const isCurrent = idx === currentStepIndex;
                    return (
                      <div
                        key={status}
                        className={`rounded-lg border p-4 transition-colors ${
                          isCurrent
                            ? 'border-[#E2A93B] bg-[#E2A93B]/10'
                            : isCompleted
                              ? 'border-[#1C1C1E] bg-[#1C1C1E]/5'
                              : 'border-neutral-200 bg-neutral-50 opacity-60'
                        }`}
                      >
                        <div
                          className={`mb-2.5 inline-flex h-9 w-9 items-center justify-center rounded-full ${
                            isCurrent
                              ? 'bg-[#E2A93B] text-[#1C1C1E]'
                              : isCompleted
                                ? 'bg-[#1C1C1E] text-white'
                                : 'bg-neutral-200 text-neutral-500'
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <p className="text-sm font-bold text-[#1C1C1E]">{label}</p>
                        <p className="text-xs text-[#1C1C1E]/70 mt-0.5">{description}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Delivery & Payment Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-neutral-200 pt-6">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 shrink-0 text-[#E2A93B] mt-0.5" />
                  <div className="text-sm">
                    <p className="font-bold text-[#1C1C1E]">{matchedOrder.customerName}</p>
                    <p className="text-[#1C1C1E]/75">{matchedOrder.address}</p>
                    <p className="text-[#1C1C1E]/75">
                      {matchedOrder.town}, Tamil Nadu · {matchedOrder.phone}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CreditCard className="h-5 w-5 shrink-0 text-[#E2A93B] mt-0.5" />
                  <div className="text-sm">
                    <p className="font-bold text-[#1C1C1E]">Payment Method</p>
                    <p className="text-[#1C1C1E]/75">{matchedOrder.paymentMethod}</p>
                    <p className="font-bold text-[#1C1C1E] mt-1">
                      Order Total: ₹{matchedOrder.total.toLocaleString('en-IN')}
                    </p>
                  </div>
                </div>
              </div>

              {/* Order Items */}
              <div className="border-t border-neutral-200 pt-6">
                <h2 className="text-sm font-bold text-[#1C1C1E] mb-4">
                  Items in This Order ({matchedOrder.items.length})
                </h2>
                <div className="divide-y divide-neutral-200 rounded-lg border border-neutral-200">
                  {matchedOrder.items.map((item, idx) => (
                    <div
                      key={`${item.name}-${item.size}-${item.color}-${idx}`}
                      className="flex items-center justify-between gap-4 px-4 py-3 text-sm"
                    >
                      <div>
                        <p className="font-semibold text-[#1C1C1E]">{item.name}</p>
                        <p className="text-xs text-[#1C1C1E]/65">
                          Size: {item.size} · Color: {item.color} · Qty: {item.quantity}
                        </p>
                      </div>
                      <p className="font-bold text-[#1C1C1E] shrink-0">
                        ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
