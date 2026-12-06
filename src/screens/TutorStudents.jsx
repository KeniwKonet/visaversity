"use client";

import { Fragment, useState } from 'react';
import Link from 'next/link';
import { signOut } from '@/app/actions/auth';

// Screen converted from the TutorStudents design. State and derived values mirror the design's logic.
const INITIAL_STATE = {"t": "subs", "theme": "light"};

class Logic {
  constructor(state, setState, props) {
    this.state = state;
    this.setState = setState;
    this.props = props || {};
  }

  
  renderVals() {
    const s = this.state;
    const v = (() => {
    const tabs = [["students", "Students"], ["subs", "Submissions"], ["qa", "Q&A"]].map(([k, label]) => ({ label, on: s.t === k ? 'true' : 'false', bg: s.t === k ? 'var(--inv)' : 'transparent', fg: s.t === k ? 'var(--inv-fg)' : 'var(--mut)', bd: s.t === k ? 'var(--inv)' : 'var(--line)', led: s.t === k ? 'var(--rc)' : 'var(--line)', pick: () => this.setState({ t: k }) }));
    return { tabs, isStudents: s.t === 'students', isSubs: s.t === 'subs', isQa: s.t === 'qa', students: [{"n": "[Student 1]", "c": "VIS-101", "p": "62%", "a": "Today"}, {"n": "[Student 2]", "c": "POF-102", "p": "100%", "a": "Yesterday"}, {"n": "[Student 3]", "c": "VIS-101", "p": "35%", "a": "3 days ago"}, {"n": "[Student 4]", "c": "POF-102", "p": "80%", "a": "Today"}, {"n": "[Student 5]", "c": "VIS-101", "p": "12%", "a": "1 week ago"}], subs: [{"n": "[Student 1]", "t": "Build a Schengen document checklist", "d": "Today", "st": "Submitted", "c": "#F5B82C"}, {"n": "[Student 3]", "t": "Fill a sample visa form", "d": "Yesterday", "st": "Late", "c": "#FD6886"}, {"n": "[Student 2]", "t": "Proof of funds review", "d": "2 days ago", "st": "Graded", "c": "#2CCBF5"}, {"n": "[Student 4]", "t": "Sponsor letter draft", "d": "3 days ago", "st": "Submitted", "c": "#F5B82C"}] };
    })();
    const light = (s.theme || 'light') === 'light';
    return Object.assign(v, { theme: light ? 'light' : 'dark', isLight: light, isDark: !light, themeLabel: light ? 'Switch to dark mode' : 'Switch to light mode', toggleTheme: () => this.setState({ theme: light ? 'dark' : 'light' }) });
  }
}

export default function TutorStudentsScreen(props) {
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
              <Link href="/tutor/builder">
                <span className="nd" aria-hidden="true"></span>
                Course builder
              </Link>
              <Link href="/tutor/quizzes">
                <span className="nd" aria-hidden="true"></span>
                Quiz builder
              </Link>
              <Link href="/tutor/students" aria-current="page">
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
                  Tutor studio
                </span>
                <h1 className="ttl">
                  Students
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
              <a className="btn btn-ghost btn-sm" href="#">
                Export CSV
              </a>
            </div>
          </div>
          <div className="content">
            {props.live ? props.live : (
            <>
            <div role="tablist" className="chips">
              {(v.tabs || []).map((t, __i7) => (
                <Fragment key={__i7}>
                  <button type="button" role="tab" aria-selected={t.on} onClick={t.pick} style={{ "background": t.bg, "color": t.fg, "borderColor": t.bd }}>
                    <span aria-hidden="true" style={{ "width": "7px", "height": "7px", "borderRadius": "50%", "background": t.led }}></span>
                    {t.label}
                  </button>
                </Fragment>
              ))}
              <span aria-hidden="true" style={{ "width": "1px", "height": "28px", "background": "var(--line)", "margin": "0 4px" }}></span>
              <button type="button" className="circ" aria-label="Search" style={{ "width": "44px", "height": "44px" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-4.3-4.3"></path>
                </svg>
              </button>
              <button type="button" className="circ" aria-label="Filters" style={{ "width": "44px", "height": "44px" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 6h16M7 12h10M10 18h4"></path>
                </svg>
              </button>
            </div>
            {v.isStudents ? (
              <>
                <div className="panel" style={{ "padding": "18px" }}>
                  <div style={{ "overflowX": "auto", "margin": "-6px 0" }}>
                    <table className="tbl">
                      <thead>
                        <tr>
                          <th scope="col">
                            Student
                          </th>
                          <th scope="col">
                            Course
                          </th>
                          <th scope="col">
                            Progress
                          </th>
                          <th scope="col">
                            Last active
                          </th>
                          <th scope="col"></th>
                        </tr>
                      </thead>
                      <tbody>
                        {(v.students || []).map((r, __i12) => (
                          <Fragment key={__i12}>
                            <tr>
                              <td>
                                <strong>
                                  {r.n}
                                </strong>
                              </td>
                              <td>
                                <span className="mono">
                                  {r.c}
                                </span>
                              </td>
                              <td>
                                <span style={{ "display": "flex", "alignItems": "center", "gap": "10px" }}>
                                  <span style={{ "width": "120px", "height": "6px", "background": "var(--line)", "borderRadius": "6px", "overflow": "hidden" }}>
                                    <span style={{ "display": "block", "height": "100%", "width": r.p, "background": "#2CCBF5" }}></span>
                                  </span>
                                  {r.p}
                                </span>
                              </td>
                              <td>
                                {r.a}
                              </td>
                              <td>
                                <a href="#" style={{ "fontSize": "14px" }}>
                                  Message
                                </a>
                              </td>
                            </tr>
                          </Fragment>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            ) : null}
            {" "}
            {v.isSubs ? (
              <>
                <div className="panel" style={{ "padding": "18px" }}>
                  <div style={{ "overflowX": "auto", "margin": "-6px 0" }}>
                    <table className="tbl">
                      <thead>
                        <tr>
                          <th scope="col">
                            Student
                          </th>
                          <th scope="col">
                            Assignment
                          </th>
                          <th scope="col">
                            Submitted
                          </th>
                          <th scope="col">
                            Status
                          </th>
                          <th scope="col"></th>
                        </tr>
                      </thead>
                      <tbody>
                        {(v.subs || []).map((r, __i12) => (
                          <Fragment key={__i12}>
                            <tr>
                              <td>
                                <strong>
                                  {r.n}
                                </strong>
                              </td>
                              <td>
                                {r.t}
                              </td>
                              <td>
                                {r.d}
                              </td>
                              <td>
                                <span className="flap" style={{ "color": r.c }}>
                                  {r.st}
                                </span>
                              </td>
                              <td>
                                <button type="button" className="btn btn-ghost btn-sm">
                                  Grade
                                </button>
                              </td>
                            </tr>
                          </Fragment>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            ) : null}
            {" "}
            {v.isQa ? (
              <>
                <div className="two">
                  <div className="main panel" style={{ "padding": "22px", "display": "flex", "flexDirection": "column", "gap": "14px" }}>
                    <span className="mono" style={{ "color": "var(--ink)" }}>
                      VIS-101 · M3 · [Student]
                    </span>
                    <h2 className="h" style={{ "fontSize": "24px" }}>
                      Can a sponsor’s statement replace mine completely?
                    </h2>
                    <p className="muted" style={{ "margin": "0", "lineHeight": "1.6" }}>
                      [Student question text.]
                    </p>
                    <label className="lbl" htmlFor="reply" style={{ "margin": "8px 0 0" }}>
                      Your reply
                    </label>
                    <textarea id="reply" className="input" rows="4" style={{ "padding": "12px 16px" }} />
                    <button type="button" className="btn btn-cyan" style={{ "alignSelf": "flex-start" }}>
                      Post reply
                    </button>
                  </div>
                  <div className="side panel" style={{ "padding": "22px" }}>
                    <span className="mono muted">
                      3 unanswered
                    </span>
                  </div>
                </div>
              </>
            ) : null}
                      </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
