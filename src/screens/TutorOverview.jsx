"use client";

import { Fragment, useState } from 'react';
import Link from 'next/link';
import { signOut } from '@/app/actions/auth';

// Screen converted from the TutorOverview design. State and derived values mirror the design's logic.
const INITIAL_STATE = {"theme": "light"};

class Logic {
  constructor(state, setState, props) {
    this.state = state;
    this.setState = setState;
    this.props = props || {};
  }

  
  renderVals() {
    const s = this.state;
    const v = (() => {
    return { courses: [{"code": "VIS-101", "title": "Visa Application and Documentation Masterclass", "students": "86", "price": "$50", "rating": "4.9", "st": "Published", "c": "#2CCBF5"}, {"code": "POF-102", "title": "How Proof of Fund Works – Masterclass", "students": "112", "price": "$5", "rating": "4.8", "st": "Published", "c": "#2CCBF5"}, {"code": "TKT-303", "title": "Flight Ticket Reservation Training", "students": "—", "price": "[PRICE]", "rating": "—", "st": "Pending review", "c": "#F5B82C"}, {"code": "NEW", "title": "[Untitled course]", "students": "—", "price": "—", "rating": "—", "st": "Draft", "c": "#A9B8E0"}], qa: [{"c": "VIS-101 · M3", "t": "Can a sponsor’s statement replace mine completely?", "who": "[Student] · 2h ago"}, {"c": "POF-102 · M1", "t": "How many months of statements do embassies want?", "who": "[Student] · 5h ago"}, {"c": "VIS-101 · M5", "t": "What should I wear to biometrics?", "who": "[Student] · 1d ago"}] };
    })();
    const light = (s.theme || 'light') === 'light';
    return Object.assign(v, { theme: light ? 'light' : 'dark', isLight: light, isDark: !light, themeLabel: light ? 'Switch to dark mode' : 'Switch to light mode', toggleTheme: () => this.setState({ theme: light ? 'dark' : 'light' }) });
  }
}

export default function TutorOverviewScreen(props) {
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
              <Link href="/tutor" aria-current="page">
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
                  Tutor studio
                </span>
                <h1 className="ttl">
                  Good afternoon, [Tutor]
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
              <Link className="btn btn-cyan btn-sm" href="/tutor/builder">
                New course
              </Link>
            </div>
          </div>
          <div className="content">
            {props.live ? props.live : (
            <>
            <div className="g4">
              <div className="notch-wrap">
                <div className="kpi-card notch hi">
                  <span style={{ "fontSize": "15px", "fontWeight": "600", "paddingRight": "56px" }}>
                    Enrolments · 30 days
                  </span>
                  <span className="big">
                    38
                  </span>
                  <span className="muted" style={{ "fontSize": "13px" }}>
                    +12 vs last month
                  </span>
                </div>
                <a className="arr" href="#" aria-label="Open Enrolments · 30 days">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M7 17L17 7M8 7h9v9"></path>
                  </svg>
                </a>
              </div>
              <div className="notch-wrap">
                <div className="kpi-card notch">
                  <span style={{ "fontSize": "15px", "fontWeight": "600", "paddingRight": "56px" }}>
                    Revenue · 30 days
                  </span>
                  <span className="big">
                    ₦412,500
                  </span>
                  <span className="muted" style={{ "fontSize": "13px" }}>
                    After platform share
                  </span>
                </div>
                <a className="arr" href="#" aria-label="Open Revenue · 30 days">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M7 17L17 7M8 7h9v9"></path>
                  </svg>
                </a>
              </div>
              <div className="notch-wrap">
                <div className="kpi-card notch">
                  <span style={{ "fontSize": "15px", "fontWeight": "600", "paddingRight": "56px" }}>
                    Average rating
                  </span>
                  <span className="big">
                    4.8
                  </span>
                  <span className="muted" style={{ "fontSize": "13px" }}>
                    From 64 reviews
                  </span>
                </div>
                <a className="arr" href="#" aria-label="Open Average rating">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M7 17L17 7M8 7h9v9"></path>
                  </svg>
                </a>
              </div>
              <div className="notch-wrap">
                <div className="kpi-card notch">
                  <span style={{ "fontSize": "15px", "fontWeight": "600", "paddingRight": "56px" }}>
                    To grade
                  </span>
                  <span className="big">
                    7
                  </span>
                  <span className="muted" style={{ "fontSize": "13px" }}>
                    Assignments waiting
                  </span>
                </div>
                <a className="arr" href="#" aria-label="Open To grade">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M7 17L17 7M8 7h9v9"></path>
                  </svg>
                </a>
              </div>
            </div>
            <div className="two">
              <div className="main panel" style={{ "padding": "24px", "display": "flex", "flexDirection": "column", "gap": "18px" }}>
                <div style={{ "display": "flex", "justifyContent": "space-between" }}>
                  <h2 className="h" style={{ "fontSize": "22px" }}>
                    Revenue, last 12 weeks
                  </h2>
                  <span className="mono muted">
                    ₦
                  </span>
                </div>
                <div role="img" aria-label="Weekly revenue chart, example data" style={{ "display": "flex", "alignItems": "flex-end", "gap": "10px", "paddingTop": "34px", "overflow": "hidden" }}>
                  <div style={{ "flex": "1 1 0", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "8px", "position": "relative" }}>
                    <div style={{ "width": "100%", "maxWidth": "30px", "height": "180px", "borderRadius": "999px", "background": "var(--sunk)", "display": "flex", "alignItems": "flex-end", "overflow": "hidden" }}>
                      <div style={{ "width": "100%", "height": "80px", "borderRadius": "999px", "background": "var(--bar)" }}></div>
                    </div>
                    <span className="muted" style={{ "fontSize": "11px" }}>
                      W1
                    </span>
                  </div>
                  <div style={{ "flex": "1 1 0", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "8px", "position": "relative" }}>
                    <div style={{ "width": "100%", "maxWidth": "30px", "height": "180px", "borderRadius": "999px", "background": "var(--sunk)", "display": "flex", "alignItems": "flex-end", "overflow": "hidden" }}>
                      <div style={{ "width": "100%", "height": "100px", "borderRadius": "999px", "background": "var(--bar)" }}></div>
                    </div>
                    <span className="muted" style={{ "fontSize": "11px" }}>
                      W2
                    </span>
                  </div>
                  <div style={{ "flex": "1 1 0", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "8px", "position": "relative" }}>
                    <div style={{ "width": "100%", "maxWidth": "30px", "height": "180px", "borderRadius": "999px", "background": "var(--sunk)", "display": "flex", "alignItems": "flex-end", "overflow": "hidden" }}>
                      <div style={{ "width": "100%", "height": "69px", "borderRadius": "999px", "background": "var(--bar)" }}></div>
                    </div>
                    <span className="muted" style={{ "fontSize": "11px" }}>
                      W3
                    </span>
                  </div>
                  <div style={{ "flex": "1 1 0", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "8px", "position": "relative" }}>
                    <div style={{ "width": "100%", "maxWidth": "30px", "height": "180px", "borderRadius": "999px", "background": "var(--sunk)", "display": "flex", "alignItems": "flex-end", "overflow": "hidden" }}>
                      <div style={{ "width": "100%", "height": "123px", "borderRadius": "999px", "background": "var(--bar)" }}></div>
                    </div>
                    <span className="muted" style={{ "fontSize": "11px" }}>
                      W4
                    </span>
                  </div>
                  <div style={{ "flex": "1 1 0", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "8px", "position": "relative" }}>
                    <div style={{ "width": "100%", "maxWidth": "30px", "height": "180px", "borderRadius": "999px", "background": "var(--sunk)", "display": "flex", "alignItems": "flex-end", "overflow": "hidden" }}>
                      <div style={{ "width": "100%", "height": "111px", "borderRadius": "999px", "background": "var(--bar)" }}></div>
                    </div>
                    <span className="muted" style={{ "fontSize": "11px" }}>
                      W5
                    </span>
                  </div>
                  <div style={{ "flex": "1 1 0", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "8px", "position": "relative" }}>
                    <div style={{ "width": "100%", "maxWidth": "30px", "height": "180px", "borderRadius": "999px", "background": "var(--sunk)", "display": "flex", "alignItems": "flex-end", "overflow": "hidden" }}>
                      <div style={{ "width": "100%", "height": "134px", "borderRadius": "999px", "background": "var(--bar)" }}></div>
                    </div>
                    <span className="muted" style={{ "fontSize": "11px" }}>
                      W6
                    </span>
                  </div>
                  <div style={{ "flex": "1 1 0", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "8px", "position": "relative" }}>
                    <div style={{ "width": "100%", "maxWidth": "30px", "height": "180px", "borderRadius": "999px", "background": "var(--sunk)", "display": "flex", "alignItems": "flex-end", "overflow": "hidden" }}>
                      <div style={{ "width": "100%", "height": "115px", "borderRadius": "999px", "background": "var(--bar)" }}></div>
                    </div>
                    <span className="muted" style={{ "fontSize": "11px" }}>
                      W7
                    </span>
                  </div>
                  <div style={{ "flex": "1 1 0", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "8px", "position": "relative" }}>
                    <div style={{ "width": "100%", "maxWidth": "30px", "height": "180px", "borderRadius": "999px", "background": "var(--sunk)", "display": "flex", "alignItems": "flex-end", "overflow": "hidden" }}>
                      <div style={{ "width": "100%", "height": "157px", "borderRadius": "999px", "background": "var(--bar)" }}></div>
                    </div>
                    <span className="muted" style={{ "fontSize": "11px" }}>
                      W8
                    </span>
                  </div>
                  <div style={{ "flex": "1 1 0", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "8px", "position": "relative" }}>
                    <div style={{ "width": "100%", "maxWidth": "30px", "height": "180px", "borderRadius": "999px", "background": "var(--sunk)", "display": "flex", "alignItems": "flex-end", "overflow": "hidden" }}>
                      <div style={{ "width": "100%", "height": "146px", "borderRadius": "999px", "background": "var(--bar)" }}></div>
                    </div>
                    <span className="muted" style={{ "fontSize": "11px" }}>
                      W9
                    </span>
                  </div>
                  <div style={{ "flex": "1 1 0", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "8px", "position": "relative" }}>
                    <div style={{ "width": "100%", "maxWidth": "30px", "height": "180px", "borderRadius": "999px", "background": "var(--sunk)", "display": "flex", "alignItems": "flex-end", "overflow": "hidden" }}>
                      <div style={{ "width": "100%", "height": "169px", "borderRadius": "999px", "background": "var(--bar)" }}></div>
                    </div>
                    <span className="muted" style={{ "fontSize": "11px" }}>
                      W10
                    </span>
                  </div>
                  <div style={{ "flex": "1 1 0", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "8px", "position": "relative" }}>
                    <div style={{ "width": "100%", "maxWidth": "30px", "height": "180px", "borderRadius": "999px", "background": "var(--sunk)", "display": "flex", "alignItems": "flex-end", "overflow": "hidden" }}>
                      <div style={{ "width": "100%", "height": "151px", "borderRadius": "999px", "background": "var(--bar)" }}></div>
                    </div>
                    <span className="muted" style={{ "fontSize": "11px" }}>
                      W11
                    </span>
                  </div>
                  <div style={{ "flex": "1 1 0", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "8px", "position": "relative" }}>
                    <div style={{ "width": "100%", "maxWidth": "30px", "height": "180px", "borderRadius": "999px", "background": "var(--sunk)", "display": "flex", "alignItems": "flex-end", "overflow": "hidden" }}>
                      <div style={{ "width": "100%", "height": "180px", "borderRadius": "999px", "background": "var(--rc)" }}></div>
                    </div>
                    <span style={{ "position": "absolute", "top": "-30px", "padding": "3px 9px", "borderRadius": "999px", "background": "var(--inv)", "color": "var(--inv-fg)", "font": "700 11px Outfit, sans-serif", "whiteSpace": "nowrap" }}>
                      Best week
                    </span>
                    <span className="muted" style={{ "fontSize": "11px" }}>
                      W12
                    </span>
                  </div>
                </div>
              </div>
              <div className="side panel" style={{ "padding": "24px", "display": "flex", "flexDirection": "column", "gap": "12px" }}>
                <h2 className="h" style={{ "fontSize": "22px" }}>
                  Latest questions
                </h2>
                {(v.qa || []).map((q, __i8) => (
                  <Fragment key={__i8}>
                    <Link href="/tutor/students" style={{ "textDecoration": "none", "color": "var(--fg)", "padding": "12px 0", "borderBottom": "1px solid var(--line)", "display": "flex", "flexDirection": "column", "gap": "4px" }}>
                      <span className="mono" style={{ "color": "var(--ink)" }}>
                        {q.c}
                      </span>
                      <span style={{ "fontSize": "15px" }}>
                        {q.t}
                      </span>
                      <span className="mono muted">
                        {q.who}
                      </span>
                    </Link>
                  </Fragment>
                ))}
              </div>
            </div>
            <div className="panel" style={{ "padding": "22px" }}>
              <div style={{ "display": "flex", "justifyContent": "space-between", "alignItems": "center", "marginBottom": "8px" }}>
                <h2 className="h" style={{ "fontSize": "22px" }}>
                  My courses
                </h2>
                <Link className="btn btn-cyan btn-sm" href="/tutor/builder">
                  New course
                </Link>
              </div>
              <div style={{ "overflowX": "auto", "margin": "-6px 0" }}>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th scope="col">
                        Course
                      </th>
                      <th scope="col">
                        Students
                      </th>
                      <th scope="col">
                        Price
                      </th>
                      <th scope="col">
                        Rating
                      </th>
                      <th scope="col">
                        Status
                      </th>
                      <th scope="col"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {(v.courses || []).map((r, __i10) => (
                      <Fragment key={__i10}>
                        <tr>
                          <td>
                            <span style={{ "display": "flex", "flexDirection": "column" }}>
                              <span className="mono" style={{ "color": "var(--ink)" }}>
                                {r.code}
                              </span>
                              <strong>
                                {r.title}
                              </strong>
                            </span>
                          </td>
                          <td>
                            {r.students}
                          </td>
                          <td>
                            {r.price}
                          </td>
                          <td>
                            {r.rating}
                          </td>
                          <td>
                            <span className="flap" style={{ "color": r.c }}>
                              {r.st}
                            </span>
                          </td>
                          <td>
                            <Link href="/tutor/builder" style={{ "fontSize": "14px" }}>
                              Edit
                            </Link>
                          </td>
                        </tr>
                      </Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
                      </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
