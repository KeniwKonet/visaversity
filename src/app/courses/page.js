import Screen from "@/screens/Courses";
import { getCatalog } from '@/lib/catalog';

export const metadata = { title: "Courses" };
export const revalidate = 60;

export default async function Page() {
  const courses = await getCatalog();
  return <Screen courses={courses || undefined} />;
}
