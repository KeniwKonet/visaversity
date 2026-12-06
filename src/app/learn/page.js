import { redirect } from 'next/navigation';
import Screen from "@/screens/Lesson";
import { area, ANY } from '@/lib/me';
import { lessonView, embedFor } from '@/lib/learn';
import { myCourses } from '@/lib/student';

export const dynamic = "force-dynamic";
export const metadata = { title: "Lesson" };

export default async function Page({ searchParams }) {
  const sp = await searchParams;
  const a = await area(ANY, '/learn');
  if (a.demo) return <Screen />;
  let slug = sp.c;
  if (!slug) {
    const mine = await myCourses(a.supabase, a.me.id);
    const pick = mine.find((c) => !c.finished) || mine[0];
    if (!pick) redirect('/dashboard/courses');
    slug = pick.slug;
  }
  const view = await lessonView(a.supabase, a.me.id, slug, sp.l);
  if (!view) redirect('/dashboard/courses');
  const canSee = view.enrolled || ['tutor', 'admin'].includes(a.me.role);
  if (!canSee) redirect(`/courses/detail?c=${encodeURIComponent(slug)}`);
  return <Screen key={view.current?.id || 'none'} view={view} content={view.content} embed={embedFor(view.content?.video_url)} />;
}
