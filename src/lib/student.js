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

// Every course the student owns, with progress and the next lesson to open.
export async function myCourses(supabase, uid) {
  const { data: enr } = await supabase
    .from('enrollments')
    .select('status, enrolled_at, courses(id, slug, code, title, duration_label, categories(bar), modules(position, title, lessons(id, position, title)))')
    .eq('user_id', uid)
    .neq('status', 'revoked')
    .order('enrolled_at', { ascending: false });
  const ids = (enr || []).map((e) => e.courses?.id).filter(Boolean);
  const [{ data: prog }, { data: certs }] = await Promise.all([
    ids.length ? supabase.from('lesson_progress').select('lesson_id, course_id').eq('user_id', uid).in('course_id', ids) : { data: [] },
    supabase.from('certificates').select('course_id, code').eq('user_id', uid),
  ]);
  const doneSet = new Set((prog || []).map((p) => p.lesson_id));
  return (enr || [])
    .filter((e) => e.courses)
    .map((e) => {
      const c = e.courses;
      const mods = (c.modules || []).sort((a, b) => a.position - b.position);
      const flat = [];
      mods.forEach((m, mi) => (m.lessons || []).sort((a, b) => a.position - b.position).forEach((l, li) => flat.push({ ...l, mi, li })));
      const done = flat.filter((l) => doneSet.has(l.id)).length;
      const next = flat.find((l) => !doneSet.has(l.id));
      const pct = flat.length ? Math.round((100 * done) / flat.length) : 0;
      const cert = (certs || []).find((x) => x.course_id === c.id);
      const finished = flat.length > 0 && done === flat.length;
      return {
        id: c.id, slug: c.slug, code: c.code, title: c.title, bar: c.categories?.bar || '#2CCBF5',
        total: flat.length, done, pct, finished, cert: cert?.code || null, next,
        learnHref: `/learn?c=${encodeURIComponent(c.slug)}${next ? `&l=${next.id}` : ''}`,
      };
    });
}
