'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SESSION_KEY = 'bb_intro_seen';

export default function CinematicIntro() {
  const [visible, setVisible] = useState(false);
  const [curtainOpen, setCurtainOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const finishIntro = useCallback(() => {
    setCurtainOpen(true);
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore storage errors
    }
    const timer = setTimeout(() => {
      setVisible(false);
    }, 750);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_KEY) === '1') {
        return;
      }
    } catch {
      // ignore storage errors
    }

    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;

    queueMicrotask(() => {
      if (cancelled) return;
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      const isReduced = mediaQuery.matches;
      setReducedMotion(isReduced);
      setVisible(true);

      timer = setTimeout(() => {
        finishIntro();
      }, isReduced ? 1000 : 4300);
    });

    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, [finishIntro]);

  const handleSkip = () => {
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore
    }
    setVisible(false);
  };

  if (!visible) return null;

  if (reducedMotion) {
    return (
      <AnimatePresence>
        {!curtainOpen && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0A0A0B] text-white"
            aria-label="Brand intro"
          >
            <p className="font-heading text-3xl sm:text-5xl font-extrabold tracking-[0.2em] text-[#C0C0C0]">
              BIGG BOSS
            </p>
            <p className="mt-2 text-xs tracking-[0.45em] text-[#E2A93B] uppercase">
              MENSWEAR
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    );
  }

  return (
    <div
      className="fixed inset-0 z-[100] overflow-hidden select-none"
      aria-label="BIGG BOSS MENSWEAR cinematic intro"
    >
      {/* Top Curtain */}
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: curtainOpen ? '-100%' : 0 }}
        transition={{ duration: 0.75, ease: [0.77, 0, 0.175, 1] }}
        className="absolute inset-x-0 top-0 h-1/2 bg-[#08080A]"
      />

      {/* Bottom Curtain */}
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: curtainOpen ? '100%' : 0 }}
        transition={{ duration: 0.75, ease: [0.77, 0, 0.175, 1] }}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#08080A]"
      />

      {/* Center Content Layer */}
      <motion.div
        animate={{ opacity: curtainOpen ? 0 : 1, scale: curtainOpen ? 1.06 : 1 }}
        transition={{ duration: 0.45 }}
        className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6"
      >
        {/* Soft Gold Light Sweep from left to right */}
        <motion.div
          initial={{ x: '-120%', opacity: 0 }}
          animate={{ x: '120%', opacity: [0, 0.55, 0] }}
          transition={{ duration: 2.2, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#E2A93B]/25 to-transparent blur-2xl"
        />

        {/* Ambient Gold Glow Behind Lion */}
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: [0, 0.35, 0.2], scale: [0.6, 1.1, 1] }}
          transition={{ duration: 2.4, delay: 0.3 }}
          className="pointer-events-none absolute h-64 w-64 rounded-full bg-[#E2A93B]/20 blur-3xl"
        />

        {/* Brand Lockup: BIGG [Lion] BOSS */}
        <div className="relative flex items-center justify-center gap-3 sm:gap-5 md:gap-7">
          {/* "BIGG" slides in from left */}
          <motion.span
            initial={{ x: -60, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.85, delay: 1.15, ease: [0.22, 1, 0.36, 1] }}
            className="font-heading relative text-3xl sm:text-5xl md:text-7xl font-extrabold tracking-[0.12em] bg-gradient-to-b from-white via-[#C0C0C0] to-[#7A7A7D] bg-clip-text text-transparent"
          >
            BIGG
          </motion.span>

          {/* Geometric Silver Lion Emblem */}
          <motion.div
            initial={{ opacity: 0, scale: 0.72 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.25, ease: 'easeOut' }}
            className="relative flex items-center justify-center"
          >
            <div className="rounded-full p-2 shadow-[0_0_35px_rgba(226,169,59,0.28)]">
              <svg
                viewBox="0 0 100 100"
                className="h-14 w-14 sm:h-20 sm:w-20 md:h-24 md:w-24"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="silverLion" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="50%" stopColor="#C0C0C0" />
                    <stop offset="100%" stopColor="#6E6E73" />
                  </linearGradient>
                </defs>
                {/* Angular mane & lion crown */}
                <polygon
                  points="50,6 64,16 80,14 82,30 94,42 86,58 88,74 72,82 62,94 50,88 38,94 28,82 12,74 14,58 6,42 18,30 20,14 36,16"
                  stroke="url(#silverLion)"
                  strokeWidth="3.2"
                  fill="#141416"
                />
                {/* Inner brow & face planes */}
                <polygon
                  points="30,34 50,24 70,34 65,64 50,76 35,64"
                  stroke="url(#silverLion)"
                  strokeWidth="2.5"
                  fill="none"
                />
                {/* Eyes */}
                <polygon points="36,44 45,47 38,50" fill="#E2A93B" />
                <polygon points="64,44 55,47 62,50" fill="#E2A93B" />
                {/* Nose & muzzle */}
                <polygon points="45,56 55,56 50,62" fill="url(#silverLion)" />
                <path
                  d="M42 66 L50 70 L58 66"
                  stroke="url(#silverLion)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </motion.div>

          {/* "BOSS" slides in from right */}
          <motion.span
            initial={{ x: 60, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.85, delay: 1.15, ease: [0.22, 1, 0.36, 1] }}
            className="font-heading relative text-3xl sm:text-5xl md:text-7xl font-extrabold tracking-[0.12em] bg-gradient-to-b from-white via-[#C0C0C0] to-[#7A7A7D] bg-clip-text text-transparent"
          >
            BOSS
          </motion.span>

          {/* Metallic Shine Pass over BIGG BOSS */}
          <motion.div
            initial={{ x: '-110%', opacity: 0 }}
            animate={{ x: '110%', opacity: [0, 0.9, 0] }}
            transition={{ duration: 1.1, delay: 2.05, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-[-20deg]"
          />
        </div>

        {/* MENSWEAR */}
        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.25em', y: 8 }}
          animate={{ opacity: 1, letterSpacing: '0.55em', y: 0 }}
          transition={{ duration: 0.8, delay: 2.25 }}
          className="mt-4 text-xs sm:text-sm md:text-base font-semibold uppercase text-[#C0C0C0]"
        >
          MENSWEAR
        </motion.p>

        {/* Gold Divider Line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.65, delay: 2.6 }}
          className="mt-5 h-[1px] w-28 origin-center bg-gradient-to-r from-transparent via-[#E2A93B] to-transparent"
        />

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 2.85 }}
          className="mt-4 text-xs sm:text-sm font-medium uppercase tracking-[0.3em] text-[#E2A93B]"
        >
          Dress Like a Boss
        </motion.p>
      </motion.div>

      {/* Skip Button */}
      <button
        type="button"
        onClick={handleSkip}
        className="absolute bottom-6 right-6 z-20 rounded-full border border-white/20 bg-black/50 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-white/75 backdrop-blur-sm transition hover:border-[#E2A93B] hover:text-[#E2A93B] cursor-pointer"
      >
        Skip →
      </button>
    </div>
  );
}
