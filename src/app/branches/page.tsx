'use client';

import { useState } from 'react';
import {
  MapPin,
  Phone,
  Clock,
  ExternalLink,
  MessageCircle,
  CheckCircle2,
} from 'lucide-react';
import { BRANCHES, type Branch } from '@/lib/constants';

export default function BranchesPage() {
  const [selectedBranch, setSelectedBranch] = useState<Branch>(BRANCHES[0]);

  const embedMapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    selectedBranch.name + ' Tamil Nadu'
  )}&output=embed`;

  return (
    <div className="bg-[#F5F5F5] min-h-screen pb-24 md:pb-16">
      {/* Hero Header */}
      <section className="bg-[#1C1C1E] text-white py-14 md:py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#E2A93B] mb-3">
            BIGG BOSS MENSWEAR SHOWROOMS
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold uppercase tracking-wide mb-4">
            OUR 6 BRANCHES IN TAMIL NADU
          </h1>
          <p className="text-sm md:text-base text-gray-300 max-w-2xl mx-auto">
            Experience premium menswear in person across Theni &amp; Dindigul districts.
            Select a showroom below to view its live map location, directions, and direct WhatsApp support.
          </p>
          <div className="w-20 h-1 bg-[#E2A93B] mx-auto mt-6" />
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 pt-10 md:pt-12">
        {/* Interactive Branch Selector Tabs */}
        <div
          className="flex flex-wrap items-center justify-center gap-2.5 md:gap-3 mb-10"
          role="tablist"
          aria-label="Select a branch"
        >
          {BRANCHES.map((branch) => {
            const isSelected = selectedBranch.name === branch.name;
            return (
              <button
                key={branch.name}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedBranch(branch)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs md:text-sm font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#1C1C1E] text-[#E2A93B] shadow-md ring-2 ring-[#E2A93B]'
                    : 'bg-white text-[#1C1C1E] border border-gray-200 hover:border-[#E2A93B] hover:text-[#E2A93B]'
                }`}
              >
                <MapPin className="w-4 h-4 shrink-0" />
                <span>{branch.name}</span>
              </button>
            );
          })}
        </div>

        {/* Branch Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BRANCHES.map((branch) => {
            const isSelected = selectedBranch.name === branch.name;
            return (
              <div
                key={branch.name}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedBranch(branch)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedBranch(branch);
                  }
                }}
                aria-pressed={isSelected}
                className={`rounded-xl p-6 transition-all flex flex-col justify-between cursor-pointer text-left ${
                  isSelected
                    ? 'bg-white ring-2 ring-[#E2A93B] shadow-xl'
                    : 'bg-white border border-gray-200/80 shadow-sm hover:shadow-md hover:border-[#E2A93B]/60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <h2 className="text-xl font-extrabold text-[#1C1C1E] flex items-center gap-2">
                      <MapPin
                        className={`w-5 h-5 shrink-0 ${
                          isSelected ? 'text-[#E2A93B]' : 'text-[#1C1C1E]'
                        }`}
                      />
                      <span>{branch.name}</span>
                    </h2>
                    {isSelected && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#E2A93B]/15 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#b5811b]">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Selected
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-gray-600 mb-2.5 flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                    <span>{branch.address}</span>
                  </p>

                  <p className="text-sm text-gray-600 mb-2.5 flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-gray-400 shrink-0" />
                    <a
                      href={`tel:${branch.phone.replace(/\s+/g, '')}`}
                      onClick={(e) => e.stopPropagation()}
                      className="hover:text-[#E2A93B] transition font-medium"
                    >
                      {branch.phone}
                    </a>
                  </p>

                  <p className="text-sm text-gray-600 mb-5 flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-gray-400 shrink-0" />
                    <span>{branch.hours}</span>
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 pt-2 border-t border-gray-100">
                  <a
                    href={branch.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-[#1C1C1E] text-white px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-[#E2A93B] transition"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Get Directions</span>
                  </a>
                  <a
                    href={branch.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-green-600 text-white px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-green-700 transition"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Embedded Google Map Section */}
        <div className="mt-12 bg-white rounded-2xl p-4 md:p-6 shadow-sm border border-gray-200/80">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#E2A93B]">
                Live Store Locator
              </p>
              <h3 className="text-xl font-extrabold text-[#1C1C1E]">
                BIGG BOSS MENSWEAR — {selectedBranch.name}
              </h3>
              <p className="text-sm text-gray-500 mt-0.5">{selectedBranch.address}</p>
            </div>
            <a
              href={selectedBranch.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#1C1C1E] text-white px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-[#E2A93B] transition shrink-0"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Open in Google Maps</span>
            </a>
          </div>

          <iframe
            key={selectedBranch.name}
            src={embedMapUrl}
            title={`BIGG BOSS Menswear ${selectedBranch.name} Map`}
            width="100%"
            height="420"
            className="w-full h-[360px] md:h-[420px] rounded-xl border-0 bg-[#F5F5F5]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
}
