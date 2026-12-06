import 'server-only';
import { STATUS, fmtMoney, fmtDate } from '@/lib/student';

export const orderRow = (o) => ({
  id: o.id,
  ref: o.ref,
  buyer: o.profiles?.full_name || o.profiles?.email || '—',
  email: o.profiles?.email || '',
  courses: (o.order_items || []).map((i) => i.courses?.code || i.courses?.title).filter(Boolean).join(', '),
  amount: fmtMoney(o.total, o.currency),
  status: o.status,
  statusLabel: STATUS[o.status]?.label,
  color: STATUS[o.status]?.color,
  payer: o.payer_name,
  proof: o.proof_path,
  note: o.note,
  date: fmtDate(o.created_at),
});

const ORDER_SELECT = 'id, ref, status, currency, total, payer_name, proof_path, note, created_at, profiles!orders_user_id_fkey(full_name, email), order_items(courses(code, title))';

export async function loadOverview(supabase) {
  const [{ data: stats }, { data: waiting }, { data: msgs }, { data: pending }] = await Promise.all([
    supabase.rpc('admin_stats'),
    supabase.from('orders').select(ORDER_SELECT).in('status', ['awaiting_confirmation', 'pending']).order('created_at', { ascending: false }).limit(8),
    supabase.from('contact_messages').select('*').order('created_at', { ascending: false }).limit(20),
    supabase.from('courses').select('id, code, title, profiles!courses_tutor_id_fkey(full_name)').eq('status', 'pending').limit(8),
  ]);
  return {
    stats: stats || {},
    waiting: (waiting || []).map(orderRow),
    messages: (msgs || []).map((m) => ({ ...m, date: fmtDate(m.created_at) })),
    pending: (pending || []).map((c) => ({ id: c.id, code: c.code, title: c.title, tutor: c.profiles?.full_name || '—' })),
  };
}

export async function loadOrders(supabase) {
  const [{ data: orders }, { data: payouts }, { data: tutors }] = await Promise.all([
    supabase.from('orders').select(ORDER_SELECT).order('created_at', { ascending: false }).limit(300),
    supabase.from('payouts').select('*, profiles(full_name)').order('created_at', { ascending: false }),
    supabase.from('profiles').select('id, full_name, email').in('role', ['tutor', 'admin']).order('full_name'),
  ]);
  return {
    orders: (orders || []).map(orderRow),
    payouts: (payouts || []).map((p) => ({ id: p.id, tutor: p.profiles?.full_name || '—', amount: fmtMoney(p.amount, p.currency), period: p.period || '—', status: p.status, date: fmtDate(p.paid_at || p.created_at) })),
    tutors: tutors || [],
  };
}

export async function loadCourses(supabase) {
  const [{ data: courses }, { data: tutors }, { data: counts }] = await Promise.all([
    supabase.from('courses').select('id, slug, code, title, status, featured, price_usd, updated_at, review_note, tutor_id, profiles!courses_tutor_id_fkey(full_name), lessons(count)').order('updated_at', { ascending: false }),
    supabase.from('profiles').select('id, full_name, email').in('role', ['tutor', 'admin']).order('full_name'),
    supabase.from('enrollments').select('course_id'),
  ]);
  const learners = {};
  (counts || []).forEach((e) => { learners[e.course_id] = (learners[e.course_id] || 0) + 1; });
  return {
    courses: (courses || []).map((c) => ({
      id: c.id, slug: c.slug, code: c.code, title: c.title, status: c.status, featured: c.featured,
      price: c.price_usd != null ? `$${c.price_usd}` : '—', tutor: c.profiles?.full_name || '—', tutorId: c.tutor_id,
      lessons: c.lessons?.[0]?.count ?? 0, learners: learners[c.id] || 0, note: c.review_note, updated: fmtDate(c.updated_at),
    })),
    tutors: tutors || [],
  };
}

export async function loadUsers(supabase) {
  const [{ data: apps }, { data: people }] = await Promise.all([
    supabase.from('tutor_applications').select('*').order('created_at', { ascending: false }),
    supabase.from('profiles').select('id, email, full_name, phone, role, created_at').order('created_at', { ascending: false }).limit(1000),
  ]);
  return {
    apps: (apps || []).map((a) => ({ ...a, date: fmtDate(a.created_at) })),
    people: (people || []).map((p) => ({ ...p, date: fmtDate(p.created_at) })),
  };
}

export async function loadMarketing(supabase) {
  const [{ data: coupons }, { data: posts }, { data: subs }] = await Promise.all([
    supabase.from('coupons').select('*').order('created_at', { ascending: false }),
    supabase.from('blog_posts').select('*').order('created_at', { ascending: false }),
    supabase.from('newsletter_subscribers').select('*').order('created_at', { ascending: false }).limit(2000),
  ]);
  return {
    coupons: (coupons || []).map((c) => ({ ...c, expires: c.expires_at ? fmtDate(c.expires_at) : 'Never' })),
    posts: (posts || []).map((p) => ({ ...p, date: fmtDate(p.published_at || p.created_at) })),
    subs: (subs || []).map((s) => ({ ...s, date: fmtDate(s.created_at) })),
  };
}

export async function loadSettings(supabase) {
  const { data } = await supabase.from('settings').select('key, value');
  const map = Object.fromEntries((data || []).map((r) => [r.key, r.value]));
  const { data: admins } = await supabase.from('profiles').select('id, full_name, email').eq('role', 'admin');
  return { settings: map, admins: admins || [] };
}
