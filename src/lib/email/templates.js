import 'server-only';
import { SITE_URL } from '@/lib/config';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const money = (amount, currency) =>
  currency === 'usd'
    ? `$${Number(amount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    : `₦${Number(amount).toLocaleString('en-NG', { maximumFractionDigits: 0 })}`;

// One branded layout: night-sky header, white card, cyan button.
function layout({ title, preheader = '', body, cta }) {
  return `<!doctype html><html><body style="margin:0;background:#EEF2FA;font-family:Outfit,Segoe UI,Arial,sans-serif;color:#0F1518">
<span style="display:none;max-height:0;overflow:hidden">${esc(preheader)}</span>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#EEF2FA;padding:24px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px">
<tr><td style="background:#0B1A4D;background:linear-gradient(135deg,#16307F,#060B1F);border-radius:20px 20px 0 0;padding:28px 32px">
<div style="font:700 13px/1 'Courier New',monospace;letter-spacing:.14em;color:#2CCBF5">FLYMATAS AVIATION VARSITY</div>
<div style="font:600 26px/1.2 Outfit,Arial,sans-serif;color:#FDFDFA;margin-top:12px">${esc(title)}</div>
</td></tr>
<tr><td style="background:#ffffff;border-radius:0 0 20px 20px;padding:28px 32px;font-size:16px;line-height:1.6">
${body}
${cta ? `<p style="margin:28px 0 8px"><a href="${esc(cta.href)}" style="display:inline-block;background:#255BD9;color:#fff;text-decoration:none;font-weight:600;padding:14px 22px;border-radius:10px">${esc(cta.label)}</a></p>` : ''}
</td></tr>
<tr><td style="padding:18px 8px;text-align:center;font-size:12px;color:#5B6478">
Flymatas Aviation Varsity · Learn anything from anywhere<br>
<a href="${SITE_URL}" style="color:#255BD9">${SITE_URL.replace(/^https?:\/\//, '')}</a> · admin@flymatasvarsity.com
</td></tr></table></td></tr></table></body></html>`;
}

const p = (t) => `<p style="margin:0 0 14px">${t}</p>`;
const rows = (items) =>
  `<table role="presentation" width="100%" style="border-collapse:collapse;margin:8px 0 16px">${items
    .map(([k, v]) => `<tr><td style="padding:8px 0;border-bottom:1px solid #E6EAF2;color:#5B6478">${esc(k)}</td><td style="padding:8px 0;border-bottom:1px solid #E6EAF2;text-align:right;font-weight:600">${esc(v)}</td></tr>`)
    .join('')}</table>`;

export function welcomeEmail({ name }) {
  return {
    subject: 'Welcome to Flymatas Aviation Varsity',
    html: layout({
      title: `Welcome aboard, ${name || 'traveller'}`,
      preheader: 'Your account is ready.',
      body: p('Your Varsity account is ready. Browse the courses, enrol in the ones you need and learn at your own pace, from anywhere.') +
        p('Paying is simple: place your order, transfer to our account and upload the receipt. We confirm and unlock your course.'),
      cta: { label: 'Browse courses', href: `${SITE_URL}/courses` },
    }),
  };
}

export function orderPlacedEmail({ name, order, items, bank }) {
  const details = [['Order', order.ref], ...items.map((i) => [i.title, money(i.price, order.currency)])];
  if (Number(order.discount) > 0) details.push(['Discount', `−${money(order.discount, order.currency)}`]);
  details.push(['Total to pay', money(order.total, order.currency)]);
  const bankRows = order.currency === 'ngn'
    ? rows([['Bank', bank?.bank_name], ['Account name', bank?.account_name], ['Account number', bank?.account_number], ['Reference', order.ref]])
    : p(esc(bank?.usd_note || 'Reply to this email for our dollar account details.'));
  return {
    subject: `Order ${order.ref}: how to pay`,
    html: layout({
      title: 'Your order is reserved',
      preheader: `Pay ${money(order.total, order.currency)} to unlock your course.`,
      body: p(`Hi ${esc(name || 'there')}, thanks for your order.`) + rows(details) +
        p('<strong>Pay by bank transfer</strong> and use your order number as the reference:') + bankRows +
        p('Then upload your receipt on the order page so we can confirm it quickly.'),
      cta: { label: 'Upload receipt', href: `${SITE_URL}/checkout/success?order=${order.id}` },
    }),
  };
}

export function paymentSubmittedAdminEmail({ order, buyer }) {
  return {
    subject: `Payment to confirm: ${order.ref} (${money(order.total, order.currency)})`,
    html: layout({
      title: 'A payment is waiting',
      body: rows([['Order', order.ref], ['Buyer', buyer], ['Paid by', order.payer_name || '—'], ['Amount', money(order.total, order.currency)]]) +
        p('Check the bank account, then confirm or reject the order.'),
      cta: { label: 'Open orders', href: `${SITE_URL}/admin/orders` },
    }),
  };
}

export function orderConfirmedEmail({ name, order, items }) {
  return {
    subject: `You're enrolled: ${items.map((i) => i.title).join(', ')}`.slice(0, 140),
    html: layout({
      title: 'Payment confirmed. Start learning.',
      preheader: 'Your course is unlocked.',
      body: p(`Hi ${esc(name || 'there')}, we have confirmed your payment for order ${esc(order.ref)}.`) +
        `<ul style="margin:0 0 14px;padding-left:20px">${items.map((i) => `<li>${esc(i.title)}</li>`).join('')}</ul>` +
        p('Your course is now in My courses. Learn at your own pace on any device.'),
      cta: { label: 'Go to my courses', href: `${SITE_URL}/dashboard/courses` },
    }),
  };
}

export function orderRejectedEmail({ name, order, note }) {
  return {
    subject: `About your order ${order.ref}`,
    html: layout({
      title: "We couldn't confirm your payment",
      body: p(`Hi ${esc(name || 'there')}, we could not match a payment to order ${esc(order.ref)}.`) +
        (note ? p(`<em>${esc(note)}</em>`) : '') +
        p('Reply to this email with your receipt and we will sort it out.'),
      cta: { label: 'Contact us', href: `${SITE_URL}/contact` },
    }),
  };
}

export function contactAckEmail({ name }) {
  return {
    subject: 'We got your message',
    html: layout({
      title: 'Thanks for reaching out',
      body: p(`Hi ${esc(name || 'there')}, your message is with our team. We usually reply within one working day.`),
      cta: { label: 'Browse courses', href: `${SITE_URL}/courses` },
    }),
  };
}

export function contactAdminEmail({ msg }) {
  return {
    subject: `New message: ${msg.subject || msg.name}`,
    html: layout({
      title: 'New contact message',
      body: rows([['From', msg.name], ['Email', msg.email], ['Phone', msg.phone || '—'], ['Subject', msg.subject || '—']]) +
        p(esc(msg.message).replace(/\n/g, '<br>')),
    }),
  };
}

export function tutorApplicationEmail({ name }) {
  return {
    subject: 'Your application to teach on the Varsity',
    html: layout({
      title: 'Application received',
      body: p(`Hi ${esc(name || 'there')}, thanks for applying to teach. Our team reviews every application and will reply by email.`),
    }),
  };
}

export function tutorApplicationAdminEmail({ app }) {
  return {
    subject: `New tutor application: ${app.name}`,
    html: layout({
      title: 'New tutor application',
      body: rows([['Name', app.name], ['Email', app.email], ['Area', app.expertise || '—']]) + p(esc(app.course_idea || '')),
      cta: { label: 'Review applications', href: `${SITE_URL}/admin/users` },
    }),
  };
}

export function tutorApprovedEmail({ name }) {
  return {
    subject: "You're approved to teach on the Varsity",
    html: layout({
      title: 'Welcome to the faculty',
      body: p(`Hi ${esc(name || 'there')}, your tutor account is active. Open the course builder to plan your first course.`) +
        p('If you have not created an account yet, sign up with this email address and your tutor tools will be ready.'),
      cta: { label: 'Open tutor area', href: `${SITE_URL}/tutor` },
    }),
  };
}

export function coursePublishedEmail({ name, title, slug }) {
  return {
    subject: `Your course is live: ${title}`,
    html: layout({
      title: 'Your course is live',
      body: p(`Hi ${esc(name || 'there')}, "${esc(title)}" passed review and is now on the Varsity.`),
      cta: { label: 'View course', href: `${SITE_URL}/courses/detail?c=${encodeURIComponent(slug)}` },
    }),
  };
}

export function certificateEmail({ name, course, code }) {
  return {
    subject: `Your certificate: ${course}`,
    html: layout({
      title: 'Congratulations, you finished!',
      body: p(`Well done, ${esc(name || 'there')}. You completed <strong>${esc(course)}</strong>.`) +
        rows([['Certificate number', code]]) + p('Anyone can check it on our Verify page.'),
      cta: { label: 'View certificate', href: `${SITE_URL}/certificate?code=${encodeURIComponent(code)}` },
    }),
  };
}

export function newsletterWelcomeEmail() {
  return {
    subject: "You're on the Varsity list",
    html: layout({
      title: 'Thanks for subscribing',
      body: p('You will get new courses, visa tips and offers from the Flymatas team. No spam.'),
      cta: { label: 'Browse courses', href: `${SITE_URL}/courses` },
    }),
  };
}
