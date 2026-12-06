import Screen from "@/screens/AdminCourses";
import { area, ADMIN } from '@/lib/me';
import { loadCourses } from '@/lib/admin';
import { adminStats } from '@/lib/areaStats';
import { AdminCoursesLive } from '@/components/live/admin';

export const dynamic = "force-dynamic";
export const metadata = { title: "Courses" };

export default async function Page() {
  const a = await area(ADMIN, '/admin/courses');
  if (a.demo) return <Screen />;
  const d = await loadCourses(a.supabase);
  return <Screen me={a.me} stats={await adminStats(a.supabase)} live={<AdminCoursesLive {...d} />} />;
}
