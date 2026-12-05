'use client';

import { useState, type FormEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { BRANCHES } from '@/lib/constants';

export default function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
    addOrder,
  } = useStore();

  const [mode, setMode] = useState<'cart' | 'checkout' | 'success'>('cart');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [branch, setBranch] = useState(BRANCHES[0].name);
  const [paymentMethod, setPaymentMethod] = useState<'UPI / Razorpay' | 'Cash on Delivery'>(
    'UPI / Razorpay'
  );
  const [placedOrderId, setPlacedOrderId] = useState('');

  if (!isCartOpen) return null;

  const freeShippingThreshold = 999;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - cartSubtotal);
  const shippingFee = cartSubtotal >= freeShippingThreshold || cartSubtotal === 0 ? 0 : 79;
  const total = cartSubtotal + shippingFee;

  const handleClose = () => {
    setIsCartOpen(false);
    setTimeout(() => setMode('cart'), 200);
  };

  const handleQuickOrder = (e: FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    if (!customerName.trim() || !phone.trim() || !address.trim()) return;

    const orderId = `BB-${Math.floor(1050 + Math.random() * 8900)}`;
    addOrder({
      id: orderId,
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      town: branch,
      paymentMethod,
      total,
      status: 'Pending',
      createdAt: new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      items: cart.map((item) => ({
        name: item.product.name,
        size: item.size,
        color: item.color,
        quantity: item.quantity,
        price: item.product.price,
      })),
    });

    setPlacedOrderId(orderId);
    clearCart();
    setMode('success');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div className="flex-1" onClick={handleClose} aria-hidden="true" />

      <aside className="flex h-full w-full max-w-md flex-col bg-white text-[#1C1C1E] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
          <div className="flex items-center gap-2">
            {mode === 'checkout' && (
              <button
                type="button"
                onClick={() => setMode('cart')}
                aria-label="Back to cart"
                className="rounded-full p-1 hover:bg-gray-100"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}
            <ShoppingBag className="h-5 w-5 text-[#E2A93B]" />
            <h2 className="text-lg font-extrabold uppercase tracking-wider">
              {mode === 'checkout'
                ? 'Quick Checkout'
                : mode === 'success'
                ? 'Order Confirmed'
                : `Your Bag (${cartCount})`}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close bag"
            className="rounded-full p-1.5 text-gray-500 transition hover:bg-gray-100 hover:text-[#1C1C1E]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Free shipping progress */}
        {mode === 'cart' && (
          <div className="bg-[#F5F5F5] px-6 py-2.5 text-xs font-medium">
            {remainingForFreeShipping === 0 && cart.length > 0 ? (
              <p className="font-semibold text-green-700">
                🎉 You unlocked FREE shipping across Tamil Nadu!
              </p>
            ) : (
              <p className="text-gray-600">
                Add{' '}
                <span className="font-bold text-[#1C1C1E]">
                  ₹{remainingForFreeShipping.toLocaleString('en-IN')}
                </span>{' '}
                more for <span className="font-bold text-[#E2A93B]">FREE shipping</span>
              </p>
            )}
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-gray-200">
              <div
                className="h-full bg-[#E2A93B] transition-all duration-300"
                style={{
                  width: `${Math.min(100, (cartSubtotal / freeShippingThreshold) * 100)}%`,
                }}
              />
            </div>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {mode === 'success' ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <CheckCircle2 className="mb-4 h-14 w-14 text-green-600" />
              <h3 className="text-xl font-extrabold uppercase">Order Placed!</h3>
              <p className="mt-2 text-sm text-gray-600">
                Order ID:{' '}
                <span className="font-extrabold text-[#1C1C1E]">{placedOrderId}</span>
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Dispatched via {branch} branch · {paymentMethod}
              </p>
              <div className="mt-6 flex gap-3">
                <Link
                  href="/track-order"
                  onClick={handleClose}
                  className="bg-[#1C1C1E] px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-white hover:bg-[#E2A93B]"
                >
                  Track Order
                </Link>
                <button
                  type="button"
                  onClick={handleClose}
                  className="border border-gray-300 px-5 py-2.5 text-xs font-bold uppercase tracking-widest"
                >
                  Continue
                </button>
              </div>
            </div>
          ) : mode === 'checkout' ? (
            <form id="drawer-checkout-form" onSubmit={handleQuickOrder} className="space-y-4">
              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-gray-600">
                  Customer Name
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter full name"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#E2A93B] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-gray-600">
                  Phone Number
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 95972 67124"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#E2A93B] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-gray-600">
                  Delivery Address
                </label>
                <textarea
                  rows={2}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Door no, street, landmark"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#E2A93B] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-gray-600">
                  Nearest Branch
                </label>
                <select
                  value={branch}
                  onChange={(e) => setBranch(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#E2A93B] focus:outline-none"
                >
                  {BRANCHES.map((b) => (
                    <option key={b.name} value={b.name}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase text-gray-600">
                  Payment Option
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(['UPI / Razorpay', 'Cash on Delivery'] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`rounded-lg border px-3 py-2 text-xs font-bold transition ${
                        paymentMethod === method
                          ? 'border-[#E2A93B] bg-[#E2A93B]/10 text-[#1C1C1E]'
                          : 'border-gray-200 text-gray-600'
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-lg bg-[#F5F5F5] p-3 text-xs space-y-1">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹{cartSubtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>{shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}</span>
                </div>
                <div className="flex justify-between border-t border-gray-200 pt-1 text-sm font-extrabold">
                  <span>Total</span>
                  <span>₹{total.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </form>
          ) : cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag className="mb-4 h-12 w-12 text-gray-300" />
              <p className="text-base font-bold uppercase tracking-wide text-[#1C1C1E]">
                Your bag is empty
              </p>
              <p className="mt-1 text-sm text-gray-500">
                Explore our latest shirts, pants, and kurtas.
              </p>
              <Link
                href="/category/all"
                onClick={handleClose}
                className="mt-6 bg-[#1C1C1E] px-6 py-3 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-[#E2A93B]"
              >
                Start Shopping
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-gray-100">
              {cart.map((item) => (
                <li
                  key={`${item.product.id}-${item.size}-${item.color}`}
                  className="flex gap-4 py-4"
                >
                  <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-lg bg-[#F5F5F5]">
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex justify-between gap-2">
                      <div>
                        <Link
                          href={`/product/${item.product.id}`}
                          onClick={handleClose}
                          className="text-sm font-bold text-[#1C1C1E] hover:text-[#E2A93B]"
                        >
                          {item.product.name}
                        </Link>
                        <p className="mt-0.5 text-xs text-gray-500">
                          Size: <span className="font-semibold">{item.size}</span> · Color:{' '}
                          <span className="font-semibold">{item.color}</span>
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          removeFromCart(item.product.id, item.size, item.color)
                        }
                        aria-label={`Remove ${item.product.name}`}
                        className="text-gray-400 transition hover:text-red-500"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-md border border-gray-200">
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
                          aria-label="Decrease quantity"
                          className="px-2 py-1 text-gray-600 hover:bg-gray-100"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="px-3 text-xs font-bold">{item.quantity}</span>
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
                          aria-label="Increase quantity"
                          className="px-2 py-1 text-gray-600 hover:bg-gray-100"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="text-sm font-bold text-[#1C1C1E]">
                        ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && mode === 'cart' && (
          <div className="space-y-3 border-t border-gray-200 bg-white p-6">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">Subtotal</span>
              <span className="text-lg font-extrabold text-[#1C1C1E]">
                ₹{cartSubtotal.toLocaleString('en-IN')}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => setMode('checkout')}
                className="flex items-center justify-center bg-[#E2A93B] py-3 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-[#c9922e]"
              >
                Quick Order
              </button>
              <Link
                href="/checkout"
                onClick={handleClose}
                className="flex items-center justify-center gap-1.5 bg-[#1C1C1E] py-3 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-[#333]"
              >
                <span>Full Checkout</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}

        {mode === 'checkout' && (
          <div className="border-t border-gray-200 bg-white p-6">
            <button
              type="submit"
              form="drawer-checkout-form"
              className="w-full bg-[#E2A93B] py-3.5 text-xs font-extrabold uppercase tracking-widest text-[#1C1C1E] transition hover:bg-[#d1992c]"
            >
              Place Order — ₹{total.toLocaleString('en-IN')}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
