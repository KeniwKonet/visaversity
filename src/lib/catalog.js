import 'server-only';
import { createClient, createPublicClient } from '@/lib/supabase/server';

const HERO_CAT = { visa: '#86D5FF', pof: '#FFB3C2', japa: '#A9C1F5', career: '#F8D27A' };

export const usd = (n) => (n == null ? null : `$${Number(n) % 1 ? Number(n).toFixed(2) : Number(n)}`);
export const ngn = (n) => (n == null ? null : `₦${Number(n).toLocaleString('en-NG', { maximumFractionDigits: 0 })}`);

// DB row → the shape every course card in the design expects.
export function toCard(row) {
  const cat = row.categories || {};
  const price = usd(row.price_usd);
  const was = row.was_usd && row.price_usd && Number(row.was_usd) > Number(row.price_usd) ? usd(row.was_usd) : '';
  const off = was ? `−${Math.round((1 - row.price_usd / row.was_usd) * 100)}%` : '';
  return {
    id: row.id,
    slug: row.slug,
    href: `/courses/detail?c=${encodeURIComponent(row.slug)}`,
    code: row.code,
    title: row.title,
    cat: row.category,
    catL: cat.label || row.category,
    heroCat: HERO_CAT[row.category] || '#86D5FF',
    level: row.level,
    dur: row.duration_label || 'Self-paced',
    price: price || 'Coming soon',
    onSale: price != null,
    was,
    off,
    hasWas: Boolean(was),
    tint: cat.tint || '#E7F0FF',
    bar: cat.bar || '#2CCBF5',
    icon: cat.icon || '',
    cert: row.has_certificate,
    featured: row.featured,
  };
}

const CARD_FIELDS = 'id, slug, code, title, category, level, duration_label, price_usd, was_usd, price_ngn, has_certificate, featured, published_at, categories(label, tint, bar, icon)';

export async function getCatalog() {
  const supabase = createPublicClient();
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('courses')
    .select(CARD_FIELDS)
    .eq('status', 'published')
    .order('featured', { ascending: false })
    .order('code');
  if (error) {
    console.error('[catalog]', error.message);
    return null;
  }
  return data.map(toCard);
}

export async function getCategories() {
  const supabase = createPublicClient();
  if (!supabase) return null;
  const { data } = await supabase.from('categories').select('slug, label').order('position');
  return data || null;
}

// Course page: outline, instructor, reviews and whether the visitor already owns it.
export async function getCourse(slug) {
  const supabase = await createClient();
  if (!supabase) return null;
  let q = supabase.from('courses').select(`*, categories(label, tint, bar, icon), modules(id, position, title, lessons(id, position, title, kind, duration_label, is_preview))`);
  q = slug ? q.eq('slug', slug) : q.eq('status', 'published').order('featured', { ascending: false }).limit(1);
  const { data: rows, error } = await q;
  const row = rows?.[0];
  if (error || !row) return error ? null : { notFound: true };

  const [{ data: tutor }, { data: reviews }, { count: learners }, { data: auth }] = await Promise.all([
    row.tutor_id ? supabase.from('instructors').select('*').eq('id', row.tutor_id).maybeSingle() : Promise.resolve({ data: null }),
    supabase.from('reviews').select('rating, body, created_at').eq('course_id', row.id).order('created_at', { ascending: false }).limit(6),
    supabase.rpc('course_learner_count', { p_course: row.id }).then((r) => ({ count: r.data ?? null })),
    supabase.auth.getUser(),
  ]);
  let enrolled = false;
  if (auth?.user) {
    const { data: e } = await supabase.from('enrollments').select('id').eq('course_id', row.id).eq('user_id', auth.user.id).neq('status', 'revoked').maybeSingle();
    enrolled = Boolean(e);
  }
  const modules = (row.modules || [])
    .sort((a, b) => a.position - b.position)
    .map((m, i) => ({
      id: m.id,
      code: `M${i + 1}`,
      title: m.title,
      lessons: (m.lessons || []).sort((a, b) => a.position - b.position),
    }));
  const rating = reviews?.length ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : null;
  return {
    course: { ...toCard(row), subtitle: row.subtitle, description: row.description, outcomes: row.outcomes, requirements: row.requirements, priceNgn: ngn(row.price_ngn), status: row.status },
    modules,
    lessonCount: modules.reduce((s, m) => s + m.lessons.length, 0),
    tutor,
    reviews: reviews || [],
    rating,
    learners,
    enrolled,
  };
}
