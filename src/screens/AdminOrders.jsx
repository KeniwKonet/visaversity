"use client";

import { Fragment, useState } from 'react';
import Link from 'next/link';
import { signOut } from '@/app/actions/auth';

// Screen converted from the AdminOrders design. State and derived values mirror the design's logic.
const INITIAL_STATE = {"t": "orders", "theme": "light"};

class Logic {
  constructor(state, setState, props) {
    this.state = state;
    this.setState = setState;
    this.props = props || {};
  }

  
  renderVals() {
    const s = this.state;
    const v = (() => {
    const tabs = [["orders", "Orders"], ["payouts", "Tutor payouts"]].map(([k, label]) => ({ label, on: s.t === k ? 'true' : 'false', bg: s.t === k ? 'var(--inv)' : 'transparent', fg: s.t === k ? 'var(--inv-fg)' : 'var(--mut)', bd: s.t === k ? 'var(--inv)' : 'var(--line)', led: s.t === k ? 'var(--rc)' : 'var(--line)', pick: () => this.setState({ t: k }) }));
    return { tabs, isOrders: s.t === 'orders', isPayouts: s.t === 'payouts', orders: [{"id": "[0412]", "n": "[Student]", "k": "POF-102", "a": "₦5,000", "m": "Card", "st": "Paid", "c": "#2CCBF5", "act": "Receipt"}, {"id": "[0411]", "n": "[Student]", "k": "VIS-101", "a": "$50.00", "m": "Card", "st": "Paid", "c": "#2CCBF5", "act": "Receipt"}, {"id": "[0410]", "n": "[Student]", "k": "JPA-201", "a": "$3.50", "m": "Bank transfer", "st": "Pending", "c": "#F5B82C", "act": "Confirm"}, {"id": "[0409]", "n": "[Student]", "k": "CAB-301", "a": "$28.00", "m": "Card", "st": "Refunded", "c": "#FD6886", "act": "Details"}, {"id": "[0408]", "n": "[Student]", "k": "JPA-202", "a": "$4.00", "m": "USSD", "st": "Paid", "c": "#2CCBF5", "act": "Receipt"}, {"id": "[0407]", "n": "[Student]", "k": "POF-102", "a": "₦5,000", "m": "Bank transfer", "st": "Paid", "c": "#2CCBF5", "act": "Receipt"}], payouts: [{"n": "[Tutor 1]", "a": "₦286,000", "b": "[Bank] ****[0000]", "d": "Today", "st": "Pending", "c": "#F5B82C"}, {"n": "[Tutor 2]", "a": "₦94,500", "b": "[Bank] ****[0000]", "d": "Yesterday", "st": "Pending", "c": "#F5B82C"}, {"n": "[Tutor 3]", "a": "₦150,000", "b": "[Bank] ****[0000]", "d": "3 days ago", "st": "Processing", "c": "#F5B82C"}] };
    })();
    const light = (s.theme || 'light') === 'light';
    return Object.assign(v, { theme: light ? 'light' : 'dark', isLight: light, isDark: !light, themeLabel: light ? 'Switch to dark mode' : 'Switch to light mode', toggleTheme: () => this.setState({ theme: light ? 'dark' : 'light' }) });
  }
}

export default function AdminOrdersScreen(props) {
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
              <Link href="/admin/orders" aria-current="page">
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
                  {"Orders & payouts"}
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
                Export
              </a>
            </div>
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
            {v.isOrders ? (
              <>
                <div className="panel" style={{ "padding": "18px" }}>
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
                            Course
                          </th>
                          <th scope="col">
                            Amount
                          </th>
                          <th scope="col">
                            Method
                          </th>
                          <th scope="col">
                            Status
                          </th>
                          <th scope="col"></th>
                        </tr>
                      </thead>
                      <tbody>
                        {(v.orders || []).map((r, __i12) => (
                          <Fragment key={__i12}>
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
                                <span className="mono">
                                  {r.k}
                                </span>
                              </td>
                              <td>
                                <strong>
                                  {r.a}
                                </strong>
                              </td>
                              <td>
                                {r.m}
                              </td>
                              <td>
                                <span className="flap" style={{ "color": r.c }}>
                                  {r.st}
                                </span>
                              </td>
                              <td>
                                <a href="#" style={{ "fontSize": "14px" }}>
                                  {r.act}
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
            {" "}
            {v.isPayouts ? (
              <>
                <div className="panel" style={{ "padding": "18px" }}>
                  <div style={{ "overflowX": "auto", "margin": "-6px 0" }}>
                    <table className="tbl">
                      <thead>
                        <tr>
                          <th scope="col">
                            Tutor
                          </th>
                          <th scope="col">
                            Amount
                          </th>
                          <th scope="col">
                            Account
                          </th>
                          <th scope="col">
                            Requested
                          </th>
                          <th scope="col">
                            Status
                          </th>
                          <th scope="col"></th>
                        </tr>
                      </thead>
                      <tbody>
                        {(v.payouts || []).map((r, __i12) => (
                          <Fragment key={__i12}>
                            <tr>
                              <td>
                                <strong>
                                  {r.n}
                                </strong>
                              </td>
                              <td>
                                <strong>
                                  {r.a}
                                </strong>
                              </td>
                              <td>
                                {r.b}
                              </td>
                              <td>
                                {r.d}
                              </td>
                              <td>
                                <span className="flap" style={{ "color": r.c }}>
                                  {r.st}
                                </span>
                              </td>
                              <td>
                                <span style={{ "display": "flex", "gap": "6px" }}>
                                  <button type="button" className="btn btn-cyan btn-sm">
                                    Approve
                                  </button>
                                  <button type="button" className="btn btn-ghost btn-sm">
                                    Hold
                                  </button>
                                </span>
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
