'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ArrowLeft,
  Truck,
  ShieldCheck,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';

const FREE_SHIPPING_THRESHOLD = 999;
const SHIPPING_FEE = 79;

const formatINR = (amount: number): string =>
  `₹${amount.toLocaleString('en-IN')}`;

export default function CartPage() {
  const { cart, cartSubtotal, updateQuantity, removeFromCart, clearCart } =
    useStore();

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const hasFreeShipping = cartSubtotal >= FREE_SHIPPING_THRESHOLD;
  const shippingCost = cart.length === 0 || hasFreeShipping ? 0 : SHIPPING_FEE;
  const orderTotal = cartSubtotal + shippingCost;
  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - cartSubtotal
  );
  const progressPercent = Math.min(
    100,
    Math.round((cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );

  return (
    <div className="min-h-[70vh] bg-white text-[#1C1C1E]">
      {/* Page Header */}
      <section className="border-b border-gray-200 bg-[#1C1C1E] py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 sm:flex-row sm:items-end sm:justify-between sm:px-6 lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E2A93B]">
              BIGG BOSS MENSWEAR
            </p>
            <h1 className="mt-1 text-2xl font-extrabold uppercase tracking-wider sm:text-3xl">
              Shopping Bag{' '}
              {totalItems > 0 && (
                <span className="text-base font-semibold text-gray-300">
                  ({totalItems} {totalItems === 1 ? 'item' : 'items'})
                </span>
              )}
            </h1>
          </div>

          {cart.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="inline-flex items-center gap-2 self-start rounded-lg border border-white/20 px-4 py-2 text-xs font-bold uppercase tracking-wider text-gray-200 transition hover:border-red-400 hover:bg-red-500/10 hover:text-red-300 sm:self-auto"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Clear Bag</span>
            </button>
          )}
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {cart.length === 0 ? (
          /* Empty Cart State */
          <div className="mx-auto max-w-lg rounded-2xl border border-gray-200 bg-[#F5F5F5] px-6 py-16 text-center shadow-xs">
            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-sm">
              <ShoppingBag className="h-10 w-10 text-[#E2A93B]" />
            </div>
            <h2 className="text-xl font-extrabold uppercase tracking-wide text-[#1C1C1E]">
              Your Shopping Bag is Empty
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Looks like you haven&apos;t added anything yet. Explore our latest
              shirts, pants, t-shirts, jackets, and festive kurtas.
            </p>
            <Link
              href="/category/all"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#E2A93B] px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-white shadow-sm transition hover:bg-[#c9922e]"
            >
              <span>Shop All Collections</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left Column: Free Shipping Banner + Bag Items */}
            <div className="space-y-6 lg:col-span-8">
              {/* Free Shipping Progress */}
              <div className="rounded-xl border border-gray-200 bg-[#F5F5F5] p-4">
                <div className="flex items-center gap-2.5 text-sm">
                  <Truck className="h-4 w-4 shrink-0 text-[#E2A93B]" />
                  {hasFreeShipping ? (
                    <p className="font-semibold text-green-700">
                      You&apos;ve unlocked FREE shipping across Tamil Nadu!
                    </p>
                  ) : (
                    <p className="text-gray-700">
                      Add{' '}
                      <span className="font-bold text-[#1C1C1E]">
                        {formatINR(remainingForFreeShipping)}
                      </span>{' '}
                      more to unlock{' '}
                      <span className="font-bold text-[#E2A93B]">
                        FREE shipping
                      </span>{' '}
                      (orders above ₹999).
                    </p>
                  )}
                </div>
                <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-gray-200">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      hasFreeShipping ? 'bg-green-600' : 'bg-[#E2A93B]'
                    }`}
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {/* Desktop Table View */}
              <div className="hidden overflow-hidden rounded-xl border border-gray-200 bg-white md:block">
                <table className="w-full text-left">
                  <thead className="border-b border-gray-200 bg-[#F5F5F5] text-xs font-bold uppercase tracking-wider text-gray-600">
                    <tr>
                      <th className="px-5 py-3.5">Product</th>
                      <th className="px-4 py-3.5">Price</th>
                      <th className="px-4 py-3.5">Quantity</th>
                      <th className="px-4 py-3.5 text-right">Line Total</th>
                      <th className="px-4 py-3.5 text-right">
                        <span className="sr-only">Remove</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {cart.map((item) => {
                      const lineTotal = item.product.price * item.quantity;
                      return (
                        <tr
                          key={`${item.product.id}-${item.size}-${item.color}`}
                          className="transition hover:bg-gray-50/70"
                        >
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-4">
                              <Link
                                href={`/product/${item.product.id}`}
                                className="relative h-24 w-20 shrink-0 overflow-hidden rounded-lg bg-[#F5F5F5]"
                              >
                                <Image
                                  src={item.product.image}
                                  alt={item.product.name}
                                  fill
                                  sizes="80px"
                                  className="object-cover"
                                />
                              </Link>
                              <div>
                                <Link
                                  href={`/product/${item.product.id}`}
                                  className="text-sm font-bold text-[#1C1C1E] transition hover:text-[#E2A93B]"
                                >
                                  {item.product.name}
                                </Link>
                                <div className="mt-1.5 flex flex-wrap gap-2 text-xs text-gray-500">
                                  <span className="rounded bg-[#F5F5F5] px-2 py-0.5 font-medium text-[#1C1C1E]">
                                    Size: {item.size}
                                  </span>
                                  <span className="rounded bg-[#F5F5F5] px-2 py-0.5 font-medium text-[#1C1C1E]">
                                    Color: {item.color}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-4 text-sm font-semibold text-gray-700">
                            {formatINR(item.product.price)}
                          </td>
                          <td className="px-4 py-4">
                            <div className="inline-flex items-center rounded-lg border border-gray-200 bg-white">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(
                                    item.product.id,
                                    item.size,
                                    item.color,
                                    item.quantity - 1
                                  )
                                }
                                aria-label={`Decrease quantity of ${item.product.name}`}
                                className="px-2.5 py-2 text-gray-600 transition hover:bg-gray-100 hover:text-[#1C1C1E]"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="min-w-[2.25rem] text-center text-sm font-bold">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(
                                    item.product.id,
                                    item.size,
                                    item.color,
                                    item.quantity + 1
                                  )
                                }
                                aria-label={`Increase quantity of ${item.product.name}`}
                                className="px-2.5 py-2 text-gray-600 transition hover:bg-gray-100 hover:text-[#1C1C1E]"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </td>
                          <td className="px-4 py-4 text-right text-sm font-extrabold text-[#1C1C1E]">
                            {formatINR(lineTotal)}
                          </td>
                          <td className="px-4 py-4 text-right">
                            <button
                              type="button"
                              onClick={() =>
                                removeFromCart(
                                  item.product.id,
                                  item.size,
                                  item.color
                                )
                              }
                              aria-label={`Remove ${item.product.name}`}
                              className="rounded-lg p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-600"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Mobile Cards View */}
              <div className="space-y-4 md:hidden">
                {cart.map((item) => {
                  const lineTotal = item.product.price * item.quantity;
                  return (
                    <div
                      key={`${item.product.id}-${item.size}-${item.color}`}
                      className="flex gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow-xs"
                    >
                      <Link
                        href={`/product/${item.product.id}`}
                        className="relative h-28 w-24 shrink-0 overflow-hidden rounded-lg bg-[#F5F5F5]"
                      >
                        <Image
                          src={item.product.image}
                          alt={item.product.name}
                          fill
                          sizes="96px"
                          className="object-cover"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <Link
                              href={`/product/${item.product.id}`}
                              className="text-sm font-bold text-[#1C1C1E] hover:text-[#E2A93B]"
                            >
                              {item.product.name}
                            </Link>
                            <p className="mt-1 text-xs text-gray-500">
                              Size:{' '}
                              <span className="font-semibold text-[#1C1C1E]">
                                {item.size}
                              </span>{' '}
                              · Color:{' '}
                              <span className="font-semibold text-[#1C1C1E]">
                                {item.color}
                              </span>
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              removeFromCart(
                                item.product.id,
                                item.size,
                                item.color
                              )
                            }
                            aria-label={`Remove ${item.product.name}`}
                            className="rounded-md p-1 text-gray-400 transition hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-lg border border-gray-200">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.size,
                                  item.color,
                                  item.quantity - 1
                                )
                              }
                              aria-label={`Decrease quantity of ${item.product.name}`}
                              className="px-2.5 py-1.5 text-gray-600 hover:bg-gray-100"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="min-w-[2rem] text-center text-xs font-bold">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.size,
                                  item.color,
                                  item.quantity + 1
                                )
                              }
                              aria-label={`Increase quantity of ${item.product.name}`}
                              className="px-2.5 py-1.5 text-gray-600 hover:bg-gray-100"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <div className="text-right">
                            <p className="text-sm font-extrabold text-[#1C1C1E]">
                              {formatINR(lineTotal)}
                            </p>
                            {item.quantity > 1 && (
                              <p className="text-[11px] text-gray-400">
                                {formatINR(item.product.price)} each
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2">
                <Link
                  href="/category/all"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1C1C1E] transition hover:text-[#E2A93B]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Continue Shopping</span>
                </Link>
              </div>
            </div>

            {/* Right Column: Order Summary Card */}
            <aside className="rounded-2xl border border-gray-200 bg-[#F5F5F5] p-6 lg:sticky lg:top-24 lg:col-span-4">
              <h2 className="border-b border-gray-200 pb-4 text-lg font-extrabold uppercase tracking-wider text-[#1C1C1E]">
                Order Summary
              </h2>

              <div className="mt-5 space-y-3.5 text-sm">
                <div className="flex items-center justify-between text-gray-600">
                  <span>Subtotal ({totalItems} items)</span>
                  <span className="font-bold text-[#1C1C1E]">
                    {formatINR(cartSubtotal)}
                  </span>
                </div>

                <div className="flex items-center justify-between text-gray-600">
                  <span>Shipping</span>
                  {shippingCost === 0 ? (
                    <span className="font-bold uppercase text-green-700">
                      FREE
                    </span>
                  ) : (
                    <span className="font-bold text-[#1C1C1E]">
                      {formatINR(shippingCost)}
                    </span>
                  )}
                </div>

                <p className="text-xs text-gray-500">
                  Free shipping on orders above ₹999, else ₹79 flat delivery fee.
                </p>

                <div className="border-t border-gray-200 pt-4">
                  <div className="flex items-center justify-between">
                    <span className="text-base font-extrabold uppercase tracking-wide text-[#1C1C1E]">
                      Total
                    </span>
                    <span className="text-2xl font-extrabold text-[#1C1C1E]">
                      {formatINR(orderTotal)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-gray-500">
                    Inclusive of all taxes
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <Link
                  href="/checkout"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#E2A93B] px-6 py-4 text-xs font-extrabold uppercase tracking-widest text-white shadow-sm transition hover:bg-[#c9922e]"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href="/category/all"
                  className="flex w-full items-center justify-center rounded-lg border border-[#1C1C1E] bg-white px-6 py-3 text-xs font-bold uppercase tracking-widest text-[#1C1C1E] transition hover:bg-gray-100"
                >
                  Continue Shopping
                </Link>
              </div>

              <div className="mt-6 flex items-center gap-2.5 border-t border-gray-200 pt-4 text-xs text-gray-600">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#E2A93B]" />
                <span>
                  100% genuine BIGG BOSS menswear with easy exchange across all
                  6 Tamil Nadu branches.
                </span>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
