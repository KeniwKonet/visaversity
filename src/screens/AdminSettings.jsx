"use client";

import { Fragment, useState } from 'react';
import Link from 'next/link';
import { signOut } from '@/app/actions/auth';

// Screen converted from the AdminSettings design. State and derived values mirror the design's logic.
const INITIAL_STATE = {"t": "pay", "theme": "light"};

class Logic {
  constructor(state, setState, props) {
    this.state = state;
    this.setState = setState;
    this.props = props || {};
  }

  
  renderVals() {
    const s = this.state;
    const v = (() => {
    const tabs = [["general", "General"], ["pay", "Payments"], ["cert", "Certificates"], ["team", "Admin team"]].map(([k, label]) => ({ label, on: s.t === k ? 'true' : 'false', bg: s.t === k ? 'var(--inv)' : 'transparent', fg: s.t === k ? 'var(--inv-fg)' : 'var(--mut)', bd: s.t === k ? 'var(--inv)' : 'var(--line)', led: s.t === k ? 'var(--rc)' : 'var(--line)', pick: () => this.setState({ t: k }) }));
    return { tabs, isGeneral: s.t === 'general', isPay: s.t === 'pay', isCert: s.t === 'cert', isTeam: s.t === 'team', team: [{"n": "Ayorinde Alex", "e": "[email]", "r": "Owner"}, {"n": "[Name]", "e": "[email]", "r": "Admin"}, {"n": "[Name]", "e": "[email]", "r": "Support"}] };
    })();
    const light = (s.theme || 'light') === 'light';
    return Object.assign(v, { theme: light ? 'light' : 'dark', isLight: light, isDark: !light, themeLabel: light ? 'Switch to dark mode' : 'Switch to light mode', toggleTheme: () => this.setState({ theme: light ? 'dark' : 'light' }) });
  }
}

export default function AdminSettingsScreen(props) {
  const [state, setRaw] = useState(INITIAL_STATE);
  const setState = (patch) => setRaw((s) => ({ ...s, ...(typeof patch === 'function' ? patch(s) : patch) }));
  const v = new Logic(state, setState, props).renderVals();
  return (
    <>
      <div className="th" data-theme={v.theme} style={{ "width": "100%", "overflowX": "hidden", "background": "var(--bg)", "color": "var(--fg)", "minHeight": "100vh" }}>
        <div className="app" style={{ "--rc": "#FD6886" }}>
          <header className="topbar">
            <Link className="brandpill" href="/">
              <img className="logo-d" src="/assets/varsity-logo-white.png" alt="Flymatas Aviation Varsity" style={{ "height": "36px", "width": "auto" }} />
              <img className="logo-l" src="/assets/varsity-logo-color.png" alt="Flymatas Aviation Varsity" style={{ "height": "36px", "width": "auto" }} />
            </Link>
            <nav className="pillnav" aria-label="Admin console navigation">
              <Link href="/admin">
                <span className="nd" aria-hidden="true"></span>
                Overview
              </Link>
              <Link href="/admin/courses">
                <span className="nd" aria-hidden="true"></span>
                Courses
              </Link>
              <Link href="/admin/users">
                <span className="nd" aria-hidden="true"></span>
                Users
              </Link>
              <Link href="/admin/orders">
                <span className="nd" aria-hidden="true"></span>
                {"Orders & payouts"}
              </Link>
              <Link href="/admin/marketing">
                <span className="nd" aria-hidden="true"></span>
                Marketing
              </Link>
              <Link href="/admin/settings" aria-current="page">
                <span className="nd" aria-hidden="true"></span>
                Settings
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
                  Admin console
                </span>
              </span>
              <span style={{ "width": "44px", "height": "44px", "borderRadius": "50%", "background": "#FD6886", "color": "#0C0D11", "display": "grid", "placeItems": "center", "font": "700 14px 'Outfit', sans-serif" }}>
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
                  Admin console
                </span>
                <h1 className="ttl">
                  Settings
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
                  23
                </b>
                <span>
                  online
                  <br />
                  now
                </span>
              </div>
              <div className="stat">
                <b>
                  9
                </b>
                <span>
                  <em>
                    +3
                  </em>
                  in
                  <br />
                  queue
                </span>
              </div>
              <div className="stat">
                <b>
                  2
                </b>
                <span>
                  courses
                  <br />
                  to review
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
            {v.isGeneral ? (
              <>
                <form className="panel" aria-label="General settings" style={{ "padding": "24px", "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(240px, 1fr))", "gap": "16px", "maxWidth": "980px" }}>
                  <div>
                    <label className="lbl" htmlFor="st-n">
                      Site name
                    </label>
                    <input id="st-n" className="input" type="text" defaultValue="Flymatas Aviation Varsity" />
                  </div>
                  <div>
                    <label className="lbl" htmlFor="st-t">
                      Tagline
                    </label>
                    <input id="st-t" className="input" type="text" defaultValue="Learning anything from anywhere" />
                  </div>
                  <div>
                    <label className="lbl" htmlFor="st-e">
                      Support email
                    </label>
                    <input id="st-e" className="input" type="email" defaultValue="admin@flymatasvarsity.com" />
                  </div>
                  <div>
                    <label className="lbl" htmlFor="st-p">
                      Support phone
                    </label>
                    <input id="st-p" className="input" type="tel" defaultValue="+234 703 322 1729" />
                  </div>
                  <div style={{ "gridColumn": "1 / -1" }}>
                    <label className="lbl" htmlFor="st-a">
                      Office address
                    </label>
                    <input id="st-a" className="input" type="text" defaultValue="Ijapo Estate, opposite Ijapo Field, CJM, Akure, Ondo State" />
                  </div>
                  <button type="button" className="btn btn-cyan" style={{ "justifySelf": "start" }}>
                    Save
                  </button>
                </form>
              </>
            ) : null}
            {" "}
            {v.isPay ? (
              <>
                <div className="panel" style={{ "padding": "24px", "display": "flex", "flexDirection": "column", "gap": "14px", "maxWidth": "980px" }}>
                  <h2 className="h" style={{ "fontSize": "22px" }}>
                    Currencies and payments
                  </h2>
                  <label style={{ "display": "flex", "justifyContent": "space-between", "alignItems": "center", "minHeight": "52px", "borderBottom": "1px solid var(--line)" }}>
                    Accept naira (₦)
                    <input type="checkbox" defaultChecked style={{ "width": "22px", "height": "22px", "accentColor": "#2CCBF5" }} />
                  </label>
                  <label style={{ "display": "flex", "justifyContent": "space-between", "alignItems": "center", "minHeight": "52px", "borderBottom": "1px solid var(--line)" }}>
                    Accept US dollars ($)
                    <input type="checkbox" defaultChecked style={{ "width": "22px", "height": "22px", "accentColor": "#2CCBF5" }} />
                  </label>
                  <div className="g2" style={{ "gap": "14px" }}>
                    <div>
                      <label className="lbl" htmlFor="st-g">
                        Payment provider
                      </label>
                      <select id="st-g" className="input">
                        <option>
                          [Payment provider]
                        </option>
                      </select>
                    </div>
                    <div>
                      <label className="lbl" htmlFor="st-r">
                        Tutor revenue share
                      </label>
                      <input id="st-r" className="input" type="text" placeholder="[ % ]" />
                    </div>
                  </div>
                  <div>
                    <label className="lbl" htmlFor="st-h">
                      Payout hold period
                    </label>
                    <select id="st-h" className="input">
                      <option>
                        7 days
                      </option>
                      <option>
                        14 days
                      </option>
                      <option>
                        30 days
                      </option>
                    </select>
                  </div>
                  <button type="button" className="btn btn-cyan" style={{ "alignSelf": "flex-start" }}>
                    Save
                  </button>
                </div>
              </>
            ) : null}
            {" "}
            {v.isCert ? (
              <>
                <div className="two">
                  <div className="main panel" style={{ "padding": "24px", "display": "flex", "flexDirection": "column", "gap": "14px" }}>
                    <h2 className="h" style={{ "fontSize": "22px" }}>
                      Certificates
                    </h2>
                    <div>
                      <label className="lbl" htmlFor="ce-p">
                        ID prefix
                      </label>
                      <input id="ce-p" className="input" type="text" defaultValue="FAV" style={{ "fontFamily": "'Martian Mono', monospace" }} />
                    </div>
                    <div>
                      <label className="lbl" htmlFor="ce-s">
                        Signatory
                      </label>
                      <input id="ce-s" className="input" type="text" defaultValue="Ayorinde Alex, Founder" />
                    </div>
                    <label style={{ "display": "flex", "justifyContent": "space-between", "alignItems": "center", "minHeight": "52px" }}>
                      Issue automatically when a course is completed
                      <input type="checkbox" defaultChecked style={{ "width": "22px", "height": "22px", "accentColor": "#2CCBF5" }} />
                    </label>
                    <label style={{ "display": "flex", "justifyContent": "space-between", "alignItems": "center", "minHeight": "52px" }}>
                      Public verification page
                      <input type="checkbox" defaultChecked style={{ "width": "22px", "height": "22px", "accentColor": "#2CCBF5" }} />
                    </label>
                    <Link className="btn btn-ghost" href="/certificate" style={{ "alignSelf": "flex-start" }}>
                      Preview certificate
                    </Link>
                  </div>
                  <div className="side panel" style={{ "padding": "24px" }}>
                    <span className="mono muted">
                      Issued
                    </span>
                    <div className="h" style={{ "fontSize": "40px", "marginTop": "6px" }}>
                      [count]
                    </div>
                    <Link href="/verify" style={{ "fontSize": "14px" }}>
                      Open verification page
                    </Link>
                  </div>
                </div>
              </>
            ) : null}
            {" "}
            {v.isTeam ? (
              <>
                <div className="panel" style={{ "padding": "18px" }}>
                  <div style={{ "overflowX": "auto", "margin": "-6px 0" }}>
                    <table className="tbl">
                      <thead>
                        <tr>
                          <th scope="col">
                            Name
                          </th>
                          <th scope="col">
                            Email
                          </th>
                          <th scope="col">
                            Role
                          </th>
                          <th scope="col"></th>
                        </tr>
                      </thead>
                      <tbody>
                        {(v.team || []).map((r, __i12) => (
                          <Fragment key={__i12}>
                            <tr>
                              <td>
                                <strong>
                                  {r.n}
                                </strong>
                              </td>
                              <td>
                                {r.e}
                              </td>
                              <td>
                                {r.r}
                              </td>
                              <td>
                                <a href="#" style={{ "fontSize": "14px" }}>
                                  Edit
                                </a>
                              </td>
                            </tr>
                          </Fragment>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            ) : null}
                      </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
