import Screen from "@/screens/MyCourses";
import { area, ANY } from '@/lib/me';
import { studentStats, myCourses } from '@/lib/student';

export const dynamic = "force-dynamic";
export const metadata = { title: "My courses" };

export default async function Page() {
  const a = await area(ANY, '/dashboard/courses');
  if (a.demo) return <Screen />;
  const [stats, list] = await Promise.all([studentStats(a.supabase, a.me.id), myCourses(a.supabase, a.me.id)]);
  const courses = list.map((c) => ({
    code: c.code,
    title: c.title,
    mod: c.finished ? 'COMPLETED' : c.next ? `NEXT · M${c.next.mi + 1} · LESSON ${c.next.li + 1}` : 'NOT STARTED',
    bar: c.bar,
    flapc: c.finished ? '#F5B82C' : '#7CF5C4',
    pct: `${c.pct}%`,
    left: c.finished ? (c.cert ? 'certificate ready' : 'claim your certificate') : `${c.total - c.done} lessons left`,
    state: c.finished ? 'Landed' : c.done ? 'In flight' : 'Boarding',
    cta: c.finished ? 'Certificate' : c.done ? 'Continue' : 'Start',
    done: c.finished,
    href: c.finished ? `/certificate?course=${encodeURIComponent(c.slug)}` : c.learnHref,
  }));
  return <Screen me={a.me} stats={stats} courses={courses} />;
}
