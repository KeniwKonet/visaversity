'use server';

import { revalidatePath } from 'next/cache';
import { getSession } from '@/lib/session';
import { sendEmail } from '@/lib/email/zepto';
import { certificateEmail } from '@/lib/email/templates';

export async function markLesson(lessonId, courseId, done = true) {
  const { supabase, user } = await getSession();
  if (!supabase || !user) return { error: 'Please log in again.' };
  const q = done
    ? supabase.from('lesson_progress').upsert({ user_id: user.id, lesson_id: lessonId, course_id: courseId }, { onConflict: 'user_id,lesson_id', ignoreDuplicates: true })
    : supabase.from('lesson_progress').delete().eq('user_id', user.id).eq('lesson_id', lessonId);
  const { error } = await q;
  if (error) return { error: 'Could not save your progress.' };
  revalidatePath('/learn');
  revalidatePath('/dashboard');
  return { ok: true };
}

export async function submitQuiz(quizId, answers) {
  const { supabase, user } = await getSession();
  if (!supabase || !user) return { error: 'Please log in again.' };
  const { data, error } = await supabase.rpc('submit_quiz', { p_quiz: quizId, p_answers: answers.map((a) => (a == null ? -1 : Number(a))) });
  if (error) return { error: error.message.replace(/^.*?:\s*/, '') };
  revalidatePath('/learn');
  return { ok: true, result: data };
}

export async function claimCertificate(courseId) {
  const { supabase, user, profile } = await getSession();
  if (!supabase || !user) return { error: 'Please log in again.' };
  const { data, error } = await supabase.rpc('issue_certificate', { p_course: courseId });
  if (error) return { error: error.message.replace(/^.*?:\s*/, '') };
  await sendEmail({ to: { email: user.email, name: profile?.full_name }, ...certificateEmail({ name: profile?.full_name?.split(' ')[0], course: data.course_title, code: data.code }) });
  revalidatePath('/dashboard');
  return { ok: true, code: data.code };
}
