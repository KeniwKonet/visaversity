"use client";

import { Fragment, useState, useActionState } from 'react';
import FormNote from '@/components/FormNote';
import { submitPayment } from '@/app/actions/orders';
import Link from 'next/link';
import { signOut } from '@/app/actions/auth';

// Screen converted from the OrderSuccess design. State and derived values mirror the design's logic.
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
    if (this.props.orders) return { orders: this.props.orders };
    return { orders: [{"id": "FAV-ORD-[0003]", "course": "How Proof of Fund Works – Masterclass", "date": "[DATE]", "amt": "₦5,000", "st": "Paid", "c": "#2CCBF5"}, {"id": "FAV-ORD-[0002]", "course": "Flymatas Japa Companion Masterclass", "date": "[DATE]", "amt": "$3.50", "st": "Paid", "c": "#2CCBF5"}, {"id": "FAV-ORD-[0001]", "course": "Visa Application and Documentation Masterclass", "date": "[DATE]", "amt": "$50.00", "st": "Paid", "c": "#2CCBF5"}] };
    })();
    const light = (s.theme || 'light') === 'light';
    return Object.assign(v, { theme: light ? 'light' : 'dark', isLight: light, isDark: !light, themeLabel: light ? 'Switch to dark mode' : 'Switch to light mode', toggleTheme: () => this.setState({ theme: light ? 'dark' : 'light' }) });
  }
}

export default function OrderSuccessScreen(props) {
  const [state, setRaw] = useState(INITIAL_STATE);
  const setState = (patch) => setRaw((s) => ({ ...s, ...(typeof patch === 'function' ? patch(s) : patch) }));
  const v = new Logic(state, setState, props).renderVals();
  const [payState, payAction, payBusy] = useActionState(submitPayment, null);
  const O = props.order;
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
              <Link href="/checkout/success" aria-current="page">
                <span className="nd" aria-hidden="true"></span>
                Purchases
              </Link>
              <Link href="/dashboard/profile">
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
                  Order complete
                </span>
                <h1 className="ttl">
                  Purchases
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
{O ? (
            <div style={{ "background": "#FDFDFA", "color": "#0C0D11", "borderRadius": "20px", "overflow": "hidden", "display": "flex", "flexWrap": "wrap" }}>
              <div style={{ "flex": "999 1 460px", "padding": "30px", "display": "flex", "flexDirection": "column", "gap": "12px" }}>
                <span className="mono" style={{ "color": O.statusColor, "display": "flex", "gap": "8px", "alignItems": "center" }}>
                  {O.statusLabel}
                </span>
                <span className="h" style={{ "fontSize": "40px" }}>
                  {O.status === 'paid' ? 'You’re cleared for take-off.' : O.status === 'awaiting_confirmation' ? 'We’re checking your payment.' : O.status === 'rejected' ? 'We couldn’t confirm this payment.' : `Pay ${O.total} to finish.`}
                </span>
                <span style={{ "color": "#6B6E78", "fontSize": "16px" }}>
                  {O.status === 'paid' ? `${O.courses} is now in your courses.` : O.status === 'awaiting_confirmation' ? 'We usually confirm within a few working hours. You will get an email when your course unlocks.' : O.status === 'rejected' ? (O.adminNote || 'Reply to our email or contact us with your receipt and we will sort it out.') : `Transfer the total to the account below, using ${O.ref} as the reference. Then tell us you’ve paid.`}
                </span>
                {O.status === 'pending' && O.bank ? (
                  <div style={{ "display": "grid", "gridTemplateColumns": "auto 1fr", "gap": "6px 16px", "fontSize": "15px", "background": "#F2F6FF", "borderRadius": "14px", "padding": "16px" }}>
                    {O.currency === 'ngn' ? (
                      <>
                        <span style={{ "color": "#6B6E78" }}>Bank</span><strong>{O.bank.bank_name}</strong>
                        <span style={{ "color": "#6B6E78" }}>Account name</span><strong>{O.bank.account_name}</strong>
                        <span style={{ "color": "#6B6E78" }}>Account number</span><strong style={{ "font": "700 17px 'Martian Mono', monospace" }}>{O.bank.account_number}</strong>
                        <span style={{ "color": "#6B6E78" }}>Reference</span><strong style={{ "font": "700 15px 'Martian Mono', monospace" }}>{O.ref}</strong>
                      </>
                    ) : (
                      <span style={{ "gridColumn": "1 / -1" }}>{O.bank.usd_note}</span>
                    )}
                  </div>
                ) : null}
                {O.status === 'pending' || (O.status === 'awaiting_confirmation' && !O.hasProof) ? (
                  <form action={payAction} style={{ "display": "flex", "flexDirection": "column", "gap": "12px", "marginTop": "4px" }}>
                    <input type="hidden" name="orderId" value={O.id} />
                    <div className="g2" style={{ "gap": "12px" }}>
                      <div>
                        <label className="lbl" htmlFor="pay-name" style={{ "color": "#0C0D11" }}>Name on the paying account</label>
                        <input id="pay-name" name="payer" className="input" type="text" defaultValue={O.payer || ''} required style={{ "background": "#fff", "color": "#0C0D11" }} />
                      </div>
                      <div>
                        <label className="lbl" htmlFor="pay-proof" style={{ "color": "#0C0D11" }}>Receipt (photo or PDF)</label>
                        <input id="pay-proof" name="proof" className="input" type="file" accept="image/*,application/pdf" style={{ "background": "#fff", "color": "#0C0D11", "paddingTop": "10px" }} />
                      </div>
                    </div>
                    <FormNote state={payState} />
                    <div style={{ "display": "flex", "gap": "10px", "flexWrap": "wrap" }}>
                      <button type="submit" className="btn btn-cyan" disabled={payBusy} style={{ "border": 0, "cursor": "pointer" }}>
                        {payBusy ? 'Sending…' : 'I’ve paid'}
                      </button>
                    </div>
                  </form>
                ) : (
                  <div style={{ "display": "flex", "gap": "10px", "flexWrap": "wrap", "marginTop": "6px" }}>
                    {O.status === 'paid' ? (
                      <Link className="btn btn-cyan" href={O.learnHref}>
                        Start learning
                      </Link>
                    ) : (
                      <Link className="btn btn-cyan" href="/contact">
                        Contact us
                      </Link>
                    )}
                    <Link className="btn" href="/courses" style={{ "border": "1.5px solid #0C0D11", "color": "#0C0D11" }}>
                      Browse courses
                    </Link>
                  </div>
                )}
              </div>
              <div style={{ "flex": "1 1 260px", "padding": "30px", "borderLeft": "2px dashed rgba(12,13,17,.25)", "display": "flex", "flexDirection": "column", "gap": "10px", "fontSize": "15px" }}>
                <span className="mono" style={{ "color": "#6B6E78" }}>
                  Order
                </span>
                <span style={{ "font": "700 18px 'Martian Mono', monospace" }}>
                  {O.ref}
                </span>
                <span className="mono" style={{ "color": "#6B6E78" }}>
                  Amount
                </span>
                <span className="h" style={{ "fontSize": "30px" }}>
                  {O.total}
                </span>
                <span className="mono" style={{ "color": "#6B6E78" }}>
                  Pay with
                </span>
                <span style={{ "fontWeight": "600" }}>
                  Bank transfer
                </span>
              </div>
            </div>
            ) : props.orders ? (
            <div className="panel" style={{ "padding": "28px", "display": "flex", "flexDirection": "column", "gap": "12px" }}>
              <span className="h" style={{ "fontSize": "30px" }}>No orders yet</span>
              <span className="muted">Pick a course and your orders will show here.</span>
              <Link className="btn btn-cyan" href="/courses" style={{ "alignSelf": "flex-start" }}>Browse courses</Link>
            </div>
            ) : (
                        <div style={{ "background": "#FDFDFA", "color": "#0C0D11", "borderRadius": "20px", "overflow": "hidden", "display": "flex", "flexWrap": "wrap" }}>
              <div style={{ "flex": "999 1 460px", "padding": "30px", "display": "flex", "flexDirection": "column", "gap": "12px" }}>
                <span className="mono" style={{ "color": "#255BD9", "display": "flex", "gap": "8px", "alignItems": "center" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12l5 5 9-10"></path>
                  </svg>
                  {" Payment confirmed"}
                </span>
                <span className="h" style={{ "fontSize": "40px" }}>
                  You’re cleared for take-off.
                </span>
                <span style={{ "color": "#6B6E78", "fontSize": "16px" }}>
                  How Proof of Fund Works – Masterclass is now in your courses. A receipt has been sent to your email.
                </span>
                <div style={{ "display": "flex", "gap": "10px", "flexWrap": "wrap", "marginTop": "6px" }}>
                  <Link className="btn btn-cyan" href="/learn">
                    Start learning
                  </Link>
                  <a className="btn" href="#" style={{ "border": "1.5px solid #0C0D11", "color": "#0C0D11" }}>
                    Download receipt
                  </a>
                </div>
              </div>
              <div style={{ "flex": "1 1 260px", "padding": "30px", "borderLeft": "2px dashed rgba(12,13,17,.25)", "display": "flex", "flexDirection": "column", "gap": "10px", "fontSize": "15px" }}>
                <span className="mono" style={{ "color": "#6B6E78" }}>
                  Order
                </span>
                <span style={{ "font": "700 18px 'Martian Mono', monospace" }}>
                  FAV-ORD-[0000]
                </span>
                <span className="mono" style={{ "color": "#6B6E78" }}>
                  Amount
                </span>
                <span className="h" style={{ "fontSize": "30px" }}>
                  ₦5,000
                </span>
                <span className="mono" style={{ "color": "#6B6E78" }}>
                  Paid with
                </span>
                <span style={{ "fontWeight": "600" }}>
                  Card
                </span>
              </div>
            </div>
            )}
            <div className="panel" style={{ "padding": "22px" }}>
              <h2 className="h" style={{ "fontSize": "24px", "marginBottom": "8px" }}>
                Purchase history
              </h2>
              <div style={{ "overflowX": "auto", "margin": "-6px 0" }}>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th scope="col">
                        Order
                      </th>
                      <th scope="col">
                        Course
                      </th>
                      <th scope="col">
                        Date
                      </th>
                      <th scope="col">
                        Amount
                      </th>
                      <th scope="col">
                        Status
                      </th>
                      <th scope="col"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {(v.orders || []).map((r, __i10) => (
                      <Fragment key={__i10}>
                        <tr>
                          <td>
                            <span className="mono">
                              {r.id}
                            </span>
                          </td>
                          <td>
                            {r.course}
                          </td>
                          <td>
                            {r.date}
                          </td>
                          <td>
                            <strong>
                              {r.amt}
                            </strong>
                          </td>
                          <td>
                            <span className="flap" style={{ "color": r.c }}>
                              {r.st}
                            </span>
                          </td>
                          <td>
                            {r.href ? (
                              <Link href={r.href} style={{ "fontSize": "14px" }}>
                                View
                              </Link>
                            ) : (
                            <a href="#" style={{ "fontSize": "14px" }}>
                              Receipt
                            </a>
                            )}
                          </td>
                        </tr>
                      </Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
