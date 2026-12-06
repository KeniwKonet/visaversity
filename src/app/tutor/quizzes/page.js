import Screen from "@/screens/TutorQuiz";
import { area, TUTOR } from '@/lib/me';
import { quizzesFor } from '@/lib/tutor';
import { tutorStats } from '@/lib/areaStats';
import { TutorQuizLive } from '@/components/live/tutor';

export const dynamic = "force-dynamic";
export const metadata = { title: "Quiz builder" };

export default async function Page({ searchParams }) {
  const sp = await searchParams;
  const a = await area(TUTOR, '/tutor/quizzes');
  if (a.demo) return <Screen />;
  const d = await quizzesFor(a.supabase, a.me, sp.q);
  return <Screen me={a.me} stats={await tutorStats(a.supabase)} live={<TutorQuizLive {...d} />} />;
}
