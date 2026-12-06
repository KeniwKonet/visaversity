import 'server-only';
import { cache } from 'react';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { hasSupabase } from '@/lib/config';

// The signed-in user and their profile, once per request.
export const getSession = cache(async () => {
  const supabase = await createClient();
  if (!supabase) return { supabase: null, user: null, profile: null };
  const { data } = await supabase.auth.getUser();
  const user = data?.user || null;
  if (!user) return { supabase, user: null, profile: null };
  const { data: profile } = await supabase.from('profiles').select('*').eq('id', user.id).single();
  return { supabase, user, profile };
});

// Guard a server page. Without Supabase configured, pages show demo data instead.
export async function requireRole(roles = ['student', 'tutor', 'admin'], next = '/dashboard') {
  if (!hasSupabase) return { demo: true };
  const session = await getSession();
  if (!session.user) redirect(`/login?next=${encodeURIComponent(next)}`);
  if (!roles.includes(session.profile?.role)) redirect('/dashboard');
  return session;
}

export function homeFor(role) {
  if (role === 'admin') return '/admin';
  if (role === 'tutor') return '/tutor';
  return '/dashboard';
}
