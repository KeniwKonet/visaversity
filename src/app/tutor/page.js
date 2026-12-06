import Screen from "@/screens/TutorOverview";
import { area, TUTOR } from '@/lib/me';
import { myTeaching, studentsFor } from '@/lib/tutor';
import { tutorStats } from '@/lib/areaStats';
import { TutorOverviewLive } from '@/components/live/tutor';

export const dynamic = "force-dynamic";
export const metadata = { title: "Tutor studio" };

export default async function Page() {
  const a = await area(TUTOR, '/tutor');
  if (a.demo) return <Screen />;
  const [courses, { attempts }, { data: stats }, header] = await Promise.all([myTeaching(a.supabase, a.me), studentsFor(a.supabase, a.me), a.supabase.rpc('tutor_stats'), tutorStats(a.supabase)]);
  return <Screen me={a.me} stats={header} live={<TutorOverviewLive courses={courses} stats={stats || {}} attempts={attempts} isAdmin={a.me.role === 'admin'} />} />;
}
