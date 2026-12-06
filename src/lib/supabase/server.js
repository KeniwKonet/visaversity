import 'server-only';
import { createServerClient } from '@supabase/ssr';
import { createClient as createPlainClient } from '@supabase/supabase-js';
import { cookies } from 'next/headers';
import { SUPABASE_URL, SUPABASE_KEY, hasSupabase } from '@/lib/config';

// Per-request client that acts as the signed-in user (RLS applies).
export async function createClient() {
  if (!hasSupabase) return null;
  const cookieStore = await cookies();
  return createServerClient(SUPABASE_URL, SUPABASE_KEY, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
        } catch {
          // Called from a Server Component: the proxy refreshes the session instead.
        }
      },
    },
  });
}

// Server-only client with the secret key. Bypasses RLS: use only for trusted jobs
// (looking up an email address to notify, signed URLs for admins).
export function createAdminClient() {
  const secret = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!hasSupabase || !secret) return null;
  return createPlainClient(SUPABASE_URL, secret, { auth: { persistSession: false, autoRefreshToken: false } });
}

// Cookie-free anonymous client for public, cacheable reads (catalogue, blog).
export function createPublicClient() {
  if (!hasSupabase) return null;
  return createPlainClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: false, autoRefreshToken: false } });
}
