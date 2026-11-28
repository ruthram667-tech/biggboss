'use client';

import { useState, useEffect, type FormEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  CheckCircle2,
  MapPin,
  CreditCard,
  Banknote,
  ShoppingBag,
  ArrowRight,
  Truck,
  PackageCheck,
} from 'lucide-react';
import { useStore, type OrderRecord } from '@/context/StoreContext';

const FREE_SHIPPING_THRESHOLD = 999;
const SHIPPING_FEE = 79;

const DELIVERY_TOWNS = [
  'Periyakulam',
  'Bodi',
  'Batlagundu',
  'Aandipatti',
  'Chinnamanur',
  'Theni',
  'Other Tamil Nadu Town',
] as const;

type PaymentMethod = OrderRecord['paymentMethod'];

const formatINR = (amount: number): string =>
  `₹${amount.toLocaleString('en-IN')}`;

export default function CheckoutPage() {
  const { cart, cartSubtotal, clearCart, addOrder, user } = useStore();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [streetAddress, setStreetAddress] = useState('');
  const [town, setTown] = useState<string>(DELIVERY_TOWNS[0]);
  const [pincode, setPincode] = useState('');
  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>('UPI / Razorpay');
  const [error, setError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(
    null
  );

  // Pre-fill contact details if user is signed in
  useEffect(() => {
    if (!user) return;
    setFullName((prev) => prev || user.name || '');
    setEmail((prev) => prev || user.email || '');
    setPhone((prev) => {
      if (prev) return prev;
      const raw = (user.phone || '').replace(/^\+91\s*/, '');
      return raw;
    });
  }, [user]);

  const hasFreeShipping = cartSubtotal >= FREE_SHIPPING_THRESHOLD;
  const shippingCost = cart.length === 0 || hasFreeShipping ? 0 : SHIPPING_FEE;
  const orderTotal = cartSubtotal + shippingCost;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (cart.length === 0) {
      setError('Your shopping bag is empty.');
      return;
    }

    const trimmedName = fullName.trim();
    const cleanedPhone = phone.replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '');
    const trimmedEmail = email.trim();
    const trimmedAddress = streetAddress.trim();
    const trimmedPincode = pincode.trim();

    if (!trimmedName) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[6-9]\d{9}$/.test(cleanedPhone)) {
      setError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!trimmedAddress) {
      setError('Please enter your street address.');
      return;
    }
    if (!/^\d{6}$/.test(trimmedPincode)) {
      setError('Please enter a valid 6-digit pincode.');
      return;
    }

    const orderId = `BB-${Math.floor(1000 + Math.random() * 9000)}`;
    const now = new Date();
    const createdAt = now.toLocaleString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });

    const newOrder: OrderRecord = {
      id: orderId,
      customerName: trimmedName,
      phone: `+91 ${cleanedPhone}`,
      address: `${trimmedAddress}, Pincode: ${trimmedPincode}`,
      town,
      paymentMethod,
      total: orderTotal,
      status: 'Pending',
      createdAt,
      items: cart.map((item) => ({
        name: item.product.name,
        size: item.size,
        color: item.color,
        quantity: item.quantity,
        price: item.product.price,
      })),
    };

    addOrder(newOrder);
    clearCart();
    setConfirmedOrder(newOrder);
  };

  /* Order Confirmation State */
  if (confirmedOrder) {
    return (
      <div className="min-h-[75vh] bg-[#F5F5F5] px-4 py-12 text-[#1C1C1E] sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg">
          <div className="bg-[#1C1C1E] px-6 py-10 text-center text-white">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#E2A93B]/20 ring-4 ring-[#E2A93B]/30">
              <CheckCircle2 className="h-9 w-9 text-[#E2A93B]" />
            </div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E2A93B]">
              Thank You For Shopping With Us
            </p>
            <h1 className="mt-2 text-2xl font-extrabold uppercase tracking-wider sm:text-3xl">
              Order Confirmed!
            </h1>
            <p className="mt-2 text-sm text-gray-300">
              Your BIGG BOSS MENSWEAR order has been placed successfully.
            </p>
          </div>

          <div className="space-y-6 p-6 sm:p-8">
            <div className="grid grid-cols-1 gap-4 rounded-xl border border-gray-200 bg-[#F5F5F5] p-5 sm:grid-cols-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                  Order ID
                </p>
                <p className="mt-1 text-lg font-extrabold text-[#1C1C1E]">
                  {confirmedOrder.id}
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                  Estimated Delivery
                </p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-bold text-green-700">
                  <Truck className="h-4 w-4" />
                  <span>2–4 Business Days</span>
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                  Payment Method
                </p>
                <p className="mt-1 text-sm font-semibold text-[#1C1C1E]">
                  {confirmedOrder.paymentMethod}
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                  Total Amount
                </p>
                <p className="mt-1 text-lg font-extrabold text-[#1C1C1E]">
                  {formatINR(confirmedOrder.total)}
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-gray-500">
                Delivery Details
              </h2>
              <p className="mt-1.5 text-sm font-bold text-[#1C1C1E]">
                {confirmedOrder.customerName} · {confirmedOrder.phone}
              </p>
              <p className="mt-0.5 text-sm text-gray-600">
                {confirmedOrder.address}, {confirmedOrder.town}, Tamil Nadu
              </p>
            </div>

            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-gray-500">
                Items Ordered ({confirmedOrder.items.length})
              </h2>
              <ul className="mt-2 divide-y divide-gray-100 rounded-xl border border-gray-200 px-4">
                {confirmedOrder.items.map((item, idx) => (
                  <li
                    key={`${item.name}-${item.size}-${item.color}-${idx}`}
                    className="flex items-center justify-between py-3 text-sm"
                  >
                    <div>
                      <p className="font-bold text-[#1C1C1E]">{item.name}</p>
                      <p className="text-xs text-gray-500">
                        Size: {item.size} · Color: {item.color} · Qty:{' '}
                        {item.quantity}
                      </p>
                    </div>
                    <span className="font-bold text-[#1C1C1E]">
                      {formatINR(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <Link
                href="/track-order"
                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#E2A93B] px-6 py-3.5 text-xs font-extrabold uppercase tracking-widest text-white transition hover:bg-[#c9922e]"
              >
                <PackageCheck className="h-4 w-4" />
                <span>Track Order</span>
              </Link>
              <Link
                href="/"
                className="flex flex-1 items-center justify-center rounded-lg border border-[#1C1C1E] px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-[#1C1C1E] transition hover:bg-gray-100"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[75vh] bg-white text-[#1C1C1E]">
      {/* Page Header */}
      <section className="border-b border-gray-200 bg-[#1C1C1E] py-10 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E2A93B]">
            BIGG BOSS MENSWEAR
          </p>
          <h1 className="mt-1 text-2xl font-extrabold uppercase tracking-wider sm:text-3xl">
            Checkout
          </h1>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {cart.length === 0 ? (
          <div className="mx-auto max-w-lg rounded-2xl border border-gray-200 bg-[#F5F5F5] px-6 py-16 text-center">
            <ShoppingBag className="mx-auto mb-4 h-12 w-12 text-[#E2A93B]" />
            <h2 className="text-xl font-extrabold uppercase tracking-wide text-[#1C1C1E]">
              No Items to Checkout
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Add your favourite shirts, pants, or kurtas to your bag before
              proceeding to checkout.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/category/all"
                className="inline-flex items-center gap-2 rounded-lg bg-[#E2A93B] px-6 py-3 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-[#c9922e]"
              >
                <span>Browse Collection</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/cart"
                className="inline-flex items-center rounded-lg border border-[#1C1C1E] px-6 py-3 text-xs font-bold uppercase tracking-widest text-[#1C1C1E] transition hover:bg-gray-100"
              >
                View Cart
              </Link>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start"
          >
            {/* Left Column: Delivery Address & Payment Method */}
            <div className="space-y-8 lg:col-span-7">
              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
                >
                  {error}
                </div>
              )}

              {/* Delivery Address Card */}
              <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs">
                <div className="mb-6 flex items-center gap-2.5 border-b border-gray-100 pb-4">
                  <MapPin className="h-5 w-5 text-[#E2A93B]" />
                  <h2 className="text-lg font-extrabold uppercase tracking-wider text-[#1C1C1E]">
                    Delivery Address
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="checkout-fullname"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-gray-600"
                    >
                      Full Name *
                    </label>
                    <input
                      id="checkout-fullname"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Karthik Raja"
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-[#1C1C1E] outline-none transition focus:border-[#E2A93B] focus:ring-2 focus:ring-[#E2A93B]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-phone"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-gray-600"
                    >
                      Phone Number *
                    </label>
                    <div className="flex overflow-hidden rounded-lg border border-gray-300 focus-within:border-[#E2A93B] focus-within:ring-2 focus-within:ring-[#E2A93B]/20">
                      <span className="flex items-center border-r border-gray-300 bg-[#F5F5F5] px-3 text-sm font-bold text-[#1C1C1E]">
                        +91
                      </span>
                      <input
                        id="checkout-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="98765 43210"
                        maxLength={14}
                        className="w-full px-3.5 py-3 text-sm text-[#1C1C1E] outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-email"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-gray-600"
                    >
                      Email Address *
                    </label>
                    <input
                      id="checkout-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-[#1C1C1E] outline-none transition focus:border-[#E2A93B] focus:ring-2 focus:ring-[#E2A93B]/20"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="checkout-street"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-gray-600"
                    >
                      Street Address *
                    </label>
                    <textarea
                      id="checkout-street"
                      rows={2}
                      required
                      value={streetAddress}
                      onChange={(e) => setStreetAddress(e.target.value)}
                      placeholder="House / Flat No., Street Name, Landmark"
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-[#1C1C1E] outline-none transition focus:border-[#E2A93B] focus:ring-2 focus:ring-[#E2A93B]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-town"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-gray-600"
                    >
                      Town / City *
                    </label>
                    <select
                      id="checkout-town"
                      value={town}
                      onChange={(e) => setTown(e.target.value)}
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-[#1C1C1E] outline-none transition focus:border-[#E2A93B] focus:ring-2 focus:ring-[#E2A93B]/20"
                    >
                      {DELIVERY_TOWNS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-pincode"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-gray-600"
                    >
                      Pincode *
                    </label>
                    <input
                      id="checkout-pincode"
                      type="text"
                      inputMode="numeric"
                      required
                      maxLength={6}
                      value={pincode}
                      onChange={(e) =>
                        setPincode(e.target.value.replace(/\D/g, ''))
                      }
                      placeholder="625531"
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-[#1C1C1E] outline-none transition focus:border-[#E2A93B] focus:ring-2 focus:ring-[#E2A93B]/20"
                    />
                  </div>
                </div>
              </section>

              {/* Payment Method Selector */}
              <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs">
                <div className="mb-6 flex items-center gap-2.5 border-b border-gray-100 pb-4">
                  <CreditCard className="h-5 w-5 text-[#E2A93B]" />
                  <h2 className="text-lg font-extrabold uppercase tracking-wider text-[#1C1C1E]">
                    Payment Method
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label
                    className={`flex cursor-pointer items-start gap-3.5 rounded-xl border-2 p-4 transition ${
                      paymentMethod === 'UPI / Razorpay'
                        ? 'border-[#E2A93B] bg-[#E2A93B]/5'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="UPI / Razorpay"
                      checked={paymentMethod === 'UPI / Razorpay'}
                      onChange={() => setPaymentMethod('UPI / Razorpay')}
                      className="mt-1 h-4 w-4 accent-[#E2A93B]"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <CreditCard className="h-4 w-4 text-[#E2A93B]" />
                        <span className="text-sm font-extrabold text-[#1C1C1E]">
                          UPI / Razorpay
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-gray-500">
                        GPay, PhonePe, Paytm, Cards
                      </p>
                    </div>
                  </label>

                  <label
                    className={`flex cursor-pointer items-start gap-3.5 rounded-xl border-2 p-4 transition ${
                      paymentMethod === 'Cash on Delivery'
                        ? 'border-[#E2A93B] bg-[#E2A93B]/5'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="Cash on Delivery"
                      checked={paymentMethod === 'Cash on Delivery'}
                      onChange={() => setPaymentMethod('Cash on Delivery')}
                      className="mt-1 h-4 w-4 accent-[#E2A93B]"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <Banknote className="h-4 w-4 text-[#E2A93B]" />
                        <span className="text-sm font-extrabold text-[#1C1C1E]">
                          Cash on Delivery
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-gray-500">
                        Pay at doorstep
                      </p>
                    </div>
                  </label>
                </div>
              </section>
            </div>

            {/* Right Column: Order Summary Sidebar */}
            <aside className="rounded-2xl border border-gray-200 bg-[#F5F5F5] p-6 lg:sticky lg:top-24 lg:col-span-5">
              <h2 className="border-b border-gray-200 pb-4 text-lg font-extrabold uppercase tracking-wider text-[#1C1C1E]">
                Order Summary
              </h2>

              <ul className="mt-4 max-h-80 divide-y divide-gray-200 overflow-y-auto pr-1">
                {cart.map((item) => (
                  <li
                    key={`${item.product.id}-${item.size}-${item.color}`}
                    className="flex items-center gap-3.5 py-3.5"
                  >
                    <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-lg bg-white">
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="truncate text-sm font-bold text-[#1C1C1E]">
                        {item.product.name}
                      </p>
                      <p className="mt-0.5 text-xs text-gray-500">
                        Size: {item.size} · Color: {item.color} · Qty:{' '}
                        {item.quantity}
                      </p>
                    </div>
                    <span className="text-sm font-bold text-[#1C1C1E]">
                      {formatINR(item.product.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 space-y-3 border-t border-gray-200 pt-4 text-sm">
                <div className="flex items-center justify-between text-gray-600">
                  <span>Subtotal</span>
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
                  Free above ₹999, else ₹79 shipping fee.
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
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-[#E2A93B] px-6 py-4 text-xs font-extrabold uppercase tracking-widest text-white shadow-sm transition hover:bg-[#c9922e]"
              >
                <span>Place Order · {formatINR(orderTotal)}</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <p className="mt-3 text-center text-xs text-gray-500">
                Estimated delivery in 2–4 days across Theni District &amp; Tamil
                Nadu.
              </p>
            </aside>
          </form>
        )}
      </div>
    </div>
  );
}
