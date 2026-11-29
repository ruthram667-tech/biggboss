'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ShieldCheck, Lock, Mail, LogOut, ArrowRight } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { ADMIN_CREDENTIALS } from '@/lib/supabase';

export default function LoginPage() {
  const router = useRouter();
  const { user, login, logout } = useStore();
  const [email, setEmail] = useState(ADMIN_CREDENTIALS.email);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (
      email.trim().toLowerCase() === ADMIN_CREDENTIALS.email.toLowerCase() &&
      password === ADMIN_CREDENTIALS.password
    ) {
      login({
        name: 'Store Owner',
        email: ADMIN_CREDENTIALS.email,
        phone: '+91 98765 43210',
        isAdmin: true,
      });
      router.push('/admin');
      return;
    }

    setError(
      `Invalid owner credentials. Use ${ADMIN_CREDENTIALS.email} / ${ADMIN_CREDENTIALS.password}`
    );
  };

  const handleDemoOwnerLogin = () => {
    login({
      name: 'Store Owner',
      email: ADMIN_CREDENTIALS.email,
      phone: '+91 98765 43210',
      isAdmin: true,
    });
    router.push('/admin');
  };

  if (user) {
    return (
      <div className="mx-auto max-w-md px-4 py-20">
        <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-lg">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#1C1C1E] text-[#E2A93B]">
            <ShieldCheck className="h-7 w-7" />
          </div>
          <h1 className="text-2xl font-extrabold uppercase">Signed In</h1>
          <p className="mt-1 text-sm text-gray-500">{user.email}</p>

          <div className="mt-6 space-y-3">
            {user.isAdmin && (
              <Link
                href="/admin"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#E2A93B] py-3 text-xs font-extrabold uppercase tracking-widest text-[#1C1C1E] hover:bg-[#d1992c]"
              >
                <span>Open Owner Dashboard</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
            <Link
              href="/"
              className="block w-full rounded-lg bg-[#1C1C1E] py-3 text-xs font-bold uppercase tracking-widest text-white"
            >
              Back to Storefront
            </Link>
            <button
              type="button"
              onClick={logout}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-gray-300 py-2.5 text-xs font-bold uppercase text-gray-600 hover:bg-gray-50"
            >
              <LogOut className="h-4 w-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[75vh] bg-[#F5F5F5] px-4 py-16">
      <div className="mx-auto max-w-md overflow-hidden rounded-2xl bg-white shadow-xl">
        <div className="bg-[#1C1C1E] px-8 py-6 text-center text-white">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#E2A93B]/15 text-[#E2A93B]">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <h1 className="text-xl font-extrabold uppercase tracking-wider">
            Owner / Admin Login
          </h1>
          <p className="mt-1 text-xs text-[#C0C0C0]">
            BIGG BOSS MENSWEAR Management Portal
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-8">
          {error && (
            <div className="rounded-lg bg-red-50 p-3 text-xs font-semibold text-red-700">
              {error}
            </div>
          )}

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase text-gray-600">
              Owner Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-3 text-sm focus:border-[#E2A93B] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase text-gray-600">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter Admin@123"
                className="w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-3 text-sm focus:border-[#E2A93B] focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-[#1C1C1E] py-3 text-xs font-extrabold uppercase tracking-widest text-white transition hover:bg-[#E2A93B] hover:text-[#1C1C1E]"
          >
            Sign In to Dashboard
          </button>

          <div className="border-t border-gray-100 pt-4 text-center">
            <p className="mb-2 text-[11px] text-gray-500">
              Default Owner Credentials: <code className="font-bold">owner@biggbossmenswear.in</code> /{' '}
              <code className="font-bold">Admin@123</code>
            </p>
            <button
              type="button"
              onClick={handleDemoOwnerLogin}
              className="w-full rounded-lg border border-[#E2A93B] py-2 text-xs font-bold uppercase tracking-wider text-[#1C1C1E] transition hover:bg-[#E2A93B]/15"
            >
              One-Click Owner Demo Login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
