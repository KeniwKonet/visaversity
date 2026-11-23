"use client";

import { Fragment, useState } from 'react';
import Link from 'next/link';

// Screen converted from the Courses design. State and derived values mirror the design's logic.
const INITIAL_STATE = {"cat": "all", "q": "", "theme": "light"};

class Logic {
  constructor(state, setState, props) {
    this.state = state;
    this.setState = setState;
    this.props = props || {};
  }

  
  renderVals() {
    const s = this.state;
    const v = (() => {
    const C = [{"id": "vis", "code": "VIS-101", "title": "Visa Application and Documentation Masterclass", "cat": "visa", "catL": "Visa", "level": "All levels", "dur": "6h", "price": "$50", "was": "$55", "off": "−9%", "learners": "—", "bar": "#2CCBF5", "hasWas": true, "cert": false}, {"id": "pof", "code": "POF-102", "title": "How Proof of Fund Works – Masterclass", "cat": "pof", "catL": "Proof of funds", "level": "Beginner", "dur": "30h", "price": "$5", "was": "$8", "off": "−37%", "bar": "#FD6886", "hasWas": true, "cert": false}, {"id": "jpa1", "code": "JPA-201", "title": "Flymatas Japa Companion Masterclass: Your Complete Guide to Smart Relocation", "cat": "japa", "catL": "Japa collection", "level": "All levels", "dur": "4h 10m", "price": "$3.50", "was": "$6", "off": "−42%", "bar": "#255BD9", "hasWas": true, "cert": false}, {"id": "jpa2", "code": "JPA-202", "title": "Mastering the Means of Japa: Smooth Relocation for Medical and Health Workers", "cat": "japa", "catL": "Japa collection", "level": "All levels", "dur": "1h 10m", "price": "$4", "was": "$6", "off": "−33%", "bar": "#255BD9", "hasWas": true, "cert": false}, {"id": "cab", "code": "CAB-301", "title": "Air Hostess Training", "cat": "career", "catL": "Travel careers", "level": "Beginner", "dur": "[DURATION]", "price": "$28", "was": "$30", "off": "−7%", "bar": "#F5B82C", "hasWas": true, "cert": false}, {"id": "vff", "code": "VFF-302", "title": "Visa Application and Form Filling Training", "cat": "career", "catL": "Travel careers", "level": "Beginner", "dur": "10h", "price": "[PRICE]", "was": "", "off": "", "bar": "#F5B82C", "hasWas": false, "cert": false}, {"id": "tkt", "code": "TKT-303", "title": "Flight Ticket Reservation Training", "cat": "career", "catL": "Travel careers", "level": "Beginner", "dur": "[DURATION]", "price": "[PRICE]", "was": "", "off": "", "bar": "#F5B82C", "hasWas": false, "cert": false}, {"id": "dst", "code": "DST-304", "title": "Destination Specialist", "cat": "career", "catL": "Travel careers", "level": "Beginner", "dur": "[DURATION]", "price": "[PRICE]", "was": "", "off": "", "bar": "#F5B82C", "hasWas": false, "cert": false}, {"id": "top", "code": "TOP-305", "title": "Tour Operator Excellence", "cat": "career", "catL": "Travel careers", "level": "Beginner", "dur": "10h", "price": "[PRICE]", "was": "", "off": "", "bar": "#F5B82C", "hasWas": false, "cert": false}, {"id": "tam", "code": "TAM-306", "title": "Travel Agency Management", "cat": "career", "catL": "Travel careers", "level": "Beginner", "dur": "12 weeks", "price": "[PRICE]", "was": "", "off": "", "cert": true, "bar": "#F5B82C", "hasWas": false}];
    const cats = [['all', 'All routes'], ['visa', 'Visa'], ['pof', 'Proof of funds'], ['japa', 'Japa collection'], ['career', 'Travel careers']];
    const chips = cats.map(([k, label]) => ({ label, on: s.cat === k ? 'true' : 'false', bg: s.cat === k ? '#2CCBF5' : 'transparent', fg: s.cat === k ? '#060B1F' : 'var(--fg)', pick: () => this.setState({ cat: k }) }));
    const q = (s.q || '').toLowerCase();
    const list = C.filter(c => (s.cat === 'all' || c.cat === s.cat) && (!q || c.title.toLowerCase().includes(q) || c.code.toLowerCase().includes(q)));
    return { chips, list, q: s.q, setQ: e => this.setState({ q: e.target.value }), empty: list.length === 0, count: list.length + (list.length === 1 ? ' course' : ' courses') };
    })();
    const light = (s.theme || 'light') === 'light';
    return Object.assign(v, { theme: light ? 'light' : 'dark', isLight: light, isDark: !light, themeLabel: light ? 'Switch to dark mode' : 'Switch to light mode', toggleTheme: () => this.setState({ theme: light ? 'dark' : 'light' }) });
  }
}

export default function CoursesScreen(props) {
  const [state, setRaw] = useState(INITIAL_STATE);
  const setState = (patch) => setRaw((s) => ({ ...s, ...(typeof patch === 'function' ? patch(s) : patch) }));
  const v = new Logic(state, setState, props).renderVals();
  return (
    <>
      <div className="th" data-theme={v.theme} style={{ "width": "100%", "overflowX": "hidden", "background": "var(--bg)", "color": "var(--fg)", "minHeight": "100vh" }}>
        <section className="sky stars" style={{ "paddingBottom": "64px" }}>
          <div className="hud" aria-hidden="true" style={{ "position": "absolute", "inset": "0", "opacity": ".5" }}></div>
          <header className="wrap" style={{ "position": "relative", "zIndex": "6", "display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "14px", "paddingTop": "18px", "paddingBottom": "18px", "flexWrap": "wrap" }}>
            <Link href="/" aria-label="Flymatas Aviation Varsity home" style={{ "display": "flex" }}>
              <img src="/assets/varsity-logo-white.png" alt="Flymatas Aviation Varsity" style={{ "height": "44px", "width": "auto", "display": "block" }} />
            </Link>
            <nav className="desk" aria-label="Main" style={{ "gap": "2px", "alignItems": "center", "padding": "6px", "borderRadius": "999px", "background": "#FDFDFA" }}>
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
                Start learning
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
                      Start learning
                    </Link>
                  </div>
                </nav>
              </details>
            </div>
          </header>
          <div className="wrap" style={{ "position": "relative", "zIndex": "4", "paddingTop": "48px", "display": "flex", "flexDirection": "column", "gap": "14px" }}>
            <span className="mono" style={{ "color": "var(--ink)" }}>
              Departures board · 10 courses
            </span>
            <h1 className="h hero-h" style={{ "fontSize": "80px" }}>
              {"Every course, "}
              <em className="acc">
                cleared for take-off.
              </em>
            </h1>
            <p className="muted" style={{ "margin": "0", "fontSize": "18px", "lineHeight": "1.6", "maxWidth": "640px" }}>
              Visa, proof of funds, relocation and travel careers. Filter by route, search by name and pay in naira or dollars.
            </p>
          </div>
        </section>
        <section className="wrap" style={{ "paddingTop": "40px" }}>
          <div className="panel" style={{ "padding": "18px", "display": "flex", "flexWrap": "wrap", "gap": "14px", "alignItems": "flex-end" }}>
            <div style={{ "flex": "1 1 280px" }}>
              <label className="lbl" htmlFor="q">
                Search courses
              </label>
              <input id="q" className="input" type="search" placeholder="Try “visa” or “japa”" value={v.q} onChange={v.setQ} />
            </div>
            <div role="group" aria-label="Route" style={{ "display": "flex", "flexWrap": "wrap", "gap": "8px", "flex": "999 1 420px" }}>
              {(v.chips || []).map((c, __i7) => (
                <Fragment key={__i7}>
                  <button type="button" className="chip" onClick={c.pick} aria-pressed={c.on} style={{ "background": c.bg, "color": c.fg }}>
                    {c.label}
                  </button>
                </Fragment>
              ))}
            </div>
            <div style={{ "flex": "0 1 200px" }}>
              <label className="lbl" htmlFor="sort">
                Sort
              </label>
              <select id="sort" className="input">
                <option>
                  Newest first
                </option>
                <option>
                  Oldest first
                </option>
                <option>
                  Title A–Z
                </option>
                <option>
                  Title Z–A
                </option>
              </select>
            </div>
          </div>
          <div className="mono muted" style={{ "margin": "22px 0 14px", "display": "flex", "justifyContent": "space-between" }}>
            <span>
              {v.count}
            </span>
            <span>
              Instructor: Flymatas Varsity
            </span>
          </div>
          <div style={{ "display": "flex", "flexDirection": "column", "gap": "12px" }}>
            {(v.list || []).map((c, __i6) => (
              <Fragment key={__i6}>
                {" "}
                <Link href="/courses/detail" className="strip lift" aria-label={c.title}>
                  {" "}
                  <span aria-hidden="true" style={{ "position": "absolute", "left": "0", "top": "0", "bottom": "0", "width": "8px", "background": c.bar }}></span>
                  <div style={{ "paddingLeft": "26px", "display": "flex", "flexDirection": "column", "justifyContent": "center", "gap": "4px" }}>
                    <span className="mono" style={{ "fontSize": "10px", "color": "#4B5B8C" }}>
                      CALLSIGN
                    </span>
                    <span style={{ "font": "700 17px 'Martian Mono', monospace", "letterSpacing": "-.03em", "whiteSpace": "nowrap" }}>
                      {c.code}
                    </span>
                  </div>
                  <div className="cell" style={{ "display": "flex", "flexDirection": "column", "justifyContent": "center", "gap": "6px" }}>
                    <span className="mono" style={{ "fontSize": "10px", "color": "#4B5B8C" }}>
                      {c.catL}{" · "}{c.level}
                    </span>
                    <span style={{ "font": "700 19px 'Outfit', sans-serif", "lineHeight": "1.25" }}>
                      {c.title}
                    </span>
                  </div>
                  <div className="cell hide-sm" style={{ "display": "flex", "flexDirection": "column", "justifyContent": "center", "gap": "6px" }}>
                    <span className="mono" style={{ "fontSize": "10px", "color": "#4B5B8C" }}>
                      FLIGHT TIME
                    </span>
                    <span style={{ "font": "600 17px 'Outfit', sans-serif" }}>
                      {c.dur}
                    </span>
                  </div>
                  <div className="cell hide-sm" style={{ "display": "flex", "flexDirection": "column", "justifyContent": "center", "alignItems": "flex-end", "gap": "4px", "background": "#E3EEFF" }}>
                    {c.hasWas ? (
                      <>
                        <span style={{ "display": "flex", "gap": "8px", "alignItems": "center" }}>
                          <span className="mono" style={{ "fontSize": "10px", "background": "#FD6886", "color": "#060B1F", "padding": "3px 6px", "borderRadius": "6px" }}>
                            {c.off}
                          </span>
                          <s style={{ "color": "#4B5B8C", "fontSize": "14px" }}>
                            {c.was}
                          </s>
                        </span>
                      </>
                    ) : null}
                    <span style={{ "font": "800 24px 'Outfit', sans-serif" }}>
                      {c.price}
                    </span>
                  </div>
                </Link>
                {" "}
              </Fragment>
            ))}
          </div>
          {v.empty ? (
            <>
              <div className="panel" style={{ "padding": "32px", "textAlign": "center" }}>
                <span className="h" style={{ "fontSize": "24px" }}>
                  No courses match that search.
                </span>
              </div>
            </>
          ) : null}
        </section>
        <footer id="contact" style={{ "margin": "96px 14px 14px", "borderRadius": "36px", "background": "#0C0D12", "--bg": "#0C0D11", "--card": "#1A1B21", "--sunk": "#24252C", "--fg": "#FDFDFA", "--mut": "#A3A7B5", "--line": "rgba(255,255,255,.14)", "--ink": "#2CCBF5", "color": "var(--fg)" }}>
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
                <Link href="/login" style={{ "color": "var(--fg)" }}>
                  Student registration
                </Link>
                <Link href="/login" style={{ "color": "var(--fg)" }}>
                  Become an instructor
                </Link>
                <Link href="/checkout" style={{ "color": "var(--fg)" }}>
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
