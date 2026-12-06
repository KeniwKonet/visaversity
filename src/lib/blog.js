import 'server-only';
import { createPublicClient } from '@/lib/supabase/server';

const TINTS = ['#E7F0FF', '#FFF2D9', '#ECEBFF', '#FFE9EE'];
const date = (d) => (d ? new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '');

export async function getPosts() {
  const supabase = createPublicClient();
  if (!supabase) return null;
  const { data } = await supabase.from('blog_posts').select('slug, title, excerpt, tag, published_at').eq('status', 'published').order('published_at', { ascending: false });
  return (data || []).map((p, i) => ({ tag: p.tag || 'News', bg: TINTS[i % 4], meta: `${p.tag || 'News'} · ${date(p.published_at)}`, t: p.title, x: p.excerpt, href: `/blog/${p.slug}` }));
}

export async function getPost(slug) {
  const supabase = createPublicClient();
  if (!supabase) return null;
  const { data } = await supabase.from('blog_posts').select('*').eq('slug', slug).eq('status', 'published').maybeSingle();
  return data ? { ...data, meta: `${data.tag || 'News'} · ${date(data.published_at)}` } : null;
}
