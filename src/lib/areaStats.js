import 'server-only';

const naira = (n) => `₦${(Number(n) || 0) >= 1e6 ? ((Number(n) || 0) / 1e6).toFixed(1) + 'm' : Math.round(Number(n) || 0).toLocaleString('en-NG')}`;

// The three summary figures in the admin header.
export async function adminStats(supabase) {
  const { data: s } = await supabase.rpc('admin_stats');
  if (!s) return undefined;
  return [
    { value: s.orders_waiting ?? 0, top: 'payments', bottom: 'to check' },
    { value: s.students ?? 0, top: 'students', bottom: 'registered' },
    { value: naira(s.revenue_ngn), top: 'revenue', bottom: 'confirmed' },
  ];
}

// The three summary figures in the tutor header.
export async function tutorStats(supabase) {
  const { data: s } = await supabase.rpc('tutor_stats');
  if (!s) return undefined;
  return [
    { value: s.live ?? 0, top: 'courses', bottom: 'live' },
    { value: s.students ?? 0, top: 'students', bottom: 'enrolled' },
    { value: naira(s.earned_ngn), top: 'earned', bottom: `${s.share_percent}% share` },
  ];
}
