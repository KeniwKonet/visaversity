"use client";

import { Fragment, useState } from 'react';
import Link from 'next/link';
import { signOut } from '@/app/actions/auth';

// Screen converted from the AdminOverview design. State and derived values mirror the design's logic.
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
    return { top: [{"code": "POF-102", "t": "Proof of funds", "e": "112", "r": "₦[amount]"}, {"code": "VIS-101", "t": "Visa masterclass", "e": "86", "r": "₦[amount]"}, {"code": "JPA-201", "t": "Japa companion", "e": "41", "r": "₦[amount]"}, {"code": "CAB-301", "t": "Air hostess", "e": "18", "r": "₦[amount]"}], ord: [{"id": "[0412]", "n": "[Student]", "a": "₦5,000", "st": "Paid", "c": "#2CCBF5"}, {"id": "[0411]", "n": "[Student]", "a": "$50.00", "st": "Paid", "c": "#2CCBF5"}, {"id": "[0410]", "n": "[Student]", "a": "$3.50", "st": "Pending", "c": "#F5B82C"}, {"id": "[0409]", "n": "[Student]", "a": "$28.00", "st": "Refunded", "c": "#FD6886"}] };
    })();
    const light = (s.theme || 'light') === 'light';
    return Object.assign(v, { theme: light ? 'light' : 'dark', isLight: light, isDark: !light, themeLabel: light ? 'Switch to dark mode' : 'Switch to light mode', toggleTheme: () => this.setState({ theme: light ? 'dark' : 'light' }) });
  }
}

export default function AdminOverviewScreen(props) {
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
              <Link href="/admin" aria-current="page">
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
              <Link href="/admin/settings">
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
                  Control tower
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
            <div style={{ "display": "flex", "gap": "10px", "alignItems": "center", "flexWrap": "wrap" }}>
              <a className="btn btn-ghost btn-sm" href="#">
                Export report
              </a>
            </div>
          </div>
          <div className="content">
            {props.live ? props.live : (
            <>
            <div className="g4">
              <div className="notch-wrap">
                <div className="kpi-card notch hi">
                  <span style={{ "fontSize": "15px", "fontWeight": "600", "paddingRight": "56px" }}>
                    Revenue · 30 days
                  </span>
                  <span className="big">
                    ₦1.86m
                  </span>
                  <span className="muted" style={{ "fontSize": "13px" }}>
                    All courses, ₦ and $ combined
                  </span>
                </div>
                <a className="arr" href="#" aria-label="Open Revenue · 30 days">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M7 17L17 7M8 7h9v9"></path>
                  </svg>
                </a>
              </div>
              <div className="notch-wrap">
                <div className="kpi-card notch">
                  <span style={{ "fontSize": "15px", "fontWeight": "600", "paddingRight": "56px" }}>
                    New students
                  </span>
                  <span className="big">
                    64
                  </span>
                  <span className="muted" style={{ "fontSize": "13px" }}>
                    Last 30 days
                  </span>
                </div>
                <a className="arr" href="#" aria-label="Open New students">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M7 17L17 7M8 7h9v9"></path>
                  </svg>
                </a>
              </div>
              <div className="notch-wrap">
                <div className="kpi-card notch">
                  <span style={{ "fontSize": "15px", "fontWeight": "600", "paddingRight": "56px" }}>
                    Courses to review
                  </span>
                  <span className="big">
                    2
                  </span>
                  <span className="muted" style={{ "fontSize": "13px" }}>
                    Waiting for approval
                  </span>
                </div>
                <a className="arr" href="#" aria-label="Open Courses to review">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M7 17L17 7M8 7h9v9"></path>
                  </svg>
                </a>
              </div>
              <div className="notch-wrap">
                <div className="kpi-card notch">
                  <span style={{ "fontSize": "15px", "fontWeight": "600", "paddingRight": "56px" }}>
                    Payouts to approve
                  </span>
                  <span className="big">
                    3
                  </span>
                  <span className="muted" style={{ "fontSize": "13px" }}>
                    Tutor withdrawals
                  </span>
                </div>
                <a className="arr" href="#" aria-label="Open Payouts to approve">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M7 17L17 7M8 7h9v9"></path>
                  </svg>
                </a>
              </div>
            </div>
            <div className="two">
              <div className="main panel" style={{ "padding": "24px", "display": "flex", "flexDirection": "column", "gap": "18px" }}>
                <div style={{ "display": "flex", "justifyContent": "space-between" }}>
                  <h2 className="h" style={{ "fontSize": "22px" }}>
                    Revenue, last 12 weeks
                  </h2>
                  <span className="mono muted">
                    ₦ · example
                  </span>
                </div>
                <div role="img" aria-label="Weekly revenue chart, example data" style={{ "display": "flex", "alignItems": "flex-end", "gap": "10px", "paddingTop": "34px", "overflow": "hidden" }}>
                  <div style={{ "flex": "1 1 0", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "8px", "position": "relative" }}>
                    <div style={{ "width": "100%", "maxWidth": "30px", "height": "180px", "borderRadius": "999px", "background": "var(--sunk)", "display": "flex", "alignItems": "flex-end", "overflow": "hidden" }}>
                      <div style={{ "width": "100%", "height": "85px", "borderRadius": "999px", "background": "var(--bar)" }}></div>
                    </div>
                    <span className="muted" style={{ "fontSize": "11px" }}>
                      W1
                    </span>
                  </div>
                  <div style={{ "flex": "1 1 0", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "8px", "position": "relative" }}>
                    <div style={{ "width": "100%", "maxWidth": "30px", "height": "180px", "borderRadius": "999px", "background": "var(--sunk)", "display": "flex", "alignItems": "flex-end", "overflow": "hidden" }}>
                      <div style={{ "width": "100%", "height": "100px", "borderRadius": "999px", "background": "var(--bar)" }}></div>
                    </div>
                    <span className="muted" style={{ "fontSize": "11px" }}>
                      W2
                    </span>
                  </div>
                  <div style={{ "flex": "1 1 0", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "8px", "position": "relative" }}>
                    <div style={{ "width": "100%", "maxWidth": "30px", "height": "180px", "borderRadius": "999px", "background": "var(--sunk)", "display": "flex", "alignItems": "flex-end", "overflow": "hidden" }}>
                      <div style={{ "width": "100%", "height": "79px", "borderRadius": "999px", "background": "var(--bar)" }}></div>
                    </div>
                    <span className="muted" style={{ "fontSize": "11px" }}>
                      W3
                    </span>
                  </div>
                  <div style={{ "flex": "1 1 0", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "8px", "position": "relative" }}>
                    <div style={{ "width": "100%", "maxWidth": "30px", "height": "180px", "borderRadius": "999px", "background": "var(--sunk)", "display": "flex", "alignItems": "flex-end", "overflow": "hidden" }}>
                      <div style={{ "width": "100%", "height": "115px", "borderRadius": "999px", "background": "var(--bar)" }}></div>
                    </div>
                    <span className="muted" style={{ "fontSize": "11px" }}>
                      W4
                    </span>
                  </div>
                  <div style={{ "flex": "1 1 0", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "8px", "position": "relative" }}>
                    <div style={{ "width": "100%", "maxWidth": "30px", "height": "180px", "borderRadius": "999px", "background": "var(--sunk)", "display": "flex", "alignItems": "flex-end", "overflow": "hidden" }}>
                      <div style={{ "width": "100%", "height": "106px", "borderRadius": "999px", "background": "var(--bar)" }}></div>
                    </div>
                    <span className="muted" style={{ "fontSize": "11px" }}>
                      W5
                    </span>
                  </div>
                  <div style={{ "flex": "1 1 0", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "8px", "position": "relative" }}>
                    <div style={{ "width": "100%", "maxWidth": "30px", "height": "180px", "borderRadius": "999px", "background": "var(--sunk)", "display": "flex", "alignItems": "flex-end", "overflow": "hidden" }}>
                      <div style={{ "width": "100%", "height": "134px", "borderRadius": "999px", "background": "var(--bar)" }}></div>
                    </div>
                    <span className="muted" style={{ "fontSize": "11px" }}>
                      W6
                    </span>
                  </div>
                  <div style={{ "flex": "1 1 0", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "8px", "position": "relative" }}>
                    <div style={{ "width": "100%", "maxWidth": "30px", "height": "180px", "borderRadius": "999px", "background": "var(--sunk)", "display": "flex", "alignItems": "flex-end", "overflow": "hidden" }}>
                      <div style={{ "width": "100%", "height": "124px", "borderRadius": "999px", "background": "var(--bar)" }}></div>
                    </div>
                    <span className="muted" style={{ "fontSize": "11px" }}>
                      W7
                    </span>
                  </div>
                  <div style={{ "flex": "1 1 0", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "8px", "position": "relative" }}>
                    <div style={{ "width": "100%", "maxWidth": "30px", "height": "180px", "borderRadius": "999px", "background": "var(--sunk)", "display": "flex", "alignItems": "flex-end", "overflow": "hidden" }}>
                      <div style={{ "width": "100%", "height": "147px", "borderRadius": "999px", "background": "var(--bar)" }}></div>
                    </div>
                    <span className="muted" style={{ "fontSize": "11px" }}>
                      W8
                    </span>
                  </div>
                  <div style={{ "flex": "1 1 0", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "8px", "position": "relative" }}>
                    <div style={{ "width": "100%", "maxWidth": "30px", "height": "180px", "borderRadius": "999px", "background": "var(--sunk)", "display": "flex", "alignItems": "flex-end", "overflow": "hidden" }}>
                      <div style={{ "width": "100%", "height": "142px", "borderRadius": "999px", "background": "var(--bar)" }}></div>
                    </div>
                    <span className="muted" style={{ "fontSize": "11px" }}>
                      W9
                    </span>
                  </div>
                  <div style={{ "flex": "1 1 0", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "8px", "position": "relative" }}>
                    <div style={{ "width": "100%", "maxWidth": "30px", "height": "180px", "borderRadius": "999px", "background": "var(--sunk)", "display": "flex", "alignItems": "flex-end", "overflow": "hidden" }}>
                      <div style={{ "width": "100%", "height": "160px", "borderRadius": "999px", "background": "var(--bar)" }}></div>
                    </div>
                    <span className="muted" style={{ "fontSize": "11px" }}>
                      W10
                    </span>
                  </div>
                  <div style={{ "flex": "1 1 0", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "8px", "position": "relative" }}>
                    <div style={{ "width": "100%", "maxWidth": "30px", "height": "180px", "borderRadius": "999px", "background": "var(--sunk)", "display": "flex", "alignItems": "flex-end", "overflow": "hidden" }}>
                      <div style={{ "width": "100%", "height": "154px", "borderRadius": "999px", "background": "var(--bar)" }}></div>
                    </div>
                    <span className="muted" style={{ "fontSize": "11px" }}>
                      W11
                    </span>
                  </div>
                  <div style={{ "flex": "1 1 0", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "8px", "position": "relative" }}>
                    <div style={{ "width": "100%", "maxWidth": "30px", "height": "180px", "borderRadius": "999px", "background": "var(--sunk)", "display": "flex", "alignItems": "flex-end", "overflow": "hidden" }}>
                      <div style={{ "width": "100%", "height": "180px", "borderRadius": "999px", "background": "var(--rc)" }}></div>
                    </div>
                    <span style={{ "position": "absolute", "top": "-30px", "padding": "3px 9px", "borderRadius": "999px", "background": "var(--inv)", "color": "var(--inv-fg)", "font": "700 11px Outfit, sans-serif", "whiteSpace": "nowrap" }}>
                      Best week
                    </span>
                    <span className="muted" style={{ "fontSize": "11px" }}>
                      W12
                    </span>
                  </div>
                </div>
              </div>
              <div className="side panel" style={{ "padding": "24px", "display": "flex", "flexDirection": "column", "gap": "12px" }}>
                <h2 className="h" style={{ "fontSize": "22px" }}>
                  Needs your attention
                </h2>
                <Link href="/admin/courses" style={{ "textDecoration": "none", "color": "var(--fg)", "display": "flex", "justifyContent": "space-between", "alignItems": "center", "minHeight": "52px", "borderBottom": "1px solid var(--line)" }}>
                  <span>
                    Courses pending review
                  </span>
                  <span className="pill" style={{ "background": "#F5B82C22", "color": "#F5B82C", "border": "1px solid #F5B82C55" }}>
                    2
                  </span>
                </Link>
                <Link href="/admin/users" style={{ "textDecoration": "none", "color": "var(--fg)", "display": "flex", "justifyContent": "space-between", "alignItems": "center", "minHeight": "52px", "borderBottom": "1px solid var(--line)" }}>
                  <span>
                    Instructor applications
                  </span>
                  <span className="pill" style={{ "background": "#F5B82C22", "color": "#F5B82C", "border": "1px solid #F5B82C55" }}>
                    4
                  </span>
                </Link>
                <Link href="/admin/orders" style={{ "textDecoration": "none", "color": "var(--fg)", "display": "flex", "justifyContent": "space-between", "alignItems": "center", "minHeight": "52px", "borderBottom": "1px solid var(--line)" }}>
                  <span>
                    Withdrawal requests
                  </span>
                  <span className="pill" style={{ "background": "#FD688622", "color": "#FD6886", "border": "1px solid #FD688655" }}>
                    3
                  </span>
                </Link>
                <Link href="/admin/orders" style={{ "textDecoration": "none", "color": "var(--fg)", "display": "flex", "justifyContent": "space-between", "alignItems": "center", "minHeight": "52px" }}>
                  <span>
                    Refund requests
                  </span>
                  <span className="pill" style={{ "background": "#A9B8E022", "color": "var(--mut)", "border": "1px solid #A9B8E055" }}>
                    1
                  </span>
                </Link>
              </div>
            </div>
            <div className="g2">
              <div className="panel" style={{ "padding": "18px" }}>
                <h2 className="h" style={{ "fontSize": "22px", "margin": "6px 6px 8px" }}>
                  Top courses
                </h2>
                <div style={{ "overflowX": "auto", "margin": "-6px 0" }}>
                  <table className="tbl">
                    <thead>
                      <tr>
                        <th scope="col">
                          Course
                        </th>
                        <th scope="col">
                          Enrolments
                        </th>
                        <th scope="col">
                          Revenue
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {(v.top || []).map((r, __i11) => (
                        <Fragment key={__i11}>
                          <tr>
                            <td>
                              <span className="mono" style={{ "color": "var(--ink)" }}>
                                {r.code}
                              </span>
                              {" "}{r.t}
                            </td>
                            <td>
                              {r.e}
                            </td>
                            <td>
                              <strong>
                                {r.r}
                              </strong>
                            </td>
                          </tr>
                        </Fragment>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="panel" style={{ "padding": "18px" }}>
                <h2 className="h" style={{ "fontSize": "22px", "margin": "6px 6px 8px" }}>
                  Latest orders
                </h2>
                <div style={{ "overflowX": "auto", "margin": "-6px 0" }}>
                  <table className="tbl">
                    <thead>
                      <tr>
                        <th scope="col">
                          Order
                        </th>
                        <th scope="col">
                          Student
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
                      {(v.ord || []).map((r, __i11) => (
                        <Fragment key={__i11}>
                          <tr>
                            <td>
                              <span className="mono">
                                {r.id}
                              </span>
                            </td>
                            <td>
                              {r.n}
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
            </div>
                      </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
