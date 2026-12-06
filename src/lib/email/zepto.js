import 'server-only';

// ZeptoMail transactional email (https://www.zoho.com/zeptomail/help/api/email-sending.html).
// ZEPTOMAIL_TOKEN is the "Send Mail" token from the Mail Agent, with or without the
// "Zoho-enczapikey " prefix. Use ZEPTOMAIL_API_URL for a regional data centre
// (for example https://api.zeptomail.eu/v1.1/email).
const API_URL = process.env.ZEPTOMAIL_API_URL || 'https://api.zeptomail.com/v1.1/email';

export const emailEnabled = Boolean(process.env.ZEPTOMAIL_TOKEN && process.env.ZEPTOMAIL_FROM);

export async function sendEmail({ to, subject, html, text, replyTo }) {
  const recipients = (Array.isArray(to) ? to : [to]).filter(Boolean).map((r) =>
    typeof r === 'string' ? { email_address: { address: r } } : { email_address: { address: r.email, name: r.name } }
  );
  if (!recipients.length) return { ok: false, skipped: 'no recipient' };
  if (!emailEnabled) {
    console.info(`[email skipped: ZeptoMail not configured] ${subject} → ${recipients.map((r) => r.email_address.address).join(', ')}`);
    return { ok: false, skipped: 'not configured' };
  }
  const token = process.env.ZEPTOMAIL_TOKEN.replace(/^Zoho-enczapikey\s+/i, '');
  const body = {
    from: { address: process.env.ZEPTOMAIL_FROM, name: process.env.ZEPTOMAIL_FROM_NAME || 'Flymatas Aviation Varsity' },
    to: recipients,
    subject,
    htmlbody: html,
    ...(text ? { textbody: text } : {}),
    ...(replyTo ? { reply_to: [{ address: replyTo }] } : {}),
  };
  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json', Authorization: `Zoho-enczapikey ${token}` },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      console.error('[email failed]', res.status, await res.text().catch(() => ''));
      return { ok: false, status: res.status };
    }
    return { ok: true };
  } catch (err) {
    // Email never blocks the user's action.
    console.error('[email error]', err);
    return { ok: false, error: String(err) };
  }
}
