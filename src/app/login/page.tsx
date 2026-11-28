'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  User,
  Mail,
  Phone,
  Lock,
  LogOut,
  Heart,
  Package,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  UserCheck,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';

type AuthTab = 'login' | 'register';

export default function LoginPage() {
  const { user, login, logout } = useStore();
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<AuthTab>('login');
  const [name, setName] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    const trimmedIdentifier = identifier.trim();
    const trimmedName = name.trim();

    if (activeTab === 'register' && !trimmedName) {
      setError('Please enter your full name to register.');
      return;
    }

    if (!trimmedIdentifier) {
      setError('Please enter your phone number or email address.');
      return;
    }

    if (password.trim().length < 4) {
      setError('Password must be at least 4 characters.');
      return;
    }

    const isEmail = trimmedIdentifier.includes('@');
    const derivedName =
      activeTab === 'register'
        ? trimmedName
        : isEmail
        ? trimmedIdentifier.split('@')[0].replace(/[._-]+/g, ' ')
        : 'Valued Customer';

    login({
      name: derivedName,
      email: isEmail ? trimmedIdentifier : 'customer@biggbossmenswear.in',
      phone: isEmail ? '+91 98765 43210' : trimmedIdentifier,
      isAdmin: false,
    });

    setName('');
    setIdentifier('');
    setPassword('');
  };

  const handleDemoCustomerLogin = () => {
    setError('');
    login({
      name: 'Arun Kumar',
      email: 'arun.kumar@biggbossmenswear.in',
      phone: '+91 98765 12345',
      isAdmin: false,
    });
  };

  const handleDemoAdminLogin = () => {
    setError('');
    login({
      name: 'Bigg Boss Admin',
      email: 'admin@biggbossmenswear.in',
      phone: '+91 98765 43210',
      isAdmin: true,
    });
    router.push('/admin');
  };

  if (user) {
    return (
      <section className="min-h-[75vh] bg-[#F5F5F5] px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl">
          <div className="overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white shadow-sm">
            {/* Profile Banner */}
            <div className="bg-[#1C1C1E] px-6 py-8 text-white sm:px-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#E2A93B] bg-[#E2A93B]/15 text-[#E2A93B]">
                    {user.isAdmin ? (
                      <ShieldCheck className="h-8 w-8" />
                    ) : (
                      <UserCheck className="h-8 w-8" />
                    )}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h1 className="text-xl font-extrabold tracking-wide text-white sm:text-2xl">
                        {user.name}
                      </h1>
                      {user.isAdmin && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#E2A93B] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#1C1C1E]">
                          <ShieldCheck className="h-3 w-3" />
                          Admin
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs uppercase tracking-widest text-[#C0C0C0]">
                      BIGG BOSS MENSWEAR MEMBER
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={logout}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition hover:border-[#E2A93B] hover:bg-[#E2A93B] hover:text-[#1C1C1E]"
                >
                  <LogOut className="h-4 w-4" />
                  Sign Out
                </button>
              </div>
            </div>

            {/* Account Details */}
            <div className="p-6 sm:p-8">
              <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-[#1C1C1E]">
                Account Details
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-xl border border-[#E5E5E5] bg-[#F5F5F5] p-4">
                  <Mail className="h-5 w-5 shrink-0 text-[#E2A93B]" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                      Email
                    </p>
                    <p className="truncate text-sm font-semibold text-[#1C1C1E]">
                      {user.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-[#E5E5E5] bg-[#F5F5F5] p-4">
                  <Phone className="h-5 w-5 shrink-0 text-[#E2A93B]" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                      Phone
                    </p>
                    <p className="truncate text-sm font-semibold text-[#1C1C1E]">
                      {user.phone}
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div className="mt-8">
                <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-[#1C1C1E]">
                  Quick Links
                </h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Link
                    href="/wishlist"
                    className="group flex items-center justify-between rounded-xl border border-[#E5E5E5] bg-white p-4 transition hover:border-[#E2A93B] hover:shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1C1C1E] text-[#E2A93B]">
                        <Heart className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[#1C1C1E]">My Wishlist</p>
                        <p className="text-xs text-gray-500">Saved styles & favourites</p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-gray-400 transition group-hover:translate-x-1 group-hover:text-[#E2A93B]" />
                  </Link>

                  <Link
                    href="/track-order"
                    className="group flex items-center justify-between rounded-xl border border-[#E5E5E5] bg-white p-4 transition hover:border-[#E2A93B] hover:shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1C1C1E] text-[#E2A93B]">
                        <Package className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[#1C1C1E]">Track Order</p>
                        <p className="text-xs text-gray-500">Check live delivery status</p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-gray-400 transition group-hover:translate-x-1 group-hover:text-[#E2A93B]" />
                  </Link>

                  {user.isAdmin && (
                    <Link
                      href="/admin"
                      className="group flex items-center justify-between rounded-xl border border-[#E2A93B] bg-[#1C1C1E] p-4 text-white transition hover:bg-[#2a2a2d] sm:col-span-2"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E2A93B] text-[#1C1C1E]">
                          <ShieldCheck className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-white">Admin Dashboard</p>
                          <p className="text-xs text-[#C0C0C0]">
                            Manage products, branch stock across 6 showrooms & orders
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 text-[#E2A93B] transition group-hover:translate-x-1" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-[75vh] bg-[#F5F5F5] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-md">
        <div className="overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white shadow-md">
          {/* Header */}
          <div className="bg-[#1C1C1E] px-6 py-7 text-center text-white">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E2A93B]">
              BIGG BOSS MENSWEAR
            </p>
            <h1 className="mt-2 text-2xl font-extrabold tracking-wide text-white">
              {activeTab === 'login' ? 'Welcome Back' : 'Create Account'}
            </h1>
            <p className="mt-1 text-xs text-[#C0C0C0]">
              {activeTab === 'login'
                ? 'Sign in to view your wishlist, track orders, or manage store.'
                : 'Join BIGG BOSS MENSWEAR for faster checkout and order updates.'}
            </p>
          </div>

          {/* Tab Switcher */}
          <div className="grid grid-cols-2 border-b border-[#E5E5E5] bg-[#F5F5F5] p-1.5">
            <button
              type="button"
              onClick={() => {
                setActiveTab('login');
                setError('');
              }}
              className={`rounded-lg py-2.5 text-xs font-bold uppercase tracking-wider transition ${
                activeTab === 'login'
                  ? 'bg-[#1C1C1E] text-[#E2A93B] shadow-sm'
                  : 'text-gray-600 hover:text-[#1C1C1E]'
              }`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('register');
                setError('');
              }}
              className={`rounded-lg py-2.5 text-xs font-bold uppercase tracking-wider transition ${
                activeTab === 'register'
                  ? 'bg-[#1C1C1E] text-[#E2A93B] shadow-sm'
                  : 'text-gray-600 hover:text-[#1C1C1E]'
              }`}
            >
              Register
            </button>
          </div>

          {/* Auth Form */}
          <form onSubmit={handleSubmit} className="space-y-4 p-6 sm:p-7">
            {error && (
              <div
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
              >
                {error}
              </div>
            )}

            {activeTab === 'register' && (
              <div>
                <label
                  htmlFor="auth-name"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#1C1C1E]"
                >
                  Full Name
                </label>
                <div className="relative">
                  <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <input
                    id="auth-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Karthik Raja"
                    className="w-full rounded-xl border border-[#E5E5E5] bg-[#F5F5F5] py-2.5 pl-10 pr-4 text-sm text-[#1C1C1E] outline-none transition focus:border-[#E2A93B] focus:bg-white"
                  />
                </div>
              </div>
            )}

            <div>
              <label
                htmlFor="auth-identifier"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#1C1C1E]"
              >
                Phone / Email
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  id="auth-identifier"
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="+91 98765 43210 or email@example.com"
                  className="w-full rounded-xl border border-[#E5E5E5] bg-[#F5F5F5] py-2.5 pl-10 pr-4 text-sm text-[#1C1C1E] outline-none transition focus:border-[#E2A93B] focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="auth-password"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#1C1C1E]"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  id="auth-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-[#E5E5E5] bg-[#F5F5F5] py-2.5 pl-10 pr-4 text-sm text-[#1C1C1E] outline-none transition focus:border-[#E2A93B] focus:bg-white"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#1C1C1E] py-3 text-xs font-bold uppercase tracking-widest text-[#E2A93B] transition hover:bg-[#E2A93B] hover:text-[#1C1C1E]"
            >
              {activeTab === 'login' ? 'Sign In' : 'Create Account'}
            </button>

            {/* Quick Demo Divider */}
            <div className="relative py-2">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[#E5E5E5]" />
              </div>
              <div className="relative flex justify-center">
                <span className="inline-flex items-center gap-1 bg-white px-3 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                  <Sparkles className="h-3 w-3 text-[#E2A93B]" />
                  Quick Demo Access
                </span>
              </div>
            </div>

            {/* Quick Demo Buttons */}
            <div className="grid gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleDemoCustomerLogin}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#1C1C1E] bg-white px-3 py-2.5 text-xs font-bold text-[#1C1C1E] transition hover:bg-[#F5F5F5]"
              >
                <User className="h-3.5 w-3.5 text-[#E2A93B]" />
                Demo Customer Login
              </button>

              <button
                type="button"
                onClick={handleDemoAdminLogin}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E2A93B] bg-[#E2A93B]/15 px-3 py-2.5 text-xs font-bold text-[#1C1C1E] transition hover:bg-[#E2A93B]"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-[#1C1C1E]" />
                Demo Admin Login
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
