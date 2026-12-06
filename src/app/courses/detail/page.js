import { notFound } from 'next/navigation';
import Screen from "@/screens/CourseDetail";
import { getCourse, getCatalog } from '@/lib/catalog';

export async function generateMetadata({ searchParams }) {
  const sp = await searchParams;
  const d = await getCourse(sp.c);
  return { title: d?.course?.title || 'Course' };
}

export default async function Page({ searchParams }) {
  const sp = await searchParams;
  const [detail, catalog] = await Promise.all([getCourse(sp.c), getCatalog()]);
  if (detail?.notFound) notFound();
  return <Screen detail={detail || undefined} related={catalog || undefined} />;
}
