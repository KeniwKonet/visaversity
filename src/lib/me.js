import 'server-only';
import { requireRole } from '@/lib/session';

const initialsOf = (name, email) =>
  (name || email || '?')
    .split(/[\s@.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');

// For pages inside the student, tutor and admin areas: guards the route and returns
// { me, supabase, user, profile }. "me" is undefined in demo mode (no Supabase keys).
export async function area(roles, path) {
  const s = await requireRole(roles, path);
  if (s.demo) return { demo: true };
  const p = s.profile || {};
  return {
    ...s,
    me: { id: s.user.id, name: p.full_name || s.user.email, email: s.user.email, role: p.role, initials: initialsOf(p.full_name, s.user.email), avatar: p.avatar_url || null },
  };
}

export const ANY = ['student', 'tutor', 'admin'];
export const TUTOR = ['tutor', 'admin'];
export const ADMIN = ['admin'];
