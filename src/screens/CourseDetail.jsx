"use client";

import { Fragment, useState } from 'react';
import Link from 'next/link';

// Screen converted from the CourseDetail design. State and derived values mirror the design's logic.
const INITIAL_STATE = {"mod": 0, "theme": "light"};

class Logic {
  constructor(state, setState, props) {
    this.state = state;
    this.setState = setState;
    this.props = props || {};
  }

  
  renderVals() {
    const s = this.state;
    const v = (() => {
    const M = [["M1", "Understanding visas: types, purposes and decisions", [["How embassies decide", "12m"], ["Visitor, student, work and residency visas", "18m"], ["Common reasons for refusal", "15m"], ["Quiz: visa basics", "5m"]]], ["M2", "Building your document file", [["The core document checklist", "20m"], ["Ties to home: proving you will return", "16m"], ["Travel history and itineraries", "14m"]]], ["M3", "Proof of funds and financial documents", [["What a strong bank statement looks like", "22m"], ["Sponsors and supporting letters", "15m"], ["Red flags to avoid", "12m"]]], ["M4", "Filling application forms without mistakes", [["Reading the form line by line", "20m"], ["Consistency across documents", "14m"], ["Practice: a full sample form", "30m"]]], ["M5", "Appointments, biometrics and interviews", [["Booking the earliest appointment", "10m"], ["What happens at the visa centre", "12m"], ["Mock interview questions", "18m"]]], ["M6", "After submission: tracking, refusals and reapplying", [["Tracking your application", "8m"], ["Reading a refusal letter", "14m"]]]]; const C = this.props.related || [{"id": "vis", "code": "VIS-101", "title": "Visa Application and Documentation Masterclass", "cat": "visa", "catL": "Visa", "level": "All levels", "dur": "6h", "price": "$50", "was": "$55", "off": "−9%", "learners": "—", "tint": "#E7F0FF", "icon": "M4 4h12l4 4v12H4zM8 10h8M8 14h8M8 18h5", "bar": "#2CCBF5", "hasWas": true, "cert": false}, {"id": "pof", "code": "POF-102", "title": "How Proof of Fund Works – Masterclass", "cat": "pof", "catL": "Proof of funds", "level": "Beginner", "dur": "30h", "price": "$5", "was": "$8", "off": "−37%", "tint": "#FFE9EE", "icon": "M3 7h18v10H3zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5M6 10v4M18 10v4", "bar": "#FD6886", "hasWas": true, "cert": false}, {"id": "jpa1", "code": "JPA-201", "title": "Flymatas Japa Companion Masterclass: Your Complete Guide to Smart Relocation", "cat": "japa", "catL": "Japa collection", "level": "All levels", "dur": "4h 10m", "price": "$3.50", "was": "$6", "off": "−42%", "tint": "#ECEBFF", "icon": "M2 16l20-8-7 12-3-5-5 3zM12 15l3-6", "bar": "#255BD9", "hasWas": true, "cert": false}, {"id": "jpa2", "code": "JPA-202", "title": "Mastering the Means of Japa: Smooth Relocation for Medical and Health Workers", "cat": "japa", "catL": "Japa collection", "level": "All levels", "dur": "1h 10m", "price": "$4", "was": "$6", "off": "−33%", "tint": "#ECEBFF", "icon": "M2 16l20-8-7 12-3-5-5 3zM12 15l3-6", "bar": "#255BD9", "hasWas": true, "cert": false}, {"id": "cab", "code": "CAB-301", "title": "Air Hostess Training", "cat": "career", "catL": "Travel careers", "level": "Beginner", "dur": "[DURATION]", "price": "$28", "was": "$30", "off": "−7%", "tint": "#FFF2D9", "icon": "M4 8h16v11H4zM9 8V5h6v3M4 13h16", "bar": "#F5B82C", "hasWas": true, "cert": false}, {"id": "vff", "code": "VFF-302", "title": "Visa Application and Form Filling Training", "cat": "career", "catL": "Travel careers", "level": "Beginner", "dur": "10h", "price": "[PRICE]", "was": "", "off": "", "tint": "#FFF2D9", "icon": "M4 8h16v11H4zM9 8V5h6v3M4 13h16", "bar": "#F5B82C", "hasWas": false, "cert": false}, {"id": "tkt", "code": "TKT-303", "title": "Flight Ticket Reservation Training", "cat": "career", "catL": "Travel careers", "level": "Beginner", "dur": "[DURATION]", "price": "[PRICE]", "was": "", "off": "", "tint": "#FFF2D9", "icon": "M4 8h16v11H4zM9 8V5h6v3M4 13h16", "bar": "#F5B82C", "hasWas": false, "cert": false}, {"id": "dst", "code": "DST-304", "title": "Destination Specialist", "cat": "career", "catL": "Travel careers", "level": "Beginner", "dur": "[DURATION]", "price": "[PRICE]", "was": "", "off": "", "tint": "#FFF2D9", "icon": "M4 8h16v11H4zM9 8V5h6v3M4 13h16", "bar": "#F5B82C", "hasWas": false, "cert": false}, {"id": "top", "code": "TOP-305", "title": "Tour Operator Excellence", "cat": "career", "catL": "Travel careers", "level": "Beginner", "dur": "10h", "price": "[PRICE]", "was": "", "off": "", "tint": "#FFF2D9", "icon": "M4 8h16v11H4zM9 8V5h6v3M4 13h16", "bar": "#F5B82C", "hasWas": false, "cert": false}, {"id": "tam", "code": "TAM-306", "title": "Travel Agency Management", "cat": "career", "catL": "Travel careers", "level": "Beginner", "dur": "12 weeks", "price": "[PRICE]", "was": "", "off": "", "cert": true, "tint": "#FFF2D9", "icon": "M4 8h16v11H4zM9 8V5h6v3M4 13h16", "bar": "#F5B82C", "hasWas": false}];
    const D = this.props.detail;
    const src = D ? D.modules.map((m) => [m.code, m.title, m.lessons.map((l) => [l.title, l.duration_label || '', l.is_preview])]) : M;
    const mods = src.map(([code, t, ls], i) => ({ code, t, n: ls.length, lessons: ls.map(([t, d, pv]) => ({ t, d: pv ? `Preview · ${d}` : d })), open: s.mod === i, exp: s.mod === i ? 'true' : 'false', sign: s.mod === i ? '−' : '+', toggle: () => this.setState({ mod: s.mod === i ? -1 : i }) }));
    const c0 = D ? D.course : { ...C[0], slug: 'visa-application-documentation-masterclass', description: 'Learn how to build a complete, consistent visa file: the right documents, clean forms, solid proof of funds and a calm interview. Taught by the team that handles real Flymatas visa files every day.', onSale: true };
    const words = c0.title.split(' ');
    const lessonCount = D ? D.lessonCount : src.reduce((n, m) => n + m[2].length, 0);
    const course = {
      ...c0,
      meta: [c0.catL, c0.level, c0.dur].filter(Boolean).join(' · '),
      titleMain: words.slice(0, -1).join(' ') + ' ',
      titleAcc: words[words.length - 1],
      contentMeta: `${src.length} modules · ${lessonCount} lessons${c0.dur ? ' · ' + c0.dur : ''}`,
      tutorName: D?.tutor?.full_name || 'Flymatas Varsity faculty',
      tutorLine: D?.tutor?.headline || 'Consultants from Flymatas Travels & Tours who process visa files daily.',
      tutorImg: D?.tutor?.avatar_url || '/assets/varsity-logo-color.png',
      enrolled: Boolean(D?.enrolled),
      buyHref: `/checkout?c=${encodeURIComponent(c0.slug || '')}`,
      learnHref: `/learn?c=${encodeURIComponent(c0.slug || '')}`,
      certLine: c0.cert === false ? ' Lifetime access' : ' Certificate when you finish',
      durLine: c0.dur && c0.dur !== 'Self-paced' ? ` ${c0.dur} of video and practice` : ' Self-paced video lessons',
    };
    return { mods, course, related: (this.props.related ? C.filter(c => c.slug !== c0.slug && c.cat === c0.cat).concat(C.filter(c => c.cat !== c0.cat)) : C.filter(c => c.cat === 'pof' || c.id === 'vff')).slice(0, 2), learn: c0.outcomes?.length ? c0.outcomes : [
      'Choose the right visa type for your purpose', 'Build a complete, consistent document file', 'Prepare proof of funds that makes sense',
      'Fill application forms without costly mistakes', 'Get ready for biometrics and interviews', 'Respond well to a refusal and reapply' ] };
    })();
    const light = (s.theme || 'light') === 'light';
    return Object.assign(v, { theme: light ? 'light' : 'dark', isLight: light, isDark: !light, themeLabel: light ? 'Switch to dark mode' : 'Switch to light mode', toggleTheme: () => this.setState({ theme: light ? 'dark' : 'light' }) });
  }
}

export default function CourseDetailScreen(props) {
  const [state, setRaw] = useState(INITIAL_STATE);
  const setState = (patch) => setRaw((s) => ({ ...s, ...(typeof patch === 'function' ? patch(s) : patch) }));
  const v = new Logic(state, setState, props).renderVals();
  return (
    <>
      <div className="th" data-theme={v.theme} style={{ "width": "100%", "overflowX": "hidden", "background": "var(--bg)", "color": "var(--fg)", "minHeight": "100vh" }}>
        <section className="sky stars" style={{ "paddingBottom": "56px" }}>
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
                <Link className="navlink" href="/courses" aria-current="page">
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
                <Link className="btn btn-ghost" href="/login">
                  Log in
                </Link>
                {" "}
                <Link className="btn btn-cyan" href="/login">
                  Sign up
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
                    <Link className="navlink" href="/courses" aria-current="page">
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
          <div className="wrap" style={{ "position": "relative", "zIndex": "4", "paddingTop": "36px" }}>
            <nav className="mono muted" aria-label="Breadcrumb" style={{ "display": "flex", "gap": "8px", "marginBottom": "18px" }}>
              <Link href="/courses" style={{ "color": "var(--mut)" }}>
                Courses
              </Link>
              <span>
                /
              </span>
              <span style={{ "color": "var(--ink)" }}>
                {v.course.catL}
              </span>
            </nav>
            <div style={{ "display": "flex", "flexWrap": "wrap", "gap": "14px", "alignItems": "center", "marginBottom": "16px" }}>
              <span style={{ "font": "700 22px 'Martian Mono', monospace", "background": "#F2F8FF", "color": "#0B1A4D", "padding": "8px 14px", "borderRadius": "10px", "borderLeft": "8px solid #2CCBF5" }}>
                {v.course.code}
              </span>
              <span className="mono muted">
                {v.course.meta}
              </span>
            </div>
            <h1 className="h hero-h" style={{ "fontSize": "72px", "maxWidth": "900px" }}>
              {v.course.titleMain}
              <em className="acc">
                {v.course.titleAcc}
              </em>
            </h1>
            <p className="muted" style={{ "margin": "18px 0 0", "fontSize": "18px", "lineHeight": "1.6", "maxWidth": "720px" }}>
              {v.course.subtitle || v.course.description}
            </p>
          </div>
        </section>
        <section className="wrap" style={{ "paddingTop": "48px" }}>
          <div className="two">
            <div className="main" style={{ "display": "flex", "flexDirection": "column", "gap": "32px" }}>
              <div className="panel" style={{ "padding": "28px" }}>
                <h2 className="h" style={{ "fontSize": "32px", "marginBottom": "18px" }}>
                  What you’ll learn
                </h2>
                <ul style={{ "listStyle": "none", "margin": "0", "padding": "0", "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(240px, 1fr))", "gap": "14px" }}>
                  {(v.learn || []).map((l, __i9) => (
                    <Fragment key={__i9}>
                      <li style={{ "display": "flex", "gap": "10px", "fontSize": "15px", "lineHeight": "1.5" }}>
                        <span style={{ "color": "var(--ink)", "flex": "0 0 auto" }}>
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M5 12l5 5 9-10"></path>
                          </svg>
                        </span>
                        {l}
                      </li>
                    </Fragment>
                  ))}
                </ul>
              </div>
              <div>
                <div style={{ "display": "flex", "justifyContent": "space-between", "alignItems": "flex-end", "marginBottom": "14px" }}>
                  <h2 className="h" style={{ "fontSize": "32px" }}>
                    Course content
                  </h2>
                  <span className="mono muted">
                    {v.course.contentMeta}
                  </span>
                </div>
                <div style={{ "display": "flex", "flexDirection": "column", "gap": "10px" }}>
                  {(v.mods || []).map((m, __i9) => (
                    <Fragment key={__i9}>
                      <div className="panel" style={{ "overflow": "hidden" }}>
                        <button type="button" onClick={m.toggle} aria-expanded={m.exp} style={{ "width": "100%", "minHeight": "64px", "display": "grid", "gridTemplateColumns": "56px minmax(0,1fr) auto 28px", "alignItems": "center", "gap": "14px", "padding": "14px 18px", "background": "transparent", "border": "0", "color": "var(--fg)", "cursor": "pointer", "textAlign": "left" }}>
                          <span className="mono" style={{ "color": "var(--ink)", "fontSize": "12px" }}>
                            {m.code}
                          </span>
                          <span style={{ "font": "600 17px 'Outfit', sans-serif" }}>
                            {m.t}
                          </span>
                          <span className="mono muted">
                            {m.n}{" lessons"}
                          </span>
                          <span aria-hidden="true" style={{ "color": "var(--ink)", "fontSize": "20px" }}>
                            {m.sign}
                          </span>
                        </button>
                        {" "}
                        {m.open ? (
                          <>
                            <ul style={{ "listStyle": "none", "margin": "0", "padding": "0 18px 16px 88px", "display": "flex", "flexDirection": "column", "gap": "10px" }}>
                              {(m.lessons || []).map((ls, __i15) => (
                                <Fragment key={__i15}>
                                  <li style={{ "display": "flex", "justifyContent": "space-between", "gap": "12px", "fontSize": "15px", "color": "var(--fg)" }}>
                                    <span style={{ "display": "flex", "gap": "10px", "alignItems": "center" }}>
                                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2CCBF5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M7 4l13 8-13 8V4z"></path>
                                      </svg>
                                      {ls.t}
                                    </span>
                                    <span className="mono muted">
                                      {ls.d}
                                    </span>
                                  </li>
                                </Fragment>
                              ))}
                            </ul>
                          </>
                        ) : null}
                      </div>
                    </Fragment>
                  ))}
                </div>
              </div>
              <div className="panel" style={{ "padding": "28px", "display": "flex", "gap": "18px", "alignItems": "center", "flexWrap": "wrap" }}>
                <img src={v.course.tutorImg} alt="" style={{ "height": "56px", "width": "auto", "background": "#FDFDFA", "borderRadius": "12px", "padding": "8px" }} />
                <div style={{ "flex": "1 1 280px" }}>
                  <span className="mono muted">
                    Instructor
                  </span>
                  <div className="h" style={{ "fontSize": "24px" }}>
                    {v.course.tutorName}
                  </div>
                  <div className="muted" style={{ "fontSize": "15px" }}>
                    {v.course.tutorLine}
                  </div>
                </div>
              </div>
            </div>
            <aside className="side">
              <div className="panel" style={{ "padding": "26px", "display": "flex", "flexDirection": "column", "gap": "16px", "position": "sticky", "top": "20px", "boxShadow": "0 0 0 1px rgba(44,203,245,.25), 0 30px 60px rgba(0,0,0,.4)" }}>
                <span className="mono" style={{ "color": "var(--ink)" }}>
                  Enrol today
                </span>
                <div style={{ "display": "flex", "alignItems": "baseline", "gap": "12px" }}>
                  <span className="h" style={{ "fontSize": "56px" }}>
                    {v.course.price}
                  </span>
                  {v.course.hasWas ? (
                  <>
                  <s className="muted" style={{ "fontSize": "20px" }}>
                    {v.course.was}
                  </s>
                  <span className="mono" style={{ "background": "#FD6886", "color": "#060B1F", "padding": "4px 8px", "borderRadius": "6px" }}>
                    {v.course.off}
                  </span>
                  </>
                  ) : null}
                </div>
                <span className="muted" style={{ "fontSize": "14px" }}>
                  {v.course.enrolled ? 'You own this course.' : v.course.onSale ? `Pay in naira${v.course.priceNgn ? ` (${v.course.priceNgn})` : ''} or dollars by bank transfer.` : 'Enrolment opens soon. Ask us to be told first.'}
                </span>
                {v.course.enrolled ? (
                  <Link className="btn btn-cyan" href={v.course.learnHref}>
                    Continue learning
                  </Link>
                ) : v.course.onSale ? (
                  <Link className="btn btn-cyan" href={v.course.buyHref}>
                    Enrol now
                  </Link>
                ) : (
                  <Link className="btn btn-cyan" href="/contact">
                    Ask about this course
                  </Link>
                )}
                <ul style={{ "listStyle": "none", "margin": "6px 0 0", "padding": "16px 0 0", "borderTop": "1px solid var(--line)", "display": "flex", "flexDirection": "column", "gap": "12px", "fontSize": "15px" }}>
                  <li style={{ "display": "flex", "gap": "10px" }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2CCBF5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z"></path>
                    </svg>
                    {v.course.durLine}
                  </li>
                  <li style={{ "display": "flex", "gap": "10px" }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2CCBF5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5"></path>
                    </svg>
                    {" Downloadable checklists and templates"}
                  </li>
                  <li style={{ "display": "flex", "gap": "10px" }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2CCBF5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"></path>
                    </svg>
                    {" Learn on phone or laptop, anywhere"}
                  </li>
                  <li style={{ "display": "flex", "gap": "10px" }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2CCBF5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.5 14L7 22l5-3 5 3-1.5-8"></path>
                    </svg>
                    {v.course.certLine}
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </section>
        <section className="wrap" style={{ "paddingTop": "72px" }}>
          <h2 className="h" style={{ "fontSize": "40px", "marginBottom": "20px" }}>
            Related courses
          </h2>
          <div className="cgrid">
            {(v.related || []).map((c, __i6) => (
              <Fragment key={__i6}>
                {" "}
                <Link href={c.href || "/courses/detail"} className="ccard" aria-label={`${c.title}, ${c.dur}, ${c.price}`}>
                  <div className="ccard-top" style={{ "background": c.tint }}>
                    <div className="ccard-row">
                      <span className="ccard-code">
                        {c.code}
                      </span>
                      <span className="ccard-cat">
                        {c.catL}
                      </span>
                    </div>
                    <h3 className="ccard-t">
                      {c.title}
                    </h3>
                  </div>
                  <div className="ccard-bot">
                    <span>
                      <i>
                        Duration
                      </i>
                      <b>
                        {c.dur}
                      </b>
                    </span>
                    <span>
                      <i>
                        Fare
                      </i>
                      <b>
                        {c.price}
                      </b>
                      {c.hasWas ? (
                        <>
                          <s>
                            {c.was}
                          </s>
                        </>
                      ) : null}
                    </span>
                    <span className="ccard-bar" aria-hidden="true"></span>
                  </div>
                </Link>
                {" "}
              </Fragment>
            ))}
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
