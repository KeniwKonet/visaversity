"use client";

import { Fragment, useState, useActionState } from 'react';
import FormNote from '@/components/FormNote';
import { placeOrder, previewCoupon } from '@/app/actions/orders';
import Link from 'next/link';

// Screen converted from the Checkout design. State and derived values mirror the design's logic.
const INITIAL_STATE = {"cur": "ngn", "pay": "bank", "theme": "light", "pct": 0, "coupon": "", "couponNote": null, "code": ""};

class Logic {
  constructor(state, setState, props) {
    this.state = state;
    this.setState = setState;
    this.props = props || {};
  }

  
  renderVals() {
    const s = this.state;
    const v = (() => {
    const ngn = s.cur === 'ngn';
    const cur = [['ngn', '₦'], ['usd', '$']].map(([k, label]) => ({ label, on: s.cur === k ? 'true' : 'false', bg: s.cur === k ? '#2CCBF5' : 'transparent', fg: s.cur === k ? '#060B1F' : 'var(--fg)', pick: () => this.setState({ cur: k }) }));
    const methods = [['bank', 'Bank transfer', ngn ? 'Naira account · upload your receipt' : 'Dollar account details by email']].map(([k, t, sub]) => ({ t, sub, on: s.pay === k ? 'true' : 'false', bg: s.pay === k ? 'rgba(44,203,245,.12)' : 'transparent', border: s.pay === k ? '#2CCBF5' : 'var(--line)', pick: () => this.setState({ pay: k }) }));
    const O = this.props.order;
    if (!O) return { cur, methods, price: ngn ? '₦5,000' : '$5.00', was: ngn ? '' : '$8.00', disc: ngn ? '—' : '−$3.00', total: ngn ? '₦5,000' : '$5.00', item: null };
    const P = O.prices[s.cur] || O.prices.ngn;
    const fmt = (n) => (ngn ? `₦${Math.round(n).toLocaleString('en-NG')}` : `$${Number(n).toFixed(2)}`);
    const off = P.amount != null ? Math.round(P.amount * (s.pct || 0)) / 100 : 0;
    return { cur, methods, item: O, price: P.label || 'Not on sale', was: P.was, disc: off ? `−${fmt(off)}` : '—', total: P.amount != null ? fmt(P.amount - off) : '—', canBuy: P.amount != null,
      applyCoupon: async () => { const r = await previewCoupon(s.code); this.setState(r.ok ? { pct: r.percent, coupon: s.code.trim(), couponNote: r } : { pct: 0, coupon: '', couponNote: r }); } };
    })();
    const light = (s.theme || 'light') === 'light';
    return Object.assign(v, { theme: light ? 'light' : 'dark', isLight: light, isDark: !light, themeLabel: light ? 'Switch to dark mode' : 'Switch to light mode', toggleTheme: () => this.setState({ theme: light ? 'dark' : 'light' }) });
  }
}

export default function CheckoutScreen(props) {
  const [state, setRaw] = useState(INITIAL_STATE);
  const setState = (patch) => setRaw((s) => ({ ...s, ...(typeof patch === 'function' ? patch(s) : patch) }));
  const v = new Logic(state, setState, props).renderVals();
  const [orderState, orderAction, orderBusy] = useActionState(placeOrder, null);
  return (
    <>
      <div className="th" data-theme={v.theme} style={{ "width": "100%", "overflowX": "hidden", "background": "var(--bg)", "color": "var(--fg)", "minHeight": "100vh" }}>
        <section className="sky stars" style={{ "paddingBottom": "64px" }}>
          <div className="hud" aria-hidden="true" style={{ "position": "absolute", "inset": "0", "opacity": ".5" }}></div>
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
          <div className="wrap" style={{ "position": "relative", "zIndex": "4", "paddingTop": "48px", "display": "flex", "flexDirection": "column", "gap": "14px" }}>
            <span className="mono" style={{ "color": "var(--ink)" }}>
              Checkout
            </span>
            <h1 className="h hero-h" style={{ "fontSize": "80px" }}>
              Complete your order
            </h1>
            <p className="muted" style={{ "margin": "0", "fontSize": "18px", "lineHeight": "1.6", "maxWidth": "640px" }}>
              Review your order and pay by bank transfer in naira or dollars. Your course opens as soon as we confirm the payment.
            </p>
          </div>
        </section>
        <section className="wrap" style={{ "paddingTop": "40px" }}>
          <div className="two">
            <div className="main" style={{ "display": "flex", "flexDirection": "column", "gap": "20px" }}>
              <div className="panel" style={{ "padding": "24px", "display": "flex", "gap": "20px", "alignItems": "center", "flexWrap": "wrap" }}>
                {v.item ? (
                  <span aria-hidden="true" style={{ "width": "96px", "height": "128px", "borderRadius": "10px", "background": v.item.tint, "display": "grid", "placeItems": "center", "font": "700 13px 'Martian Mono', monospace", "color": "#0B1A4D" }}>
                    {v.item.code}
                  </span>
                ) : (
                <img src="/assets/pof-ebook.jpg" alt="Cover: Understanding How Proof of Fund Works" style={{ "width": "96px", "height": "128px", "objectFit": "cover", "borderRadius": "10px" }} />
                )}
                <div style={{ "flex": "1 1 260px", "display": "flex", "flexDirection": "column", "gap": "6px" }}>
                  <span className="mono" style={{ "color": "#FD6886" }}>
                    {v.item ? v.item.meta : 'POF-102 · Proof of funds · Beginner'}
                  </span>
                  <span className="h" style={{ "fontSize": "26px" }}>
                    {v.item ? v.item.title : 'How Proof of Fund Works – Masterclass'}
                  </span>
                  <span className="muted" style={{ "fontSize": "14px" }}>
                    {v.item ? v.item.by : 'By Ayorinde Alex · Flymatas Varsity'}
                  </span>
                </div>
                <div style={{ "textAlign": "right" }}>
                  <div className="h" style={{ "fontSize": "32px" }}>
                    {v.price}
                  </div>
                  <s className="muted">
                    {v.was}
                  </s>
                </div>
              </div>
              <div className="panel" style={{ "padding": "24px", "display": "flex", "flexDirection": "column", "gap": "16px" }}>
                <form id="co-form" action={orderAction} hidden>
                  <input type="hidden" name="courseId" value={v.item?.courseId || ''} />
                  <input type="hidden" name="course" value={v.item?.slug || ''} />
                  <input type="hidden" name="currency" value={state.cur} />
                  <input type="hidden" name="coupon" value={state.coupon} />
                </form>
                <h2 className="h" style={{ "fontSize": "26px" }}>
                  Pay with
                </h2>
                <div role="radiogroup" aria-label="Payment method" style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(160px, 1fr))", "gap": "10px" }}>
                  {(v.methods || []).map((m, __i9) => (
                    <Fragment key={__i9}>
                      <button type="button" role="radio" aria-checked={m.on} onClick={m.pick} style={{ "minHeight": "72px", "borderRadius": "14px", "border": `1.5px solid ${m.border}`, "background": m.bg, "color": "var(--fg)", "cursor": "pointer", "display": "flex", "flexDirection": "column", "alignItems": "flex-start", "justifyContent": "center", "gap": "4px", "padding": "12px 16px", "font": "600 16px 'Outfit', sans-serif" }}>
                        {m.t}
                        <span className="mono muted" style={{ "fontSize": "10px" }}>
                          {m.sub}
                        </span>
                      </button>
                    </Fragment>
                  ))}
                </div>
                <div className="g2" style={{ "gap": "14px" }}>
                  <div>
                    <label className="lbl" htmlFor="co-name">
                      Full name
                    </label>
                    <input id="co-name" className="input" type="text" autoComplete="name" defaultValue={props.me?.name || ''} readOnly={Boolean(props.me)} />
                  </div>
                  <div>
                    <label className="lbl" htmlFor="co-email">
                      Email
                    </label>
                    <input id="co-email" className="input" type="email" autoComplete="email" defaultValue={props.me?.email || ''} readOnly={Boolean(props.me)} />
                  </div>
                </div>
              </div>
              <div className="panel hud" style={{ "padding": "24px" }}>
                <h2 className="h" style={{ "fontSize": "22px", "marginBottom": "12px" }}>
                  How to buy a course
                </h2>
                <ol style={{ "margin": "0", "paddingLeft": "20px", "display": "flex", "flexDirection": "column", "gap": "8px", "color": "var(--fg)", "fontSize": "15px", "lineHeight": "1.5" }}>
                  <li>
                    Choose naira or dollars and place your order.
                  </li>
                  <li>
                    Transfer the total to our account using your order number as the reference, then upload the receipt.
                  </li>
                  <li>
                    We confirm the payment and email you. The course then appears in My courses.
                  </li>
                </ol>
              </div>
            </div>
            <aside className="side">
              <div className="panel" style={{ "padding": "26px", "display": "flex", "flexDirection": "column", "gap": "16px" }}>
                <div style={{ "display": "flex", "justifyContent": "space-between", "alignItems": "center" }}>
                  <h2 className="h" style={{ "fontSize": "26px" }}>
                    Order summary
                  </h2>
                  <div role="group" aria-label="Currency" style={{ "display": "flex", "background": "var(--bg)", "borderRadius": "10px", "padding": "4px", "gap": "4px" }}>
                    {(v.cur || []).map((c, __i10) => (
                      <Fragment key={__i10}>
                        <button type="button" onClick={c.pick} aria-pressed={c.on} style={{ "minWidth": "48px", "minHeight": "40px", "border": "0", "borderRadius": "8px", "cursor": "pointer", "font": "700 15px 'Outfit', sans-serif", "background": c.bg, "color": c.fg }}>
                          {c.label}
                        </button>
                      </Fragment>
                    ))}
                  </div>
                </div>
                <div style={{ "display": "flex", "justifyContent": "space-between", "fontSize": "15px" }}>
                  <span className="muted">
                    Course
                  </span>
                  <span>
                    {v.price}
                  </span>
                </div>
                <div style={{ "display": "flex", "justifyContent": "space-between", "fontSize": "15px" }}>
                  <span className="muted">
                    Discount
                  </span>
                  <span style={{ "color": "#FD6886" }}>
                    {v.disc}
                  </span>
                </div>
                <div style={{ "display": "flex", "justifyContent": "space-between", "alignItems": "baseline", "paddingTop": "14px", "borderTop": "1px dashed var(--line)" }}>
                  <span className="mono muted">
                    Total
                  </span>
                  <span className="h" style={{ "fontSize": "44px" }}>
                    {v.total || v.price}
                  </span>
                </div>
                <label className="lbl" htmlFor="coupon" style={{ "margin": "6px 0 -8px" }}>
                  Coupon code
                </label>
                <div style={{ "display": "flex", "gap": "8px" }}>
                  <input id="coupon" className="input" type="text" placeholder="FLYMATAS10" value={state.code} onChange={(e) => setState({ code: e.target.value })} />
                  <button type="button" className="btn btn-ghost" onClick={v.applyCoupon} disabled={!v.applyCoupon}>
                    Apply
                  </button>
                </div>
                <FormNote state={state.couponNote} />
                <FormNote state={orderState} />
                <button type="submit" form="co-form" className="btn btn-cyan" disabled={orderBusy || (v.item && !v.canBuy)} style={{ "border": 0, "cursor": "pointer" }}>
                  {orderBusy ? 'Placing your order…' : <>{"Place order · "}{v.total || v.price}{" "}</>}
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M6 11h12v10H6zM8 11V8a4 4 0 0 1 8 0v3"></path>
                  </svg>
                </button>
                <span className="muted" style={{ "fontSize": "13px", "textAlign": "center" }}>
                  You will see our bank details next and get them by email.
                </span>
              </div>
            </aside>
          </div>
        </section>
        <footer id="contact" style={{ "margin": "96px 0 0", "borderRadius": "0", "background": "#0C0D12", "--bg": "#0C0D11", "--card": "#1A1B21", "--sunk": "#24252C", "--fg": "#FDFDFA", "--mut": "#A3A7B5", "--line": "rgba(255,255,255,.14)", "--ink": "#2CCBF5", "color": "var(--fg)" }}>
          <div className="wrap" style={{ "paddingTop": "64px", "paddingBottom": "40px", "display": "flex", "flexDirection": "column", "gap": "44px" }}>
            <div className="g4" style={{ "gap": "32px" }}>
              <div style={{ "display": "flex", "flexDirection": "column", "gap": "14px" }}>
                <img src="/assets/varsity-logo-white.png" alt="Flymatas Aviation Varsity" style={{ "height": "52px", "width": "auto", "alignSelf": "flex-start" }} />
                <p className="muted" style={{ "margin": "0", "fontSize": "14px", "lineHeight": "1.6" }}>
                  {"The travel and tour training school of Flymatas Travels & Tours. Learn anything from anywhere."}
                </p>
              </div>
              <nav aria-label="Learn" style={{ "display": "flex", "flexDirection": "column", "gap": "10px", "fontSize": "15px" }}>
                <span className="mono muted">
                  Learn
                </span>
                <Link href="/courses" style={{ "color": "var(--fg)" }}>
                  All courses
                </Link>
                <Link href="/login?tab=student" style={{ "color": "var(--fg)" }}>
                  Student registration
                </Link>
                <Link href="/login?tab=instructor" style={{ "color": "var(--fg)" }}>
                  Become an instructor
                </Link>
                <Link href="/blog" style={{ "color": "var(--fg)" }}>
                  How to buy a course
                </Link>
                <Link href="/verify" style={{ "color": "var(--fg)" }}>
                  Verify a certificate
                </Link>
                <Link href="/blog" style={{ "color": "var(--fg)" }}>
                  Blog
                </Link>
              </nav>
              <div style={{ "display": "flex", "flexDirection": "column", "gap": "10px", "fontSize": "15px" }}>
                <span className="mono muted">
                  Contact
                </span>
                <a href="mailto:admin@flymatasvarsity.com" style={{ "color": "var(--fg)" }}>
                  admin@flymatasvarsity.com
                </a>
                <a href="tel:+2347033221729" style={{ "color": "var(--fg)" }}>
                  +234 703 322 1729
                </a>
                <a href="tel:+2348133221729" style={{ "color": "var(--fg)" }}>
                  +234 813 322 1729
                </a>
                <span className="muted" style={{ "lineHeight": "1.5" }}>
                  Ijapo Estate, opposite Ijapo Field, CJM, Akure, Ondo State
                </span>
              </div>
              <div style={{ "display": "flex", "flexDirection": "column", "gap": "12px" }}>
                <span className="mono muted">
                  Part of
                </span>
                <a href="https://flymatas.com" style={{ "display": "flex" }}>
                  <img src="/assets/lockup-white.png" alt="Flymatas Travels and Tours" style={{ "height": "34px", "width": "auto" }} />
                </a>
                <a href="https://twitter.com/flymatasvarsity" style={{ "color": "var(--fg)", "fontSize": "15px" }}>
                  @flymatasvarsity
                </a>
              </div>
            </div>
            <div className="muted" style={{ "display": "flex", "justifyContent": "space-between", "flexWrap": "wrap", "gap": "12px", "fontSize": "13px" }}>
              <span>
                © 2026 Flymatas Aviation Varsity. All rights reserved.
              </span>
              <span style={{ "display": "flex", "gap": "18px" }}>
                <a href="#" style={{ "color": "var(--mut)" }}>
                  Terms
                </a>
                <a href="#" style={{ "color": "var(--mut)" }}>
                  Privacy
                </a>
                <a href="#" style={{ "color": "var(--mut)" }}>
                  FAQs
                </a>
              </span>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
