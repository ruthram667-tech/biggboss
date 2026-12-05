'use client';

import { useMemo, useState } from 'react';
import { ShoppingBag, Search } from 'lucide-react';
import type { OrderRecord } from '@/context/StoreContext';

interface OrdersTabProps {
  orders: OrderRecord[];
  onUpdateStatus: (orderId: string, status: OrderRecord['status']) => void;
}

const STATUS_FILTERS: Array<'All' | OrderRecord['status']> = [
  'All',
  'Pending',
  'Packed',
  'Shipped',
  'Delivered',
];

function getStatusBadgeClass(status: string): string {
  switch (status) {
    case 'Pending':
      return 'bg-amber-50 text-amber-700 border-amber-200';
    case 'Confirmed':
    case 'Packed':
      return 'bg-blue-50 text-blue-700 border-blue-200';
    case 'Shipped':
      return 'bg-purple-50 text-purple-700 border-purple-200';
    case 'Delivered':
      return 'bg-green-50 text-green-700 border-green-200';
    case 'Cancelled':
      return 'bg-red-50 text-red-700 border-red-200';
    default:
      return 'bg-gray-100 text-gray-700 border-gray-200';
  }
}

export default function OrdersTab({ orders, onUpdateStatus }: OrdersTabProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | OrderRecord['status']>('All');

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return orders.filter((o) => {
      if (statusFilter !== 'All' && o.status !== statusFilter) return false;
      if (!q) return true;
      return (
        o.id.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        o.phone.toLowerCase().includes(q) ||
        o.town.toLowerCase().includes(q) ||
        o.items.some((it) => it.name.toLowerCase().includes(q))
      );
    });
  }, [orders, searchQuery, statusFilter]);

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-4 sm:p-6 shadow-sm space-y-5">
      <div className="flex flex-col gap-4 border-b border-gray-100 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="flex items-center gap-2 text-base sm:text-lg font-extrabold uppercase tracking-tight text-[#1C1C1E]">
          <ShoppingBag className="h-5 w-5 text-[#E2A93B]" />
          <span>Customer Orders ({filteredOrders.length})</span>
        </h2>

        {/* Search Box */}
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search ID, customer, town..."
            aria-label="Search orders"
            className="min-h-[44px] w-full rounded-lg border border-gray-200 bg-[#FAFAF8] py-2 pl-9 pr-3 text-sm text-[#1C1C1E] focus:border-[#E2A93B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E2A93B]/25"
          />
        </div>
      </div>

      {/* Status Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {STATUS_FILTERS.map((st) => {
          const active = statusFilter === st;
          return (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`min-h-[44px] shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition focus:outline-none focus:ring-2 focus:ring-[#E2A93B] cursor-pointer ${
                active
                  ? 'bg-[#0B0B0C] text-[#E2A93B]'
                  : 'border border-gray-200 bg-white text-gray-600 hover:border-[#E2A93B] hover:text-[#1C1C1E]'
              }`}
            >
              {st}
            </button>
          );
        })}
      </div>

      {filteredOrders.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-200 bg-[#FAFAF8] p-8 text-center">
          <ShoppingBag className="mx-auto mb-2 h-8 w-8 text-gray-300" />
          <p className="text-sm font-bold text-[#1C1C1E]">No matching orders</p>
          <p className="mt-1 text-sm text-gray-500">
            Try clearing your search or selecting another status filter.
          </p>
        </div>
      ) : (
        <>
          {/* Desktop Table (md+) */}
          <div className="hidden md:block overflow-x-auto rounded-xl border border-gray-100">
            <table className="w-full text-left text-sm">
              <thead className="sticky top-0 z-10 border-b border-gray-200 bg-[#FAFAF8] text-xs uppercase tracking-wider text-gray-500">
                <tr>
                  <th className="px-4 py-3">Order ID</th>
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Items</th>
                  <th className="px-4 py-3">Branch / Address</th>
                  <th className="px-4 py-3">Payment</th>
                  <th className="px-4 py-3">Total</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="even:bg-[#FAFAF8]/60 transition-colors hover:bg-[#E2A93B]/5"
                  >
                    <td className="px-4 py-3 font-extrabold text-[#1C1C1E]">
                      {order.id}
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-bold text-[#1C1C1E]">{order.customerName}</p>
                      <p className="text-xs text-gray-500">{order.phone}</p>
                    </td>
                    <td className="px-4 py-3">
                      {order.items.map((it, i) => (
                        <p key={i} className="text-xs text-gray-700">
                          {it.quantity}× {it.name} ({it.size})
                        </p>
                      ))}
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-600">
                      <p className="font-semibold text-[#1C1C1E]">{order.town}</p>
                      <p className="max-w-[190px] truncate">{order.address}</p>
                    </td>
                    <td className="px-4 py-3 text-xs font-medium text-gray-700">
                      {order.paymentMethod}
                    </td>
                    <td className="px-4 py-3 font-extrabold text-[#1C1C1E]">
                      ₹{order.total.toLocaleString('en-IN')}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span
                          className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${getStatusBadgeClass(
                            order.status
                          )}`}
                        >
                          {order.status}
                        </span>
                        <select
                          value={order.status}
                          aria-label={`Update status for order ${order.id}`}
                          onChange={(e) =>
                            onUpdateStatus(
                              order.id,
                              e.target.value as OrderRecord['status']
                            )
                          }
                          className="min-h-[40px] rounded-lg border border-gray-200 bg-white px-2.5 py-1.5 text-xs font-bold text-[#1C1C1E] focus:border-[#E2A93B] focus:outline-none focus:ring-2 focus:ring-[#E2A93B]/25"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Packed">Packed</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Delivered">Delivered</option>
                        </select>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards (< md) */}
          <div className="space-y-3 md:hidden">
            {filteredOrders.map((order) => (
              <div
                key={order.id}
                className="rounded-2xl border border-gray-100 bg-[#FAFAF8] p-4 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-extrabold text-[#1C1C1E]">
                    {order.id}
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${getStatusBadgeClass(
                      order.status
                    )}`}
                  >
                    {order.status}
                  </span>
                </div>

                <div>
                  <p className="text-sm font-bold text-[#1C1C1E]">
                    {order.customerName}
                  </p>
                  <p className="text-xs text-gray-500">
                    {order.phone} &middot; {order.town}
                  </p>
                </div>

                <div className="rounded-xl bg-white p-3 text-xs text-gray-700 space-y-1 border border-gray-100">
                  {order.items.map((it, i) => (
                    <p key={i}>
                      {it.quantity}× {it.name} ({it.size})
                    </p>
                  ))}
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-xs font-medium text-gray-500">
                    {order.paymentMethod}
                  </span>
                  <span className="font-extrabold text-[#1C1C1E]">
                    ₹{order.total.toLocaleString('en-IN')}
                  </span>
                </div>

                <div className="pt-1">
                  <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-gray-500">
                    Order Status
                  </label>
                  <select
                    value={order.status}
                    aria-label={`Update status for order ${order.id}`}
                    onChange={(e) =>
                      onUpdateStatus(
                        order.id,
                        e.target.value as OrderRecord['status']
                      )
                    }
                    className="min-h-[44px] w-full rounded-lg border border-gray-200 bg-white px-3 text-sm font-bold text-[#1C1C1E] focus:border-[#E2A93B] focus:outline-none focus:ring-2 focus:ring-[#E2A93B]/25"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Packed">Packed</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
