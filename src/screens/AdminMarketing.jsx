"use client";

import { Fragment, useState } from 'react';
import Link from 'next/link';
import { signOut } from '@/app/actions/auth';

// Screen converted from the AdminMarketing design. State and derived values mirror the design's logic.
const INITIAL_STATE = {"t": "coupons", "theme": "light"};

class Logic {
  constructor(state, setState, props) {
    this.state = state;
    this.setState = setState;
    this.props = props || {};
  }

  
  renderVals() {
    const s = this.state;
    const v = (() => {
    const tabs = [["coupons", "Coupons"], ["blog", "Blog posts"], ["news", "Newsletter"]].map(([k, label]) => ({ label, on: s.t === k ? 'true' : 'false', bg: s.t === k ? 'var(--inv)' : 'transparent', fg: s.t === k ? 'var(--inv-fg)' : 'var(--mut)', bd: s.t === k ? 'var(--inv)' : 'var(--line)', led: s.t === k ? 'var(--rc)' : 'var(--line)', pick: () => this.setState({ t: k }) }));
    return { tabs, isCoupons: s.t === 'coupons', isBlog: s.t === 'blog', isNews: s.t === 'news', coupons: [{"code": "JAPA2027", "v": "20%", "k": "Japa collection", "u": "0 / 100", "e": "[DATE]", "st": "Scheduled", "c": "#A9B8E0"}, {"code": "VISA10", "v": "10%", "k": "Visa", "u": "23 / 50", "e": "[DATE]", "st": "Active", "c": "#2CCBF5"}, {"code": "WELCOME", "v": "₦1,000", "k": "All courses", "u": "50 / 50", "e": "[DATE]", "st": "Expired", "c": "#FD6886"}], posts: [{"t": "How to start a course as a student", "k": "Guides", "a": "Admin", "d": "[DATE]", "st": "Published", "c": "#2CCBF5"}, {"t": "How to create your course as a tutor", "k": "Guides", "a": "Admin", "d": "[DATE]", "st": "Published", "c": "#2CCBF5"}, {"t": "How to buy a course on this website", "k": "Guides", "a": "Admin", "d": "[DATE]", "st": "Published", "c": "#2CCBF5"}, {"t": "[New post]", "k": "Visa", "a": "Admin", "d": "—", "st": "Draft", "c": "#A9B8E0"}] };
    })();
    const light = (s.theme || 'light') === 'light';
    return Object.assign(v, { theme: light ? 'light' : 'dark', isLight: light, isDark: !light, themeLabel: light ? 'Switch to dark mode' : 'Switch to light mode', toggleTheme: () => this.setState({ theme: light ? 'dark' : 'light' }) });
  }
}

export default function AdminMarketingScreen(props) {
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
              <Link href="/admin/marketing" aria-current="page">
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
                  Marketing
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
            {v.isCoupons ? (
              <>
                <div className="two">
                  <div className="main panel" style={{ "padding": "18px" }}>
                    <div style={{ "overflowX": "auto", "margin": "-6px 0" }}>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th scope="col">
                              Code
                            </th>
                            <th scope="col">
                              Discount
                            </th>
                            <th scope="col">
                              Applies to
                            </th>
                            <th scope="col">
                              Used
                            </th>
                            <th scope="col">
                              Expires
                            </th>
                            <th scope="col">
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {(v.coupons || []).map((r, __i13) => (
                            <Fragment key={__i13}>
                              <tr>
                                <td>
                                  <span className="mono" style={{ "color": "var(--ink)" }}>
                                    {r.code}
                                  </span>
                                </td>
                                <td>
                                  {r.v}
                                </td>
                                <td>
                                  {r.k}
                                </td>
                                <td>
                                  {r.u}
                                </td>
                                <td>
                                  {r.e}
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
                  <form className="side panel" aria-label="New coupon" style={{ "padding": "22px", "display": "flex", "flexDirection": "column", "gap": "12px" }}>
                    <h2 className="h" style={{ "fontSize": "22px" }}>
                      New coupon
                    </h2>
                    <div>
                      <label className="lbl" htmlFor="cp-c">
                        Code
                      </label>
                      <input id="cp-c" className="input" type="text" defaultValue="JAPA2027" style={{ "fontFamily": "'Martian Mono', monospace" }} />
                    </div>
                    <div className="g2" style={{ "gap": "10px" }}>
                      <div>
                        <label className="lbl" htmlFor="cp-t">
                          Type
                        </label>
                        <select id="cp-t" className="input">
                          <option>
                            % off
                          </option>
                          <option>
                            Fixed ₦
                          </option>
                          <option>
                            Fixed $
                          </option>
                        </select>
                      </div>
                      <div>
                        <label className="lbl" htmlFor="cp-v">
                          Value
                        </label>
                        <input id="cp-v" className="input" type="text" defaultValue="20" />
                      </div>
                    </div>
                    <div>
                      <label className="lbl" htmlFor="cp-k">
                        Applies to
                      </label>
                      <select id="cp-k" className="input">
                        <option>
                          All courses
                        </option>
                        <option>
                          Japa collection
                        </option>
                        <option>
                          Visa
                        </option>
                      </select>
                    </div>
                    <div className="g2" style={{ "gap": "10px" }}>
                      <div>
                        <label className="lbl" htmlFor="cp-l">
                          Usage limit
                        </label>
                        <input id="cp-l" className="input" type="text" defaultValue="100" />
                      </div>
                      <div>
                        <label className="lbl" htmlFor="cp-e">
                          Expires
                        </label>
                        <input id="cp-e" className="input" type="date" />
                      </div>
                    </div>
                    <button type="button" className="btn btn-cyan">
                      Create coupon
                    </button>
                  </form>
                </div>
              </>
            ) : null}
            {" "}
            {v.isBlog ? (
              <>
                <div className="panel" style={{ "padding": "18px" }}>
                  <div style={{ "display": "flex", "justifyContent": "flex-end", "marginBottom": "8px" }}>
                    <a className="btn btn-cyan btn-sm" href="#">
                      New post
                    </a>
                  </div>
                  <div style={{ "overflowX": "auto", "margin": "-6px 0" }}>
                    <table className="tbl">
                      <thead>
                        <tr>
                          <th scope="col">
                            Title
                          </th>
                          <th scope="col">
                            Category
                          </th>
                          <th scope="col">
                            Author
                          </th>
                          <th scope="col">
                            Date
                          </th>
                          <th scope="col">
                            Status
                          </th>
                          <th scope="col"></th>
                        </tr>
                      </thead>
                      <tbody>
                        {(v.posts || []).map((r, __i12) => (
                          <Fragment key={__i12}>
                            <tr>
                              <td>
                                <strong>
                                  {r.t}
                                </strong>
                              </td>
                              <td>
                                {r.k}
                              </td>
                              <td>
                                {r.a}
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
            {" "}
            {v.isNews ? (
              <>
                <div className="panel" style={{ "padding": "24px", "display": "flex", "flexDirection": "column", "gap": "12px", "maxWidth": "760px" }}>
                  <h2 className="h" style={{ "fontSize": "22px" }}>
                    Newsletter
                  </h2>
                  <span className="muted">
                    [Subscriber count] subscribers · “Want to get special offers and course updates?”
                  </span>
                  <div>
                    <label className="lbl" htmlFor="nl-s">
                      Subject
                    </label>
                    <input id="nl-s" className="input" type="text" placeholder="New course: …" />
                  </div>
                  <div>
                    <label className="lbl" htmlFor="nl-b">
                      Message
                    </label>
                    <textarea id="nl-b" className="input" rows="5" style={{ "padding": "12px 16px" }} />
                  </div>
                  <button type="button" className="btn btn-cyan" style={{ "alignSelf": "flex-start" }}>
                    Send to subscribers
                  </button>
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
