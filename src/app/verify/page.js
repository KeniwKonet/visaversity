import Screen from "@/screens/Verify";
import { hasSupabase } from '@/lib/config';

export const metadata = { title: "Verify a certificate" };

export default async function Page({ searchParams }) {
  const sp = await searchParams;
  return <Screen live={hasSupabase} code={sp.code || ''} />;
}
