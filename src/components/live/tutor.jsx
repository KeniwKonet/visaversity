'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import FormNote from '@/components/FormNote';
import { Tabs, Panel, Table, Flap, Mono, Stat, Field, Btn, useRun, grid } from '@/components/live/ui';
import {
  createCourse, updateCourse, submitForReview, addModule, renameModule, deleteModule, moveModule,
  addLesson, updateLesson, deleteLesson, moveLesson, uploadLessonFile, uploadCover, saveQuiz,
} from '@/app/actions/tutor';

const STATUS = { draft: ['Draft', '#8A90A0'], pending: ['In review', '#F5B82C'], published: ['Live', '#2CCBF5'], archived: ['Archived', '#FD6886'] };
const CATS = [['visa', 'Visa'], ['pof', 'Proof of funds'], ['japa', 'Japa collection'], ['career', 'Travel careers']];
const LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'All levels'];
const naira = (n) => `₦${Math.round(Number(n) || 0).toLocaleString('en-NG')}`;

function NewCourse({ onDone }) {
  const router = useRouter();
  const [f, setF] = useState({ title: '', category: 'visa', level: 'Beginner' });
  const [note, setNote] = useState(null);
  const [busy, setBusy] = useState(false);
  return (
    <Panel title="Start a new course" style={{ maxWidth: 900 }}>
      <div style={grid(200)}>
        <Field label="Course title" id="nc-t" wide><input id="nc-t" className="input" value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} placeholder="UK Visitor Visa: Step by Step" /></Field>
        <Field label="Category" id="nc-c"><select id="nc-c" className="input" value={f.category} onChange={(e) => setF({ ...f, category: e.target.value })}>{CATS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></Field>
        <Field label="Level" id="nc-l"><select id="nc-l" className="input" value={f.level} onChange={(e) => setF({ ...f, level: e.target.value })}>{LEVELS.map((l) => <option key={l}>{l}</option>)}</select></Field>
      </div>
      <FormNote state={note} />
      <span style={{ display: 'flex', gap: 8 }}>
        <Btn kind="cyan" small={false} disabled={busy} onClick={async () => { setBusy(true); const r = await createCourse(f); setBusy(false); if (r.error) setNote(r); else router.push(`/tutor/builder?c=${r.slug}`); }}>{busy ? 'Creating…' : 'Create course'}</Btn>
        {onDone ? <Btn small={false} onClick={onDone}>Cancel</Btn> : null}
      </span>
    </Panel>
  );
}

function CourseTable({ courses }) {
  return (
    <Table cols={['Course', 'Lessons', 'Learners', 'Price', 'Status', '']} empty="No courses yet. Start your first one."
      rows={courses.map((c) => ({
        key: c.id,
        cells: [
          <span key="t"><Mono>{c.code}</Mono><br />{c.title}{c.note && c.status === 'draft' ? <span style={{ display: 'block', fontSize: 12, color: '#C23559' }}>Reviewer: {c.note}</span> : null}</span>,
          c.lessons, c.learners, c.price,
          <Flap key="s" color={STATUS[c.status][1]}>{STATUS[c.status][0]}</Flap>,
          <span key="a" style={{ display: 'flex', gap: 6 }}>
            <Link className="btn btn-ghost btn-sm" href={`/tutor/builder?c=${encodeURIComponent(c.slug)}`}>Edit</Link>
            {c.status === 'published' ? <Link className="btn btn-ghost btn-sm" href={`/courses/detail?c=${encodeURIComponent(c.slug)}`}>View</Link> : null}
          </span>,
        ],
      }))} />
  );
}

// ───────────────── Overview ─────────────────
export function TutorOverviewLive({ courses, stats, attempts, isAdmin }) {
  const [adding, setAdding] = useState(false);
  return (
    <>
      <div style={grid(170)}>
        <Stat label="Courses live" value={stats.live ?? 0} sub={`${stats.courses ?? 0} in total`} />
        <Stat label="Students" value={stats.students ?? 0} />
        <Stat label="Earned" value={naira(stats.earned_ngn)} sub={`$${Number(stats.earned_usd || 0).toFixed(2)} · ${stats.share_percent ?? 70}% share`} color="#22B573" />
        <Stat label="Paid out" value={naira(stats.paid_out)} />
      </div>
      {adding ? <NewCourse onDone={() => setAdding(false)} /> : null}
      <Panel title={isAdmin ? 'All courses' : 'My courses'} right={!adding ? <Btn kind="cyan" onClick={() => setAdding(true)}>New course</Btn> : null}>
        <CourseTable courses={courses} />
      </Panel>
      <Panel title="Latest quiz results" right={<Link href="/tutor/students" className="muted" style={{ fontSize: 14 }}>All students</Link>}>
        <Table cols={['Student', 'Quiz', 'Score', 'Date']} empty="No quiz attempts yet."
          rows={attempts.slice(0, 8).map((a) => ({ key: a.key, cells: [a.name, a.quiz, <Flap key="s" color={a.passed ? '#22B573' : '#FD6886'}>{a.score}%</Flap>, a.date] }))} />
      </Panel>
    </>
  );
}

// ───────────────── Course builder ─────────────────
function LessonEditor({ lesson, course, run, pending, onClose }) {
  const [f, setF] = useState(lesson);
  useEffect(() => setF(lesson), [lesson]);
  const [file, setFile] = useState(null);
  return (
    <Panel title="Edit lesson" right={<Btn onClick={onClose}>Close</Btn>} style={{ borderColor: '#2CCBF5' }}>
      <div style={grid(200)}>
        <Field label="Title" id="le-t" wide><input id="le-t" className="input" value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} /></Field>
        <Field label="Type" id="le-k">
          <select id="le-k" className="input" value={f.kind} onChange={(e) => setF({ ...f, kind: e.target.value })}>
            <option value="video">Video</option><option value="text">Reading</option><option value="file">Download</option><option value="quiz">Quiz</option>
          </select>
        </Field>
        <Field label="Length" id="le-d"><input id="le-d" className="input" value={f.duration_label} placeholder="12m" onChange={(e) => setF({ ...f, duration_label: e.target.value })} /></Field>
        {f.kind === 'video' ? (
          <Field label="Video link (YouTube, Vimeo or a direct .mp4 link)" id="le-v" wide>
            <input id="le-v" className="input" value={f.video_url} placeholder="https://youtu.be/…" onChange={(e) => setF({ ...f, video_url: e.target.value })} />
          </Field>
        ) : null}
        <Field label={f.kind === 'text' ? 'Lesson text' : 'Notes for students'} id="le-b" wide>
          <textarea id="le-b" className="input" rows={f.kind === 'text' ? 12 : 5} value={f.body} onChange={(e) => setF({ ...f, body: e.target.value })} style={{ padding: '12px 16px' }} />
        </Field>
      </div>
      <label style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 15 }}>
        <input type="checkbox" checked={f.is_preview} onChange={(e) => setF({ ...f, is_preview: e.target.checked })} style={{ width: 18, height: 18, accentColor: '#2CCBF5' }} /> Free preview (anyone can watch this lesson)
      </label>
      <span style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <Btn kind="cyan" small={false} disabled={pending} onClick={() => run(() => updateLesson(f.id, course.id, f), 'Lesson saved.')}>Save lesson</Btn>
        {f.kind === 'quiz' && f.quizId ? <Link className="btn btn-ghost" href={`/tutor/quizzes?q=${f.quizId}`}>Edit quiz questions</Link> : null}
        <Btn small={false} disabled={pending} onClick={() => confirm('Delete this lesson? Student progress on it is lost.') && run(async () => { const r = await deleteLesson(f.id); if (!r.error) onClose(); return r; }, 'Lesson deleted.')}>Delete</Btn>
      </span>
      <div style={{ borderTop: '1px dashed var(--line)', paddingTop: 14, display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
        <span className="mono muted">Attachment</span>
        <span style={{ fontSize: 14 }}>{lesson.file || 'None'}</span>
        <input type="file" onChange={(e) => setFile(e.target.files?.[0] || null)} aria-label="Lesson file" />
        <Btn disabled={pending || !file} onClick={() => { const fd = new FormData(); fd.set('lessonId', f.id); fd.set('courseId', course.id); fd.set('file', file); run(() => uploadLessonFile(fd), 'File attached.'); }}>Upload</Btn>
      </div>
    </Panel>
  );
}

export function TutorBuilderLive({ course, courses, startNew }) {
  const { run, pending, note } = useRun();
  const [f, setF] = useState(course);
  const [open, setOpen] = useState(null);
  const [cover, setCover] = useState(null);
  useEffect(() => setF(course), [course]);
  if (!course) {
    return (
      <>
        <NewCourse />
        <Panel title="Or pick a course to edit"><CourseTable courses={courses} /></Panel>
      </>
    );
  }
  const lessonOpen = course.modules.flatMap((m) => m.lessons).find((l) => l.id === open);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });
  return (
    <>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
        <select className="input" aria-label="Course" value={course.slug} onChange={(e) => (window.location.href = e.target.value ? `/tutor/builder?c=${e.target.value}` : '/tutor/builder?new=1')} style={{ maxWidth: 420, minHeight: 44 }}>
          {courses.map((c) => <option key={c.slug} value={c.slug}>{c.code} · {c.title}</option>)}
          <option value="">+ New course…</option>
        </select>
        <Flap color={STATUS[course.status][1]}>{STATUS[course.status][0]}</Flap>
        <span style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
          <Link className="btn btn-ghost btn-sm" href={`/courses/detail?c=${encodeURIComponent(course.slug)}`} target="_blank">Preview page</Link>
          {['draft'].includes(course.status) ? <Btn kind="cyan" disabled={pending} onClick={() => run(() => submitForReview(course.id), 'Sent for review. We will email you when it goes live.')}>Submit for review</Btn> : null}
        </span>
      </div>
      {course.review_note && course.status === 'draft' ? <FormNote state={{ error: `Reviewer note: ${course.review_note}` }} /> : null}
      <FormNote state={note} />
      {lessonOpen ? <LessonEditor lesson={lessonOpen} course={course} run={run} pending={pending} onClose={() => setOpen(null)} /> : null}
      <Panel title="Course content" right={<Btn disabled={pending} onClick={() => { const t = prompt('Module title'); if (t) run(() => addModule(course.id, t)); }}>Add module</Btn>}>
        {course.modules.length === 0 ? <p className="muted" style={{ margin: 0 }}>Add your first module.</p> : null}
        {course.modules.map((m, mi) => (
          <div key={m.id} style={{ border: '1px solid var(--line)', borderRadius: 16, padding: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
              <Mono style={{ color: 'var(--ink)' }}>M{mi + 1}</Mono>
              <strong style={{ flex: '1 1 200px' }}>{m.title}</strong>
              <Btn aria-label="Move up" disabled={pending || mi === 0} onClick={() => run(() => moveModule(m.id, -1))}>↑</Btn>
              <Btn aria-label="Move down" disabled={pending || mi === course.modules.length - 1} onClick={() => run(() => moveModule(m.id, 1))}>↓</Btn>
              <Btn disabled={pending} onClick={() => { const t = prompt('Module title', m.title); if (t) run(() => renameModule(m.id, t)); }}>Rename</Btn>
              <Btn disabled={pending} onClick={() => confirm(`Delete "${m.title}" and its lessons?`) && run(() => deleteModule(m.id), 'Module deleted.')}>Delete</Btn>
            </div>
            {m.lessons.map((l, li) => (
              <div key={l.id} style={{ display: 'flex', gap: 8, alignItems: 'center', padding: '8px 10px', borderRadius: 12, background: open === l.id ? 'rgba(44,203,245,.12)' : 'var(--sunk)', flexWrap: 'wrap' }}>
                <Mono className="muted" style={{ minWidth: 36 }}>{mi + 1}.{li + 1}</Mono>
                <button type="button" onClick={() => setOpen(l.id)} style={{ flex: '1 1 200px', textAlign: 'left', background: 'none', border: 0, color: 'var(--fg)', font: "500 15px 'Outfit', sans-serif", cursor: 'pointer', padding: 0 }}>
                  {l.title}
                  <span className="muted" style={{ fontSize: 12, marginLeft: 8 }}>
                    {l.kind === 'quiz' ? 'Quiz' : l.kind === 'text' ? 'Reading' : l.kind === 'file' ? 'Download' : l.video_url ? 'Video' : 'Video · no link yet'}
                    {l.duration_label ? ` · ${l.duration_label}` : ''}{l.is_preview ? ' · Free preview' : ''}
                  </span>
                </button>
                <Btn aria-label="Move up" disabled={pending || li === 0} onClick={() => run(() => moveLesson(l.id, -1))}>↑</Btn>
                <Btn aria-label="Move down" disabled={pending || li === m.lessons.length - 1} onClick={() => run(() => moveLesson(l.id, 1))}>↓</Btn>
                <Btn onClick={() => setOpen(l.id)}>Edit</Btn>
              </div>
            ))}
            <span style={{ display: 'flex', gap: 8 }}>
              <Btn disabled={pending} onClick={() => { const t = prompt('Lesson title'); if (t) run(() => addLesson(m.id, course.id, t, 'video')); }}>+ Lesson</Btn>
              <Btn disabled={pending} onClick={() => { const t = prompt('Quiz title', `Module ${mi + 1} check`); if (t) run(() => addLesson(m.id, course.id, t, 'quiz')); }}>+ Quiz</Btn>
            </span>
          </div>
        ))}
      </Panel>
      <Panel title="Course details">
        <div style={grid(220)}>
          <Field label="Title" id="cb-t" wide><input id="cb-t" className="input" value={f.title} onChange={set('title')} /></Field>
          <Field label="One-line summary" id="cb-s" wide><input id="cb-s" className="input" value={f.subtitle} onChange={set('subtitle')} /></Field>
          <Field label="Category" id="cb-c"><select id="cb-c" className="input" value={f.category} onChange={set('category')}>{CATS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></Field>
          <Field label="Level" id="cb-l"><select id="cb-l" className="input" value={f.level} onChange={set('level')}>{LEVELS.map((l) => <option key={l}>{l}</option>)}</select></Field>
          <Field label="Total length" id="cb-d"><input id="cb-d" className="input" value={f.duration_label} placeholder="6h" onChange={set('duration_label')} /></Field>
          <Field label="Price ($)" id="cb-p"><input id="cb-p" className="input" type="number" min="0" step="0.01" value={f.price_usd} onChange={set('price_usd')} /></Field>
          <Field label="Was ($, optional)" id="cb-w"><input id="cb-w" className="input" type="number" min="0" step="0.01" value={f.was_usd} onChange={set('was_usd')} /></Field>
          <Field label="Naira price (optional, else converted)" id="cb-n"><input id="cb-n" className="input" type="number" min="0" value={f.price_ngn} onChange={set('price_ngn')} /></Field>
          <Field label="Description" id="cb-ds" wide><textarea id="cb-ds" className="input" rows={5} value={f.description} onChange={set('description')} style={{ padding: '12px 16px' }} /></Field>
          <Field label="What students will learn (one per line)" id="cb-o"><textarea id="cb-o" className="input" rows={6} value={f.outcomes} onChange={set('outcomes')} style={{ padding: '12px 16px' }} /></Field>
          <Field label="Requirements (one per line)" id="cb-r"><textarea id="cb-r" className="input" rows={6} value={f.requirements} onChange={set('requirements')} style={{ padding: '12px 16px' }} /></Field>
        </div>
        <label style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 15 }}>
          <input type="checkbox" checked={f.has_certificate} onChange={set('has_certificate')} style={{ width: 18, height: 18, accentColor: '#2CCBF5' }} /> Award a certificate when students finish
        </label>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
          <span className="mono muted">Cover image</span>
          {course.cover_url ? <img src={course.cover_url} alt="" style={{ height: 48, borderRadius: 8 }} /> : <span className="muted" style={{ fontSize: 14 }}>None</span>}
          <input type="file" accept="image/*" onChange={(e) => setCover(e.target.files?.[0] || null)} aria-label="Cover image" />
          <Btn disabled={pending || !cover} onClick={() => { const fd = new FormData(); fd.set('courseId', course.id); fd.set('file', cover); run(() => uploadCover(fd), 'Cover saved.'); }}>Upload</Btn>
        </div>
        <Btn kind="cyan" small={false} disabled={pending} style={{ alignSelf: 'flex-start' }} onClick={() => run(() => updateCourse(course.id, f), 'Course saved.')}>{pending ? 'Saving…' : 'Save details'}</Btn>
      </Panel>
    </>
  );
}

// ───────────────── Quiz builder ─────────────────
const blankQ = () => ({ prompt: '', options: ['', '', '', ''], correct: 0, explanation: '' });

export function TutorQuizLive({ list, quiz }) {
  const { run, pending, note } = useRun();
  const [f, setF] = useState(quiz);
  useEffect(() => setF(quiz), [quiz]);
  if (!quiz) {
    return <Panel title="No quizzes yet"><p className="muted" style={{ margin: 0 }}>Add a quiz to a module in the course builder, then write its questions here.</p><Link className="btn btn-cyan" href="/tutor/builder" style={{ alignSelf: 'flex-start' }}>Open course builder</Link></Panel>;
  }
  const setQ = (i, patch) => setF({ ...f, questions: f.questions.map((q, k) => (k === i ? { ...q, ...patch } : q)) });
  return (
    <>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
        <select className="input" aria-label="Quiz" value={quiz.id} onChange={(e) => (window.location.href = `/tutor/quizzes?q=${e.target.value}`)} style={{ maxWidth: 420, minHeight: 44 }}>
          {list.map((q) => <option key={q.id} value={q.id}>{q.course} · {q.title} ({q.count})</option>)}
        </select>
        <span className="muted" style={{ fontSize: 14 }}>{quiz.attempts} attempts{quiz.passRate != null ? ` · ${quiz.passRate}% pass` : ''}</span>
      </div>
      <FormNote state={note} />
      <Panel>
        <div style={grid(220)}>
          <Field label="Quiz title" id="qz-t"><input id="qz-t" className="input" value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} /></Field>
          <Field label="Pass mark (%)" id="qz-p"><input id="qz-p" className="input" type="number" min="0" max="100" value={f.pass_mark} onChange={(e) => setF({ ...f, pass_mark: e.target.value })} /></Field>
        </div>
      </Panel>
      {f.questions.map((q, i) => (
        <Panel key={i} title={`Question ${i + 1}`} right={<Btn onClick={() => setF({ ...f, questions: f.questions.filter((_, k) => k !== i) })}>Remove</Btn>}>
          <textarea className="input" rows={2} aria-label={`Question ${i + 1}`} value={q.prompt} onChange={(e) => setQ(i, { prompt: e.target.value })} style={{ padding: '12px 16px' }} placeholder="Write the question" />
          <div role="radiogroup" aria-label="Answers" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {q.options.map((o, k) => (
              <label key={k} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <input type="radio" name={`correct-${i}`} checked={q.correct === k} onChange={() => setQ(i, { correct: k })} style={{ width: 20, height: 20, accentColor: '#22B573' }} aria-label={`Answer ${k + 1} is correct`} />
                <input className="input" value={o} placeholder={`Answer ${'ABCDEFGH'[k]}`} onChange={(e) => setQ(i, { options: q.options.map((x, j) => (j === k ? e.target.value : x)) })} />
                {q.options.length > 2 ? <Btn aria-label="Remove answer" onClick={() => setQ(i, { options: q.options.filter((_, j) => j !== k), correct: q.correct >= k && q.correct > 0 ? q.correct - 1 : q.correct })}>×</Btn> : null}
              </label>
            ))}
          </div>
          <span style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
            {q.options.length < 6 ? <Btn onClick={() => setQ(i, { options: [...q.options, ''] })}>+ Answer</Btn> : null}
            <span className="muted" style={{ fontSize: 13 }}>Tick the circle next to the right answer.</span>
          </span>
        </Panel>
      ))}
      <span style={{ display: 'flex', gap: 8 }}>
        <Btn small={false} onClick={() => setF({ ...f, questions: [...f.questions, blankQ()] })}>Add question</Btn>
        <Btn kind="cyan" small={false} disabled={pending} onClick={() => run(() => saveQuiz(f.id, f), 'Quiz saved.')}>{pending ? 'Saving…' : 'Save quiz'}</Btn>
      </span>
    </>
  );
}

// ───────────────── Students ─────────────────
export function TutorStudentsLive({ rows, attempts }) {
  const [tab, setTab] = useState('students');
  const [q, setQ] = useState('');
  const match = (...xs) => !q || xs.some((x) => String(x || '').toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <Tabs tabs={[['students', 'Students', rows.length], ['quiz', 'Quiz results', attempts.length]]} value={tab} onChange={setTab}>
        <input className="input" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" aria-label="Search" style={{ maxWidth: 240, minHeight: 44, marginLeft: 'auto' }} />
      </Tabs>
      <Panel>
        {tab === 'students' ? (
          <Table cols={['Student', 'Course', 'Progress', 'Enrolled', 'Status']} empty="No students yet."
            rows={rows.filter((r) => match(r.name, r.email, r.course)).map((r) => ({ key: r.key, cells: [<span key="n">{r.name}<br /><span className="muted" style={{ fontSize: 12 }}>{r.email}</span></span>, <Mono key="c">{r.course}</Mono>,
              <span key="p" style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 120 }}><span style={{ flex: 1, height: 6, background: 'var(--line)', borderRadius: 6 }}><span style={{ display: 'block', width: `${r.progress}%`, height: '100%', background: '#2CCBF5', borderRadius: 6 }} /></span>{r.progress}%</span>,
              r.since, <Flap key="s" color={r.status === 'completed' ? '#22B573' : '#2CCBF5'}>{r.status}</Flap>] }))} />
        ) : (
          <Table cols={['Student', 'Quiz', 'Score', 'Date']} empty="No attempts yet."
            rows={attempts.filter((a) => match(a.name, a.quiz)).map((a) => ({ key: a.key, cells: [a.name, a.quiz, <Flap key="s" color={a.passed ? '#22B573' : '#FD6886'}>{a.score}%</Flap>, a.date] }))} />
        )}
      </Panel>
    </>
  );
}

// ───────────────── Earnings ─────────────────
export function TutorEarningsLive({ stats, sales, payouts }) {
  const owed = Math.max(0, Number(stats.earned_ngn || 0) - Number(stats.paid_out || 0));
  return (
    <>
      <div style={grid(170)}>
        <Stat label="Earned (₦)" value={naira(stats.earned_ngn)} color="#22B573" />
        <Stat label="Earned ($)" value={`$${Number(stats.earned_usd || 0).toFixed(2)}`} color="#22B573" />
        <Stat label="Paid out" value={naira(stats.paid_out)} />
        <Stat label="Still to pay" value={naira(owed)} sub={`Your share is ${stats.share_percent ?? 70}% of each sale`} color="#F5B82C" />
      </div>
      <Panel title="Sales">
        <Table cols={['Date', 'Course', 'Student', 'Price', 'Your share']} empty="No sales yet."
          rows={sales.map((x) => ({ key: x.key, cells: [x.date, <span key="c"><Mono>{x.code}</Mono> {x.title}</span>, x.buyer, x.price, <strong key="s">{x.share}</strong>] }))} />
      </Panel>
      <Panel title="Payouts">
        <Table cols={['Date', 'Period', 'Amount', 'Status']} empty="No payouts yet. Flymatas pays tutors by bank transfer."
          rows={payouts.map((p) => ({ key: p.key, cells: [p.date, p.period, <strong key="a">{p.amount}</strong>, <Flap key="s" color={p.status === 'paid' ? '#2CCBF5' : '#F5B82C'}>{p.status === 'paid' ? 'Paid' : 'Scheduled'}</Flap>] }))} />
      </Panel>
    </>
  );
}
