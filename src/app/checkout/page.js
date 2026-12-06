import { redirect } from 'next/navigation';
import Screen from "@/screens/Checkout";
import { getCourse, ngn, usd } from '@/lib/catalog';
import { getSession } from '@/lib/session';
import { hasSupabase } from '@/lib/config';

export const dynamic = "force-dynamic";
export const metadata = { title: "Checkout" };

export default async function Page({ searchParams }) {
  const sp = await searchParams;
  if (!hasSupabase) return <Screen />;
  const { supabase, user, profile } = await getSession();
  if (!user) redirect(`/login?next=${encodeURIComponent('/checkout' + (sp.c ? `?c=${sp.c}` : ''))}`);
  const detail = await getCourse(sp.c);
  if (!detail || detail.notFound) redirect('/courses');
  if (detail.enrolled) redirect(detail.course.href.replace('/courses/detail', '/learn'));
  const { data: rate } = await supabase.from('settings').select('value').eq('key', 'exchange').maybeSingle();
  const { data: row } = await supabase.from('courses').select('price_usd, was_usd, price_ngn, was_ngn').eq('id', detail.course.id).single();
  const r = Number(rate?.value?.usd_to_ngn) || 1600;
  const nPrice = row.price_ngn ?? (row.price_usd != null ? Math.round((row.price_usd * r) / 100) * 100 : null);
  const nWas = row.was_ngn ?? (row.was_usd != null ? Math.round((row.was_usd * r) / 100) * 100 : null);
  const c = detail.course;
  return (
    <Screen
      order={{
        courseId: c.id,
        slug: c.slug,
        code: c.code,
        meta: [c.code, c.catL, c.level].filter(Boolean).join(' · '),
        title: c.title,
        by: `By ${detail.tutor?.full_name || 'Flymatas Varsity faculty'}`,
        tint: c.tint,
        onSale: c.onSale,
        prices: {
          ngn: { amount: nPrice, label: ngn(nPrice), was: nWas && nWas > nPrice ? ngn(nWas) : '' },
          usd: { amount: row.price_usd, label: usd(row.price_usd), was: row.was_usd && row.was_usd > row.price_usd ? usd(row.was_usd) : '' },
        },
      }}
      me={{ name: profile?.full_name || '', email: user.email }}
    />
  );
}
