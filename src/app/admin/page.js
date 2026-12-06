import Screen from "@/screens/AdminOverview";
import { area, ADMIN } from '@/lib/me';
import { loadOverview } from '@/lib/admin';
import { adminStats } from '@/lib/areaStats';
import { AdminOverviewLive } from '@/components/live/admin';

export const dynamic = "force-dynamic";
export const metadata = { title: "Admin" };

export default async function Page() {
  const a = await area(ADMIN, '/admin');
  if (a.demo) return <Screen />;
  const d = await loadOverview(a.supabase);
  return <Screen me={a.me} stats={await adminStats(a.supabase)} live={<AdminOverviewLive {...d} />} />;
}
