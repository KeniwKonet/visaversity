"use client";

import { Fragment, useState } from 'react';
import Link from 'next/link';
import { signOut } from '@/app/actions/auth';

// Screen converted from the TutorEarnings design. State and derived values mirror the design's logic.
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
    return { tx: [{"d": "Today", "t": "VIS-101 · 3 enrolments", "a": "+₦[amount]", "st": "Pending", "c": "#F5B82C"}, {"d": "Yesterday", "t": "POF-102 · 7 enrolments", "a": "+₦[amount]", "st": "Pending", "c": "#F5B82C"}, {"d": "[DATE]", "t": "Withdrawal to [Bank]", "a": "−₦150,000", "st": "Completed", "c": "#2CCBF5"}, {"d": "[DATE]", "t": "VIS-101 · 5 enrolments", "a": "+₦[amount]", "st": "Paid", "c": "#2CCBF5"}, {"d": "[DATE]", "t": "Withdrawal to [Bank]", "a": "−₦200,000", "st": "Completed", "c": "#2CCBF5"}] };
    })();
    const light = (s.theme || 'light') === 'light';
    return Object.assign(v, { theme: light ? 'light' : 'dark', isLight: light, isDark: !light, themeLabel: light ? 'Switch to dark mode' : 'Switch to light mode', toggleTheme: () => this.setState({ theme: light ? 'dark' : 'light' }) });
  }
}

export default function TutorEarningsScreen(props) {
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
              <Link href="/tutor/students">
                <span className="nd" aria-hidden="true"></span>
                Students
              </Link>
              <Link href="/tutor/earnings" aria-current="page">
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
                  {"Earnings & payouts"}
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
            <div style={{ "display": "flex", "gap": "10px", "alignItems": "center", "flexWrap": "wrap" }}></div>
          </div>
          <div className="content">
            {props.live ? props.live : (
            <>
            <div className="g4">
              <div className="notch-wrap">
                <div className="kpi-card notch hi">
                  <span style={{ "fontSize": "15px", "fontWeight": "600", "paddingRight": "56px" }}>
                    Available to withdraw
                  </span>
                  <span className="big">
                    ₦286,000
                  </span>
                  <span className="muted" style={{ "fontSize": "13px" }}>
                    Ready now
                  </span>
                </div>
                <a className="arr" href="#" aria-label="Open Available to withdraw">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M7 17L17 7M8 7h9v9"></path>
                  </svg>
                </a>
              </div>
              <div className="notch-wrap">
                <div className="kpi-card notch">
                  <span style={{ "fontSize": "15px", "fontWeight": "600", "paddingRight": "56px" }}>
                    Pending
                  </span>
                  <span className="big">
                    ₦126,500
                  </span>
                  <span className="muted" style={{ "fontSize": "13px" }}>
                    Clears in 7 days
                  </span>
                </div>
                <a className="arr" href="#" aria-label="Open Pending">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M7 17L17 7M8 7h9v9"></path>
                  </svg>
                </a>
              </div>
              <div className="notch-wrap">
                <div className="kpi-card notch">
                  <span style={{ "fontSize": "15px", "fontWeight": "600", "paddingRight": "56px" }}>
                    Lifetime earnings
                  </span>
                  <span className="big">
                    ₦2.4m
                  </span>
                  <span className="muted" style={{ "fontSize": "13px" }}>
                    Since you joined
                  </span>
                </div>
                <a className="arr" href="#" aria-label="Open Lifetime earnings">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M7 17L17 7M8 7h9v9"></path>
                  </svg>
                </a>
              </div>
              <div className="notch-wrap">
                <div className="kpi-card notch">
                  <span style={{ "fontSize": "15px", "fontWeight": "600", "paddingRight": "56px" }}>
                    Revenue share
                  </span>
                  <span className="big">
                    [ % ]
                  </span>
                  <span className="muted" style={{ "fontSize": "13px" }}>
                    Set by Flymatas Varsity
                  </span>
                </div>
                <a className="arr" href="#" aria-label="Open Revenue share">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M7 17L17 7M8 7h9v9"></path>
                  </svg>
                </a>
              </div>
            </div>
            <div className="two">
              <div className="main panel" style={{ "padding": "18px" }}>
                <h2 className="h" style={{ "fontSize": "22px", "margin": "6px 6px 8px" }}>
                  Transactions
                </h2>
                <div style={{ "overflowX": "auto", "margin": "-6px 0" }}>
                  <table className="tbl">
                    <thead>
                      <tr>
                        <th scope="col">
                          Date
                        </th>
                        <th scope="col">
                          Description
                        </th>
                        <th scope="col">
                          Amount
                        </th>
                        <th scope="col">
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {(v.tx || []).map((r, __i11) => (
                        <Fragment key={__i11}>
                          <tr>
                            <td>
                              {r.d}
                            </td>
                            <td>
                              {r.t}
                            </td>
                            <td>
                              <strong>
                                {r.a}
                              </strong>
                            </td>
                            <td>
                              <span className="flap" style={{ "color": r.c }}>
                                {r.st}
                              </span>
                            </td>
                          </tr>
                        </Fragment>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <form className="side panel" aria-label="Withdraw" style={{ "padding": "22px", "display": "flex", "flexDirection": "column", "gap": "14px" }}>
                <h2 className="h" style={{ "fontSize": "22px" }}>
                  Withdraw
                </h2>
                <div>
                  <label className="lbl" htmlFor="w-a">
                    Amount (₦)
                  </label>
                  <input id="w-a" className="input" type="text" defaultValue="286,000" />
                </div>
                <div style={{ "background": "#F2F8FF", "color": "#0B1A4D", "borderRadius": "14px", "padding": "16px" }}>
                  <span className="mono" style={{ "color": "#4B5B8C" }}>
                    Payout account
                  </span>
                  <div style={{ "fontWeight": "700", "marginTop": "4px" }}>
                    [Bank name] · ****[0000]
                  </div>
                  <div style={{ "fontSize": "14px", "color": "#4B5B8C" }}>
                    [Account name]
                  </div>
                </div>
                <a href="#" style={{ "fontSize": "14px" }}>
                  Change payout account
                </a>
                <button type="button" className="btn btn-cyan">
                  Request withdrawal
                </button>
              </form>
            </div>
                      </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
