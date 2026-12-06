import { redirect } from 'next/navigation';
import Screen from "@/screens/Quiz";
import { area, ANY } from '@/lib/me';
import { studentStats } from '@/lib/student';

export const dynamic = "force-dynamic";
export const metadata = { title: "Quiz" };

export default async function Page({ searchParams }) {
  const sp = await searchParams;
  const a = await area(ANY, '/learn/quiz');
  if (a.demo) return <Screen />;
  const { supabase, me } = a;
  let quizId = sp.q;
  if (!quizId) {
    // No quiz given: open the first quiz in the student's courses they haven't passed.
    const { data: enr } = await supabase.from('enrollments').select('course_id').eq('user_id', me.id);
    const ids = (enr || []).map((e) => e.course_id);
    const { data: qs } = ids.length ? await supabase.from('quizzes').select('id').in('course_id', ids).limit(1) : { data: [] };
    if (!qs?.length) redirect('/dashboard/courses');
    quizId = qs[0].id;
  }
  const [{ data: quiz }, stats] = await Promise.all([
    supabase.from('quizzes').select('id, title, pass_mark, lesson_id, courses(code, slug), quiz_questions(id, position, prompt, options)').eq('id', quizId).maybeSingle(),
    studentStats(supabase, me.id),
  ]);
  if (!quiz) redirect('/dashboard/courses');
  const { data: attempts } = await supabase.from('quiz_attempts').select('score').eq('quiz_id', quiz.id).eq('user_id', me.id);
  const best = attempts?.length ? Math.max(...attempts.map((x) => x.score)) : null;
  const slug = quiz.courses?.slug || sp.c || '';
  return (
    <Screen
      me={me}
      stats={stats}
      quiz={{
        id: quiz.id,
        title: quiz.title,
        passMark: quiz.pass_mark,
        code: quiz.courses?.code || '',
        best,
        backHref: `/learn?c=${encodeURIComponent(slug)}${quiz.lesson_id ? `&l=${quiz.lesson_id}` : ''}`,
        questions: (quiz.quiz_questions || []).sort((x, y) => x.position - y.position || (x.id < y.id ? -1 : 1)).map((q) => ({ id: q.id, prompt: q.prompt, options: Array.isArray(q.options) ? q.options : [] })),
      }}
    />
  );
}
