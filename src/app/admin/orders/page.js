import Screen from "@/screens/AdminOrders";
import { area, ADMIN } from '@/lib/me';
import { loadOrders } from '@/lib/admin';
import { adminStats } from '@/lib/areaStats';
import { AdminOrdersLive } from '@/components/live/admin';

export const dynamic = "force-dynamic";
export const metadata = { title: "Orders and payouts" };

export default async function Page() {
  const a = await area(ADMIN, '/admin/orders');
  if (a.demo) return <Screen />;
  const d = await loadOrders(a.supabase);
  return <Screen me={a.me} stats={await adminStats(a.supabase)} live={<AdminOrdersLive {...d} />} />;
}
