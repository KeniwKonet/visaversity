"use client";

import { Fragment, useState } from 'react';
import { useRouter } from 'next/navigation';
import { submitQuiz } from '@/app/actions/learning';
import Link from 'next/link';
import { signOut } from '@/app/actions/auth';

// Screen converted from the Quiz design. State and derived values mirror the design's logic.
const INITIAL_STATE = {"a": "B", "theme": "light", "i": 0, "ans": [], "result": null, "busy": false, "err": ""};

class Logic {
  constructor(state, setState, props) {
    this.state = state;
    this.setState = setState;
    this.props = props || {};
  }

  
  renderVals() {
    const s = this.state;
    const v = (() => {
    const opts = [['A', 'A large, recent deposit right before applying'], ['B', 'Steady income and balance over several months'], ['C', 'A balance shown only on the day you apply'], ['D', 'Funds held in a friend’s account']]
      .map(([k, t]) => ({ k, t, on: s.a === k ? 'true' : 'false', border: s.a === k ? '#2CCBF5' : 'var(--line)', bg: s.a === k ? 'rgba(44,203,245,.12)' : 'transparent', keyBg: s.a === k ? '#2CCBF5' : 'var(--line)', keyFg: s.a === k ? '#060B1F' : 'var(--fg)', pick: () => this.setState({ a: k }) }));
    const Q = this.props.quiz;
    if (Q) {
      const n = Q.questions.length;
      const cur = Q.questions[s.i] || { prompt: '', options: [] };
      const letters = 'ABCDEFGH';
      const R = s.result;
      const qopts = cur.options.map((t, k) => {
        const on = s.ans[s.i] === k;
        const rev = R ? R.review?.[s.i] : null;
        const good = rev && rev.correct === k; const bad = rev && on && rev.correct !== k;
        return { k: letters[k], t, on: on ? 'true' : 'false', border: good ? '#22B573' : bad ? '#FD6886' : on ? '#2CCBF5' : 'var(--line)', bg: good ? 'rgba(34,181,115,.12)' : bad ? 'rgba(253,104,134,.12)' : on ? 'rgba(44,203,245,.12)' : 'transparent', keyBg: on ? '#2CCBF5' : 'var(--line)', keyFg: on ? '#060B1F' : 'var(--fg)', pick: () => { if (R) return; const a = [...s.ans]; a[s.i] = k; this.setState({ ans: a }); } };
      });
      return { live: true, Q, R, n, opts: qopts, qn: s.i + 1, prog: `${Math.round(((s.i + 1) / Math.max(n, 1)) * 100)}%`, q: cur.prompt,
        answered: s.ans.filter((x) => x != null).length,
        dots: Q.questions.map((_, k) => ({ k: k + 1, cur: k === s.i, done: s.ans[k] != null, right: R?.review?.[k] ? R.review[k].given === R.review[k].correct : null, go: () => this.setState({ i: k }) })),
        prev: () => this.setState({ i: Math.max(0, s.i - 1) }),
        next: () => this.setState({ i: Math.min(n - 1, s.i + 1) }) };
    }
    return { opts, qn: 3, prog: '50%', q: 'Which bank statement pattern is most likely to support a visitor visa application?' };
    })();
    const light = (s.theme || 'light') === 'light';
    return Object.assign(v, { theme: light ? 'light' : 'dark', isLight: light, isDark: !light, themeLabel: light ? 'Switch to dark mode' : 'Switch to light mode', toggleTheme: () => this.setState({ theme: light ? 'dark' : 'light' }) });
  }
}

export default function QuizScreen(props) {
  const [state, setRaw] = useState(INITIAL_STATE);
  const setState = (patch) => setRaw((s) => ({ ...s, ...(typeof patch === 'function' ? patch(s) : patch) }));
  const v = new Logic(state, setState, props).renderVals();
  const router = useRouter();
  const send = async () => {
    if (v.answered < v.n) { setState({ err: `Answer all ${v.n} questions first.` }); return; }
    setState({ busy: true, err: '' });
    const r = await submitQuiz(v.Q.id, Array.from({ length: v.n }, (_, k) => state.ans[k]));
    setState(r.error ? { busy: false, err: r.error } : { busy: false, result: r.result, i: 0 });
    if (!r.error) router.refresh();
  };
  return (
    <>
      <div className="th" data-theme={v.theme} style={{ "width": "100%", "overflowX": "hidden", "background": "var(--bg)", "color": "var(--fg)", "minHeight": "100vh" }}>
        <div className="app" style={{ "--rc": "#2CCBF5" }}>
          <header className="topbar">
            <Link className="brandpill" href="/">
              <img className="logo-d" src="/assets/varsity-logo-white.png" alt="Flymatas Aviation Varsity" style={{ "height": "36px", "width": "auto" }} />
              <img className="logo-l" src="/assets/varsity-logo-color.png" alt="Flymatas Aviation Varsity" style={{ "height": "36px", "width": "auto" }} />
            </Link>
            <nav className="pillnav" aria-label="Student navigation">
              <Link href="/dashboard">
                <span className="nd" aria-hidden="true"></span>
                Flight deck
              </Link>
              <Link href="/dashboard/courses">
                <span className="nd" aria-hidden="true"></span>
                My courses
              </Link>
              <Link href="/learn/quiz" aria-current="page">
                <span className="nd" aria-hidden="true"></span>
                Quizzes
              </Link>
              <Link href="/certificate">
                <span className="nd" aria-hidden="true"></span>
                Certificates
              </Link>
              <Link href="/checkout/success">
                <span className="nd" aria-hidden="true"></span>
                Purchases
              </Link>
              <Link href="/dashboard/profile">
                <span className="nd" aria-hidden="true"></span>
                Profile
              </Link>
            </nav>
            <button type="button" className="circ" aria-label={v.themeLabel} onClick={v.toggleTheme}>
              {v.isLight ? (
                <>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"></path>
                  </svg>
                </>
              ) : null}
              {v.isDark ? (
                <>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                    <path d="M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"></path>
                  </svg>
                </>
              ) : null}
            </button>
            {" "}
            <button type="button" className="circ" aria-label="Search">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-4.3-4.3"></path>
              </svg>
            </button>
            {" "}
            <button type="button" className="circ" aria-label="Notifications" style={{ "position": "relative" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0"></path>
              </svg>
              <span aria-hidden="true" style={{ "position": "absolute", "top": "12px", "right": "13px", "width": "8px", "height": "8px", "borderRadius": "50%", "background": "#FD6886" }}></span>
            </button>
            <div className="who">
              <span style={{ "fontSize": "13px", "lineHeight": "1.25" }}>
                <strong style={{ "display": "block" }}>
                  {props.me?.name || 'Demo user'}
                </strong>
                <span className="muted">
                  Student
                </span>
              </span>
              <span style={{ "width": "44px", "height": "44px", "borderRadius": "50%", "background": "#2CCBF5", "color": "#0C0D11", "display": "grid", "placeItems": "center", "font": "700 14px 'Outfit', sans-serif" }}>
                {props.me?.initials || 'AV'}
              </span>
            </div>
            <form action={signOut} style={{ "display": "contents" }}>
              <button type="submit" className="circ" aria-label="Log out" title="Log out">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h11"></path>
                </svg>
              </button>
            </form>
          </header>
          <div className="headrow">
            <div style={{ "display": "flex", "gap": "16px", "alignItems": "center", "minWidth": "0" }}>
              <Link className="circ" href="/" aria-label="Back to the Varsity site">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M19 12H5M11 6l-6 6 6 6"></path>
                </svg>
              </Link>
              <div style={{ "minWidth": "0" }}>
                <span className="muted" style={{ "fontSize": "14px" }}>
                  VIS-101 · Module 3
                </span>
                <h1 className="ttl">
                  Quiz
                </h1>
              </div>
            </div>
            {props.stats ? (
            <div className="stats" aria-label="Summary">
              {props.stats.map((st, i) => (
                <div className="stat" key={i}>
                  <b>
                    {st.value}
                  </b>
                  <span>
                    {st.top}
                    <br />
                    {st.bottom}
                  </span>
                </div>
              ))}
            </div>
            ) : (
            <div className="stats" aria-label="Summary">
              <div className="stat">
                <b>
                  62%
                </b>
                <span>
                  <em>
                    +8%
                  </em>
                  VIS-101
                  <br />
                  progress
                </span>
              </div>
              <div className="stat">
                <b>
                  5
                </b>
                <span>
                  day
                  <br />
                  streak
                </span>
              </div>
              <div className="stat">
                <b>
                  2
                </b>
                <span>
                  certificates
                  <br />
                  earned
                </span>
              </div>
            </div>
            )}
          </div>
          <div style={{ "display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "12px", "flexWrap": "wrap", "marginBottom": "-6px" }}>
            {!props.me ? (<span className="muted" style={{ "fontSize": "12px", "border": "1px dashed var(--line)", "padding": "6px 12px", "borderRadius": "999px" }}>
              Example data
            </span>) : null}
            <div style={{ "display": "flex", "gap": "10px", "alignItems": "center", "flexWrap": "wrap" }}>
              <Link className="btn btn-ghost btn-sm" href={v.live ? v.Q.backHref : '/learn'}>
                Back to lesson
              </Link>
            </div>
          </div>
          <div className="content">
            <div className="two">
              <div className="main panel" style={{ "padding": "30px", "display": "flex", "flexDirection": "column", "gap": "22px" }}>
                <div style={{ "display": "flex", "justifyContent": "space-between", "alignItems": "center", "flexWrap": "wrap", "gap": "12px" }}>
                  <span className="mono" style={{ "color": "var(--ink)" }}>
                    {"Question "}{v.qn}{" of "}{v.live ? v.n : 5}
                  </span>
                  <span className="mono" style={{ "color": "#F5B82C", "display": "flex", "gap": "6px", "alignItems": "center" }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z"></path>
                    </svg>
                    {v.live ? (v.R ? ` Score ${v.R.score}%` : ` ${v.answered}/${v.n} answered`) : " 08:42 left"}
                  </span>
                </div>
                <div style={{ "height": "6px", "background": "var(--line)", "borderRadius": "6px" }}>
                  <div style={{ "height": "100%", "width": v.prog, "background": "#2CCBF5", "borderRadius": "6px", "transition": "width .4s" }}></div>
                </div>
                <h2 className="h" style={{ "fontSize": "30px", "lineHeight": "1.25" }}>
                  {v.q}
                </h2>
                {v.R ? (
                  <div role="status" style={{ "padding": "16px 18px", "borderRadius": "14px", "background": v.R.passed ? 'rgba(34,181,115,.12)' : 'rgba(253,104,134,.12)', "border": `1px solid ${v.R.passed ? '#22B573' : '#FD6886'}` }}>
                    <strong>{v.R.passed ? `Passed: ${v.R.right} of ${v.R.total} correct (${v.R.score}%).` : `Not yet: ${v.R.right} of ${v.R.total} correct (${v.R.score}%). You need ${v.R.pass_mark}%.`}</strong>
                    <div className="muted" style={{ "fontSize": "14px", "marginTop": "4px" }}>{v.R.passed ? 'This lesson is now marked complete. Review the answers below.' : 'Review the answers below, then try again.'}</div>
                  </div>
                ) : null}
                <div role="radiogroup" aria-label="Answer choices" style={{ "display": "flex", "flexDirection": "column", "gap": "10px" }}>
                  {(v.opts || []).map((o, __i9) => (
                    <Fragment key={__i9}>
                      {" "}
                      <button type="button" role="radio" aria-checked={o.on} onClick={o.pick} style={{ "minHeight": "60px", "display": "flex", "alignItems": "center", "gap": "14px", "padding": "12px 16px", "borderRadius": "14px", "border": `1.5px solid ${o.border}`, "background": o.bg, "color": "var(--fg)", "cursor": "pointer", "textAlign": "left", "font": "500 16px 'Outfit', sans-serif" }}>
                        <span style={{ "width": "32px", "height": "32px", "borderRadius": "8px", "display": "grid", "placeItems": "center", "font": "700 14px 'Martian Mono', monospace", "background": o.keyBg, "color": o.keyFg, "flex": "0 0 auto" }}>
                          {o.k}
                        </span>
                        {o.t}
                      </button>
                      {" "}
                    </Fragment>
                  ))}
                </div>
                <div style={{ "display": "flex", "justifyContent": "space-between", "gap": "10px" }}>
                  <button type="button" className="btn btn-ghost" onClick={v.live ? v.prev : undefined} disabled={v.live && v.qn === 1}>
                    Previous
                  </button>
                  {v.live && v.qn < v.n ? (
                    <button type="button" className="btn btn-cyan" onClick={v.next}>
                      Next question
                    </button>
                  ) : v.live && v.R ? (
                    v.R.passed ? (
                      <Link className="btn btn-cyan" href={v.Q.backHref}>Back to the course</Link>
                    ) : (
                      <button type="button" className="btn btn-cyan" onClick={() => setState({ result: null, ans: [], i: 0 })}>Try again</button>
                    )
                  ) : (
                  <button type="button" className="btn btn-cyan" onClick={v.live ? send : undefined} disabled={state.busy}>
                    {v.live ? (state.busy ? 'Marking…' : 'Submit quiz') : 'Submit answer'}
                  </button>
                  )}
                </div>
                {state.err ? <p role="alert" style={{ "margin": 0, "color": "#C23559", "fontSize": "14px" }}>{state.err}</p> : null}
                <div style={{ "display": "none" }}>
                </div>
              </div>
              <aside className="side" style={{ "display": "flex", "flexDirection": "column", "gap": "14px" }}>
                <div className="panel" style={{ "padding": "22px" }}>
                  <span className="mono muted">
                    Quiz
                  </span>
                  <h3 className="h" style={{ "fontSize": "22px", "marginTop": "6px" }}>
                    {v.live ? v.Q.title : 'Module 3 check: Proof of funds'}
                  </h3>
                  <p className="muted" style={{ "margin": "8px 0 0", "fontSize": "14px" }}>
                    {v.live ? `${v.Q.code} · Pass mark ${v.Q.passMark}%${v.Q.best != null ? ` · Best ${v.Q.best}%` : ''}` : 'VIS-101 · Pass mark 70% · 2 attempts'}
                  </p>
                </div>
                <div className="panel" style={{ "padding": "22px" }}>
                  <span className="mono muted">
                    Questions
                  </span>
{v.live ? (
                  <div style={{ "display": "grid", "gridTemplateColumns": "repeat(5, minmax(0,1fr))", "gap": "8px", "marginTop": "12px" }}>
                    {v.dots.map((d) => (
                      <button key={d.k} type="button" onClick={d.go} aria-label={`Question ${d.k}`} style={{ "height": "40px", "borderRadius": "10px", "display": "grid", "placeItems": "center", "fontWeight": "700", "cursor": "pointer", "font": "700 14px 'Outfit', sans-serif",
                        "background": d.right === true ? '#22B573' : d.right === false ? '#FD6886' : d.done ? '#2CCBF5' : 'transparent',
                        "color": d.done || d.right != null ? '#060B1F' : 'var(--mut)',
                        "border": d.cur ? '1.5px solid #2CCBF5' : '1px solid var(--line)' }}>
                        {d.k}
                      </button>
                    ))}
                  </div>
) : (
                  <div style={{ "display": "grid", "gridTemplateColumns": "repeat(5, minmax(0,1fr))", "gap": "8px", "marginTop": "12px" }}>
                    <span style={{ "height": "40px", "borderRadius": "10px", "display": "grid", "placeItems": "center", "background": "#2CCBF5", "color": "#060B1F", "fontWeight": "700" }}>
                      1
                    </span>
                    <span style={{ "height": "40px", "borderRadius": "10px", "display": "grid", "placeItems": "center", "background": "#2CCBF5", "color": "#060B1F", "fontWeight": "700" }}>
                      2
                    </span>
                    <span style={{ "height": "40px", "borderRadius": "10px", "display": "grid", "placeItems": "center", "border": "1.5px solid #2CCBF5", "fontWeight": "700" }}>
                      3
                    </span>
                    <span style={{ "height": "40px", "borderRadius": "10px", "display": "grid", "placeItems": "center", "border": "1px solid var(--line)", "color": "var(--mut)" }}>
                      4
                    </span>
                    <span style={{ "height": "40px", "borderRadius": "10px", "display": "grid", "placeItems": "center", "border": "1px solid var(--line)", "color": "var(--mut)" }}>
                      5
                    </span>
                  </div>
)}
                </div>
              </aside>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
