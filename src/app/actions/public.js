'use server';

import { createPublicClient } from '@/lib/supabase/server';
import { ADMIN_EMAIL } from '@/lib/config';
import { sendEmail } from '@/lib/email/zepto';
import { contactAckEmail, contactAdminEmail, newsletterWelcomeEmail } from '@/lib/email/templates';

const NOT_READY = { error: 'This form is not switched on yet. Email admin@flymatasvarsity.com instead.' };
const isEmail = (e) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e);

export async function sendContact(_prev, formData) {
  const supabase = createPublicClient();
  if (!supabase) return NOT_READY;
  if (formData.get('website')) return { ok: true, message: 'Thanks!' }; // honeypot
  const msg = {
    name: String(formData.get('name') || '').trim().slice(0, 120),
    email: String(formData.get('email') || '').trim().slice(0, 200),
    phone: String(formData.get('phone') || '').trim().slice(0, 40) || null,
    subject: String(formData.get('topic') || '').trim().slice(0, 120) || null,
    message: String(formData.get('message') || '').trim().slice(0, 5000),
  };
  if (!msg.name || !isEmail(msg.email) || msg.message.length < 5) return { error: 'Add your name, a valid email and a short message.' };
  const { error } = await supabase.from('contact_messages').insert(msg);
  if (error) return { error: 'We could not send that. Please try again or email us.' };
  await Promise.all([
    sendEmail({ to: { email: msg.email, name: msg.name }, ...contactAckEmail({ name: msg.name.split(' ')[0] }) }),
    sendEmail({ to: ADMIN_EMAIL, replyTo: msg.email, ...contactAdminEmail({ msg }) }),
  ]);
  return { ok: true, message: 'Message sent. We usually reply within one working day.' };
}

export async function subscribe(_prev, formData) {
  const supabase = createPublicClient();
  if (!supabase) return NOT_READY;
  const email = String(formData.get('email') || '').trim();
  if (!isEmail(email)) return { error: 'Enter a valid email.' };
  const { error } = await supabase.rpc('subscribe_newsletter', { p_email: email, p_name: null, p_source: String(formData.get('source') || 'site') });
  if (error) return { error: 'We could not add you right now. Try again shortly.' };
  await sendEmail({ to: email, ...newsletterWelcomeEmail() });
  return { ok: true, message: 'You’re subscribed. Watch your inbox.' };
}

export async function verifyCertificate(code) {
  const supabase = createPublicClient();
  if (!supabase) return { demo: true };
  const clean = String(code || '').trim();
  if (!clean) return { error: 'Enter a certificate ID.' };
  const { data, error } = await supabase.rpc('verify_certificate', { p_code: clean });
  if (error) return { error: 'We could not check that right now.' };
  if (!data) return { error: `No certificate found with ID ${clean}.` };
  return { ok: true, cert: data };
}
