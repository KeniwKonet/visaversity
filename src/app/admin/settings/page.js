import Screen from "@/screens/AdminSettings";
import { area, ADMIN } from '@/lib/me';
import { loadSettings } from '@/lib/admin';
import { adminStats } from '@/lib/areaStats';
import { AdminSettingsLive } from '@/components/live/admin';

export const dynamic = "force-dynamic";
export const metadata = { title: "Settings" };

export default async function Page() {
  const a = await area(ADMIN, '/admin/settings');
  if (a.demo) return <Screen />;
  const d = await loadSettings(a.supabase);
  return <Screen me={a.me} stats={await adminStats(a.supabase)} live={<AdminSettingsLive {...d} />} />;
}
