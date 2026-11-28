'use client';

import Image from 'next/image';
import Link from 'next/link';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export default function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
  } = useStore();

  if (!isCartOpen) return null;

  const freeShippingThreshold = 999;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - cartSubtotal);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      {/* Backdrop click closes */}
      <div
        className="flex-1"
        onClick={() => setIsCartOpen(false)}
        aria-hidden="true"
      />

      <aside className="flex h-full w-full max-w-md flex-col bg-white text-[#1C1C1E] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-[#E2A93B]" />
            <h2 className="text-lg font-extrabold uppercase tracking-wider">
              Your Bag ({cartCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close bag"
            className="rounded-full p-1.5 text-gray-500 transition hover:bg-gray-100 hover:text-[#1C1C1E]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Free shipping progress */}
        <div className="bg-[#F5F5F5] px-6 py-2.5 text-xs font-medium">
          {remainingForFreeShipping === 0 ? (
            <p className="text-green-700 font-semibold">
              🎉 You unlocked FREE shipping across Tamil Nadu!
            </p>
          ) : (
            <p className="text-gray-600">
              Add{' '}
              <span className="font-bold text-[#1C1C1E]">
                ₹{remainingForFreeShipping.toLocaleString('en-IN')}
              </span>{' '}
              more for <span className="text-[#E2A93B] font-bold">FREE shipping</span>
            </p>
          )}
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cart.length === 0 ? (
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
                onClick={() => setIsCartOpen(false)}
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
                          onClick={() => setIsCartOpen(false)}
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
        {cart.length > 0 && (
          <div className="border-t border-gray-200 p-6 space-y-3 bg-white">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">Subtotal</span>
              <span className="text-lg font-extrabold text-[#1C1C1E]">
                ₹{cartSubtotal.toLocaleString('en-IN')}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-1">
              <Link
                href="/cart"
                onClick={() => setIsCartOpen(false)}
                className="flex items-center justify-center border border-[#1C1C1E] py-3 text-xs font-bold uppercase tracking-widest text-[#1C1C1E] transition hover:bg-gray-100"
              >
                View Cart
              </Link>
              <Link
                href="/checkout"
                onClick={() => setIsCartOpen(false)}
                className="flex items-center justify-center gap-1.5 bg-[#E2A93B] py-3 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-[#c9922e]"
              >
                <span>Checkout</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
