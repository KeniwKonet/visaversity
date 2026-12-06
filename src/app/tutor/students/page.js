import Screen from "@/screens/TutorStudents";
import { area, TUTOR } from '@/lib/me';
import { studentsFor } from '@/lib/tutor';
import { tutorStats } from '@/lib/areaStats';
import { TutorStudentsLive } from '@/components/live/tutor';

export const dynamic = "force-dynamic";
export const metadata = { title: "Students" };

export default async function Page() {
  const a = await area(TUTOR, '/tutor/students');
  if (a.demo) return <Screen />;
  const d = await studentsFor(a.supabase, a.me);
  return <Screen me={a.me} stats={await tutorStats(a.supabase)} live={<TutorStudentsLive {...d} />} />;
}
