import Screen from "@/screens/TutorEarnings";
import { area, TUTOR } from '@/lib/me';
import { earningsFor } from '@/lib/tutor';
import { tutorStats } from '@/lib/areaStats';
import { TutorEarningsLive } from '@/components/live/tutor';

export const dynamic = "force-dynamic";
export const metadata = { title: "Earnings" };

export default async function Page() {
  const a = await area(TUTOR, '/tutor/earnings');
  if (a.demo) return <Screen />;
  const d = await earningsFor(a.supabase);
  return <Screen me={a.me} stats={await tutorStats(a.supabase)} live={<TutorEarningsLive {...d} />} />;
}
