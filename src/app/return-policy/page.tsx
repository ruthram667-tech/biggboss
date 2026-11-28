import type { Metadata } from 'next';
import Link from 'next/link';
import { RefreshCw, Store, Truck, CheckCircle2 } from 'lucide-react';
import { BRANCHES, CONTACT } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Return & Exchange Policy | BIGG BOSS MENSWEAR',
  description:
    'Enjoy 7-day easy exchange and returns at any of our 6 Tamil Nadu branches or via doorstep pickup.',
};

const ELIGIBILITY_ITEMS = [
  'Items must be returned or exchanged within 7 days of delivery or in-store purchase.',
  'Garments must be unused, unwashed, and free of stains, perfume, or alterations.',
  'Original price tags, brand labels, and invoice/order ID must be intact.',
  'Undergarments, innerwear, and final-clearance items are not eligible for return.',
];

export default function ReturnPolicyPage() {
  return (
    <div className="bg-white text-[#1C1C1E]">
      {/* Header */}
      <section className="bg-[#1C1C1E] text-white">
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#E2A93B] mb-3">
            Hassle-Free Shopping
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-wide mb-3">
            7-Day Return &amp; Exchange Policy
          </h1>
          <p className="text-sm sm:text-base text-white/75 max-w-xl mx-auto">
            Got the wrong size or want a different colour? Exchange or return easily within 7 days
            at any of our 6 Tamil Nadu showrooms or via doorstep pickup.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 py-16 space-y-10">
        {/* Two Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm space-y-3">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#1C1C1E] text-[#E2A93B]">
              <Store className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-extrabold text-[#1C1C1E]">
              In-Store Exchange (Instant)
            </h2>
            <p className="text-sm text-[#1C1C1E]/75 leading-relaxed">
              Walk into any of our 6 branches —{' '}
              <span className="font-semibold text-[#1C1C1E]">
                {BRANCHES.map((b) => b.name).join(', ')}
              </span>{' '}
              — with your garment and Order ID. Try on another size or pick a new style on the
              spot with zero shipping fee.
            </p>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm space-y-3">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#1C1C1E] text-[#E2A93B]">
              <Truck className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-extrabold text-[#1C1C1E]">
              Doorstep Pickup &amp; Refund
            </h2>
            <p className="text-sm text-[#1C1C1E]/75 leading-relaxed">
              Prefer a pickup from home? Message us on WhatsApp or call{' '}
              <span className="font-semibold text-[#1C1C1E]">{CONTACT.phone}</span> with your
              Order ID. Our courier partner will collect the item within 2–3 business days.
            </p>
          </div>
        </div>

        {/* Eligibility */}
        <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2.5">
            <RefreshCw className="h-5 w-5 text-[#E2A93B]" />
            <h2 className="text-lg font-extrabold text-[#1C1C1E]">Eligibility Checklist</h2>
          </div>
          <ul className="space-y-2.5">
            {ELIGIBILITY_ITEMS.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-[#1C1C1E]/80">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E2A93B] mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Refund Timelines */}
        <div className="space-y-3">
          <h2 className="text-lg font-extrabold text-[#1C1C1E]">Refund Timelines</h2>
          <p className="text-sm text-[#1C1C1E]/80 leading-relaxed">
            Once your returned item passes our quick quality check at the branch or warehouse,
            refunds are processed within <span className="font-semibold">3–5 business days</span>:
          </p>
          <ul className="list-disc pl-5 text-sm text-[#1C1C1E]/80 space-y-1.5">
            <li>
              <span className="font-semibold text-[#1C1C1E]">UPI / Cards (Razorpay):</span>{' '}
              Refunded directly to the original payment method.
            </li>
            <li>
              <span className="font-semibold text-[#1C1C1E]">Cash on Delivery (COD):</span>{' '}
              Transferred via UPI / bank transfer or issued as instant in-store credit.
            </li>
          </ul>
        </div>

        {/* CTA Links */}
        <div className="flex flex-wrap gap-4 pt-2">
          <Link
            href="/branches"
            className="rounded-md bg-[#1C1C1E] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#E2A93B] hover:text-[#1C1C1E]"
          >
            Find Nearest Branch
          </Link>
          <Link
            href="/contact"
            className="rounded-md border border-[#1C1C1E] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#1C1C1E] transition-colors hover:bg-[#1C1C1E] hover:text-white"
          >
            Request Pickup
          </Link>
        </div>
      </section>
    </div>
  );
}
