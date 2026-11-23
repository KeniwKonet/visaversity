"use client";

import { Fragment, useState } from 'react';
import Link from 'next/link';

// Screen converted from the Auth design. State and derived values mirror the design's logic.
const INITIAL_STATE = {"tab": "login", "theme": "light"};

class Logic {
  constructor(state, setState, props) {
    this.state = state;
    this.setState = setState;
    this.props = props || {};
  }

  
  renderVals() {
    const s = this.state;
    const v = (() => {
    const tabs = [['login', 'Log in'], ['student', 'Student'], ['instructor', 'Instructor']].map(([k, label]) => ({ label, on: s.tab === k ? 'true' : 'false', bg: s.tab === k ? '#2CCBF5' : 'transparent', fg: s.tab === k ? '#060B1F' : 'var(--fg)', pick: () => this.setState({ tab: k }) }));
    return { tabs, isLogin: s.tab === 'login', isStudent: s.tab === 'student', isInstructor: s.tab === 'instructor' };
    })();
    const light = (s.theme || 'light') === 'light';
    return Object.assign(v, { theme: light ? 'light' : 'dark', isLight: light, isDark: !light, themeLabel: light ? 'Switch to dark mode' : 'Switch to light mode', toggleTheme: () => this.setState({ theme: light ? 'dark' : 'light' }) });
  }
}

export default function AuthScreen(props) {
  const [state, setRaw] = useState(INITIAL_STATE);
  const setState = (patch) => setRaw((s) => ({ ...s, ...(typeof patch === 'function' ? patch(s) : patch) }));
  const v = new Logic(state, setState, props).renderVals();
  return (
    <>
      <div className="th" data-theme={v.theme} style={{ "width": "100%", "overflowX": "hidden", "background": "var(--bg)", "color": "var(--fg)", "minHeight": "100vh" }}>
        <section className="sky stars" style={{ "minHeight": "100vh", "display": "flex", "flexWrap": "wrap" }}>
          <div className="hud" aria-hidden="true" style={{ "position": "absolute", "inset": "0", "opacity": ".5" }}></div>
          <div className="trail-wrap" aria-hidden="true" style={{ "top": "72%" }}>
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
          <div style={{ "flex": "1 1 520px", "position": "relative", "zIndex": "3", "padding": "32px 48px", "display": "flex", "flexDirection": "column", "justifyContent": "space-between", "gap": "40px" }}>
            <Link href="/" aria-label="Flymatas Aviation Varsity home">
              <img src="/assets/varsity-logo-white.png" alt="Flymatas Aviation Varsity" style={{ "height": "50px", "width": "auto" }} />
            </Link>
            <div style={{ "display": "flex", "flexDirection": "column", "gap": "18px", "maxWidth": "520px" }}>
              <span className="mono" style={{ "color": "var(--ink)" }}>
                Cleared for boarding
              </span>
              <h1 className="h hero-h" style={{ "fontSize": "76px" }}>
                {"Learn anything from "}
                <em className="acc">
                  anywhere.
                </em>
              </h1>
              <p className="muted" style={{ "margin": "0", "fontSize": "17px", "lineHeight": "1.6" }}>
                Join 200+ learners building careers in travel, visas and relocation. Your progress, courses and certificates live in one flight deck.
              </p>
            </div>
            <span className="mono muted">
              admin@flymatasvarsity.com · +234 703 322 1729
            </span>
          </div>
          <div style={{ "flex": "1 1 460px", "position": "relative", "zIndex": "3", "padding": "48px", "display": "flex", "alignItems": "center", "justifyContent": "center" }}>
            <div className="panel" style={{ "width": "100%", "maxWidth": "460px", "padding": "32px", "display": "flex", "flexDirection": "column", "gap": "20px", "boxShadow": "0 0 0 1px rgba(44,203,245,.25), 0 40px 80px rgba(0,0,0,.5)" }}>
              <div role="tablist" aria-label="Account" style={{ "display": "flex", "gap": "4px", "background": "var(--bg)", "padding": "4px", "borderRadius": "12px" }}>
                {(v.tabs || []).map((t, __i8) => (
                  <Fragment key={__i8}>
                    <button type="button" role="tab" aria-selected={t.on} onClick={t.pick} style={{ "flex": "1 1 0", "minHeight": "44px", "border": "0", "borderRadius": "9px", "cursor": "pointer", "font": "600 14px 'Outfit', sans-serif", "background": t.bg, "color": t.fg }}>
                      {t.label}
                    </button>
                  </Fragment>
                ))}
              </div>
              {v.isLogin ? (
                <>
                  <form aria-label="Log in" style={{ "display": "flex", "flexDirection": "column", "gap": "16px" }}>
                    <h2 className="h" style={{ "fontSize": "36px" }}>
                      {"Welcome "}
                      <em className="acc">
                        back
                      </em>
                    </h2>
                    <div>
                      <label className="lbl" htmlFor="a-user">
                        Username or email
                      </label>
                      <input id="a-user" className="input" type="text" autoComplete="username" />
                    </div>
                    <div>
                      <label className="lbl" htmlFor="a-pass">
                        Password
                      </label>
                      <input id="a-pass" className="input" type="password" autoComplete="current-password" />
                    </div>
                    <div style={{ "display": "flex", "justifyContent": "space-between", "alignItems": "center", "fontSize": "14px" }}>
                      <label style={{ "display": "flex", "gap": "8px", "alignItems": "center" }}>
                        <input type="checkbox" style={{ "width": "18px", "height": "18px", "accentColor": "#2CCBF5" }} />
                        Keep me signed in
                      </label>
                      <a href="#">
                        Forgot password?
                      </a>
                    </div>
                    <Link className="btn btn-cyan" href="/dashboard">
                      Log in
                    </Link>
                  </form>
                </>
              ) : null}
              {v.isStudent ? (
                <>
                  <form aria-label="Student registration" style={{ "display": "flex", "flexDirection": "column", "gap": "14px" }}>
                    <h2 className="h" style={{ "fontSize": "36px" }}>
                      {"Start "}
                      <em className="acc">
                        learning
                      </em>
                    </h2>
                    <div className="g2" style={{ "gap": "12px" }}>
                      <div>
                        <label className="lbl" htmlFor="s-first">
                          First name
                        </label>
                        <input id="s-first" className="input" type="text" autoComplete="given-name" />
                      </div>
                      <div>
                        <label className="lbl" htmlFor="s-last">
                          Last name
                        </label>
                        <input id="s-last" className="input" type="text" autoComplete="family-name" />
                      </div>
                    </div>
                    <div>
                      <label className="lbl" htmlFor="s-email">
                        Email
                      </label>
                      <input id="s-email" className="input" type="email" autoComplete="email" />
                    </div>
                    <div>
                      <label className="lbl" htmlFor="s-phone">
                        WhatsApp number
                      </label>
                      <input id="s-phone" className="input" type="tel" placeholder="+234" />
                    </div>
                    <div>
                      <label className="lbl" htmlFor="s-pass">
                        Password
                      </label>
                      <input id="s-pass" className="input" type="password" autoComplete="new-password" />
                    </div>
                    <Link className="btn btn-cyan" href="/dashboard">
                      Create student account
                    </Link>
                  </form>
                </>
              ) : null}
              {v.isInstructor ? (
                <>
                  <form aria-label="Instructor registration" style={{ "display": "flex", "flexDirection": "column", "gap": "14px" }}>
                    <h2 className="h" style={{ "fontSize": "36px" }}>
                      {"Teach on the "}
                      <em className="acc">
                        Varsity
                      </em>
                    </h2>
                    <div>
                      <label className="lbl" htmlFor="i-name">
                        Full name
                      </label>
                      <input id="i-name" className="input" type="text" autoComplete="name" />
                    </div>
                    <div>
                      <label className="lbl" htmlFor="i-email">
                        Email
                      </label>
                      <input id="i-email" className="input" type="email" autoComplete="email" />
                    </div>
                    <div>
                      <label className="lbl" htmlFor="i-exp">
                        Your area
                      </label>
                      <select id="i-exp" className="input">
                        <option>
                          Visa and documentation
                        </option>
                        <option>
                          Proof of funds
                        </option>
                        <option>
                          Relocation
                        </option>
                        <option>
                          Ticketing and reservations
                        </option>
                        <option>
                          Tours and destinations
                        </option>
                        <option>
                          Cabin crew
                        </option>
                      </select>
                    </div>
                    <div>
                      <label className="lbl" htmlFor="i-about">
                        Experience
                      </label>
                      <textarea id="i-about" className="input" rows="3" style={{ "padding": "12px 16px" }} />
                    </div>
                    <Link className="btn btn-cyan" href="/dashboard">
                      Apply to teach
                    </Link>
                  </form>
                </>
              ) : null}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
