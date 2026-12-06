import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

// Handles links from Supabase auth emails: sign-up confirmation, magic links and password resets.
// Works with both the PKCE "code" flow and the "token_hash" email template flow.
export async function GET(request) {
  const { searchParams, origin } = new URL(request.url);
  const nextParam = searchParams.get('next') || '/dashboard';
  const next = nextParam.startsWith('/') && !nextParam.startsWith('//') ? nextParam : '/dashboard';
  const supabase = await createClient();
  if (supabase) {
    const code = searchParams.get('code');
    const token_hash = searchParams.get('token_hash');
    const type = searchParams.get('type');
    let error = null;
    if (code) ({ error } = await supabase.auth.exchangeCodeForSession(code));
    else if (token_hash && type) ({ error } = await supabase.auth.verifyOtp({ type, token_hash }));
    else error = new Error('missing token');
    if (!error) return NextResponse.redirect(`${origin}${type === 'recovery' ? '/login/reset' : next}`);
  }
  return NextResponse.redirect(`${origin}/login?error=link`);
}
