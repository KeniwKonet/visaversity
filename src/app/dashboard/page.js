import Screen from "@/screens/Dashboard";
import { area, ANY } from '@/lib/me';
import { myCourses } from '@/lib/student';
import { getCatalog } from '@/lib/catalog';

export const dynamic = "force-dynamic";
export const metadata = { title: "Flight deck" };

function greeting() {
  const h = Number(new Date().toLocaleString('en-GB', { hour: 'numeric', hour12: false, timeZone: 'Africa/Lagos' }));
  return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
}

export default async function Page() {
  const a = await area(ANY, '/dashboard');
  if (a.demo) return <Screen />;
  const [list, catalog] = await Promise.all([myCourses(a.supabase, a.me.id), getCatalog()]);
  const going = list.find((c) => !c.finished && c.next);
  const owned = new Set(list.map((c) => c.id));
  const dash = {
    greeting: greeting(),
    first: (a.me.name || '').split(' ')[0] || 'traveller',
    hasCourses: list.length > 0,
    stats: {
      enrolled: list.length,
      completed: list.filter((c) => c.finished).length,
      lessons: list.reduce((n, c) => n + c.done, 0),
      certs: list.filter((c) => c.cert).length,
    },
    resume: going && {
      code: going.code,
      title: going.title,
      where: `Module ${going.next.mi + 1} · Lesson ${going.next.li + 1}: ${going.next.title}`,
      pct: going.pct,
      left: `${going.total - going.done} lessons left`,
      href: going.learnHref,
      nextTitle: going.next.title,
      nextMeta: `Module ${going.next.mi + 1} · Lesson ${going.next.li + 1}`,
    },
    gauges: list.slice(0, 6).map((c) => ({
      code: c.code, title: c.title, p: c.pct, color: c.bar,
      status: c.finished ? 'Landed · complete' : `${c.done}/${c.total} lessons`,
      href: c.finished ? `/certificate?course=${encodeURIComponent(c.slug)}` : c.learnHref,
    })),
    certs: list.filter((c) => c.cert).map((c) => ({ code: c.code, title: c.title, href: `/certificate?code=${encodeURIComponent(c.cert)}` })),
    recs: (catalog || []).filter((c) => !owned.has(c.id) && c.onSale).slice(0, 2).map((c) => ({ meta: `${c.code} · ${c.dur}`, title: c.title, price: c.price, href: c.href })),
  };
  return <Screen dash={dash} />;
}
