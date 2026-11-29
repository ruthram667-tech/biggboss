// ============================================================
// BIGG BOSS MENSWEAR — Optional Supabase Client
// ============================================================
// Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY
// in .env.local to enable cloud persistence. Without them, the app
// automatically runs with built-in LocalStorage persistence.

export const SUPABASE_CONFIG = {
  url: process.env.NEXT_PUBLIC_SUPABASE_URL || '',
  anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
  isConfigured: Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ),
};

export const ADMIN_CREDENTIALS = {
  email: process.env.NEXT_PUBLIC_ADMIN_EMAIL || 'owner@biggbossmenswear.in',
  password: process.env.NEXT_PUBLIC_ADMIN_PASSWORD || 'Admin@123',
};
