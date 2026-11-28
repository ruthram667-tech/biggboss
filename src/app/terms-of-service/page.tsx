import type { Metadata } from 'next';
import Link from 'next/link';
import { FileText } from 'lucide-react';
import { CONTACT } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Terms of Service | BIGG BOSS MENSWEAR',
  description:
    'Read the terms and conditions governing purchases and use of the BIGG BOSS MENSWEAR website.',
};

const TERMS = [
  {
    title: '1. Acceptance of Terms',
    body: 'By accessing or placing an order on the BIGG BOSS MENSWEAR website, you agree to comply with these Terms of Service and our Return & Privacy Policies.',
  },
  {
    title: '2. Products & Pricing',
    body: 'All product prices are listed in Indian Rupees (INR) inclusive of applicable taxes unless noted otherwise. While we strive for accurate photography and descriptions, slight colour variations may occur due to screen settings.',
  },
  {
    title: '3. Orders & Payment',
    body: 'We accept UPI / Razorpay, major debit and credit cards, and Cash on Delivery (COD) in serviceable areas. BIGG BOSS MENSWEAR reserves the right to cancel or verify orders in case of stock unavailability or pricing errors.',
  },
  {
    title: '4. Shipping & Delivery',
    body: 'Orders are dispatched from our Tamil Nadu showrooms. Standard delivery across Theni, Dindigul, and surrounding districts typically takes 1–3 business days, and 3–6 business days elsewhere in India.',
  },
  {
    title: '5. Exchanges & Returns',
    body: 'Eligible unworn items with original tags may be exchanged or returned within 7 days at any of our 6 branches or via doorstep pickup, as outlined in our Return Policy.',
  },
  {
    title: '6. Intellectual Property',
    body: 'All brand logos, imagery, product copy, and design elements on this site belong to BIGG BOSS MENSWEAR and may not be copied or redistributed without written permission.',
  },
  {
    title: '7. Governing Law & Contact',
    body: `These terms are governed by the laws of India, with jurisdiction in Theni District, Tamil Nadu. For any questions, reach us at ${CONTACT.email} or ${CONTACT.phone}.`,
  },
];

export default function TermsOfServicePage() {
  return (
    <div className="bg-white text-[#1C1C1E]">
      <section className="bg-[#1C1C1E] text-white">
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#E2A93B] mb-3">
            Legal Information
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-wide mb-3">
            Terms of Service
          </h1>
          <p className="text-sm text-white/70">Effective: November 2026</p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 py-16 space-y-8">
        <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-5 flex items-start gap-3">
          <FileText className="h-5 w-5 shrink-0 text-[#E2A93B] mt-0.5" />
          <p className="text-sm text-[#1C1C1E]/80 leading-relaxed">
            Please review these terms carefully before shopping with BIGG BOSS MENSWEAR online or
            in-store. See also our{' '}
            <Link href="/return-policy" className="font-semibold underline hover:text-[#E2A93B]">
              Return Policy
            </Link>{' '}
            and{' '}
            <Link href="/privacy-policy" className="font-semibold underline hover:text-[#E2A93B]">
              Privacy Policy
            </Link>
            .
          </p>
        </div>

        <div className="space-y-6">
          {TERMS.map((term) => (
            <div
              key={term.title}
              className="rounded-lg border border-neutral-200 bg-white p-6 space-y-2"
            >
              <h2 className="text-base font-extrabold text-[#1C1C1E]">{term.title}</h2>
              <p className="text-sm text-[#1C1C1E]/80 leading-relaxed">{term.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
