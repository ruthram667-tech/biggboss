'use client';

import { useState, type FormEvent } from 'react';
import {
  Phone,
  Mail,
  Clock,
  MessageCircle,
  MapPin,
  Send,
  CheckCircle2,
} from 'lucide-react';
import { BRANCHES, CONTACT } from '@/lib/constants';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [branch, setBranch] = useState(BRANCHES[0].name);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setPhone('');
    setEmail('');
    setBranch(BRANCHES[0].name);
    setMessage('');
    setSubmitted(false);
  };

  return (
    <div className="bg-[#F5F5F5] min-h-screen pb-24 md:pb-16">
      {/* Hero Header */}
      <section className="bg-[#1C1C1E] text-white py-14 md:py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#E2A93B] mb-3">
            WE&apos;RE HERE TO HELP
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold uppercase tracking-wide mb-4">
            CONTACT BIGG BOSS MENSWEAR
          </h1>
          <p className="text-sm md:text-base text-gray-300 max-w-2xl mx-auto">
            Have a question about sizing, branch stock availability, bulk festive orders, or styling?
            Send us a message or connect directly via WhatsApp.
          </p>
          <div className="w-20 h-1 bg-[#E2A93B] mx-auto mt-6" />
        </div>
      </section>

      {/* Two-Column Content */}
      <div className="max-w-7xl mx-auto px-4 py-10 md:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-200/80">
            {submitted ? (
              <div className="py-10 text-center">
                <div className="w-16 h-16 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto mb-5">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h2 className="text-2xl font-extrabold text-[#1C1C1E] mb-2">
                  Message Sent Successfully!
                </h2>
                <p className="text-sm text-gray-600 max-w-md mx-auto mb-6">
                  Thank you, <span className="font-semibold text-[#1C1C1E]">{name || 'Customer'}</span>.
                  Our <span className="font-semibold text-[#1C1C1E]">{branch}</span> showroom team
                  will reach out to you shortly at{' '}
                  <span className="font-semibold text-[#1C1C1E]">{phone}</span>.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center bg-[#1C1C1E] text-white px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-[#E2A93B] transition cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-extrabold text-[#1C1C1E] mb-1">
                  Send Us a Message
                </h2>
                <p className="text-sm text-gray-500 mb-6">
                  Fill out the form below and our team will respond within a few business hours.
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-bold uppercase tracking-wider text-[#1C1C1E] mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Karthik Raja"
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-[#1C1C1E] placeholder:text-gray-400 focus:border-[#E2A93B] focus:outline-none focus:ring-2 focus:ring-[#E2A93B]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-bold uppercase tracking-wider text-[#1C1C1E] mb-2"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-[#1C1C1E] placeholder:text-gray-400 focus:border-[#E2A93B] focus:outline-none focus:ring-2 focus:ring-[#E2A93B]/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-bold uppercase tracking-wider text-[#1C1C1E] mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-[#1C1C1E] placeholder:text-gray-400 focus:border-[#E2A93B] focus:outline-none focus:ring-2 focus:ring-[#E2A93B]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-branch"
                        className="block text-xs font-bold uppercase tracking-wider text-[#1C1C1E] mb-2"
                      >
                        Preferred Branch
                      </label>
                      <select
                        id="contact-branch"
                        value={branch}
                        onChange={(e) => setBranch(e.target.value)}
                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-[#1C1C1E] focus:border-[#E2A93B] focus:outline-none focus:ring-2 focus:ring-[#E2A93B]/20"
                      >
                        {BRANCHES.map((b) => (
                          <option key={b.name} value={b.name}>
                            {b.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-bold uppercase tracking-wider text-[#1C1C1E] mb-2"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us what you're looking for (size, style, branch availability, or order query)..."
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-[#1C1C1E] placeholder:text-gray-400 focus:border-[#E2A93B] focus:outline-none focus:ring-2 focus:ring-[#E2A93B]/20 resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#1C1C1E] text-white px-8 py-3.5 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-[#E2A93B] transition cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              </>
            )}
          </div>

          {/* Right Column: Direct Contact Info, WhatsApp CTA & Store Hours */}
          <div className="lg:col-span-5 space-y-6">
            {/* Direct Contact Card */}
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-200/80">
              <h2 className="text-xl font-extrabold text-[#1C1C1E] mb-5">
                Direct Contact
              </h2>

              <div className="space-y-4">
                <a
                  href={`tel:${CONTACT.phone.replace(/\s+/g, '')}`}
                  className="flex items-start gap-3.5 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#F5F5F5] flex items-center justify-center text-[#E2A93B] shrink-0 group-hover:bg-[#1C1C1E] transition">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                      Customer Care Phone
                    </p>
                    <p className="text-base font-bold text-[#1C1C1E] group-hover:text-[#E2A93B] transition">
                      {CONTACT.phone}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${CONTACT.email}`}
                  className="flex items-start gap-3.5 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#F5F5F5] flex items-center justify-center text-[#E2A93B] shrink-0 group-hover:bg-[#1C1C1E] transition">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                      Email Support
                    </p>
                    <p className="text-base font-bold text-[#1C1C1E] group-hover:text-[#E2A93B] transition break-all">
                      {CONTACT.email}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#F5F5F5] flex items-center justify-center text-[#E2A93B] shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                      Showroom Network
                    </p>
                    <p className="text-sm text-gray-600 mt-0.5">
                      {BRANCHES.map((b) => b.name).join(' · ')} (Tamil Nadu)
                    </p>
                  </div>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <div className="mt-6 pt-6 border-t border-gray-100">
                <a
                  href={CONTACT.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 bg-green-600 text-white px-6 py-3.5 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-green-700 transition shadow-sm"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Chat on WhatsApp</span>
                </a>
                <p className="text-xs text-center text-gray-500 mt-2.5">
                  Instant styling help, stock checks &amp; express order updates
                </p>
              </div>
            </div>

            {/* Store Hours Card */}
            <div className="bg-[#1C1C1E] text-white rounded-2xl p-6 md:p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <Clock className="w-5 h-5 text-[#E2A93B]" />
                <h3 className="text-lg font-extrabold uppercase tracking-wide">
                  Store Hours
                </h3>
              </div>
              <div className="space-y-2.5 text-sm">
                <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                  <span className="text-gray-300">Monday – Sunday</span>
                  <span className="font-bold text-[#E2A93B]">10:00 AM – 9:00 PM</span>
                </div>
                <p className="text-xs text-gray-400 pt-1">
                  All 6 showrooms across Tamil Nadu are open 7 days a week, including public holidays.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
