import { redirect } from 'next/navigation';
import Screen from "@/screens/Auth";
import { getSession, homeFor } from '@/lib/session';

export const dynamic = "force-dynamic";
export const metadata = { title: "Log in or sign up" };

export default async function Page({ searchParams }) {
  const sp = await searchParams;
  const { user, profile } = await getSession();
  if (user) redirect(sp.next?.startsWith('/') ? sp.next : homeFor(profile?.role));
  return <Screen next={sp.next || ''} error={sp.error || ''} tab={sp.tab || ''} email={sp.email || ''} />;
}
