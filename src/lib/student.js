import 'server-only';

export async function studentStats(supabase, uid) {
  const [{ count: courses }, { count: done }, { count: certs }] = await Promise.all([
    supabase.from('enrollments').select('id', { count: 'exact', head: true }).eq('user_id', uid).neq('status', 'revoked'),
    supabase.from('lesson_progress').select('lesson_id', { count: 'exact', head: true }).eq('user_id', uid),
    supabase.from('certificates').select('id', { count: 'exact', head: true }).eq('user_id', uid),
  ]);
  return [
    { value: courses ?? 0, top: 'courses', bottom: 'enrolled' },
    { value: done ?? 0, top: 'lessons', bottom: 'completed' },
    { value: certs ?? 0, top: 'certificates', bottom: 'earned' },
  ];
}

export const STATUS = {
  pending: { label: 'Awaiting payment', color: '#F5B82C' },
  awaiting_confirmation: { label: 'Checking payment', color: '#255BD9' },
  paid: { label: 'Paid', color: '#2CCBF5' },
  rejected: { label: 'Not confirmed', color: '#FD6886' },
  cancelled: { label: 'Cancelled', color: '#8A90A0' },
  refunded: { label: 'Refunded', color: '#8A90A0' },
};

export const fmtMoney = (n, cur) =>
  cur === 'usd' ? `$${Number(n).toFixed(2)}` : `₦${Math.round(Number(n)).toLocaleString('en-NG')}`;
export const fmtDate = (d) => (d ? new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '');
