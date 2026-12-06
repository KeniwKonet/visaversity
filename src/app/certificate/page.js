import { redirect } from 'next/navigation';
import Screen from "@/screens/Certificate";
import { createPublicClient } from '@/lib/supabase/server';
import { getSession } from '@/lib/session';
import { hasSupabase } from '@/lib/config';

export const dynamic = "force-dynamic";
export const metadata = { title: "Certificate" };

const longDate = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

export default async function Page({ searchParams }) {
  const sp = await searchParams;
  if (!hasSupabase) return <Screen framed />;
  let code = sp.code;
  if (!code) {
    // Own certificate: by course, or the latest one.
    const { supabase, user } = await getSession();
    if (!user) redirect('/login?next=/certificate');
    let q = supabase.from('certificates').select('code, courses!inner(slug)').eq('user_id', user.id).order('issued_at', { ascending: false }).limit(1);
    if (sp.course) q = q.eq('courses.slug', sp.course);
    const { data } = await q;
    if (!data?.length) redirect(sp.course ? `/learn?c=${encodeURIComponent(sp.course)}` : '/dashboard/courses');
    code = data[0].code;
  }
  const { data: cert } = await createPublicClient().rpc('verify_certificate', { p_code: code });
  if (!cert) redirect(`/verify?code=${encodeURIComponent(code)}`);
  const { data: lead } = await createPublicClient().from('settings').select('value').eq('key', 'certificate').maybeSingle();
  return (
    <Screen
      framed
      backHref="/dashboard"
      cert={{ code: cert.code, holder: cert.holder, course: cert.course, issued: longDate(cert.issued_at), lead: lead?.value?.lead_name, leadTitle: lead?.value?.lead_title }}
    />
  );
}
