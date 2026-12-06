import Screen from "@/screens/Main";
import { getCatalog } from '@/lib/catalog';

export const metadata = { title: { absolute: "Flymatas Aviation Varsity" } };
export const revalidate = 60;

export default async function Page() {
  const courses = await getCatalog();
  return <Screen courses={courses || undefined} />;
}
