"use client";

import { Fragment, useState } from 'react';
import FormNote from '@/components/FormNote';
import { verifyCertificate } from '@/app/actions/public';
import Link from 'next/link';

// Screen converted from the Verify design. State and derived values mirror the design's logic.
const INITIAL_STATE = {"checked": true, "theme": "light", "code": "", "res": null, "busy": false};

class Logic {
  constructor(state, setState, props) {
    this.state = state;
    this.setState = setState;
    this.props = props || {};
  }

  
  renderVals() {
    const s = this.state;
    const v = (() => {
    const R = s.res;
    return { checked: R ? Boolean(R.ok) : (s.checked && !this.props.live), res: R,
      cert: R?.ok ? { holder: R.cert.holder, course: R.cert.course, issued: new Date(R.cert.issued_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }), valid: R.cert.valid, href: `/certificate?code=${encodeURIComponent(R.cert.code)}` } : null,
      check: async () => { if (!this.props.live) return this.setState({ checked: true }); this.setState({ busy: true }); const r = await verifyCertificate(s.code); this.setState({ res: r.demo ? null : r, busy: false, checked: true }); } };
    })();
    const light = (s.theme || 'light') === 'light';
    return Object.assign(v, { theme: light ? 'light' : 'dark', isLight: light, isDark: !light, themeLabel: light ? 'Switch to dark mode' : 'Switch to light mode', toggleTheme: () => this.setState({ theme: light ? 'dark' : 'light' }) });
  }
}

export default function VerifyScreen(props) {
  const [state, setRaw] = useState(() => ({ ...INITIAL_STATE, code: props.code || '' }));
  const setState = (patch) => setRaw((s) => ({ ...s, ...(typeof patch === 'function' ? patch(s) : patch) }));
  const v = new Logic(state, setState, props).renderVals();
  return (
    <>
      <div className="th" data-theme={v.theme} style={{ "width": "100%", "overflowX": "hidden", "background": "var(--bg)", "color": "var(--fg)", "minHeight": "100vh" }}>
        <section className="sky stars" style={{ "paddingBottom": "64px" }}>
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
          <div className="wrap" style={{ "position": "relative", "zIndex": "4", "paddingTop": "48px", "display": "flex", "flexDirection": "column", "gap": "14px" }}>
            <span className="mono" style={{ "color": "var(--ink)" }}>
              Certificate verification
            </span>
            <h1 className="h hero-h" style={{ "fontSize": "80px" }}>
              {"Is this certificate "}
              <em className="acc">
                real?
              </em>
            </h1>
            <p className="muted" style={{ "margin": "0", "fontSize": "18px", "lineHeight": "1.6", "maxWidth": "660px" }}>
              Employers and embassies can check any Flymatas Aviation Varsity certificate here using its ID.
            </p>
          </div>
        </section>
        <section className="wrap" style={{ "paddingTop": "48px" }}>
          <div className="panel" style={{ "padding": "30px", "display": "flex", "flexWrap": "wrap", "gap": "14px", "alignItems": "flex-end", "maxWidth": "860px" }}>
            <div style={{ "flex": "1 1 320px" }}>
              <label className="lbl" htmlFor="cid">
                Certificate ID
              </label>
              <input id="cid" className="input" type="text" placeholder="FAV-2026-XXXXXX" value={state.code} onChange={(e) => setState({ code: e.target.value })} onKeyDown={(e) => { if (e.key === 'Enter') v.check(); }} style={{ "fontFamily": "'Martian Mono', monospace" }} />
            </div>
            <button type="button" className="btn btn-cyan" onClick={v.check} disabled={state.busy}>
              {state.busy ? 'Checking…' : 'Verify'}
            </button>
            {v.res?.error ? <FormNote state={v.res} style={{ "flex": "1 1 100%" }} /> : null}
          </div>
          {v.checked ? (
            <>
              <div style={{ "marginTop": "20px", "maxWidth": "860px", "background": "#F2F8FF", "color": "#0B1A4D", "borderRadius": "18px", "overflow": "hidden", "display": "grid", "gridTemplateColumns": "10px minmax(0,1fr)" }}>
                <span aria-hidden="true" style={{ "background": "#2CCBF5" }}></span>
                <div style={{ "padding": "26px", "display": "flex", "flexDirection": "column", "gap": "12px" }}>
                  <span className="mono" style={{ "color": "#255BD9", "display": "flex", "gap": "8px", "alignItems": "center" }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12l5 5 9-10"></path>
                    </svg>
                    {v.cert && !v.cert.valid ? ' Certificate revoked' : ' Verified certificate'}
                  </span>
                  <span className="h" style={{ "fontSize": "32px" }}>
                    {v.cert ? v.cert.holder : '[Student Name]'}
                  </span>
                  <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(170px, 1fr))", "gap": "14px", "fontSize": "15px" }}>
                    <div>
                      <span className="mono" style={{ "color": "#4B5B8C" }}>
                        Programme
                      </span>
                      <div style={{ "fontWeight": "600" }}>
                        {v.cert ? v.cert.course : 'Travel Agency Management'}
                      </div>
                    </div>
                    <div>
                      <span className="mono" style={{ "color": "#4B5B8C" }}>
                        {v.cert ? 'Certificate ID' : 'Duration'}
                      </span>
                      <div style={{ "fontWeight": "600" }}>
                        {v.cert ? v.res.cert.code : '12 weeks'}
                      </div>
                    </div>
                    <div>
                      <span className="mono" style={{ "color": "#4B5B8C" }}>
                        Issued
                      </span>
                      <div style={{ "fontWeight": "600" }}>
                        {v.cert ? v.cert.issued : '[DATE]'}
                      </div>
                    </div>
                    <div>
                      <span className="mono" style={{ "color": "#4B5B8C" }}>
                        Issued by
                      </span>
                      <div style={{ "fontWeight": "600" }}>
                        Flymatas Aviation Varsity
                      </div>
                    </div>
                  </div>
                  <Link href={v.cert ? v.cert.href : '/certificate'} style={{ "color": "#255BD9", "fontWeight": "600" }}>
                    View certificate
                  </Link>
                </div>
              </div>
            </>
          ) : null}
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
