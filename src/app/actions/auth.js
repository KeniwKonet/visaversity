'use server';

import { redirect } from 'next/navigation';
import { headers } from 'next/headers';
import { createClient } from '@/lib/supabase/server';
import { getSession, homeFor } from '@/lib/session';
import { hasSupabase, SITE_URL, ADMIN_EMAIL } from '@/lib/config';
import { sendEmail } from '@/lib/email/zepto';
import { welcomeEmail, tutorApplicationEmail, tutorApplicationAdminEmail } from '@/lib/email/templates';

const NOT_READY = { error: 'Sign-in is not switched on yet. Please try again soon.' };
const safeNext = (n) => (typeof n === 'string' && n.startsWith('/') && !n.startsWith('//') ? n : null);

async function origin() {
  const h = await headers();
  const host = h.get('x-forwarded-host') || h.get('host');
  const proto = h.get('x-forwarded-proto') || 'https';
  return host ? `${proto}://${host}` : SITE_URL;
}

export async function signIn(_prev, formData) {
  if (!hasSupabase) return NOT_READY;
  const email = String(formData.get('email') || '').trim();
  const password = String(formData.get('password') || '');
  if (!email || !password) return { error: 'Enter your email and password.' };
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    return { error: /confirm/i.test(error.message) ? 'Please confirm your email first: check your inbox.' : 'That email and password do not match.' };
  }
  const { profile } = await getSession();
  redirect(safeNext(formData.get('next')) || homeFor(profile?.role));
}

export async function signUp(_prev, formData) {
  if (!hasSupabase) return NOT_READY;
  const first = String(formData.get('first') || '').trim();
  const last = String(formData.get('last') || '').trim();
  const email = String(formData.get('email') || '').trim();
  const phone = String(formData.get('phone') || '').trim();
  const password = String(formData.get('password') || '');
  if (!first || !email) return { error: 'Enter your name and email.' };
  if (password.length < 8) return { error: 'Use a password of at least 8 characters.' };
  const full_name = `${first} ${last}`.trim();
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name, phone }, emailRedirectTo: `${await origin()}/auth/confirm?next=/dashboard` },
  });
  if (error) return { error: /registered/i.test(error.message) ? 'An account with that email already exists. Log in instead.' : error.message };
  await sendEmail({ to: { email, name: full_name }, ...welcomeEmail({ name: first }) });
  if (data.session) redirect(safeNext(formData.get('next')) || '/dashboard');
  return { ok: true, message: `Almost there: we sent a confirmation link to ${email}.` };
}

export async function applyToTeach(_prev, formData) {
  if (!hasSupabase) return NOT_READY;
  const app = {
    name: String(formData.get('name') || '').trim(),
    email: String(formData.get('email') || '').trim(),
    phone: String(formData.get('phone') || '').trim() || null,
    expertise: String(formData.get('expertise') || '').trim() || null,
    course_idea: String(formData.get('about') || '').trim() || null,
    links: String(formData.get('links') || '').trim() || null,
  };
  if (!app.name || !/^\S+@\S+\.\S+$/.test(app.email)) return { error: 'Enter your name and a valid email.' };
  const { supabase, user } = await getSession();
  const { error } = await supabase.from('tutor_applications').insert({ ...app, user_id: user?.id || null });
  if (error) return { error: 'We could not send your application. Please try again.' };
  await Promise.all([
    sendEmail({ to: { email: app.email, name: app.name }, ...tutorApplicationEmail({ name: app.name }) }),
    sendEmail({ to: ADMIN_EMAIL, replyTo: app.email, ...tutorApplicationAdminEmail({ app }) }),
  ]);
  return { ok: true, message: 'Thanks! Your application is in. We will reply by email.' };
}

export async function requestPasswordReset(_prev, formData) {
  if (!hasSupabase) return NOT_READY;
  const email = String(formData.get('email') || '').trim();
  if (!email) return { error: 'Enter your email first.' };
  const supabase = await createClient();
  await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${await origin()}/auth/confirm?next=/login/reset` });
  return { ok: true, message: `If ${email} has an account, a reset link is on its way.` };
}

export async function updatePassword(_prev, formData) {
  if (!hasSupabase) return NOT_READY;
  const password = String(formData.get('password') || '');
  if (password.length < 8) return { error: 'Use a password of at least 8 characters.' };
  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({ password });
  if (error) return { error: 'Your reset link has expired. Request a new one.' };
  redirect('/dashboard');
}

export async function signOut() {
  const supabase = await createClient();
  if (supabase) await supabase.auth.signOut();
  redirect('/login');
}
