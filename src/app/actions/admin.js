'use server';

import { getSession } from '@/lib/session';
import { sendEmail } from '@/lib/email/zepto';
import { orderConfirmedEmail, orderRejectedEmail, tutorApprovedEmail, coursePublishedEmail } from '@/lib/email/templates';

// Every action re-checks the role on the server; RLS and the RPCs check again in the database.
async function admin() {
  const s = await getSession();
  if (!s.supabase || s.profile?.role !== 'admin') return { error: 'Admins only.' };
  return s;
}
const fail = (error, fallback) => ({ error: error?.message?.replace(/^.*?:\s*/, '') || fallback });

export async function confirmOrder(orderId, note) {
  const s = await admin(); if (s.error) return s;
  const { data: order, error } = await s.supabase.rpc('confirm_order', { p_order: orderId, p_note: note || null });
  if (error) return fail(error, 'Could not confirm.');
  const [{ data: buyer }, { data: items }] = await Promise.all([
    s.supabase.from('profiles').select('email, full_name').eq('id', order.user_id).single(),
    s.supabase.from('order_items').select('courses(title)').eq('order_id', order.id),
  ]);
  if (buyer) await sendEmail({ to: { email: buyer.email, name: buyer.full_name }, ...orderConfirmedEmail({ name: buyer.full_name?.split(' ')[0], order, items: (items || []).map((i) => ({ title: i.courses?.title })) }) });
  return { ok: true };
}

export async function rejectOrder(orderId, note) {
  const s = await admin(); if (s.error) return s;
  const { data: order, error } = await s.supabase.rpc('reject_order', { p_order: orderId, p_note: note || null });
  if (error) return fail(error, 'Could not reject.');
  const { data: buyer } = await s.supabase.from('profiles').select('email, full_name').eq('id', order.user_id).single();
  if (buyer) await sendEmail({ to: { email: buyer.email, name: buyer.full_name }, ...orderRejectedEmail({ name: buyer.full_name?.split(' ')[0], order, note }) });
  return { ok: true };
}

export async function proofLink(path) {
  const s = await admin(); if (s.error) return s;
  const { data, error } = await s.supabase.storage.from('payment-proofs').createSignedUrl(path, 600);
  return error ? { error: 'Receipt not found.' } : { ok: true, url: data.signedUrl };
}

export async function setCourseStatus(courseId, status, note) {
  const s = await admin(); if (s.error) return s;
  if (!['draft', 'pending', 'published', 'archived'].includes(status)) return { error: 'Unknown status.' };
  const { data: c, error } = await s.supabase.from('courses').update({ status, review_note: note || null }).eq('id', courseId).select('title, slug, tutor_id').single();
  if (error) return fail(error, 'Could not update the course.');
  if (status === 'published' && c.tutor_id) {
    const { data: t } = await s.supabase.from('profiles').select('email, full_name').eq('id', c.tutor_id).single();
    if (t) await sendEmail({ to: { email: t.email, name: t.full_name }, ...coursePublishedEmail({ name: t.full_name?.split(' ')[0], title: c.title, slug: c.slug }) });
  }
  return { ok: true };
}

export async function setFeatured(courseId, featured) {
  const s = await admin(); if (s.error) return s;
  const { error } = await s.supabase.from('courses').update({ featured: Boolean(featured) }).eq('id', courseId);
  return error ? fail(error, 'Could not update.') : { ok: true };
}

export async function assignTutor(courseId, tutorId) {
  const s = await admin(); if (s.error) return s;
  const { error } = await s.supabase.from('courses').update({ tutor_id: tutorId || null }).eq('id', courseId);
  return error ? fail(error, 'Could not assign.') : { ok: true };
}

export async function setUserRole(userId, role) {
  const s = await admin(); if (s.error) return s;
  if (!['student', 'tutor', 'admin'].includes(role)) return { error: 'Unknown role.' };
  if (userId === s.user.id && role !== 'admin') return { error: 'You cannot remove your own admin access.' };
  const { error } = await s.supabase.from('profiles').update({ role }).eq('id', userId);
  return error ? fail(error, 'Could not change the role.') : { ok: true };
}

export async function reviewApplication(appId, approve) {
  const s = await admin(); if (s.error) return s;
  const { data: app, error } = await s.supabase.rpc('review_tutor_application', { p_id: appId, p_approve: Boolean(approve) });
  if (error) return fail(error, 'Could not update the application.');
  if (approve) await sendEmail({ to: { email: app.email, name: app.name }, ...tutorApprovedEmail({ name: app.name?.split(' ')[0] }) });
  return { ok: true };
}

export async function enrolManually(email, courseId) {
  const s = await admin(); if (s.error) return s;
  const { data: u } = await s.supabase.from('profiles').select('id').ilike('email', String(email).trim()).maybeSingle();
  if (!u) return { error: 'No account with that email.' };
  const { error } = await s.supabase.from('enrollments').upsert({ user_id: u.id, course_id: courseId, status: 'active' }, { onConflict: 'user_id,course_id' });
  return error ? fail(error, 'Could not enrol.') : { ok: true };
}

export async function setMessageStatus(id, status) {
  const s = await admin(); if (s.error) return s;
  const { error } = await s.supabase.from('contact_messages').update({ status }).eq('id', id);
  return error ? fail(error, 'Could not update.') : { ok: true };
}

export async function saveCoupon(form) {
  const s = await admin(); if (s.error) return s;
  const code = String(form.code || '').trim().toUpperCase();
  const pct = Number(form.percent);
  if (!/^[A-Z0-9_-]{3,30}$/.test(code)) return { error: 'Use 3–30 letters or numbers for the code.' };
  if (!(pct >= 1 && pct <= 100)) return { error: 'Discount must be 1–100%.' };
  const { error } = await s.supabase.from('coupons').upsert({
    code, percent_off: pct, max_uses: form.maxUses ? Number(form.maxUses) : null,
    expires_at: form.expires ? new Date(form.expires).toISOString() : null, active: true,
  });
  return error ? fail(error, 'Could not save the coupon.') : { ok: true };
}

export async function toggleCoupon(code, active) {
  const s = await admin(); if (s.error) return s;
  const { error } = await s.supabase.from('coupons').update({ active: Boolean(active) }).eq('code', code);
  return error ? fail(error, 'Could not update.') : { ok: true };
}

export async function savePost(form) {
  const s = await admin(); if (s.error) return s;
  const title = String(form.title || '').trim();
  if (!title) return { error: 'Add a title.' };
  const slug = (form.slug || title).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80);
  const row = { slug, title, excerpt: form.excerpt || null, body: form.body || null, tag: form.tag || null, status: form.publish ? 'published' : 'draft', author_id: s.user.id };
  if (form.publish) row.published_at = form.published_at || new Date().toISOString();
  const q = form.id ? s.supabase.from('blog_posts').update(row).eq('id', form.id) : s.supabase.from('blog_posts').insert(row);
  const { error } = await q;
  return error ? fail(error, 'Could not save the post.') : { ok: true };
}

export async function deletePost(id) {
  const s = await admin(); if (s.error) return s;
  const { error } = await s.supabase.from('blog_posts').delete().eq('id', id);
  return error ? fail(error, 'Could not delete.') : { ok: true };
}

export async function savePayout(form) {
  const s = await admin(); if (s.error) return s;
  const amount = Number(form.amount);
  if (!form.tutorId || !(amount > 0)) return { error: 'Pick a tutor and an amount.' };
  const { error } = await s.supabase.from('payouts').insert({ tutor_id: form.tutorId, amount, currency: form.currency === 'usd' ? 'usd' : 'ngn', period: form.period || null, status: 'scheduled' });
  return error ? fail(error, 'Could not save.') : { ok: true };
}

export async function markPayoutPaid(id) {
  const s = await admin(); if (s.error) return s;
  const { error } = await s.supabase.from('payouts').update({ status: 'paid', paid_at: new Date().toISOString() }).eq('id', id);
  return error ? fail(error, 'Could not update.') : { ok: true };
}

const SETTING_KEYS = ['bank', 'exchange', 'payouts', 'contact', 'certificate'];
export async function saveSetting(key, value) {
  const s = await admin(); if (s.error) return s;
  if (!SETTING_KEYS.includes(key)) return { error: 'Unknown setting.' };
  const { error } = await s.supabase.from('settings').upsert({ key, value, updated_at: new Date().toISOString() });
  return error ? fail(error, 'Could not save.') : { ok: true };
}
