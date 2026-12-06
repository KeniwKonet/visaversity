'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';
import { getSession } from '@/lib/session';

export async function updateProfile(_prev, formData) {
  const { supabase, user } = await getSession();
  if (!supabase || !user) return { error: 'Please log in again.' };
  const first = String(formData.get('first') || '').trim();
  const last = String(formData.get('last') || '').trim();
  if (!first) return { error: 'Enter your first name.' };
  const patch = {
    full_name: `${first} ${last}`.trim().slice(0, 120),
    phone: String(formData.get('phone') || '').trim().slice(0, 40) || null,
    bio: String(formData.get('bio') || '').trim().slice(0, 1000) || null,
  };
  if (formData.has('headline')) patch.headline = String(formData.get('headline') || '').trim().slice(0, 160) || null;
  const file = formData.get('avatar');
  if (file && typeof file === 'object' && file.size > 0) {
    if (!file.type.startsWith('image/') || file.size > 3 * 1024 * 1024) return { error: 'Use an image under 3 MB for your photo.' };
    const path = `${user.id}/avatar-${Date.now()}.${(file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '')}`;
    const { error: upErr } = await supabase.storage.from('avatars').upload(path, file, { contentType: file.type, upsert: true });
    if (upErr) return { error: 'Your photo did not upload. Try a smaller image.' };
    patch.avatar_url = supabase.storage.from('avatars').getPublicUrl(path).data.publicUrl;
  }
  const { error } = await supabase.from('profiles').update(patch).eq('id', user.id);
  if (error) return { error: 'We could not save your profile.' };
  revalidatePath('/', 'layout');
  return { ok: true, message: 'Saved.' };
}

export async function changePassword(_prev, formData) {
  const { user } = await getSession();
  const supabase = await createClient();
  if (!supabase || !user) return { error: 'Please log in again.' };
  const current = String(formData.get('current') || '');
  const next = String(formData.get('next') || '');
  if (next.length < 8) return { error: 'Use a new password of at least 8 characters.' };
  if (next !== String(formData.get('confirm') || '')) return { error: 'The new passwords do not match.' };
  const { error: badPw } = await supabase.auth.signInWithPassword({ email: user.email, password: current });
  if (badPw) return { error: 'Your current password is not right.' };
  const { error } = await supabase.auth.updateUser({ password: next });
  if (error) return { error: 'We could not change your password.' };
  return { ok: true, message: 'Password updated.' };
}

export async function saveNotifications(prefs) {
  const { supabase, user } = await getSession();
  if (!supabase || !user) return { error: 'Please log in again.' };
  const clean = Object.fromEntries(['lessons', 'results', 'offers', 'certificates'].map((k) => [k, Boolean(prefs?.[k])]));
  const { error } = await supabase.from('profiles').update({ notify: clean }).eq('id', user.id);
  return error ? { error: 'Could not save.' } : { ok: true };
}
