"use client";

import { Fragment, useState } from 'react';
import Link from 'next/link';
import { signOut } from '@/app/actions/auth';

// Screen converted from the Dashboard design. State and derived values mirror the design's logic.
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
    const G = [['VIS-101', 'Visa Application and Documentation Masterclass', 62, '#2CCBF5', 'In flight · 4h left'], ['POF-102', 'How Proof of Fund Works – Masterclass', 100, '#FD6886', 'Landed · certified'], ['JPA-201', 'Flymatas Japa Companion Masterclass', 18, '#5B8BEA', 'Taxiing · 3h 25m left']];
    const C = 2 * Math.PI * 50;
    const D = this.props.dash;
    if (D) return { D, gauges: D.gauges.map(({ code, title, p, color, status, href }) => ({ code, title, color, status, href, pct: p + '%', dash: (C * p / 100).toFixed(1) + ' ' + C.toFixed(1) })) };
    return { gauges: G.map(([code, title, p, color, status]) => ({ code, title, color, status, pct: p + '%', dash: (C * p / 100).toFixed(1) + ' ' + C.toFixed(1) })) };
    })();
    const light = (s.theme || 'light') === 'light';
    return Object.assign(v, { theme: light ? 'light' : 'dark', isLight: light, isDark: !light, themeLabel: light ? 'Switch to dark mode' : 'Switch to light mode', toggleTheme: () => this.setState({ theme: light ? 'dark' : 'light' }) });
  }
}

export default function DashboardScreen(props) {
  const [state, setRaw] = useState(INITIAL_STATE);
  const setState = (patch) => setRaw((s) => ({ ...s, ...(typeof patch === 'function' ? patch(s) : patch) }));
  const v = new Logic(state, setState, props).renderVals();
  return (
    <>
      <div className="th" data-theme={v.theme} style={{ "width": "100%", "overflowX": "hidden", "background": "var(--bg)", "color": "var(--fg)", "minHeight": "100vh" }}>
        <section className="sky stars" style={{ "paddingBottom": "48px" }}>
          <div className="hud" aria-hidden="true" style={{ "position": "absolute", "inset": "0", "opacity": ".5" }}></div>
          <header className="site-head" style={{ "position": "relative", "zIndex": "6" }}>
            <div className="wrap" style={{ "display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "14px", "minHeight": "72px" }}>
              <Link href="/" aria-label="Flymatas Aviation Varsity home" style={{ "display": "flex" }}>
                <img className="logo-d" src="/assets/varsity-logo-white.png" alt="Flymatas Aviation Varsity" style={{ "height": "40px", "width": "auto" }} />
                <img className="logo-l" src="/assets/varsity-logo-color.png" alt="Flymatas Aviation Varsity" style={{ "height": "40px", "width": "auto" }} />
              </Link>
              <nav className="desk" aria-label="Main" style={{ "gap": "2px", "alignItems": "stretch" }}>
                <Link className="navlink" href="/">
                  Home
                </Link>
                <Link className="navlink" href="/courses">
                  Courses
                </Link>
                <Link className="navlink" href="/about">
                  About
                </Link>
                <Link className="navlink" href="/blog">
                  Blog
                </Link>
                <Link className="navlink" href="/verify">
                  Verify
                </Link>
                <Link className="navlink" href="/contact">
                  Contact
                </Link>
              </nav>
              <div className="desk" style={{ "gap": "8px", "alignItems": "center" }}>
                <button type="button" className="themebtn" aria-label={v.themeLabel} onClick={v.toggleTheme}>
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
                <Link className="themebtn" href="/checkout" aria-label="Cart, 1 item" style={{ "position": "relative", "textDecoration": "none" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 4h2l2.5 11h11L21 7H6.5M9 20a1 1 0 1 0 0-.01M18 20a1 1 0 1 0 0-.01"></path>
                  </svg>
                  <span style={{ "position": "absolute", "top": "-4px", "right": "-4px", "background": "#FD6886", "color": "#0C0D11", "borderRadius": "999px", "minWidth": "20px", "height": "20px", "display": "grid", "placeItems": "center", "font": "700 10px 'Outfit', sans-serif" }}>
                    1
                  </span>
                </Link>
                {" "}
                {v.D ? (
                  <form action={signOut} style={{ "display": "contents" }}>
                    <button type="submit" className="btn btn-ghost" style={{ "cursor": "pointer" }}>Log out</button>
                  </form>
                ) : (
                <Link className="btn btn-ghost" href="/login">
                  Log in
                </Link>
                )}
                {" "}
                <Link className="btn btn-cyan" href={v.D ? '/dashboard/courses' : '/login'}>
                  {v.D ? 'My courses' : 'Sign up'}
                </Link>
              </div>
              <div className="mob" style={{ "gap": "8px", "alignItems": "center" }}>
                <button type="button" className="themebtn" aria-label={v.themeLabel} onClick={v.toggleTheme}>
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
                <details className="mnav">
                  <summary className="themebtn" aria-label="Menu">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M4 7h16M4 12h16M4 17h16"></path>
                    </svg>
                  </summary>
                  <nav className="mnav-panel" aria-label="Mobile">
                    <Link className="navlink" href="/">
                      Home
                    </Link>
                    <Link className="navlink" href="/courses">
                      Courses
                    </Link>
                    <Link className="navlink" href="/about">
                      About
                    </Link>
                    <Link className="navlink" href="/blog">
                      Blog
                    </Link>
                    <Link className="navlink" href="/verify">
                      Verify
                    </Link>
                    <Link className="navlink" href="/contact">
                      Contact
                    </Link>
                    <div className="mnav-cta">
                      <Link className="btn btn-ghost" href="/login">
                        Log in
                      </Link>
                      <Link className="btn btn-cyan" href="/login">
                        Sign up
                      </Link>
                    </div>
                  </nav>
                </details>
              </div>
            </div>
          </header>
          <div className="wrap" style={{ "position": "relative", "zIndex": "4", "paddingTop": "28px", "display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "alignItems": "flex-end", "gap": "20px" }}>
            <div>
              <span className="mono" style={{ "color": "var(--ink)" }}>
                {v.D ? 'Flight deck' : 'Flight deck · example data'}
              </span>
              <h1 className="h hero-h" style={{ "fontSize": "72px", "marginTop": "10px" }}>
                {v.D ? `${v.D.greeting}, ` : "Good afternoon, "}
                <em className="acc">
                  {v.D ? `${v.D.first}.` : '[Name].'}
                </em>
              </h1>
            </div>
            <div className="panel" style={{ "padding": "16px 20px", "display": "flex", "gap": "28px" }}>
              <div>
                <div className="h" style={{ "fontSize": "32px" }}>
                  {v.D ? v.D.stats.enrolled : '3'}
                </div>
                <div className="mono muted">
                  Enrolled
                </div>
              </div>
              <div>
                <div className="h" style={{ "fontSize": "32px" }}>
                  {v.D ? v.D.stats.completed : '1'}
                </div>
                <div className="mono muted">
                  Completed
                </div>
              </div>
              <div>
                <div className="h" style={{ "fontSize": "32px" }}>
                  {v.D ? v.D.stats.lessons : '11h'}
                </div>
                <div className="mono muted">
                  {v.D ? 'Lessons done' : 'Time learned'}
                </div>
              </div>
              <div>
                <div className="h" style={{ "fontSize": "32px" }}>
                  {v.D ? v.D.stats.certs : '1'}
                </div>
                <div className="mono muted">
                  Certificate
                </div>
              </div>
            </div>
          </div>
        </section>
{(() => { const R = v.D ? v.D.resume : null; if (v.D && !R) return (
        <section className="wrap" style={{ "paddingTop": "36px" }}>
          <div className="panel" style={{ "padding": "30px", "display": "flex", "flexDirection": "column", "gap": "12px" }}>
            <span className="mono" style={{ "color": "var(--ink)" }}>Ready for take-off</span>
            <h2 className="h" style={{ "fontSize": "32px" }}>{v.D?.hasCourses ? 'All caught up. Well done!' : 'Pick your first course'}</h2>
            <span className="muted">{v.D?.hasCourses ? 'You have finished every lesson you own. Claim certificates or pick a new course.' : 'Browse the courses and enrol. Your progress will show here.'}</span>
            <Link className="btn btn-cyan" href="/courses" style={{ "alignSelf": "flex-start" }}>Browse courses</Link>
          </div>
        </section>
); return (
        <section className="wrap" style={{ "paddingTop": "36px" }}>
          <div className="panel" style={{ "padding": "0", "overflow": "hidden", "display": "flex", "flexWrap": "wrap", "boxShadow": "0 0 0 1px rgba(44,203,245,.3)" }}>
            <div style={{ "flex": "999 1 520px", "padding": "30px", "display": "flex", "flexDirection": "column", "gap": "14px" }}>
              <span className="mono" style={{ "color": "var(--ink)" }}>
                {R ? `Resume flight · ${R.code}` : 'Resume flight · VIS-101'}
              </span>
              <h2 className="h" style={{ "fontSize": "36px" }}>
                {R ? R.title : 'Visa Application and Documentation Masterclass'}
              </h2>
              <span className="muted">
                {R ? R.where : 'Module 4 · Lesson 2: Consistency across documents'}
              </span>
              <div style={{ "position": "relative", "height": "34px", "marginTop": "6px" }} aria-label={`${R ? R.pct : 62}% complete`}>
                <div style={{ "position": "absolute", "left": "0", "right": "0", "top": "16px", "borderTop": "2px dashed var(--line)" }}></div>
                <div style={{ "position": "absolute", "left": "0", "top": "15px", "width": `${R ? R.pct : 62}%`, "height": "4px", "background": "#2CCBF5", "borderRadius": "4px", "boxShadow": "0 0 12px #2CCBF5" }}></div>
                <div style={{ "position": "absolute", "left": `${R ? R.pct : 62}%`, "top": "0", "transform": "translateX(-50%) scale(.45)", "transformOrigin": "center" }}>
                  <svg width="120" height="44" viewBox="0 0 240 88" aria-hidden="true" style={{ "display": "block", "transform": "rotate(0deg)" }}>
                    <path d="M120 44 L84 6 L104 6 L156 40 Z" fill="#C9D6F5"></path>
                    <path d="M20 40 L8 12 L30 12 L58 36 Z" fill="#FDFDFA"></path>
                    <path d="M12 44 C12 37 30 33 60 33 L200 33 C224 33 238 39 238 44 C238 49 224 55 200 55 L60 55 C30 55 12 51 12 44 Z" fill="#FDFDFA"></path>
                    <path d="M120 48 L86 84 L106 84 L158 50 Z" fill="#C9D6F5"></path>
                    <path d="M214 38 L228 40 L230 44 L214 43 Z" fill="#0B1A4D"></path>
                  </svg>
                </div>
              </div>
              <div style={{ "display": "flex", "justifyContent": "space-between" }} className="mono muted">
                <span>
                  LOS · Start
                </span>
                <span style={{ "color": "var(--ink)" }}>
                  {R ? `${R.pct}% · ${R.left}` : '62% · 4h left'}
                </span>
                <span>
                  Certified
                </span>
              </div>
              <Link className="btn btn-cyan" href={R ? R.href : '/learn'} style={{ "alignSelf": "flex-start" }}>
                {"Continue lesson "}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 4l13 8-13 8V4z"></path>
                </svg>
              </Link>
            </div>
            <div className="hud" style={{ "flex": "1 1 260px", "padding": "30px", "background": "var(--card)", "display": "flex", "flexDirection": "column", "gap": "10px", "justifyContent": "center" }}>
              <span className="mono muted">
                Up next
              </span>
              <span style={{ "fontWeight": "600" }}>
                {R ? R.nextTitle : 'Practice: a full sample form'}
              </span>
              <span className="mono muted">
                {R ? R.nextMeta : '30m · Module 4'}
              </span>
            </div>
          </div>
        </section>
); })()}
        <section className="wrap" style={{ "paddingTop": "36px" }}>
          <h2 className="h" style={{ "fontSize": "32px", "marginBottom": "18px" }}>
            Instruments
          </h2>
          <div className="g3">
            {(v.gauges || []).map((g, __i6) => (
              <Fragment key={__i6}>
                {" "}
                <Link href={g.href || "/learn"} className="panel lift" style={{ "textDecoration": "none", "color": "var(--fg)", "padding": "22px", "display": "flex", "gap": "18px", "alignItems": "center" }}>
                  <svg width="120" height="120" viewBox="0 0 120 120" role="img" aria-label={`${g.pct} complete`}>
                    <circle cx="60" cy="60" r="50" fill="none" strokeWidth="10" className="gauge-track"></circle>
                    <circle cx="60" cy="60" r="50" fill="none" stroke={g.color} strokeWidth="10" strokeLinecap="round" strokeDasharray={g.dash} transform="rotate(-90 60 60)"></circle>
                    <text x="60" y="66" textAnchor="middle" fill="#FDFDFA" fontFamily="Outfit, sans-serif" fontWeight="700" fontSize="24">
                      {g.pct}
                    </text>
                  </svg>
                  <span style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "minWidth": "0" }}>
                    <span className="mono" style={{ "color": g.color }}>
                      {g.code}
                    </span>
                    <span style={{ "font": "600 17px 'Outfit', sans-serif", "lineHeight": "1.3" }}>
                      {g.title}
                    </span>
                    <span className="mono muted">
                      {g.status}
                    </span>
                  </span>
                </Link>
                {" "}
              </Fragment>
            ))}
          </div>
        </section>
        <section className="wrap" style={{ "paddingTop": "36px" }}>
          <div className="g2">
            <div className="panel" style={{ "padding": "26px", "display": "flex", "flexDirection": "column", "gap": "14px" }}>
              <h2 className="h" style={{ "fontSize": "26px" }}>
                Certificates
              </h2>
{v.D ? (v.D.certs.length ? v.D.certs.map((c, k) => (
              <Link key={k} href={c.href} className="lift" style={{ "textDecoration": "none", "color": "#0B1A4D", "background": "#F2F8FF", "borderRadius": "14px", "padding": "18px", "display": "flex", "gap": "14px", "alignItems": "center" }}>
                <span style={{ "color": "#255BD9" }}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.5 14L7 22l5-3 5 3-1.5-8"></path>
                  </svg>
                </span>
                <span style={{ "flex": "1 1 auto" }}>
                  <span className="mono" style={{ "color": "#4B5B8C" }}>
                    {c.code} · Completed
                  </span>
                  <span style={{ "display": "block", "fontWeight": "700" }}>
                    {c.title}
                  </span>
                </span>
                <span className="mono" style={{ "color": "#255BD9" }}>
                  View
                </span>
              </Link>
)) : <span className="muted">Finish a course to earn your first certificate.</span>) : (
              <Link href="/certificate" className="lift" style={{ "textDecoration": "none", "color": "#0B1A4D", "background": "#F2F8FF", "borderRadius": "14px", "padding": "18px", "display": "flex", "gap": "14px", "alignItems": "center" }}>
                <span style={{ "color": "#255BD9" }}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.5 14L7 22l5-3 5 3-1.5-8"></path>
                  </svg>
                </span>
                <span style={{ "flex": "1 1 auto" }}>
                  <span className="mono" style={{ "color": "#4B5B8C" }}>
                    POF-102 · Completed
                  </span>
                  <span style={{ "display": "block", "fontWeight": "700" }}>
                    How Proof of Fund Works – Masterclass
                  </span>
                </span>
                <span className="mono" style={{ "color": "#255BD9" }}>
                  View
                </span>
              </Link>
)}
            </div>
            <div className="panel" style={{ "padding": "26px", "display": "flex", "flexDirection": "column", "gap": "14px" }}>
              <h2 className="h" style={{ "fontSize": "26px" }}>
                Recommended for you
              </h2>
{v.D ? (
<>
              {v.D.recs.map((r, k) => (
              <Link key={k} href={r.href} style={{ "textDecoration": "none", "color": "var(--fg)", "display": "flex", "justifyContent": "space-between", "gap": "12px", "padding": "12px 0", "borderBottom": k < v.D.recs.length - 1 ? "1px solid var(--line)" : "0" }}>
                <span>
                  <span className="mono" style={{ "color": "#F5B82C" }}>
                    {r.meta}
                  </span>
                  <span style={{ "display": "block", "fontWeight": "600" }}>
                    {r.title}
                  </span>
                </span>
                <span className="h" style={{ "fontSize": "20px" }}>
                  {r.price}
                </span>
              </Link>
              ))}
</>
) : (
<>
              <Link href="/courses/detail" style={{ "textDecoration": "none", "color": "var(--fg)", "display": "flex", "justifyContent": "space-between", "gap": "12px", "padding": "12px 0", "borderBottom": "1px solid var(--line)" }}>
                <span>
                  <span className="mono" style={{ "color": "#F5B82C" }}>
                    TAM-306 · 12 weeks
                  </span>
                  <span style={{ "display": "block", "fontWeight": "600" }}>
                    Travel Agency Management
                  </span>
                </span>
                <span className="mono muted">
                  Certificate
                </span>
              </Link>
              <Link href="/courses/detail" style={{ "textDecoration": "none", "color": "var(--fg)", "display": "flex", "justifyContent": "space-between", "gap": "12px", "padding": "12px 0" }}>
                <span>
                  <span className="mono" style={{ "color": "#F5B82C" }}>
                    CAB-301
                  </span>
                  <span style={{ "display": "block", "fontWeight": "600" }}>
                    Air Hostess Training
                  </span>
                </span>
                <span className="h" style={{ "fontSize": "20px" }}>
                  $28
                </span>
              </Link>
</>
)}
            </div>
          </div>
        </section>
        <footer id="contact" style={{ "margin": "96px 0 0", "borderRadius": "0", "background": "#0C0D12", "--bg": "#0C0D11", "--card": "#1A1B21", "--sunk": "#24252C", "--fg": "#FDFDFA", "--mut": "#A3A7B5", "--line": "rgba(255,255,255,.14)", "--ink": "#2CCBF5", "color": "var(--fg)" }}>
          <div className="wrap" style={{ "paddingTop": "64px", "paddingBottom": "40px", "display": "flex", "flexDirection": "column", "gap": "44px" }}>
            <div className="g4" style={{ "gap": "32px" }}>
              <div style={{ "display": "flex", "flexDirection": "column", "gap": "14px" }}>
                <img src="/assets/varsity-logo-white.png" alt="Flymatas Aviation Varsity" style={{ "height": "52px", "width": "auto", "alignSelf": "flex-start" }} />
                <p className="muted" style={{ "margin": "0", "fontSize": "14px", "lineHeight": "1.6" }}>
                  {"The travel and tour training school of Flymatas Travels & Tours. Learn anything from anywhere."}
                </p>
              </div>
              <nav aria-label="Learn" style={{ "display": "flex", "flexDirection": "column", "gap": "10px", "fontSize": "15px" }}>
                <span className="mono muted">
                  Learn
                </span>
                <Link href="/courses" style={{ "color": "var(--fg)" }}>
                  All courses
                </Link>
                <Link href="/login?tab=student" style={{ "color": "var(--fg)" }}>
                  Student registration
                </Link>
                <Link href="/login?tab=instructor" style={{ "color": "var(--fg)" }}>
                  Become an instructor
                </Link>
                <Link href="/blog" style={{ "color": "var(--fg)" }}>
                  How to buy a course
                </Link>
                <Link href="/verify" style={{ "color": "var(--fg)" }}>
                  Verify a certificate
                </Link>
                <Link href="/blog" style={{ "color": "var(--fg)" }}>
                  Blog
                </Link>
              </nav>
              <div style={{ "display": "flex", "flexDirection": "column", "gap": "10px", "fontSize": "15px" }}>
                <span className="mono muted">
                  Contact
                </span>
                <a href="mailto:admin@flymatasvarsity.com" style={{ "color": "var(--fg)" }}>
                  admin@flymatasvarsity.com
                </a>
                <a href="tel:+2347033221729" style={{ "color": "var(--fg)" }}>
                  +234 703 322 1729
                </a>
                <a href="tel:+2348133221729" style={{ "color": "var(--fg)" }}>
                  +234 813 322 1729
                </a>
                <span className="muted" style={{ "lineHeight": "1.5" }}>
                  Ijapo Estate, opposite Ijapo Field, CJM, Akure, Ondo State
                </span>
              </div>
              <div style={{ "display": "flex", "flexDirection": "column", "gap": "12px" }}>
                <span className="mono muted">
                  Part of
                </span>
                <a href="https://flymatas.com" style={{ "display": "flex" }}>
                  <img src="/assets/lockup-white.png" alt="Flymatas Travels and Tours" style={{ "height": "34px", "width": "auto" }} />
                </a>
                <a href="https://twitter.com/flymatasvarsity" style={{ "color": "var(--fg)", "fontSize": "15px" }}>
                  @flymatasvarsity
                </a>
              </div>
            </div>
            <div className="muted" style={{ "display": "flex", "justifyContent": "space-between", "flexWrap": "wrap", "gap": "12px", "fontSize": "13px" }}>
              <span>
                © 2026 Flymatas Aviation Varsity. All rights reserved.
              </span>
              <span style={{ "display": "flex", "gap": "18px" }}>
                <a href="#" style={{ "color": "var(--mut)" }}>
                  Terms
                </a>
                <a href="#" style={{ "color": "var(--mut)" }}>
                  Privacy
                </a>
                <a href="#" style={{ "color": "var(--mut)" }}>
                  FAQs
                </a>
              </span>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
