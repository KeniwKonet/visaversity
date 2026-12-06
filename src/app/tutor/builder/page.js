import { redirect } from 'next/navigation';
import Screen from "@/screens/TutorBuilder";
import { area, TUTOR } from '@/lib/me';
import { myTeaching, builderCourse } from '@/lib/tutor';
import { tutorStats } from '@/lib/areaStats';
import { TutorBuilderLive } from '@/components/live/tutor';

export const dynamic = "force-dynamic";
export const metadata = { title: "Course builder" };

export default async function Page({ searchParams }) {
  const sp = await searchParams;
  const a = await area(TUTOR, '/tutor/builder');
  if (a.demo) return <Screen />;
  const courses = await myTeaching(a.supabase, a.me);
  const slug = sp.new ? null : sp.c || courses[0]?.slug;
  const course = await builderCourse(a.supabase, slug);
  if (sp.c && !course) redirect('/tutor/builder');
  const owns = course && (a.me.role === 'admin' || courses.some((c) => c.id === course.id));
  return <Screen me={a.me} stats={await tutorStats(a.supabase)} live={<TutorBuilderLive course={owns ? course : null} courses={courses} />} />;
}
