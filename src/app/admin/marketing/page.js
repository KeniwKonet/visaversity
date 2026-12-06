import Screen from "@/screens/AdminMarketing";
import { area, ADMIN } from '@/lib/me';
import { loadMarketing } from '@/lib/admin';
import { adminStats } from '@/lib/areaStats';
import { AdminMarketingLive } from '@/components/live/admin';

export const dynamic = "force-dynamic";
export const metadata = { title: "Marketing" };

export default async function Page() {
  const a = await area(ADMIN, '/admin/marketing');
  if (a.demo) return <Screen />;
  const d = await loadMarketing(a.supabase);
  return <Screen me={a.me} stats={await adminStats(a.supabase)} live={<AdminMarketingLive {...d} />} />;
}
