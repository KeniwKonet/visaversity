"use client";

import { Fragment, useState } from 'react';
import Link from 'next/link';
import { signOut } from '@/app/actions/auth';

// Screen converted from the MyCourses design. State and derived values mirror the design's logic.
const INITIAL_STATE = {"f": "all", "theme": "light"};

class Logic {
  constructor(state, setState, props) {
    this.state = state;
    this.setState = setState;
    this.props = props || {};
  }

  
  renderVals() {
    const s = this.state;
    const v = (() => {
    const tabs = [["all", "All"], ["progress", "In progress"], ["done", "Completed"]].map(([k, label]) => ({ label, on: s.f === k ? 'true' : 'false', bg: s.f === k ? 'var(--inv)' : 'transparent', fg: s.f === k ? 'var(--inv-fg)' : 'var(--mut)', bd: s.f === k ? 'var(--inv)' : 'var(--line)', led: s.f === k ? 'var(--rc)' : 'var(--line)', pick: () => this.setState({ f: k }) }));
    const C = [
      { code: 'VIS-101', title: 'Visa Application and Documentation Masterclass', mod: 'NEXT · M4 · LESSON 2', bar: '#2CCBF5', flapc: '#7CF5C4', pct: '62%', left: '4h left', state: 'In flight', cta: 'Continue', done: false },
      { code: 'JPA-201', title: 'Flymatas Japa Companion Masterclass', mod: 'NEXT · M1 · LESSON 3', bar: '#5B8BEA', flapc: '#86D5FF', pct: '18%', left: '3h 25m left', state: 'Taxiing', cta: 'Continue', done: false },
      { code: 'POF-102', title: 'How Proof of Fund Works – Masterclass', mod: 'COMPLETED', bar: '#FD6886', flapc: '#F5B82C', pct: '100%', left: 'certificate ready', state: 'Landed', cta: 'Certificate', done: true }];
    const L = this.props.courses || C;
    return { tabs, list: L.filter(c => s.f === 'all' || (s.f === 'done') === c.done), empty: Boolean(this.props.courses) && !this.props.courses.length };
    })();
    const light = (s.theme || 'light') === 'light';
    return Object.assign(v, { theme: light ? 'light' : 'dark', isLight: light, isDark: !light, themeLabel: light ? 'Switch to dark mode' : 'Switch to light mode', toggleTheme: () => this.setState({ theme: light ? 'dark' : 'light' }) });
  }
}

export default function MyCoursesScreen(props) {
  const [state, setRaw] = useState(INITIAL_STATE);
  const setState = (patch) => setRaw((s) => ({ ...s, ...(typeof patch === 'function' ? patch(s) : patch) }));
  const v = new Logic(state, setState, props).renderVals();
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
              <Link href="/dashboard/courses" aria-current="page">
                <span className="nd" aria-hidden="true"></span>
                My courses
              </Link>
              <Link href="/learn/quiz">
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
                  Student
                </span>
                <h1 className="ttl">
                  My courses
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
              <Link className="btn btn-cyan btn-sm" href="/courses">
                Browse courses
              </Link>
            </div>
          </div>
          <div className="content">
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
            <div style={{ "display": "flex", "flexDirection": "column", "gap": "16px" }}>
              {v.empty ? (
                <div className="panel" style={{ "padding": "28px", "display": "flex", "flexDirection": "column", "gap": "12px" }}>
                  <span className="h" style={{ "fontSize": "28px" }}>No courses yet</span>
                  <span className="muted">Courses you buy appear here once your payment is confirmed.</span>
                  <Link className="btn btn-cyan" href="/courses" style={{ "alignSelf": "flex-start" }}>Browse courses</Link>
                </div>
              ) : null}
              {(v.list || []).map((c, __i7) => (
                <Fragment key={__i7}>
                  {" "}
                  <Link href={c.href || "/learn"} className="pass lift" aria-label={`${c.title}, ${c.pct} complete`}>
                    {" "}
                    <span aria-hidden="true" style={{ "position": "absolute", "left": "0", "top": "0", "bottom": "0", "width": "10px", "background": c.bar }}></span>
                    <div style={{ "flex": "999 1 520px", "minWidth": "0", "padding": "22px 26px 22px 34px", "display": "flex", "flexDirection": "column", "gap": "14px" }}>
                      <div style={{ "display": "flex", "justifyContent": "space-between", "gap": "12px", "flexWrap": "wrap" }}>
                        <span className="mono" style={{ "color": "#6B6E78", "fontSize": "10px" }}>
                          BOARDING PASS · FLYMATAS AVIATION VARSITY
                        </span>
                        <span className="mono" style={{ "color": "#6B6E78", "fontSize": "10px" }}>
                          {c.mod}
                        </span>
                      </div>
                      <div style={{ "display": "flex", "alignItems": "baseline", "gap": "18px", "flexWrap": "wrap" }}>
                        <span style={{ "font": "700 40px 'Martian Mono', monospace", "letterSpacing": "-.04em" }}>
                          {c.code}
                        </span>
                        <span style={{ "font": "700 22px 'Outfit', sans-serif", "lineHeight": "1.2" }}>
                          {c.title}
                        </span>
                      </div>
                      <div style={{ "position": "relative", "height": "40px" }}>
                        <div aria-hidden="true" style={{ "position": "absolute", "left": "0", "right": "0", "top": "19px", "borderTop": "2px dashed rgba(12,13,17,.25)" }}></div>
                        <div aria-hidden="true" style={{ "position": "absolute", "left": "0", "top": "18px", "height": "4px", "width": c.pct, "background": c.bar, "borderRadius": "4px" }}></div>
                        <div aria-hidden="true" style={{ "position": "absolute", "top": "2px", "left": c.pct, "transform": "translateX(-60%) scale(.32)", "transformOrigin": "center top", "filter": "drop-shadow(0 4px 6px rgba(12,13,17,.3))" }}>
                          <svg width="120" height="44" viewBox="0 0 240 88" aria-hidden="true" style={{ "display": "block", "transform": "rotate(0deg)" }}>
                            <path d="M120 44 L84 6 L104 6 L156 40 Z" fill="#5B8BEA"></path>
                            <path d="M20 40 L8 12 L30 12 L58 36 Z" fill="#0C0D11"></path>
                            <path d="M12 44 C12 37 30 33 60 33 L200 33 C224 33 238 39 238 44 C238 49 224 55 200 55 L60 55 C30 55 12 51 12 44 Z" fill="#0C0D11"></path>
                            <path d="M120 48 L86 84 L106 84 L158 50 Z" fill="#5B8BEA"></path>
                            <path d="M214 38 L228 40 L230 44 L214 43 Z" fill="#0B1A4D"></path>
                          </svg>
                        </div>
                      </div>
                      <div style={{ "display": "flex", "justifyContent": "space-between" }} className="mono">
                        <span style={{ "color": "#6B6E78" }}>
                          START
                        </span>
                        <span style={{ "color": "#0C0D11" }}>
                          {c.pct}{" · "}{c.left}
                        </span>
                        <span style={{ "color": "#6B6E78" }}>
                          CERTIFIED
                        </span>
                      </div>
                    </div>
                    <div style={{ "flex": "0 0 150px", "borderLeft": "2px dashed rgba(12,13,17,.25)", "background": "#F0F0F2", "padding": "22px 16px", "display": "flex", "flexDirection": "column", "justifyContent": "space-between", "alignItems": "center", "gap": "12px", "textAlign": "center" }}>
                      <span className="flap" style={{ "color": c.flapc, "background": "#0C0D12" }}>
                        {c.state}
                      </span>
                      <span style={{ "font": "800 40px 'Outfit', sans-serif", "letterSpacing": "-.03em" }}>
                        {c.pct}
                      </span>
                      <span className="btn btn-sm" style={{ "background": "#0C0D12", "color": "#FDFDFB" }}>
                        {c.cta}
                      </span>
                    </div>
                  </Link>
                  {" "}
                </Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
