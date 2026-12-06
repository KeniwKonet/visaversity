import 'server-only';

// Everything the lesson player needs for one course and one lesson.
export async function lessonView(supabase, uid, slug, lessonId) {
  const { data: course } = await supabase
    .from('courses')
    .select('id, slug, code, title, has_certificate, modules(id, position, title, lessons(id, position, title, kind, duration_label))')
    .eq('slug', slug)
    .maybeSingle();
  if (!course) return null;
  const [{ data: enr }, { data: prog }, { data: cert }] = await Promise.all([
    supabase.from('enrollments').select('id').eq('user_id', uid).eq('course_id', course.id).neq('status', 'revoked').maybeSingle(),
    supabase.from('lesson_progress').select('lesson_id').eq('user_id', uid).eq('course_id', course.id),
    supabase.from('certificates').select('code').eq('user_id', uid).eq('course_id', course.id).maybeSingle(),
  ]);
  const done = new Set((prog || []).map((p) => p.lesson_id));
  const modules = (course.modules || []).sort((a, b) => a.position - b.position).map((m, mi) => ({
    code: `M${mi + 1}`,
    title: m.title,
    lessons: (m.lessons || []).sort((a, b) => a.position - b.position).map((l, li) => ({ id: l.id, title: l.title, dur: l.duration_label || '', kind: l.kind, done: done.has(l.id), mi, li })),
  }));
  const flat = modules.flatMap((m) => m.lessons);
  const current = flat.find((l) => l.id === lessonId) || flat.find((l) => !l.done) || flat[0] || null;
  let content = null;
  let quizId = null;
  if (current) {
    const [{ data: c }, { data: q }] = await Promise.all([
      supabase.from('lesson_content').select('video_url, body, resource_path').eq('lesson_id', current.id).maybeSingle(),
      current.kind === 'quiz' ? supabase.from('quizzes').select('id').eq('lesson_id', current.id).maybeSingle() : { data: null },
    ]);
    content = c;
    quizId = q?.id || null;
    if (c?.resource_path) {
      const { data: signed } = await supabase.storage.from('lesson-files').createSignedUrl(c.resource_path, 3600);
      content = { ...c, resource_url: signed?.signedUrl || null };
    }
  }
  return {
    enrolled: Boolean(enr),
    course: { id: course.id, slug: course.slug, code: course.code, title: course.title, hasCertificate: course.has_certificate, cert: cert?.code || null },
    modules,
    current,
    content,
    quizId,
    total: flat.length,
    doneCount: flat.filter((l) => l.done).length,
  };
}

// YouTube / Vimeo links → embeddable URL; anything else is treated as a direct video file.
export function embedFor(url) {
  if (!url) return null;
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/);
  if (yt) return { type: 'iframe', src: `https://www.youtube-nocookie.com/embed/${yt[1]}?rel=0` };
  const vm = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vm) return { type: 'iframe', src: `https://player.vimeo.com/video/${vm[1]}` };
  return { type: 'video', src: url };
}
