'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { getSession } from '@/lib/session';
import { ADMIN_EMAIL } from '@/lib/config';
import { sendEmail } from '@/lib/email/zepto';
import { orderPlacedEmail, paymentSubmittedAdminEmail } from '@/lib/email/templates';

export async function previewCoupon(code) {
  const { supabase } = await getSession();
  if (!supabase || !code?.trim()) return { error: 'Enter a coupon code.' };
  const { data, error } = await supabase.rpc('check_coupon', { p_code: code.trim() });
  if (error || !data) return { error: 'That coupon is not valid.' };
  return { ok: true, percent: data, message: `${data}% off applied.` };
}

export async function placeOrder(_prev, formData) {
  const { supabase, user, profile } = await getSession();
  if (!supabase) return { error: 'Checkout is not switched on yet.' };
  if (!user) redirect(`/login?next=${encodeURIComponent('/checkout?c=' + (formData.get('course') || ''))}`);
  const courseId = String(formData.get('courseId') || '');
  const currency = formData.get('currency') === 'usd' ? 'usd' : 'ngn';
  const coupon = String(formData.get('coupon') || '').trim() || null;
  if (!courseId) return { error: 'Pick a course first.' };

  const { data: order, error } = await supabase.rpc('create_order', { p_course_ids: [courseId], p_currency: currency, p_coupon: coupon });
  if (error) return { error: error.message.replace(/^.*?:\s*/, '') || 'We could not place your order.' };

  const [{ data: items }, { data: bank }] = await Promise.all([
    supabase.from('order_items').select('price, courses(title)').eq('order_id', order.id),
    supabase.from('settings').select('value').eq('key', 'bank').maybeSingle(),
  ]);
  await sendEmail({
    to: { email: user.email, name: profile?.full_name },
    ...orderPlacedEmail({ name: profile?.full_name?.split(' ')[0], order, items: (items || []).map((i) => ({ title: i.courses?.title, price: i.price })), bank: bank?.value }),
  });
  redirect(`/checkout/success?order=${order.id}`);
}

export async function submitPayment(_prev, formData) {
  const { supabase, user, profile } = await getSession();
  if (!supabase || !user) return { error: 'Please log in again.' };
  const orderId = String(formData.get('orderId') || '');
  const payer = String(formData.get('payer') || '').trim();
  const note = String(formData.get('note') || '').trim() || null;
  const file = formData.get('proof');
  if (!payer) return { error: 'Enter the name on the account you paid from.' };

  let proofPath = null;
  if (file && typeof file === 'object' && file.size > 0) {
    if (file.size > 5 * 1024 * 1024) return { error: 'The receipt must be under 5 MB.' };
    if (!/^(image\/|application\/pdf)/.test(file.type)) return { error: 'Upload a photo or PDF of the receipt.' };
    const ext = (file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '');
    proofPath = `${user.id}/${orderId}-${Date.now()}.${ext}`;
    const { error: upErr } = await supabase.storage.from('payment-proofs').upload(proofPath, file, { contentType: file.type, upsert: false });
    if (upErr) return { error: 'The receipt did not upload. Try again or send it by email.' };
  }

  const { data: order, error } = await supabase.rpc('submit_payment', { p_order: orderId, p_payer: payer, p_proof_path: proofPath, p_note: note });
  if (error) return { error: 'We could not update this order.' };
  await sendEmail({ to: ADMIN_EMAIL, replyTo: user.email, ...paymentSubmittedAdminEmail({ order, buyer: `${profile?.full_name || ''} <${user.email}>` }) });
  revalidatePath('/checkout/success');
  return { ok: true, message: 'Thanks! We are checking the payment and will email you once your course is unlocked.' };
}
