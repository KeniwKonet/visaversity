"use client";

import { Fragment, useState } from 'react';
import Link from 'next/link';

// Screen converted from the Lesson design. State and derived values mirror the design's logic.
const INITIAL_STATE = {"m": 1, "l": 1, "theme": "light"};

class Logic {
  constructor(state, setState, props) {
    this.state = state;
    this.setState = setState;
    this.props = props || {};
  }

  
  renderVals() {
    const s = this.state;
    const v = (() => {
    const M = [["M3", "Proof of funds", [["What a strong bank statement looks like", "22m"], ["Sponsors and supporting letters", "15m"], ["Red flags to avoid", "12m"]]], ["M4", "Filling forms", [["Reading the form line by line", "20m"], ["Consistency across documents", "14m"], ["Practice: a full sample form", "30m"]]], ["M5", "Appointments and interviews", [["Booking the earliest appointment", "10m"], ["What happens at the visa centre", "12m"], ["Mock interview questions", "18m"]]]];
    const flat = []; M.forEach((m, mi) => m[2].forEach((l, li) => flat.push([mi, li, l[0]])));
    const idx = flat.findIndex(f => f[0] === s.m && f[1] === s.l);
    const go = d => () => { const n = flat[Math.max(0, Math.min(flat.length - 1, idx + d))]; this.setState({ m: n[0], l: n[1] }); };
    const mods = M.map(([code, t, ls], mi) => ({ code, t, color: mi === s.m ? '#2CCBF5' : 'var(--mut)', lessons: ls.map(([lt, d], li) => {
      const pos = flat.findIndex(f => f[0] === mi && f[1] === li); const cur = pos === idx; const done = pos < idx;
      return { t: lt, d, cur: cur ? 'true' : 'false', bg: cur ? 'rgba(44,203,245,.14)' : 'transparent', fg: cur ? 'var(--fg)' : 'var(--fg)', dotBg: done ? '#2CCBF5' : cur ? 'var(--fg)' : 'var(--line)', mark: done ? '✓' : '', pick: () => this.setState({ m: mi, l: li }) }; }) }));
    return { mods, current: flat[idx][2], prev: go(-1), next: go(1) };
    })();
    const light = (s.theme || 'light') === 'light';
    return Object.assign(v, { theme: light ? 'light' : 'dark', isLight: light, isDark: !light, themeLabel: light ? 'Switch to dark mode' : 'Switch to light mode', toggleTheme: () => this.setState({ theme: light ? 'dark' : 'light' }) });
  }
}

export default function LessonScreen(props) {
  const [state, setRaw] = useState(INITIAL_STATE);
  const setState = (patch) => setRaw((s) => ({ ...s, ...(typeof patch === 'function' ? patch(s) : patch) }));
  const v = new Logic(state, setState, props).renderVals();
  return (
    <>
      <div className="th" data-theme={v.theme} style={{ "width": "100%", "overflowX": "hidden", "background": "var(--bg)", "color": "var(--fg)", "minHeight": "100vh" }}>
        <div style={{ "display": "flex", "flexWrap": "wrap", "minHeight": "100vh" }}>
          <main style={{ "flex": "999 1 640px", "minWidth": "0", "display": "flex", "flexDirection": "column" }}>
            <header style={{ "display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "16px", "padding": "16px 24px", "borderBottom": "1px solid rgba(44,203,245,.18)" }}>
              <Link href="/dashboard" style={{ "display": "flex", "alignItems": "center", "gap": "10px", "color": "var(--fg)", "textDecoration": "none", "fontWeight": "600" }}>
                <span style={{ "transform": "rotate(180deg)", "display": "inline-flex" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6"></path>
                  </svg>
                </span>
                Flight deck
              </Link>
              <span className="mono muted">
                VIS-101 · Module 4 · Lesson 2 of 3
              </span>
              <a className="btn btn-ghost" href="#notes" style={{ "minHeight": "40px" }}>
                Notes
              </a>
            </header>
            <div style={{ "padding": "24px", "display": "flex", "flexDirection": "column", "gap": "22px" }}>
              <div className="sky stars" style={{ "borderRadius": "20px", "aspectRatio": "16 / 9", "display": "grid", "placeItems": "center", "border": "1px solid rgba(44,203,245,.25)" }}>
                <div className="hud" aria-hidden="true" style={{ "position": "absolute", "inset": "0", "opacity": ".6" }}></div>
                <div aria-hidden="true" style={{ "position": "absolute", "left": "24px", "top": "20px" }} className="mono">
                  <span className="blink" style={{ "color": "#FD6886" }}>
                    ● REC
                  </span>
                  {" "}
                  <span className="muted">
                    Flymatas Varsity studio
                  </span>
                </div>
                <button type="button" aria-label="Play lesson" style={{ "position": "relative", "zIndex": "2", "width": "96px", "height": "96px", "borderRadius": "50%", "border": "0", "background": "#2CCBF5", "color": "#060B1F", "cursor": "pointer", "display": "grid", "placeItems": "center", "boxShadow": "0 0 0 14px rgba(44,203,245,.18), 0 0 60px rgba(44,203,245,.5)" }}>
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#060B1F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M7 4l13 8-13 8V4z"></path>
                  </svg>
                </button>
                <div style={{ "position": "absolute", "left": "20px", "right": "20px", "bottom": "18px", "display": "flex", "alignItems": "center", "gap": "14px" }} className="mono">
                  <span>
                    04:12
                  </span>
                  <div style={{ "flex": "1 1 auto", "height": "6px", "borderRadius": "6px", "background": "var(--line)", "position": "relative" }}>
                    <div style={{ "position": "absolute", "left": "0", "top": "0", "bottom": "0", "width": "30%", "background": "#2CCBF5", "borderRadius": "6px" }}></div>
                  </div>
                  <span className="muted">
                    14:00
                  </span>
                </div>
              </div>
              <div style={{ "display": "flex", "justifyContent": "space-between", "alignItems": "flex-start", "gap": "16px", "flexWrap": "wrap" }}>
                <div>
                  <span className="mono" style={{ "color": "var(--ink)" }}>
                    Lesson 4.2
                  </span>
                  <h1 className="h" style={{ "fontSize": "40px", "marginTop": "8px" }}>
                    {v.current}
                  </h1>
                </div>
                <div style={{ "display": "flex", "gap": "10px" }}>
                  <button type="button" className="btn btn-ghost" onClick={v.prev}>
                    Previous
                  </button>
                  <button type="button" className="btn btn-cyan" onClick={v.next}>
                    {"Mark complete & next"}
                  </button>
                </div>
              </div>
              <div className="g2">
                <div className="panel" style={{ "padding": "22px" }}>
                  <h2 className="h" style={{ "fontSize": "22px", "marginBottom": "10px" }}>
                    In this lesson
                  </h2>
                  <p className="muted" style={{ "margin": "0", "fontSize": "15px", "lineHeight": "1.65" }}>
                    [Lesson summary from the instructor goes here: key points, downloads and links.]
                  </p>
                </div>
                <div id="notes" className="panel" style={{ "padding": "22px", "display": "flex", "flexDirection": "column", "gap": "10px" }}>
                  <label htmlFor="note" className="h" style={{ "fontSize": "22px" }}>
                    My notes
                  </label>
                  <textarea id="note" className="input" rows="4" style={{ "padding": "12px 16px" }} placeholder="Write a note at 04:12…" />
                  <button type="button" className="btn btn-ghost" style={{ "alignSelf": "flex-start" }}>
                    Save note
                  </button>
                </div>
              </div>
            </div>
          </main>
          <aside style={{ "flex": "1 1 360px", "minWidth": "0", "background": "var(--card)", "borderLeft": "1px solid rgba(44,203,245,.18)", "padding": "24px", "display": "flex", "flexDirection": "column", "gap": "14px" }}>
            <img src="/assets/varsity-logo-white.png" alt="Flymatas Aviation Varsity" style={{ "height": "40px", "width": "auto", "alignSelf": "flex-start" }} />
            <div>
              <span className="mono muted">
                Course progress
              </span>
              <div style={{ "display": "flex", "alignItems": "center", "gap": "12px", "marginTop": "8px" }}>
                <div style={{ "flex": "1 1 auto", "height": "8px", "background": "var(--line)", "borderRadius": "8px" }}>
                  <div style={{ "width": "62%", "height": "100%", "background": "#2CCBF5", "borderRadius": "8px" }}></div>
                </div>
                <span className="mono" style={{ "color": "var(--ink)" }}>
                  62%
                </span>
              </div>
            </div>
            {(v.mods || []).map((m, __i6) => (
              <Fragment key={__i6}>
                <div style={{ "borderTop": "1px solid var(--line)", "paddingTop": "12px" }}>
                  <div className="mono" style={{ "color": m.color, "marginBottom": "8px" }}>
                    {m.code}{" · "}{m.t}
                  </div>
                  {(m.lessons || []).map((l, __i9) => (
                    <Fragment key={__i9}>
                      {" "}
                      <button type="button" onClick={l.pick} aria-current={l.cur} style={{ "width": "100%", "minHeight": "44px", "display": "flex", "alignItems": "center", "gap": "10px", "padding": "8px 10px", "borderRadius": "10px", "border": "0", "cursor": "pointer", "textAlign": "left", "font": "500 14px 'Outfit', sans-serif", "background": l.bg, "color": l.fg }}>
                        <span aria-hidden="true" style={{ "width": "22px", "height": "22px", "borderRadius": "50%", "display": "grid", "placeItems": "center", "flex": "0 0 auto", "background": l.dotBg, "color": "#060B1F", "fontSize": "12px" }}>
                          {l.mark}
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
          </aside>
        </div>
      </div>
    </>
  );
}
