import 'server-only';
import { fmtMoney, fmtDate } from '@/lib/student';

const mine = (q, me) => (me.role === 'admin' ? q : q.eq('tutor_id', me.id));

export async function myTeaching(supabase, me) {
  const { data } = await mine(
    supabase.from('courses').select('id, slug, code, title, status, review_note, updated_at, price_usd, lessons(count)').order('updated_at', { ascending: false }),
    me
  );
  const ids = (data || []).map((c) => c.id);
  const { data: enr } = ids.length ? await supabase.from('enrollments').select('course_id').in('course_id', ids) : { data: [] };
  const learners = {};
  (enr || []).forEach((e) => { learners[e.course_id] = (learners[e.course_id] || 0) + 1; });
  return (data || []).map((c) => ({
    id: c.id, slug: c.slug, code: c.code, title: c.title, status: c.status, note: c.review_note,
    lessons: c.lessons?.[0]?.count ?? 0, learners: learners[c.id] || 0, price: c.price_usd != null ? `$${c.price_usd}` : '—', updated: fmtDate(c.updated_at),
  }));
}

export async function builderCourse(supabase, slug) {
  if (!slug) return null;
  const { data: c } = await supabase
    .from('courses')
    .select('*, modules(id, position, title, lessons(id, position, title, kind, duration_label, is_preview, lesson_content(video_url, body, resource_path), quizzes(id)))')
    .eq('slug', slug)
    .maybeSingle();
  if (!c) return null;
  const one = (x) => (Array.isArray(x) ? x[0] : x) || null;
  return {
    id: c.id, slug: c.slug, code: c.code, title: c.title, subtitle: c.subtitle || '', description: c.description || '',
    category: c.category, level: c.level, duration_label: c.duration_label || '', status: c.status, review_note: c.review_note,
    price_usd: c.price_usd ?? '', was_usd: c.was_usd ?? '', price_ngn: c.price_ngn ?? '', has_certificate: c.has_certificate,
    outcomes: (c.outcomes || []).join('\n'), requirements: (c.requirements || []).join('\n'), cover_url: c.cover_url,
    modules: (c.modules || []).sort((a, b) => a.position - b.position).map((m) => ({
      id: m.id, title: m.title,
      lessons: (m.lessons || []).sort((a, b) => a.position - b.position).map((l) => {
        const lc = one(l.lesson_content);
        return {
          id: l.id, title: l.title, kind: l.kind, duration_label: l.duration_label || '', is_preview: l.is_preview,
          video_url: lc?.video_url || '', body: lc?.body || '', file: lc?.resource_path ? lc.resource_path.split('/').pop() : null,
          quizId: one(l.quizzes)?.id || null,
        };
      }),
    })),
  };
}

export async function quizzesFor(supabase, me, quizId) {
  const courses = await myTeaching(supabase, me);
  const ids = courses.map((c) => c.id);
  const { data: qs } = ids.length
    ? await supabase.from('quizzes').select('id, title, pass_mark, course_id, quiz_questions(count)').in('course_id', ids).order('created_at')
    : { data: [] };
  const list = (qs || []).map((q) => ({ id: q.id, title: q.title, count: q.quiz_questions?.[0]?.count ?? 0, course: courses.find((c) => c.id === q.course_id)?.code || '' }));
  const pick = quizId || list[0]?.id;
  let quiz = null;
  if (pick) {
    const { data: q } = await supabase.from('quizzes').select('id, title, pass_mark, course_id, quiz_questions(id, position, prompt, options, explanation, quiz_answer_keys(correct_index))').eq('id', pick).maybeSingle();
    if (q) {
      const { data: att } = await supabase.from('quiz_attempts').select('score, passed').eq('quiz_id', q.id);
      quiz = {
        id: q.id, title: q.title, pass_mark: q.pass_mark,
        course: courses.find((c) => c.id === q.course_id)?.code || '',
        attempts: att?.length || 0,
        passRate: att?.length ? Math.round((100 * att.filter((a) => a.passed).length) / att.length) : null,
        questions: (q.quiz_questions || []).sort((a, b) => a.position - b.position).map((x) => ({
          prompt: x.prompt, options: Array.isArray(x.options) ? x.options : [], explanation: x.explanation || '',
          correct: (Array.isArray(x.quiz_answer_keys) ? x.quiz_answer_keys[0] : x.quiz_answer_keys)?.correct_index ?? 0,
        })),
      };
    }
  }
  return { list, quiz };
}

export async function studentsFor(supabase, me) {
  const courses = await myTeaching(supabase, me);
  const ids = courses.map((c) => c.id);
  if (!ids.length) return { rows: [], attempts: [] };
  const [{ data: enr }, { data: prog }, { data: att }] = await Promise.all([
    supabase.from('enrollments').select('user_id, course_id, status, enrolled_at, profiles(full_name, email)').in('course_id', ids).order('enrolled_at', { ascending: false }),
    supabase.from('lesson_progress').select('user_id, course_id').in('course_id', ids),
    supabase.from('quiz_attempts').select('score, passed, created_at, user_id, quizzes!inner(title, course_id)').in('quizzes.course_id', ids).order('created_at', { ascending: false }).limit(200),
  ]);
  const done = {};
  (prog || []).forEach((p) => { const k = `${p.user_id}:${p.course_id}`; done[k] = (done[k] || 0) + 1; });
  const names = {};
  const rows = (enr || []).map((e) => {
    const c = courses.find((x) => x.id === e.course_id);
    names[e.user_id] = e.profiles?.full_name || e.profiles?.email;
    const d = done[`${e.user_id}:${e.course_id}`] || 0;
    return {
      key: `${e.user_id}:${e.course_id}`, name: e.profiles?.full_name || '—', email: e.profiles?.email || '', course: c?.code || '',
      progress: c?.lessons ? Math.round((100 * d) / c.lessons) : 0, status: e.status, since: fmtDate(e.enrolled_at),
    };
  });
  const attempts = (att || []).map((a, i) => ({ key: i, name: names[a.user_id] || 'Student', quiz: a.quizzes?.title, score: a.score, passed: a.passed, date: fmtDate(a.created_at) }));
  return { rows, attempts };
}

export async function earningsFor(supabase) {
  const [{ data: stats }, { data: sales }, { data: payouts }] = await Promise.all([
    supabase.rpc('tutor_stats'),
    supabase.rpc('tutor_sales'),
    supabase.from('payouts').select('*').order('created_at', { ascending: false }),
  ]);
  return {
    stats: stats || {},
    sales: (sales || []).map((x, i) => ({ key: i, date: fmtDate(x.sold_at), code: x.code, title: x.title, price: fmtMoney(x.price, x.currency), share: fmtMoney(x.share, x.currency), buyer: x.buyer })),
    payouts: (payouts || []).map((p) => ({ key: p.id, amount: fmtMoney(p.amount, p.currency), period: p.period || '—', status: p.status, date: fmtDate(p.paid_at || p.created_at) })),
  };
}
