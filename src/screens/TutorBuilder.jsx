"use client";

import { Fragment, useState } from 'react';
import Link from 'next/link';
import { signOut } from '@/app/actions/auth';

// Screen converted from the TutorBuilder design. State and derived values mirror the design's logic.
const INITIAL_STATE = {"m": 2, "l": 0, "theme": "light"};

class Logic {
  constructor(state, setState, props) {
    this.state = state;
    this.setState = setState;
    this.props = props || {};
  }

  
  renderVals() {
    const s = this.state;
    const v = (() => {
    const M = [["M1", "Understanding visas", [["v", "How embassies decide", "12m"], ["v", "Visitor, student, work and residency visas", "18m"], ["q", "Quiz: visa basics", "5 questions"]]], ["M2", "Building your document file", [["v", "The core document checklist", "20m"], ["t", "Ties to home: proving you will return", "16m"]]], ["M3", "Proof of funds", [["v", "What a strong bank statement looks like", "22m"], ["q", "Module 3 check: Proof of funds", "5 questions"]]]];
    const mods = M.map(([code, t, ls], mi) => ({ code, t, lessons: ls.map(([k, lt, d], li) => { const on = s.m === mi && s.l === li; return { t: lt, d, kind: k === 'q' ? 'QUIZ' : k === 't' ? 'TEXT' : 'VIDEO', ic: k === 'q' ? '#F5B82C' : '#2CCBF5', on: on ? 'true' : 'false', bg: on ? 'rgba(44,203,245,.14)' : 'transparent', pick: () => this.setState({ m: mi, l: li }) }; }) }));
    const cur = M[s.m][2][s.l];
    return { mods, cur: cur[1], curD: cur[2] };
    })();
    const light = (s.theme || 'light') === 'light';
    return Object.assign(v, { theme: light ? 'light' : 'dark', isLight: light, isDark: !light, themeLabel: light ? 'Switch to dark mode' : 'Switch to light mode', toggleTheme: () => this.setState({ theme: light ? 'dark' : 'light' }) });
  }
}

export default function TutorBuilderScreen(props) {
  const [state, setRaw] = useState(INITIAL_STATE);
  const setState = (patch) => setRaw((s) => ({ ...s, ...(typeof patch === 'function' ? patch(s) : patch) }));
  const v = new Logic(state, setState, props).renderVals();
  return (
    <>
      <div className="th" data-theme={v.theme} style={{ "width": "100%", "overflowX": "hidden", "background": "var(--bg)", "color": "var(--fg)", "minHeight": "100vh" }}>
        <div className="app" style={{ "--rc": "#F5B82C" }}>
          <header className="topbar">
            <Link className="brandpill" href="/">
              <img className="logo-d" src="/assets/varsity-logo-white.png" alt="Flymatas Aviation Varsity" style={{ "height": "36px", "width": "auto" }} />
              <img className="logo-l" src="/assets/varsity-logo-color.png" alt="Flymatas Aviation Varsity" style={{ "height": "36px", "width": "auto" }} />
            </Link>
            <nav className="pillnav" aria-label="Tutor studio navigation">
              <Link href="/tutor">
                <span className="nd" aria-hidden="true"></span>
                Overview
              </Link>
              <Link href="/tutor/builder" aria-current="page">
                <span className="nd" aria-hidden="true"></span>
                Course builder
              </Link>
              <Link href="/tutor/quizzes">
                <span className="nd" aria-hidden="true"></span>
                Quiz builder
              </Link>
              <Link href="/tutor/students">
                <span className="nd" aria-hidden="true"></span>
                Students
              </Link>
              <Link href="/tutor/earnings">
                <span className="nd" aria-hidden="true"></span>
                Earnings
              </Link>
              <Link href="/instructor">
                <span className="nd" aria-hidden="true"></span>
                Public profile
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
                  Tutor studio
                </span>
              </span>
              <span style={{ "width": "44px", "height": "44px", "borderRadius": "50%", "background": "#F5B82C", "color": "#0C0D11", "display": "grid", "placeItems": "center", "font": "700 14px 'Outfit', sans-serif" }}>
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
                  VIS-101 · Published
                </span>
                <h1 className="ttl">
                  Course builder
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
                  198
                </b>
                <span>
                  <em>
                    +12
                  </em>
                  students
                  <br />
                  enrolled
                </span>
              </div>
              <div className="stat">
                <b>
                  4.8
                </b>
                <span>
                  average
                  <br />
                  rating
                </span>
              </div>
              <div className="stat">
                <b>
                  7
                </b>
                <span>
                  to
                  <br />
                  grade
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
              <span className="pill" style={{ "background": "#2CCBF522", "color": "var(--ink)", "border": "1px solid #2CCBF555" }}>
                Saved
              </span>
              <Link className="btn btn-ghost btn-sm" href="/courses/detail">
                Preview
              </Link>
              <button type="button" className="btn btn-cyan btn-sm">
                Submit for review
              </button>
            </div>
          </div>
          <div className="content">
            {props.live ? props.live : (
            <>
            <div style={{ "display": "flex", "gap": "8px", "flexWrap": "wrap" }}>
              <span className="mono" style={{ "padding": "10px 14px", "borderRadius": "10px", "background": "#2CCBF5", "color": "#060B1F" }}>
                1 · Details
              </span>
              <span className="mono" style={{ "padding": "10px 14px", "borderRadius": "10px", "background": "rgba(44,203,245,.14)", "color": "var(--fg)", "boxShadow": "inset 0 0 0 1px #2CCBF5" }}>
                2 · Curriculum
              </span>
              <span className="mono" style={{ "padding": "10px 14px", "borderRadius": "10px", "border": "1px solid var(--line)", "color": "var(--mut)" }}>
                3 · Pricing
              </span>
              <span className="mono" style={{ "padding": "10px 14px", "borderRadius": "10px", "border": "1px solid var(--line)", "color": "var(--mut)" }}>
                4 · Submit for review
              </span>
            </div>
            <div className="two">
              <div className="main" style={{ "display": "flex", "flexDirection": "column", "gap": "20px" }}>
                <form className="panel" aria-label="Course details" style={{ "padding": "24px", "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(200px, 1fr))", "gap": "14px" }}>
                  <div style={{ "gridColumn": "1 / -1" }}>
                    <label className="lbl" htmlFor="b-t">
                      Course title
                    </label>
                    <input id="b-t" className="input" type="text" defaultValue="Visa Application and Documentation Masterclass" />
                  </div>
                  <div>
                    <label className="lbl" htmlFor="b-c">
                      Category
                    </label>
                    <select id="b-c" className="input">
                      <option>
                        Visa
                      </option>
                      <option>
                        Proof of funds
                      </option>
                      <option>
                        Japa collection
                      </option>
                      <option>
                        Travel careers
                      </option>
                    </select>
                  </div>
                  <div>
                    <label className="lbl" htmlFor="b-l">
                      Level
                    </label>
                    <select id="b-l" className="input">
                      <option>
                        All levels
                      </option>
                      <option>
                        Beginner
                      </option>
                      <option>
                        Intermediate
                      </option>
                    </select>
                  </div>
                  <div>
                    <label className="lbl" htmlFor="b-p">
                      Price ($)
                    </label>
                    <input id="b-p" className="input" type="text" defaultValue="50.00" />
                  </div>
                  <div>
                    <label className="lbl" htmlFor="b-n">
                      Price (₦)
                    </label>
                    <input id="b-n" className="input" type="text" placeholder="[₦ price]" />
                  </div>
                  <div>
                    <label className="lbl" htmlFor="b-d">
                      Sale price ($)
                    </label>
                    <input id="b-d" className="input" type="text" defaultValue="50.00" />
                  </div>
                  <div>
                    <label className="lbl" htmlFor="b-o">
                      Regular price ($)
                    </label>
                    <input id="b-o" className="input" type="text" defaultValue="55.00" />
                  </div>
                </form>
                <div className="panel" style={{ "padding": "24px", "display": "flex", "flexDirection": "column", "gap": "12px" }}>
                  <div style={{ "display": "flex", "justifyContent": "space-between", "alignItems": "center" }}>
                    <h2 className="h" style={{ "fontSize": "22px" }}>
                      Curriculum
                    </h2>
                    <span className="mono muted">
                      Drag to reorder
                    </span>
                  </div>
                  {(v.mods || []).map((m, __i9) => (
                    <Fragment key={__i9}>
                      <div style={{ "border": "1px solid var(--line)", "borderRadius": "14px", "overflow": "hidden" }}>
                        <div style={{ "display": "flex", "alignItems": "center", "gap": "12px", "padding": "12px 14px", "background": "rgba(44,203,245,.06)" }}>
                          <span aria-hidden="true" className="muted">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M9 5h.01M9 12h.01M9 19h.01M15 5h.01M15 12h.01M15 19h.01"></path>
                            </svg>
                          </span>
                          <span className="mono" style={{ "color": "var(--ink)" }}>
                            {m.code}
                          </span>
                          <strong style={{ "flex": "1 1 auto" }}>
                            {m.t}
                          </strong>
                          <button type="button" className="btn btn-ghost btn-sm">
                            Add lesson
                          </button>
                          <button type="button" className="btn btn-ghost btn-sm">
                            Add quiz
                          </button>
                        </div>
                        {(m.lessons || []).map((l, __i12) => (
                          <Fragment key={__i12}>
                            {" "}
                            <button type="button" onClick={l.pick} aria-pressed={l.on} style={{ "width": "100%", "minHeight": "48px", "display": "flex", "alignItems": "center", "gap": "12px", "padding": "8px 14px 8px 40px", "border": "0", "borderTop": "1px solid var(--line)", "cursor": "pointer", "textAlign": "left", "font": "500 15px 'Outfit', sans-serif", "background": l.bg, "color": "var(--fg)" }}>
                              <span aria-hidden="true" style={{ "color": l.ic }}>
                                {l.kind}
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
                  <button type="button" className="btn btn-ghost" style={{ "alignSelf": "flex-start" }}>
                    Add module
                  </button>
                </div>
              </div>
              <aside className="side panel" style={{ "padding": "24px", "display": "flex", "flexDirection": "column", "gap": "14px", "boxShadow": "0 0 0 1px rgba(44,203,245,.25)" }}>
                <span className="mono" style={{ "color": "var(--ink)" }}>
                  Editing lesson
                </span>
                <h2 className="h" style={{ "fontSize": "22px" }}>
                  {v.cur}
                </h2>
                <div>
                  <label className="lbl" htmlFor="le-type">
                    Lesson type
                  </label>
                  <select id="le-type" className="input">
                    <option>
                      Video
                    </option>
                    <option>
                      Text and downloads
                    </option>
                    <option>
                      Live class
                    </option>
                  </select>
                </div>
                <div className="hud" style={{ "border": "1.5px dashed rgba(44,203,245,.5)", "borderRadius": "14px", "padding": "26px", "textAlign": "center", "display": "flex", "flexDirection": "column", "gap": "8px", "alignItems": "center" }}>
                  <span style={{ "color": "var(--ink)" }}>
                    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M7 4l13 8-13 8V4z"></path>
                    </svg>
                  </span>
                  <strong>
                    Drop a video here
                  </strong>
                  <span className="muted" style={{ "fontSize": "13px" }}>
                    MP4 up to 2 GB, or paste a YouTube or Vimeo link
                  </span>
                </div>
                <div>
                  <label className="lbl" htmlFor="le-d">
                    Duration
                  </label>
                  <input id="le-d" className="input" type="text" defaultValue={v.curD} />
                </div>
                <div>
                  <label className="lbl" htmlFor="le-s">
                    Summary
                  </label>
                  <textarea id="le-s" className="input" rows="3" style={{ "padding": "12px 16px" }} placeholder="What students will learn in this lesson" />
                </div>
                <label style={{ "display": "flex", "justifyContent": "space-between", "alignItems": "center", "minHeight": "44px" }}>
                  Free preview
                  <input type="checkbox" style={{ "width": "22px", "height": "22px", "accentColor": "#2CCBF5" }} />
                </label>
                <button type="button" className="btn btn-cyan">
                  Save lesson
                </button>
              </aside>
            </div>
                      </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
