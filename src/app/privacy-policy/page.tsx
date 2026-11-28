import type { Metadata } from 'next';
import { ShieldCheck } from 'lucide-react';
import { CONTACT } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Privacy Policy | BIGG BOSS MENSWEAR',
  description:
    'Learn how BIGG BOSS MENSWEAR collects, uses, and protects your personal information.',
};

const SECTIONS = [
  {
    title: '1. Information We Collect',
    body: 'When you browse our store, place an order, or subscribe to updates, we may collect your name, phone number, email address, delivery address, town, and order preferences so we can fulfil your purchase smoothly.',
  },
  {
    title: '2. How We Use Your Information',
    body: 'We use your details solely to process and deliver orders, provide customer support across our 6 Tamil Nadu branches, handle exchanges or returns, and send promotional alerts only if you opt in.',
  },
  {
    title: '3. Payments & Data Security',
    body: 'Online payments via UPI and cards are handled through encrypted payment gateways (such as Razorpay). BIGG BOSS MENSWEAR never stores your full card number, CVV, or UPI PIN on our servers.',
  },
  {
    title: '4. Cookies & Local Storage',
    body: 'Our website uses browser storage to remember your shopping bag, wishlist, language preference (English / Tamil), and active session so your experience stays seamless across visits.',
  },
  {
    title: '5. Sharing of Information',
    body: 'We do not sell or rent customer data to third parties. Information is shared strictly with trusted delivery and payment partners when needed to complete your order.',
  },
  {
    title: '6. Contact & Data Requests',
    body: `You can request access to, correction of, or deletion of your personal details at any time by emailing ${CONTACT.email} or calling ${CONTACT.phone}.`,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white text-[#1C1C1E]">
      <section className="bg-[#1C1C1E] text-white">
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#E2A93B] mb-3">
            Your Trust Matters
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-wide mb-3">
            Privacy Policy
          </h1>
          <p className="text-sm text-white/70">Last updated: November 2026</p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 py-16 space-y-8">
        <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-5 flex items-start gap-3">
          <ShieldCheck className="h-5 w-5 shrink-0 text-[#E2A93B] mt-0.5" />
          <p className="text-sm text-[#1C1C1E]/80 leading-relaxed">
            BIGG BOSS MENSWEAR respects your privacy and is committed to protecting the personal
            information you share with us online and in our Tamil Nadu showrooms.
          </p>
        </div>

        <div className="space-y-6">
          {SECTIONS.map((section) => (
            <div
              key={section.title}
              className="rounded-lg border border-neutral-200 bg-white p-6 space-y-2"
            >
              <h2 className="text-base font-extrabold text-[#1C1C1E]">{section.title}</h2>
              <p className="text-sm text-[#1C1C1E]/80 leading-relaxed">{section.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
