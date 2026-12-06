"use client";

import { Fragment, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { markLesson, claimCertificate } from '@/app/actions/learning';
import Link from 'next/link';

// Screen converted from the Lesson design. State and derived values mirror the design's logic.
const INITIAL_STATE = {"m": 1, "l": 1, "theme": "light"};

class Logic {
  constructor(state, setState, props) {
    this.state = state;
    this.setState = setState;
    this.props = props || {};
  }

  
  renderVals() {
    const s = this.state;
    const v = (() => {
    const M = [["M3", "Proof of funds", [["What a strong bank statement looks like", "22m"], ["Sponsors and supporting letters", "15m"], ["Red flags to avoid", "12m"]]], ["M4", "Filling forms", [["Reading the form line by line", "20m"], ["Consistency across documents", "14m"], ["Practice: a full sample form", "30m"]]], ["M5", "Appointments and interviews", [["Booking the earliest appointment", "10m"], ["What happens at the visa centre", "12m"], ["Mock interview questions", "18m"]]]];
    const flat = []; M.forEach((m, mi) => m[2].forEach((l, li) => flat.push([mi, li, l[0]])));
    const idx = flat.findIndex(f => f[0] === s.m && f[1] === s.l);
    const go = d => () => { const n = flat[Math.max(0, Math.min(flat.length - 1, idx + d))]; this.setState({ m: n[0], l: n[1] }); };
    const mods = M.map(([code, t, ls], mi) => ({ code, t, color: mi === s.m ? '#2CCBF5' : 'var(--mut)', lessons: ls.map(([lt, d], li) => {
      const pos = flat.findIndex(f => f[0] === mi && f[1] === li); const cur = pos === idx; const done = pos < idx;
      return { t: lt, d, cur: cur ? 'true' : 'false', bg: cur ? 'rgba(44,203,245,.14)' : 'transparent', fg: cur ? 'var(--fg)' : 'var(--fg)', dotBg: done ? '#2CCBF5' : cur ? 'var(--fg)' : 'var(--line)', mark: done ? '✓' : '', pick: () => this.setState({ m: mi, l: li }) }; }) }));
    const V = this.props.view;
    if (V) {
      const F = V.modules.flatMap((m) => m.lessons);
      const i = F.findIndex((l) => l.id === V.current?.id);
      const cur = F[i];
      const href = (l) => `/learn?c=${encodeURIComponent(V.course.slug)}&l=${l.id}`;
      const vmods = V.modules.map((m) => ({ code: m.code, t: m.title, color: cur && m.lessons.some((l) => l.id === cur.id) ? '#2CCBF5' : 'var(--mut)', lessons: m.lessons.map((l) => {
        const isCur = cur && l.id === cur.id;
        return { t: l.title, d: l.kind === 'quiz' ? `Quiz${l.dur ? ' · ' + l.dur : ''}` : l.dur, cur: isCur ? 'true' : 'false', bg: isCur ? 'rgba(44,203,245,.14)' : 'transparent', fg: 'var(--fg)', dotBg: l.done ? '#2CCBF5' : isCur ? 'var(--fg)' : 'var(--line)', mark: l.done ? '✓' : '', pick: () => this.props.nav(href(l)) }; }) }));
      const m = cur ? V.modules[cur.mi] : null;
      const allDone = V.doneCount === V.total && V.total > 0;
      return { live: true, V, cur, mods: vmods, current: cur ? cur.title : 'This course has no lessons yet',
        where: cur ? `${V.course.code} · Module ${cur.mi + 1} · Lesson ${cur.li + 1} of ${m.lessons.length}` : V.course.code,
        label: cur ? `Lesson ${cur.mi + 1}.${cur.li + 1}` : '',
        pct: V.total ? Math.round((100 * V.doneCount) / V.total) : 0, allDone,
        prevHref: i > 0 ? href(F[i - 1]) : null, nextHref: i >= 0 && i < F.length - 1 ? href(F[i + 1]) : null,
        quizHref: V.quizId ? `/learn/quiz?c=${encodeURIComponent(V.course.slug)}&q=${V.quizId}` : null };
    }
    return { mods, current: flat[idx][2], prev: go(-1), next: go(1) };
    })();
    const light = (s.theme || 'light') === 'light';
    return Object.assign(v, { theme: light ? 'light' : 'dark', isLight: light, isDark: !light, themeLabel: light ? 'Switch to dark mode' : 'Switch to light mode', toggleTheme: () => this.setState({ theme: light ? 'dark' : 'light' }) });
  }
}

export default function LessonScreen(rawProps) {
  const router = useRouter();
  const props = { ...rawProps, nav: (h) => router.push(h) };
  const [state, setRaw] = useState(INITIAL_STATE);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const [note, setNote] = useState('');
  const setState = (patch) => setRaw((s) => ({ ...s, ...(typeof patch === 'function' ? patch(s) : patch) }));
  const v = new Logic(state, setState, props).renderVals();
  const noteKey = v.live && v.cur ? `fav-note-${v.cur.id}` : null;
  useEffect(() => { if (!noteKey) return; try { setNote(localStorage.getItem(noteKey) || ''); } catch {} }, [noteKey]);
  const saveNote = () => { if (!noteKey) return; try { localStorage.setItem(noteKey, note); setMsg('Note saved on this device.'); } catch { setMsg('Could not save the note on this device.'); } };
  const completeAndNext = async () => {
    if (!v.live) return v.next();
    if (!v.cur) return;
    setBusy(true); setMsg('');
    if (!v.cur.done) { const r = await markLesson(v.cur.id, v.V.course.id, true); if (r.error) { setMsg(r.error); setBusy(false); return; } }
    if (v.nextHref) router.push(v.nextHref); else router.refresh();
    setBusy(false);
  };
  const getCertificate = async () => {
    setBusy(true); setMsg('');
    const r = await claimCertificate(v.V.course.id);
    setBusy(false);
    if (r.error) setMsg(r.error); else router.push(`/certificate?code=${encodeURIComponent(r.code)}`);
  };
  const E = props.embed;
  return (
    <>
      <div className="th" data-theme={v.theme} style={{ "width": "100%", "overflowX": "hidden", "background": "var(--bg)", "color": "var(--fg)", "minHeight": "100vh" }}>
        <div style={{ "display": "flex", "flexWrap": "wrap", "minHeight": "100vh" }}>
          <main style={{ "flex": "999 1 640px", "minWidth": "0", "display": "flex", "flexDirection": "column" }}>
            <header style={{ "display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "16px", "padding": "16px 24px", "borderBottom": "1px solid rgba(44,203,245,.18)" }}>
              <Link href="/dashboard" style={{ "display": "flex", "alignItems": "center", "gap": "10px", "color": "var(--fg)", "textDecoration": "none", "fontWeight": "600" }}>
                <span style={{ "transform": "rotate(180deg)", "display": "inline-flex" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6"></path>
                  </svg>
                </span>
                Flight deck
              </Link>
              <span className="mono muted">
                {v.live ? v.where : 'VIS-101 · Module 4 · Lesson 2 of 3'}
              </span>
              <a className="btn btn-ghost" href="#notes" style={{ "minHeight": "40px" }}>
                Notes
              </a>
            </header>
            <div style={{ "padding": "24px", "display": "flex", "flexDirection": "column", "gap": "22px" }}>
{v.live ? (
              <div style={{ "borderRadius": "20px", "aspectRatio": "16 / 9", "overflow": "hidden", "background": "#060B1F", "border": "1px solid rgba(44,203,245,.25)", "display": "grid", "placeItems": "center" }}>
                {E?.type === 'iframe' ? (
                  <iframe src={E.src} title={v.current} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowFullScreen style={{ "width": "100%", "height": "100%", "border": 0 }} />
                ) : E?.type === 'video' ? (
                  <video src={E.src} controls playsInline controlsList="nodownload" style={{ "width": "100%", "height": "100%", "background": "#000" }} />
                ) : (
                  <div style={{ "textAlign": "center", "padding": "24px", "color": "#B4C0E0" }}>
                    <div className="h" style={{ "fontSize": "26px", "color": "#FDFDFA" }}>{v.cur?.kind === 'quiz' ? 'Quiz time' : 'Reading lesson'}</div>
                    <div style={{ "marginTop": "8px" }}>{v.cur?.kind === 'quiz' ? 'Answer the questions to complete this lesson.' : 'This lesson has notes instead of a video. Read them below.'}</div>
                    {v.quizHref ? <Link className="btn btn-cyan" href={v.quizHref} style={{ "marginTop": "16px" }}>Start the quiz</Link> : null}
                  </div>
                )}
              </div>
) : (
              <div className="sky stars" style={{ "borderRadius": "20px", "aspectRatio": "16 / 9", "display": "grid", "placeItems": "center", "border": "1px solid rgba(44,203,245,.25)" }}>
                <div className="hud" aria-hidden="true" style={{ "position": "absolute", "inset": "0", "opacity": ".6" }}></div>
                <div aria-hidden="true" style={{ "position": "absolute", "left": "24px", "top": "20px" }} className="mono">
                  <span className="blink" style={{ "color": "#FD6886" }}>
                    ● REC
                  </span>
                  {" "}
                  <span className="muted">
                    Flymatas Varsity studio
                  </span>
                </div>
                <button type="button" aria-label="Play lesson" style={{ "position": "relative", "zIndex": "2", "width": "96px", "height": "96px", "borderRadius": "50%", "border": "0", "background": "#2CCBF5", "color": "#060B1F", "cursor": "pointer", "display": "grid", "placeItems": "center", "boxShadow": "0 0 0 14px rgba(44,203,245,.18), 0 0 60px rgba(44,203,245,.5)" }}>
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#060B1F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M7 4l13 8-13 8V4z"></path>
                  </svg>
                </button>
                <div style={{ "position": "absolute", "left": "20px", "right": "20px", "bottom": "18px", "display": "flex", "alignItems": "center", "gap": "14px" }} className="mono">
                  <span>
                    04:12
                  </span>
                  <div style={{ "flex": "1 1 auto", "height": "6px", "borderRadius": "6px", "background": "var(--line)", "position": "relative" }}>
                    <div style={{ "position": "absolute", "left": "0", "top": "0", "bottom": "0", "width": "30%", "background": "#2CCBF5", "borderRadius": "6px" }}></div>
                  </div>
                  <span className="muted">
                    14:00
                  </span>
                </div>
              </div>
)}
              <div style={{ "display": "flex", "justifyContent": "space-between", "alignItems": "flex-start", "gap": "16px", "flexWrap": "wrap" }}>
                <div>
                  <span className="mono" style={{ "color": "var(--ink)" }}>
                    {v.live ? v.label : 'Lesson 4.2'}
                  </span>
                  <h1 className="h" style={{ "fontSize": "40px", "marginTop": "8px" }}>
                    {v.current}
                  </h1>
                </div>
                <div style={{ "display": "flex", "gap": "10px" }}>
                  <button type="button" className="btn btn-ghost" onClick={v.live ? () => v.prevHref && router.push(v.prevHref) : v.prev} disabled={v.live && !v.prevHref}>
                    Previous
                  </button>
                  {v.live && v.cur?.kind === 'quiz' && !v.cur.done && v.quizHref ? (
                    <Link className="btn btn-cyan" href={v.quizHref}>Take the quiz</Link>
                  ) : v.live && v.allDone && v.V.course.hasCertificate ? (
                    <button type="button" className="btn btn-cyan" onClick={v.V.course.cert ? () => router.push(`/certificate?code=${encodeURIComponent(v.V.course.cert)}`) : getCertificate} disabled={busy}>
                      {v.V.course.cert ? 'View certificate' : busy ? 'Issuing…' : 'Get my certificate'}
                    </button>
                  ) : (
                  <button type="button" className="btn btn-cyan" onClick={completeAndNext} disabled={busy || (v.live && !v.cur)}>
                    {busy ? 'Saving…' : v.live && v.cur?.done ? (v.nextHref ? 'Next lesson' : 'Completed') : v.live && !v.nextHref ? 'Mark complete' : "Mark complete & next"}
                  </button>
                  )}
                </div>
              </div>
              <div className="g2">
                <div className="panel" style={{ "padding": "22px" }}>
                  <h2 className="h" style={{ "fontSize": "22px", "marginBottom": "10px" }}>
                    In this lesson
                  </h2>
                  <p className="muted" style={{ "margin": "0", "fontSize": "15px", "lineHeight": "1.65" }}>
                    {v.live ? (props.content?.body || 'No notes for this lesson.') : '[Lesson summary from the instructor goes here: key points, downloads and links.]'}
                  </p>
                  {v.live && props.content?.resource_url ? (
                    <a className="btn btn-ghost" href={props.content.resource_url} target="_blank" rel="noreferrer" style={{ "marginTop": "14px" }}>Download lesson file</a>
                  ) : null}
                  {msg ? <p role="status" style={{ "margin": "12px 0 0", "fontSize": "14px", "color": "var(--ink)" }}>{msg}</p> : null}
                </div>
                <div id="notes" className="panel" style={{ "padding": "22px", "display": "flex", "flexDirection": "column", "gap": "10px" }}>
                  <label htmlFor="note" className="h" style={{ "fontSize": "22px" }}>
                    My notes
                  </label>
                  <textarea id="note" className="input" rows="4" style={{ "padding": "12px 16px" }} placeholder={v.live ? 'Write a note for this lesson…' : 'Write a note at 04:12…'} value={v.live ? note : undefined} onChange={v.live ? (e) => setNote(e.target.value) : undefined} />
                  <button type="button" className="btn btn-ghost" style={{ "alignSelf": "flex-start" }} onClick={saveNote}>
                    Save note
                  </button>
                </div>
              </div>
            </div>
          </main>
          <aside style={{ "flex": "1 1 360px", "minWidth": "0", "background": "var(--card)", "borderLeft": "1px solid rgba(44,203,245,.18)", "padding": "24px", "display": "flex", "flexDirection": "column", "gap": "14px" }}>
            <img src="/assets/varsity-logo-white.png" alt="Flymatas Aviation Varsity" style={{ "height": "40px", "width": "auto", "alignSelf": "flex-start" }} />
            <div>
              <span className="mono muted">
                Course progress
              </span>
              <div style={{ "display": "flex", "alignItems": "center", "gap": "12px", "marginTop": "8px" }}>
                <div style={{ "flex": "1 1 auto", "height": "8px", "background": "var(--line)", "borderRadius": "8px" }}>
                  <div style={{ "width": `${v.live ? v.pct : 62}%`, "height": "100%", "background": "#2CCBF5", "borderRadius": "8px" }}></div>
                </div>
                <span className="mono" style={{ "color": "var(--ink)" }}>
                  {v.live ? v.pct : 62}%
                </span>
              </div>
            </div>
            {(v.mods || []).map((m, __i6) => (
              <Fragment key={__i6}>
                <div style={{ "borderTop": "1px solid var(--line)", "paddingTop": "12px" }}>
                  <div className="mono" style={{ "color": m.color, "marginBottom": "8px" }}>
                    {m.code}{" · "}{m.t}
                  </div>
                  {(m.lessons || []).map((l, __i9) => (
                    <Fragment key={__i9}>
                      {" "}
                      <button type="button" onClick={l.pick} aria-current={l.cur} style={{ "width": "100%", "minHeight": "44px", "display": "flex", "alignItems": "center", "gap": "10px", "padding": "8px 10px", "borderRadius": "10px", "border": "0", "cursor": "pointer", "textAlign": "left", "font": "500 14px 'Outfit', sans-serif", "background": l.bg, "color": l.fg }}>
                        <span aria-hidden="true" style={{ "width": "22px", "height": "22px", "borderRadius": "50%", "display": "grid", "placeItems": "center", "flex": "0 0 auto", "background": l.dotBg, "color": "#060B1F", "fontSize": "12px" }}>
                          {l.mark}
                        </span>
                        <span style={{ "flex": "1 1 auto" }}>
                          {l.t}
                        </span>
                        <span className="mono muted">
                          {l.d}
                        </span>
                      </button>
                      {" "}
                    </Fragment>
                  ))}
                </div>
              </Fragment>
            ))}
          </aside>
        </div>
      </div>
    </>
  );
}
