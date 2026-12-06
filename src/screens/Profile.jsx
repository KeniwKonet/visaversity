"use client";

import { Fragment, useState, useActionState } from 'react';
import FormNote from '@/components/FormNote';
import { updateProfile, changePassword, saveNotifications } from '@/app/actions/profile';
import Link from 'next/link';
import { signOut } from '@/app/actions/auth';

// Screen converted from the Profile design. State and derived values mirror the design's logic.
const INITIAL_STATE = {"t": "profile", "theme": "light"};

class Logic {
  constructor(state, setState, props) {
    this.state = state;
    this.setState = setState;
    this.props = props || {};
  }

  
  renderVals() {
    const s = this.state;
    const v = (() => {
    const tabs = [["profile", "Profile"], ["security", "Password"], ["notif", "Notifications"]].map(([k, label]) => ({ label, on: s.t === k ? 'true' : 'false', bg: s.t === k ? 'var(--inv)' : 'transparent', fg: s.t === k ? 'var(--inv-fg)' : 'var(--mut)', bd: s.t === k ? 'var(--inv)' : 'var(--line)', led: s.t === k ? 'var(--rc)' : 'var(--line)', pick: () => this.setState({ t: k }) }));
    return { tabs, isProfile: s.t === 'profile', isSecurity: s.t === 'security', isNotif: s.t === 'notif', notifs: ['New lessons in my courses', 'Quiz and assignment results', 'Special offers and course updates', 'Certificate issued'], keys: ['lessons', 'results', 'offers', 'certificates'] };
    })();
    const light = (s.theme || 'light') === 'light';
    return Object.assign(v, { theme: light ? 'light' : 'dark', isLight: light, isDark: !light, themeLabel: light ? 'Switch to dark mode' : 'Switch to light mode', toggleTheme: () => this.setState({ theme: light ? 'dark' : 'light' }) });
  }
}

export default function ProfileScreen(props) {
  const [state, setRaw] = useState(INITIAL_STATE);
  const setState = (patch) => setRaw((s) => ({ ...s, ...(typeof patch === 'function' ? patch(s) : patch) }));
  const v = new Logic(state, setState, props).renderVals();
  const [pState, pAction, pBusy] = useActionState(updateProfile, null);
  const [wState, wAction, wBusy] = useActionState(changePassword, null);
  const P = props.profile;
  const [prefs, setPrefs] = useState(P?.notify || {});
  const [photo, setPhoto] = useState(null);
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
              <Link href="/dashboard/courses">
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
              <Link href="/dashboard/profile" aria-current="page">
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
                  Account
                </span>
                <h1 className="ttl">
                  {"Profile & settings"}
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
            <div style={{ "display": "flex", "gap": "10px", "alignItems": "center", "flexWrap": "wrap" }}></div>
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
            {v.isProfile ? (
              <>
                <div className="two">
                  <form className="main panel" aria-label="Profile" action={pAction} style={{ "padding": "26px", "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(220px, 1fr))", "gap": "16px" }}>
                    <div style={{ "gridColumn": "1 / -1", "display": "flex", "gap": "16px", "alignItems": "center" }}>
                      <span style={{ "width": "72px", "height": "72px", "borderRadius": "50%", "background": "#2CCBF5", "color": "#060B1F", "display": "grid", "placeItems": "center", "font": "700 26px 'Outfit', sans-serif", "overflow": "hidden" }}>
                        {photo || P?.avatar_url ? <img src={photo || P.avatar_url} alt="" style={{ "width": "100%", "height": "100%", "objectFit": "cover" }} /> : (props.me?.initials || 'AV')}
                      </span>
                      <label className="btn btn-ghost btn-sm" style={{ "cursor": "pointer" }}>
                        Change photo
                        <input type="file" name="avatar" accept="image/*" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) setPhoto(URL.createObjectURL(f)); }} />
                      </label>
                    </div>
                    <div>
                      <label className="lbl" htmlFor="p-f">
                        First name
                      </label>
                      <input id="p-f" name="first" className="input" type="text" defaultValue={P ? P.first : "[First]"} required />
                    </div>
                    <div>
                      <label className="lbl" htmlFor="p-l">
                        Last name
                      </label>
                      <input id="p-l" name="last" className="input" type="text" defaultValue={P ? P.last : "[Last]"} />
                    </div>
                    <div>
                      <label className="lbl" htmlFor="p-e">
                        Email
                      </label>
                      <input id="p-e" className="input" type="email" defaultValue={P ? P.email : "[email]"} readOnly={Boolean(P)} title="Contact us to change your login email" />
                    </div>
                    <div>
                      <label className="lbl" htmlFor="p-p">
                        WhatsApp
                      </label>
                      <input id="p-p" name="phone" className="input" type="tel" defaultValue={P ? (P.phone || '') : "+234"} placeholder="+234" />
                    </div>
                    <div style={{ "gridColumn": "1 / -1" }}>
                      <label className="lbl" htmlFor="p-b">
                        About you
                      </label>
                      <textarea id="p-b" name="bio" className="input" rows="3" style={{ "padding": "12px 16px" }} defaultValue={P ? (P.bio || '') : "[Short bio]"} />
                    </div>
                    {P && P.role !== 'student' ? (
                    <div style={{ "gridColumn": "1 / -1" }}>
                      <label className="lbl" htmlFor="p-h">
                        Headline (shown on your courses)
                      </label>
                      <input id="p-h" name="headline" className="input" type="text" defaultValue={P.headline || ''} placeholder="Visa consultant, 8 years at Flymatas" />
                    </div>
                    ) : null}
                    <div style={{ "gridColumn": "1 / -1" }}>
                      <FormNote state={pState} />
                    </div>
                    <button type="submit" className="btn btn-cyan" disabled={pBusy} style={{ "justifySelf": "start", "border": 0, "cursor": "pointer" }}>
                      {pBusy ? 'Saving…' : 'Save changes'}
                    </button>
                  </form>
                  <div className="side panel" style={{ "padding": "22px", "display": "flex", "flexDirection": "column", "gap": "10px" }}>
                    <span className="mono muted">
                      Name on certificates
                    </span>
                    <span className="h" style={{ "fontSize": "22px" }}>
                      {P ? P.full_name || '—' : '[First Last]'}
                    </span>
                    <span className="muted" style={{ "fontSize": "14px" }}>
                      Check the spelling: this is printed on every certificate you earn.
                    </span>
                  </div>
                </div>
              </>
            ) : null}
            {" "}
            {v.isSecurity ? (
              <>
                <form className="panel" aria-label="Password" action={wAction} style={{ "padding": "26px", "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(220px, 1fr))", "gap": "16px", "maxWidth": "760px" }}>
                  <div style={{ "gridColumn": "1 / -1" }}>
                    <label className="lbl" htmlFor="pw0">
                      Current password
                    </label>
                    <input id="pw0" name="current" className="input" type="password" autoComplete="current-password" required />
                  </div>
                  <div>
                    <label className="lbl" htmlFor="pw1">
                      New password
                    </label>
                    <input id="pw1" name="next" className="input" type="password" autoComplete="new-password" minLength={8} required />
                  </div>
                  <div>
                    <label className="lbl" htmlFor="pw2">
                      Confirm new password
                    </label>
                    <input id="pw2" name="confirm" className="input" type="password" autoComplete="new-password" minLength={8} required />
                  </div>
                  <div style={{ "gridColumn": "1 / -1" }}>
                    <FormNote state={wState} />
                  </div>
                  <button type="submit" className="btn btn-cyan" disabled={wBusy} style={{ "justifySelf": "start", "border": 0, "cursor": "pointer" }}>
                    {wBusy ? 'Updating…' : 'Update password'}
                  </button>
                </form>
              </>
            ) : null}
            {" "}
            {v.isNotif ? (
              <>
                <div className="panel" style={{ "padding": "10px 22px", "maxWidth": "760px" }}>
                  {(v.notifs || []).map((n, __i9) => (
                    <Fragment key={__i9}>
                      <label style={{ "display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "12px", "minHeight": "60px", "borderBottom": "1px solid var(--line)" }}>
                        <span>
                          {n}
                        </span>
                        <input type="checkbox" checked={P ? prefs[v.keys[__i9]] !== false : undefined} defaultChecked={P ? undefined : true} onChange={P ? (e) => { const nx = { ...prefs, [v.keys[__i9]]: e.target.checked }; setPrefs(nx); saveNotifications(nx); } : undefined} style={{ "width": "22px", "height": "22px", "accentColor": "#2CCBF5" }} />
                      </label>
                    </Fragment>
                  ))}
                </div>
              </>
            ) : null}
          </div>
        </div>
      </div>
    </>
  );
}
