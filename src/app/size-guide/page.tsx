import type { Metadata } from 'next';
import Link from 'next/link';
import { Ruler } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Size Guide | BIGG BOSS MENSWEAR',
  description:
    'Find your perfect fit with BIGG BOSS MENSWEAR size charts for Shirts, T-Shirts, Jackets, Pants, and Kurtas.',
};

const TOPS_SIZES = [
  { size: 'S', chest: '38', shoulder: '17.0', length: '27.5', sleeve: '24.5' },
  { size: 'M', chest: '40', shoulder: '17.5', length: '28.5', sleeve: '25.0' },
  { size: 'L', chest: '42', shoulder: '18.5', length: '29.5', sleeve: '25.5' },
  { size: 'XL', chest: '44', shoulder: '19.5', length: '30.5', sleeve: '26.0' },
  { size: 'XXL', chest: '46', shoulder: '20.5', length: '31.5', sleeve: '26.5' },
];

const PANTS_SIZES = [
  { size: '28', waist: '28', hip: '36', inseam: '30.5', outseam: '40.5' },
  { size: '30', waist: '30', hip: '38', inseam: '31.0', outseam: '41.0' },
  { size: '32', waist: '32', hip: '40', inseam: '31.5', outseam: '41.5' },
  { size: '34', waist: '34', hip: '42', inseam: '32.0', outseam: '42.0' },
  { size: '36', waist: '36', hip: '44', inseam: '32.0', outseam: '42.5' },
];

const KURTA_SIZES = [
  { size: 'S (38)', chest: '40', shoulder: '17.5', length: '39.0', sleeve: '24.5' },
  { size: 'M (40)', chest: '42', shoulder: '18.0', length: '40.0', sleeve: '25.0' },
  { size: 'L (42)', chest: '44', shoulder: '19.0', length: '41.0', sleeve: '25.5' },
  { size: 'XL (44)', chest: '46', shoulder: '20.0', length: '42.0', sleeve: '26.0' },
  { size: 'XXL (46)', chest: '48', shoulder: '21.0', length: '43.0', sleeve: '26.5' },
];

export default function SizeGuidePage() {
  return (
    <div className="bg-white text-[#1C1C1E]">
      {/* Header */}
      <section className="bg-[#1C1C1E] text-white">
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#E2A93B] mb-3">
            Fit &amp; Measurements
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-wide mb-3">
            Menswear Size Guide
          </h1>
          <p className="text-sm sm:text-base text-white/75 max-w-xl mx-auto">
            All measurements are in inches. Between two sizes? Choose the larger size for a
            relaxed everyday fit.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 py-16 space-y-12">
        {/* Quick Measuring Guide */}
        <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-6 flex items-start gap-4">
          <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#1C1C1E] text-[#E2A93B]">
            <Ruler className="h-5 w-5" />
          </div>
          <div className="text-sm text-[#1C1C1E]/80 space-y-1">
            <h2 className="text-base font-bold text-[#1C1C1E]">How to Measure</h2>
            <p>
              <span className="font-semibold text-[#1C1C1E]">Chest:</span> Measure around the
              fullest part of your chest, keeping the tape horizontal.{' '}
              <span className="font-semibold text-[#1C1C1E]">Waist:</span> Measure around your
              natural waistline where your trousers sit comfortably.
            </p>
          </div>
        </div>

        {/* Shirts / T-Shirts / Jackets */}
        <div className="space-y-4">
          <div>
            <h2 className="text-xl font-extrabold text-[#1C1C1E]">
              Shirts, T-Shirts &amp; Jackets (S – XXL)
            </h2>
            <p className="text-sm text-[#1C1C1E]/70 mt-1">
              Standard garment measurements in inches for slim &amp; regular fits.
            </p>
          </div>
          <div className="overflow-x-auto rounded-lg border border-neutral-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#1C1C1E] text-[#E2A93B] text-xs uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-3 font-bold">Size</th>
                  <th className="px-4 py-3 font-bold">Chest (in)</th>
                  <th className="px-4 py-3 font-bold">Shoulder (in)</th>
                  <th className="px-4 py-3 font-bold">Length (in)</th>
                  <th className="px-4 py-3 font-bold">Sleeve (in)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 bg-white">
                {TOPS_SIZES.map((row) => (
                  <tr key={row.size} className="hover:bg-neutral-50">
                    <td className="px-4 py-3 font-bold text-[#1C1C1E]">{row.size}</td>
                    <td className="px-4 py-3">{row.chest}&Prime;</td>
                    <td className="px-4 py-3">{row.shoulder}&Prime;</td>
                    <td className="px-4 py-3">{row.length}&Prime;</td>
                    <td className="px-4 py-3">{row.sleeve}&Prime;</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pants */}
        <div className="space-y-4">
          <div>
            <h2 className="text-xl font-extrabold text-[#1C1C1E]">
              Pants, Chinos &amp; Trousers (28 – 36)
            </h2>
            <p className="text-sm text-[#1C1C1E]/70 mt-1">
              Tailored waist and leg measurements in inches.
            </p>
          </div>
          <div className="overflow-x-auto rounded-lg border border-neutral-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#1C1C1E] text-[#E2A93B] text-xs uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-3 font-bold">Waist Size</th>
                  <th className="px-4 py-3 font-bold">Waist (in)</th>
                  <th className="px-4 py-3 font-bold">Hip (in)</th>
                  <th className="px-4 py-3 font-bold">Inseam (in)</th>
                  <th className="px-4 py-3 font-bold">Outseam (in)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 bg-white">
                {PANTS_SIZES.map((row) => (
                  <tr key={row.size} className="hover:bg-neutral-50">
                    <td className="px-4 py-3 font-bold text-[#1C1C1E]">{row.size}</td>
                    <td className="px-4 py-3">{row.waist}&Prime;</td>
                    <td className="px-4 py-3">{row.hip}&Prime;</td>
                    <td className="px-4 py-3">{row.inseam}&Prime;</td>
                    <td className="px-4 py-3">{row.outseam}&Prime;</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Kurtas */}
        <div className="space-y-4">
          <div>
            <h2 className="text-xl font-extrabold text-[#1C1C1E]">Kurtas (S – XXL)</h2>
            <p className="text-sm text-[#1C1C1E]/70 mt-1">
              Cut with extra room across the chest for festive comfort and movement.
            </p>
          </div>
          <div className="overflow-x-auto rounded-lg border border-neutral-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#1C1C1E] text-[#E2A93B] text-xs uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-3 font-bold">Size</th>
                  <th className="px-4 py-3 font-bold">Garment Chest (in)</th>
                  <th className="px-4 py-3 font-bold">Shoulder (in)</th>
                  <th className="px-4 py-3 font-bold">Kurta Length (in)</th>
                  <th className="px-4 py-3 font-bold">Sleeve (in)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 bg-white">
                {KURTA_SIZES.map((row) => (
                  <tr key={row.size} className="hover:bg-neutral-50">
                    <td className="px-4 py-3 font-bold text-[#1C1C1E]">{row.size}</td>
                    <td className="px-4 py-3">{row.chest}&Prime;</td>
                    <td className="px-4 py-3">{row.shoulder}&Prime;</td>
                    <td className="px-4 py-3">{row.length}&Prime;</td>
                    <td className="px-4 py-3">{row.sleeve}&Prime;</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer Note */}
        <div className="rounded-lg bg-[#1C1C1E] p-6 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-[#E2A93B]">Need a quick size exchange?</p>
            <p className="text-xs text-white/75 mt-1">
              Every order includes a 7-day easy exchange at any of our 6 Tamil Nadu branches.
            </p>
          </div>
          <Link
            href="/return-policy"
            className="shrink-0 rounded-md bg-[#E2A93B] px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#1C1C1E] transition-colors hover:bg-white"
          >
            View Return Policy
          </Link>
        </div>
      </section>
    </div>
  );
}
