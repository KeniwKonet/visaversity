"use client";

import { Fragment, useState } from 'react';
import Link from 'next/link';

// Screen converted from the NotFound design. State and derived values mirror the design's logic.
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
    return {};
    })();
    const light = (s.theme || 'light') === 'light';
    return Object.assign(v, { theme: light ? 'light' : 'dark', isLight: light, isDark: !light, themeLabel: light ? 'Switch to dark mode' : 'Switch to light mode', toggleTheme: () => this.setState({ theme: light ? 'dark' : 'light' }) });
  }
}

export default function NotFoundScreen(props) {
  const [state, setRaw] = useState(INITIAL_STATE);
  const setState = (patch) => setRaw((s) => ({ ...s, ...(typeof patch === 'function' ? patch(s) : patch) }));
  const v = new Logic(state, setState, props).renderVals();
  return (
    <>
      <div className="th" data-theme={v.theme} style={{ "width": "100%", "overflowX": "hidden", "background": "var(--bg)", "color": "var(--fg)", "minHeight": "100vh" }}>
        <section className="sky stars" style={{ "minHeight": "100vh", "display": "flex", "flexDirection": "column" }}>
          <div className="hud" aria-hidden="true" style={{ "position": "absolute", "inset": "0", "opacity": ".5" }}></div>
          <div className="trail-wrap" aria-hidden="true">
            <div className="trail"></div>
            <div className="trail t2"></div>
            <div className="jet">
              <svg width="120" height="44" viewBox="0 0 240 88" aria-hidden="true" style={{ "display": "block", "transform": "rotate(0deg)" }}>
                <path d="M120 44 L84 6 L104 6 L156 40 Z" fill="#C9D6F5"></path>
                <path d="M20 40 L8 12 L30 12 L58 36 Z" fill="#FDFDFA"></path>
                <path d="M12 44 C12 37 30 33 60 33 L200 33 C224 33 238 39 238 44 C238 49 224 55 200 55 L60 55 C30 55 12 51 12 44 Z" fill="#FDFDFA"></path>
                <path d="M120 48 L86 84 L106 84 L158 50 Z" fill="#C9D6F5"></path>
                <path d="M214 38 L228 40 L230 44 L214 43 Z" fill="#0B1A4D"></path>
              </svg>
            </div>
          </div>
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
          <div className="wrap" style={{ "position": "relative", "zIndex": "4", "flex": "1 1 auto", "display": "flex", "flexDirection": "column", "justifyContent": "center", "alignItems": "flex-start", "gap": "18px", "paddingBottom": "80px" }}>
            <span className="mono" style={{ "color": "#FD6886" }}>
              Signal lost · 404
            </span>
            <h1 className="h hero-h" style={{ "fontSize": "120px" }}>
              Page not found
            </h1>
            <p className="muted" style={{ "margin": "0", "fontSize": "18px" }}>
              We couldn’t find that page. Let’s get you back on course.
            </p>
            <div style={{ "display": "flex", "gap": "12px", "flexWrap": "wrap" }}>
              <Link className="btn btn-cyan" href="/">
                Back to home
              </Link>
              <Link className="btn btn-ghost" href="/courses">
                Browse courses
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
