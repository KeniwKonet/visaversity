import Screen from "@/screens/Profile";
import { area, ANY } from '@/lib/me';
import { studentStats } from '@/lib/student';

export const dynamic = "force-dynamic";
export const metadata = { title: "Profile" };

export default async function Page() {
  const a = await area(ANY, '/dashboard/profile');
  if (a.demo) return <Screen />;
  const p = a.profile || {};
  const [first, ...rest] = (p.full_name || '').split(' ');
  const stats = await studentStats(a.supabase, a.me.id);
  return <Screen me={a.me} stats={stats} profile={{ ...p, first: first || '', last: rest.join(' '), email: a.user.email }} />;
}
