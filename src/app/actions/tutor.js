'use server';

import { getSession } from '@/lib/session';
import { ADMIN_EMAIL } from '@/lib/config';
import { sendEmail } from '@/lib/email/zepto';

// Tutors manage their own courses; admins manage all. RLS (can_manage_course) enforces the same rule.
async function tutor() {
  const s = await getSession();
  if (!s.supabase || !['tutor', 'admin'].includes(s.profile?.role)) return { error: 'Tutors only.' };
  return s;
}
const fail = (error, fallback) => ({ error: error?.message?.replace(/^.*?:\s*/, '') || fallback });
const slugify = (t) => String(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 70);
const PREFIX = { visa: 'VIS', pof: 'POF', japa: 'JPA', career: 'CAR' };

export async function createCourse(form) {
  const s = await tutor(); if (s.error) return s;
  const title = String(form.title || '').trim();
  const category = form.category || 'career';
  if (title.length < 4) return { error: 'Give the course a title.' };
  const { count } = await s.supabase.from('courses').select('id', { count: 'exact', head: true });
  const code = `${PREFIX[category] || 'FAV'}-${String(400 + (count || 0) + 1)}`;
  let slug = slugify(title);
  const { data: clash } = await s.supabase.from('courses').select('id').eq('slug', slug).maybeSingle();
  if (clash) slug = `${slug}-${Date.now().toString(36).slice(-4)}`;
  const { data, error } = await s.supabase.from('courses')
    .insert({ title, slug, code, category, level: form.level || 'Beginner', tutor_id: s.user.id, status: 'draft' })
    .select('id, slug').single();
  if (error) return fail(error, 'Could not create the course.');
  await s.supabase.from('modules').insert({ course_id: data.id, position: 1, title: 'Getting started' });
  return { ok: true, slug: data.slug };
}

const list = (v) => (Array.isArray(v) ? v : String(v || '').split('\n')).map((x) => String(x).trim()).filter(Boolean).slice(0, 20);
const num = (v) => (v === '' || v == null ? null : Number(v));

export async function updateCourse(id, f) {
  const s = await tutor(); if (s.error) return s;
  if (!String(f.title || '').trim()) return { error: 'The course needs a title.' };
  const patch = {
    title: String(f.title).trim().slice(0, 160),
    subtitle: String(f.subtitle || '').trim().slice(0, 300) || null,
    description: String(f.description || '').trim().slice(0, 5000) || null,
    category: f.category,
    level: f.level || 'Beginner',
    duration_label: String(f.duration_label || '').trim() || null,
    price_usd: num(f.price_usd),
    was_usd: num(f.was_usd),
    price_ngn: num(f.price_ngn),
    has_certificate: Boolean(f.has_certificate),
    outcomes: list(f.outcomes),
    requirements: list(f.requirements),
  };
  if ([patch.price_usd, patch.was_usd, patch.price_ngn].some((x) => x != null && !(x >= 0))) return { error: 'Prices must be numbers.' };
  const { error } = await s.supabase.from('courses').update(patch).eq('id', id);
  return error ? fail(error, 'Could not save the course.') : { ok: true };
}

export async function submitForReview(id) {
  const s = await tutor(); if (s.error) return s;
  const { count } = await s.supabase.from('lessons').select('id', { count: 'exact', head: true }).eq('course_id', id);
  if (!count) return { error: 'Add at least one lesson before sending it for review.' };
  const status = s.profile.role === 'admin' ? 'published' : 'pending';
  const { data, error } = await s.supabase.from('courses').update({ status }).eq('id', id).select('code, title').single();
  if (error) return fail(error, 'Could not submit.');
  if (status === 'pending') {
    await sendEmail({ to: ADMIN_EMAIL, subject: `Course to review: ${data.code} ${data.title}`, html: `<p>${s.profile.full_name || s.user.email} sent <strong>${data.title}</strong> for review.</p><p>Open Admin → Courses to publish it or send it back.</p>` });
  }
  return { ok: true, status };
}

// ───── Outline ─────
export async function addModule(courseId, title) {
  const s = await tutor(); if (s.error) return s;
  const { data: last } = await s.supabase.from('modules').select('position').eq('course_id', courseId).order('position', { ascending: false }).limit(1);
  const { error } = await s.supabase.from('modules').insert({ course_id: courseId, title: String(title || 'New module').slice(0, 160), position: (last?.[0]?.position || 0) + 1 });
  return error ? fail(error, 'Could not add the module.') : { ok: true };
}

export async function renameModule(id, title) {
  const s = await tutor(); if (s.error) return s;
  if (!String(title || '').trim()) return { error: 'Module needs a title.' };
  const { error } = await s.supabase.from('modules').update({ title: String(title).trim().slice(0, 160) }).eq('id', id);
  return error ? fail(error, 'Could not rename.') : { ok: true };
}

export async function deleteModule(id) {
  const s = await tutor(); if (s.error) return s;
  const { error } = await s.supabase.from('modules').delete().eq('id', id);
  return error ? fail(error, 'Could not delete.') : { ok: true };
}

async function swap(supabase, table, id, dir, scopeCol) {
  const { data: row } = await supabase.from(table).select(`id, position, ${scopeCol}`).eq('id', id).single();
  if (!row) return { error: 'Not found.' };
  const q = supabase.from(table).select('id, position').eq(scopeCol, row[scopeCol]);
  const { data: rows } = await (dir < 0 ? q.lt('position', row.position).order('position', { ascending: false }) : q.gt('position', row.position).order('position')).limit(1);
  const other = rows?.[0];
  if (!other) return { ok: true };
  await supabase.from(table).update({ position: other.position }).eq('id', row.id);
  await supabase.from(table).update({ position: row.position }).eq('id', other.id);
  return { ok: true };
}
export async function moveModule(id, dir) { const s = await tutor(); if (s.error) return s; return swap(s.supabase, 'modules', id, dir, 'course_id'); }
export async function moveLesson(id, dir) { const s = await tutor(); if (s.error) return s; return swap(s.supabase, 'lessons', id, dir, 'module_id'); }

export async function addLesson(moduleId, courseId, title, kind = 'video') {
  const s = await tutor(); if (s.error) return s;
  const { data: last } = await s.supabase.from('lessons').select('position').eq('module_id', moduleId).order('position', { ascending: false }).limit(1);
  const { data: lesson, error } = await s.supabase.from('lessons')
    .insert({ module_id: moduleId, course_id: courseId, title: String(title || 'New lesson').slice(0, 160), kind, position: (last?.[0]?.position || 0) + 1 })
    .select('id').single();
  if (error) return fail(error, 'Could not add the lesson.');
  await s.supabase.from('lesson_content').insert({ lesson_id: lesson.id, course_id: courseId });
  if (kind === 'quiz') await s.supabase.from('quizzes').insert({ course_id: courseId, lesson_id: lesson.id, title: String(title || 'Quiz').slice(0, 160) });
  return { ok: true, id: lesson.id };
}

export async function updateLesson(id, courseId, f) {
  const s = await tutor(); if (s.error) return s;
  if (!String(f.title || '').trim()) return { error: 'Lesson needs a title.' };
  const kind = ['video', 'text', 'quiz', 'file'].includes(f.kind) ? f.kind : 'video';
  const { error } = await s.supabase.from('lessons').update({
    title: String(f.title).trim().slice(0, 160), kind, duration_label: String(f.duration_label || '').trim() || null, is_preview: Boolean(f.is_preview),
  }).eq('id', id);
  if (error) return fail(error, 'Could not save the lesson.');
  const video = String(f.video_url || '').trim();
  if (video && !/^https:\/\//i.test(video)) return { error: 'Video link must start with https://' };
  const { error: e2 } = await s.supabase.from('lesson_content').upsert({ lesson_id: id, course_id: courseId, video_url: video || null, body: String(f.body || '').slice(0, 20000) || null });
  if (e2) return fail(e2, 'Could not save the lesson notes.');
  if (kind === 'quiz') {
    const { data: q } = await s.supabase.from('quizzes').select('id').eq('lesson_id', id).maybeSingle();
    if (!q) await s.supabase.from('quizzes').insert({ course_id: courseId, lesson_id: id, title: String(f.title).trim() });
  }
  return { ok: true };
}

export async function deleteLesson(id) {
  const s = await tutor(); if (s.error) return s;
  const { error } = await s.supabase.from('lessons').delete().eq('id', id);
  return error ? fail(error, 'Could not delete.') : { ok: true };
}

export async function uploadLessonFile(formData) {
  const s = await tutor(); if (s.error) return s;
  const lessonId = String(formData.get('lessonId'));
  const courseId = String(formData.get('courseId'));
  const file = formData.get('file');
  if (!file || typeof file !== 'object' || !file.size) return { error: 'Choose a file.' };
  if (file.size > 50 * 1024 * 1024) return { error: 'Files must be under 50 MB. For videos, paste a YouTube or Vimeo link instead.' };
  const safe = file.name.toLowerCase().replace(/[^a-z0-9.]+/g, '-').slice(-80);
  const path = `${courseId}/${lessonId}-${Date.now()}-${safe}`;
  const { error } = await s.supabase.storage.from('lesson-files').upload(path, file, { contentType: file.type || 'application/octet-stream' });
  if (error) return fail(error, 'Upload failed.');
  const { error: e2 } = await s.supabase.from('lesson_content').upsert({ lesson_id: lessonId, course_id: courseId, resource_path: path });
  return e2 ? fail(e2, 'Could not attach the file.') : { ok: true };
}

export async function uploadCover(formData) {
  const s = await tutor(); if (s.error) return s;
  const courseId = String(formData.get('courseId'));
  const file = formData.get('file');
  if (!file || typeof file !== 'object' || !file.size || !file.type.startsWith('image/')) return { error: 'Choose an image.' };
  if (file.size > 5 * 1024 * 1024) return { error: 'Cover must be under 5 MB.' };
  const path = `${courseId}/cover-${Date.now()}.${(file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '')}`;
  const { error } = await s.supabase.storage.from('course-covers').upload(path, file, { contentType: file.type });
  if (error) return fail(error, 'Upload failed.');
  const url = s.supabase.storage.from('course-covers').getPublicUrl(path).data.publicUrl;
  const { error: e2 } = await s.supabase.from('courses').update({ cover_url: url }).eq('id', courseId);
  return e2 ? fail(e2, 'Could not save the cover.') : { ok: true };
}

// ───── Quizzes ─────
export async function saveQuiz(quizId, f) {
  const s = await tutor(); if (s.error) return s;
  const questions = (f.questions || []).map((q) => ({
    prompt: String(q.prompt || '').trim(),
    options: (q.options || []).map((o) => String(o || '').trim()).filter(Boolean),
    correct: Number(q.correct),
    explanation: String(q.explanation || '').trim() || null,
  }));
  if (!String(f.title || '').trim()) return { error: 'Give the quiz a title.' };
  for (const [i, q] of questions.entries()) {
    if (!q.prompt) return { error: `Question ${i + 1} needs a question.` };
    if (q.options.length < 2) return { error: `Question ${i + 1} needs at least two answers.` };
    if (!(q.correct >= 0 && q.correct < q.options.length)) return { error: `Pick the right answer for question ${i + 1}.` };
  }
  const pass = Math.max(0, Math.min(100, Number(f.pass_mark) || 70));
  const { error } = await s.supabase.from('quizzes').update({ title: String(f.title).trim().slice(0, 160), pass_mark: pass }).eq('id', quizId);
  if (error) return fail(error, 'Could not save the quiz.');
  // Replace the questions (answer keys cascade with them).
  const { error: delErr } = await s.supabase.from('quiz_questions').delete().eq('quiz_id', quizId);
  if (delErr) return fail(delErr, 'Could not update the questions.');
  for (const [i, q] of questions.entries()) {
    const { data: row, error: qe } = await s.supabase.from('quiz_questions').insert({ quiz_id: quizId, position: i + 1, prompt: q.prompt, options: q.options, explanation: q.explanation }).select('id').single();
    if (qe) return fail(qe, `Could not save question ${i + 1}.`);
    const { error: ke } = await s.supabase.from('quiz_answer_keys').insert({ question_id: row.id, correct_index: q.correct });
    if (ke) return fail(ke, `Could not save the answer for question ${i + 1}.`);
  }
  return { ok: true };
}
