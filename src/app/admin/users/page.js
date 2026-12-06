import Screen from "@/screens/AdminUsers";
import { area, ADMIN } from '@/lib/me';
import { loadUsers } from '@/lib/admin';
import { adminStats } from '@/lib/areaStats';
import { AdminUsersLive } from '@/components/live/admin';

export const dynamic = "force-dynamic";
export const metadata = { title: "Users" };

export default async function Page() {
  const a = await area(ADMIN, '/admin/users');
  if (a.demo) return <Screen />;
  const [d, { data: courses }] = await Promise.all([loadUsers(a.supabase), a.supabase.from('courses').select('id, code, title').order('code')]);
  return <Screen me={a.me} stats={await adminStats(a.supabase)} live={<AdminUsersLive {...d} courses={courses || []} />} />;
}
