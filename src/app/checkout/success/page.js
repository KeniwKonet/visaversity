import Screen from "@/screens/OrderSuccess";
import { area, ANY } from '@/lib/me';
import { studentStats, STATUS, fmtMoney, fmtDate } from '@/lib/student';

export const dynamic = "force-dynamic";
export const metadata = { title: "Purchases" };

export default async function Page({ searchParams }) {
  const sp = await searchParams;
  const a = await area(ANY, '/checkout/success');
  if (a.demo) return <Screen />;
  const { supabase, me } = a;
  const [{ data: orders }, stats, { data: bank }] = await Promise.all([
    supabase.from('orders').select('id, ref, status, currency, total, payer_name, proof_path, admin_note, created_at, order_items(courses(title, slug))').eq('user_id', me.id).order('created_at', { ascending: false }),
    studentStats(supabase, me.id),
    supabase.from('settings').select('value').eq('key', 'bank').maybeSingle(),
  ]);
  const list = orders || [];
  const pick = list.find((o) => o.id === sp.order) || list[0];
  const titles = (o) => (o.order_items || []).map((i) => i.courses?.title).filter(Boolean).join(', ');
  const order = pick && {
    id: pick.id,
    ref: pick.ref,
    status: pick.status,
    statusLabel: STATUS[pick.status]?.label,
    statusColor: STATUS[pick.status]?.color,
    currency: pick.currency,
    total: fmtMoney(pick.total, pick.currency),
    courses: titles(pick),
    payer: pick.payer_name,
    hasProof: Boolean(pick.proof_path),
    adminNote: pick.admin_note,
    bank: bank?.value || null,
    learnHref: `/learn?c=${encodeURIComponent(pick.order_items?.[0]?.courses?.slug || '')}`,
  };
  return (
    <Screen
      me={me}
      stats={stats}
      order={order || undefined}
      orders={list.map((o) => ({
        id: o.ref,
        course: titles(o),
        date: fmtDate(o.created_at),
        amt: fmtMoney(o.total, o.currency),
        st: STATUS[o.status]?.label,
        c: STATUS[o.status]?.color,
        href: `/checkout/success?order=${o.id}`,
      }))}
    />
  );
}
