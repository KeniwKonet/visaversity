"use client";

import { Fragment, useState } from 'react';
import Link from 'next/link';

// Screen converted from the Main design. State and derived values mirror the design's logic.
const INITIAL_STATE = {"cat": "all", "theme": "light"};

class Logic {
  constructor(state, setState, props) {
    this.state = state;
    this.setState = setState;
    this.props = props || {};
  }

  
  renderVals() {
    const s = this.state;
    const v = (() => {
    const C = [{"id": "vis", "code": "VIS-101", "title": "Visa Application and Documentation Masterclass", "cat": "visa", "catL": "Visa", "level": "All levels", "dur": "6h", "price": "$50", "was": "$55", "off": "−9%", "learners": "—", "tint": "#E7F0FF", "icon": "M4 4h12l4 4v12H4zM8 10h8M8 14h8M8 18h5", "bar": "#2CCBF5", "hasWas": true, "cert": false}, {"id": "pof", "code": "POF-102", "title": "How Proof of Fund Works – Masterclass", "cat": "pof", "catL": "Proof of funds", "level": "Beginner", "dur": "30h", "price": "$5", "was": "$8", "off": "−37%", "tint": "#FFE9EE", "icon": "M3 7h18v10H3zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5M6 10v4M18 10v4", "bar": "#FD6886", "hasWas": true, "cert": false}, {"id": "jpa1", "code": "JPA-201", "title": "Flymatas Japa Companion Masterclass: Your Complete Guide to Smart Relocation", "cat": "japa", "catL": "Japa collection", "level": "All levels", "dur": "4h 10m", "price": "$3.50", "was": "$6", "off": "−42%", "tint": "#ECEBFF", "icon": "M2 16l20-8-7 12-3-5-5 3zM12 15l3-6", "bar": "#255BD9", "hasWas": true, "cert": false}, {"id": "jpa2", "code": "JPA-202", "title": "Mastering the Means of Japa: Smooth Relocation for Medical and Health Workers", "cat": "japa", "catL": "Japa collection", "level": "All levels", "dur": "1h 10m", "price": "$4", "was": "$6", "off": "−33%", "tint": "#ECEBFF", "icon": "M2 16l20-8-7 12-3-5-5 3zM12 15l3-6", "bar": "#255BD9", "hasWas": true, "cert": false}, {"id": "cab", "code": "CAB-301", "title": "Air Hostess Training", "cat": "career", "catL": "Travel careers", "level": "Beginner", "dur": "[DURATION]", "price": "$28", "was": "$30", "off": "−7%", "tint": "#FFF2D9", "icon": "M4 8h16v11H4zM9 8V5h6v3M4 13h16", "bar": "#F5B82C", "hasWas": true, "cert": false}, {"id": "vff", "code": "VFF-302", "title": "Visa Application and Form Filling Training", "cat": "career", "catL": "Travel careers", "level": "Beginner", "dur": "10h", "price": "[PRICE]", "was": "", "off": "", "tint": "#FFF2D9", "icon": "M4 8h16v11H4zM9 8V5h6v3M4 13h16", "bar": "#F5B82C", "hasWas": false, "cert": false}, {"id": "tkt", "code": "TKT-303", "title": "Flight Ticket Reservation Training", "cat": "career", "catL": "Travel careers", "level": "Beginner", "dur": "[DURATION]", "price": "[PRICE]", "was": "", "off": "", "tint": "#FFF2D9", "icon": "M4 8h16v11H4zM9 8V5h6v3M4 13h16", "bar": "#F5B82C", "hasWas": false, "cert": false}, {"id": "dst", "code": "DST-304", "title": "Destination Specialist", "cat": "career", "catL": "Travel careers", "level": "Beginner", "dur": "[DURATION]", "price": "[PRICE]", "was": "", "off": "", "tint": "#FFF2D9", "icon": "M4 8h16v11H4zM9 8V5h6v3M4 13h16", "bar": "#F5B82C", "hasWas": false, "cert": false}, {"id": "top", "code": "TOP-305", "title": "Tour Operator Excellence", "cat": "career", "catL": "Travel careers", "level": "Beginner", "dur": "10h", "price": "[PRICE]", "was": "", "off": "", "tint": "#FFF2D9", "icon": "M4 8h16v11H4zM9 8V5h6v3M4 13h16", "bar": "#F5B82C", "hasWas": false, "cert": false}, {"id": "tam", "code": "TAM-306", "title": "Travel Agency Management", "cat": "career", "catL": "Travel careers", "level": "Beginner", "dur": "12 weeks", "price": "[PRICE]", "was": "", "off": "", "cert": true, "tint": "#FFF2D9", "icon": "M4 8h16v11H4zM9 8V5h6v3M4 13h16", "bar": "#F5B82C", "hasWas": false}];
    const T = [['all', 'All'], ['visa', 'Visa'], ['pof', 'Proof of funds'], ['japa', 'Japa'], ['career', 'Travel careers']];
    const tabs = T.map(([k, label]) => ({ label, on: s.cat === k ? 'true' : 'false', fg: s.cat === k ? 'var(--fg)' : 'var(--mut)', line: s.cat === k ? '#255BD9' : 'transparent', pick: () => this.setState({ cat: k }) }));
    const list = C.filter(c => s.cat === 'all' || c.cat === s.cat).slice(0, 8);
    return { tabs, list };
    })();
    const light = (s.theme || 'light') === 'light';
    return Object.assign(v, { theme: light ? 'light' : 'dark', isLight: light, isDark: !light, themeLabel: light ? 'Switch to dark mode' : 'Switch to light mode', toggleTheme: () => this.setState({ theme: light ? 'dark' : 'light' }) });
  }
}

export default function MainScreen(props) {
  const [state, setRaw] = useState(INITIAL_STATE);
  const setState = (patch) => setRaw((s) => ({ ...s, ...(typeof patch === 'function' ? patch(s) : patch) }));
  const v = new Logic(state, setState, props).renderVals();
  return (
    <>
      <div className="th" data-theme={v.theme} style={{ "width": "100%", "overflowX": "hidden", "background": "var(--bg)", "color": "var(--fg)", "minHeight": "100vh" }}>
        <section className="cabin" aria-label="Welcome">
          <div className="win side l" aria-hidden="true">
            <div className="pane">
              <div className="vsky" aria-hidden="true"></div>
              <div className="vstars" aria-hidden="true" style={{ "background": "radial-gradient(1.5px 1.5px at 8% 14%,#fff,transparent),radial-gradient(1px 1px at 22% 32%,#fffa,transparent),radial-gradient(1.5px 1.5px at 37% 9%,#fff,transparent),radial-gradient(1px 1px at 52% 24%,#fff9,transparent),radial-gradient(1.5px 1.5px at 66% 6%,#fff,transparent),radial-gradient(1px 1px at 79% 28%,#fffa,transparent),radial-gradient(1.5px 1.5px at 91% 12%,#fff,transparent),radial-gradient(1px 1px at 14% 44%,#fff8,transparent),radial-gradient(1px 1px at 72% 40%,#fff8,transparent),radial-gradient(1px 1px at 45% 38%,#fff7,transparent)" }}></div>
              <div className="vsun" aria-hidden="true"></div>
              <div className="cl w" aria-hidden="true"></div>
              <div className="cl b" aria-hidden="true"></div>
              <div className="cl m" aria-hidden="true"></div>
              <div className="cl f" aria-hidden="true"></div>
            </div>
          </div>
          <div className="win side r" aria-hidden="true">
            <div className="pane">
              <div className="vsky" aria-hidden="true"></div>
              <div className="vstars" aria-hidden="true" style={{ "background": "radial-gradient(1.5px 1.5px at 8% 14%,#fff,transparent),radial-gradient(1px 1px at 22% 32%,#fffa,transparent),radial-gradient(1.5px 1.5px at 37% 9%,#fff,transparent),radial-gradient(1px 1px at 52% 24%,#fff9,transparent),radial-gradient(1.5px 1.5px at 66% 6%,#fff,transparent),radial-gradient(1px 1px at 79% 28%,#fffa,transparent),radial-gradient(1.5px 1.5px at 91% 12%,#fff,transparent),radial-gradient(1px 1px at 14% 44%,#fff8,transparent),radial-gradient(1px 1px at 72% 40%,#fff8,transparent),radial-gradient(1px 1px at 45% 38%,#fff7,transparent)" }}></div>
              <div className="vsun" aria-hidden="true"></div>
              <div className="cl w" aria-hidden="true"></div>
              <div className="cl b" aria-hidden="true"></div>
              <div className="cl m" aria-hidden="true"></div>
              <div className="cl f" aria-hidden="true"></div>
            </div>
          </div>
          <header className="cab-top">
            <Link href="/" aria-label="Flymatas Aviation Varsity home">
              <img className="cab-logo-l" src="/assets/varsity-logo-color.png" alt="Flymatas Aviation Varsity" />
              <img className="cab-logo-d" src="/assets/varsity-logo-white.png" alt="Flymatas Aviation Varsity" />
            </Link>
            <div style={{ "display": "flex", "gap": "8px", "alignItems": "center" }}>
              <button type="button" className="cab-ic" aria-label={v.themeLabel} onClick={v.toggleTheme}>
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
              <Link className="cab-ic" href="/checkout" aria-label="Cart, 1 item">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 4h2l2.5 11h11L21 7H6.5M9 20a1 1 0 1 0 0-.01M18 20a1 1 0 1 0 0-.01"></path>
                </svg>
                <span style={{ "position": "absolute", "top": "-3px", "right": "-3px", "background": "#FD6886", "color": "#0C0D11", "borderRadius": "999px", "minWidth": "19px", "height": "19px", "display": "grid", "placeItems": "center", "font": "700 10px 'Outfit', sans-serif" }}>
                  1
                </span>
              </Link>
              <Link className="cab-btn cab-ghost" href="/login">
                Log in
              </Link>
              <Link className="cab-btn" href="/login" style={{ "background": "#0C0D12", "color": "#FDFDFB" }}>
                Start learning
              </Link>
              <div className="cab-menu">
                <details className="mnav">
                  <summary className="themebtn" aria-label="Menu">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M4 7h16M4 12h16M4 17h16"></path>
                    </svg>
                  </summary>
                  <nav className="mnav-panel" aria-label="Mobile">
                    <Link className="navlink" href="/" aria-current="page">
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
          <div className="win">
            <div className="pane">
              <div className="vsky" aria-hidden="true"></div>
              <div className="vstars" aria-hidden="true" style={{ "background": "radial-gradient(1.5px 1.5px at 8% 14%,#fff,transparent),radial-gradient(1px 1px at 22% 32%,#fffa,transparent),radial-gradient(1.5px 1.5px at 37% 9%,#fff,transparent),radial-gradient(1px 1px at 52% 24%,#fff9,transparent),radial-gradient(1.5px 1.5px at 66% 6%,#fff,transparent),radial-gradient(1px 1px at 79% 28%,#fffa,transparent),radial-gradient(1.5px 1.5px at 91% 12%,#fff,transparent),radial-gradient(1px 1px at 14% 44%,#fff8,transparent),radial-gradient(1px 1px at 72% 40%,#fff8,transparent),radial-gradient(1px 1px at 45% 38%,#fff7,transparent)" }}></div>
              <div className="vsun" aria-hidden="true"></div>
              <div className="cl w" aria-hidden="true"></div>
              <div className="cl b" aria-hidden="true"></div>
              <div className="trail-wrap" aria-hidden="true">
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
              <div className="cl m" aria-hidden="true"></div>
              <div className="cl f" aria-hidden="true"></div>
              <div className="pc">
                <nav className="gnav glass" aria-label="Main">
                  <Link href="/" aria-current="page">
                    Home
                  </Link>
                  <Link href="/courses">
                    Courses
                  </Link>
                  <Link href="/about">
                    About
                  </Link>
                  <Link href="/blog">
                    Blog
                  </Link>
                  <Link href="/verify">
                    Verify
                  </Link>
                  <Link href="/contact">
                    Contact
                  </Link>
                </nav>
                <span className="badge glass" style={{ "marginTop": "34px" }}>
                  <b>
                    200+
                  </b>
                  learners already on board
                </span>
                <h1 className="vh">
                  {"Empower your "}
                  <em>
                    dreams.
                  </em>
                  {" Learn and earn."}
                </h1>
                <p className="vp">
                  {"The travel and tour training school of Flymatas Travels & Tours. Visas, proof of funds, relocation and travel careers. Fully online, so you can learn from anywhere, on any device."}
                </p>
                <form className="mail glass" aria-label="Get started" onSubmit={(e) => e.preventDefault()}>
                  <label htmlFor="hero-mail" style={{ "position": "absolute", "width": "1px", "height": "1px", "overflow": "hidden", "clip": "rect(0 0 0 0)" }}>
                    Email address
                  </label>
                  <input id="hero-mail" type="email" placeholder="Enter your email" />
                  <button type="submit">
                    Start learning
                  </button>
                </form>
              </div>
              <div className="tk-rail" role="region" aria-label="All 10 courses, scrolling. Hover to pause.">
                <div className="tk-track">
                  <Link className="tk" href="/courses/detail" aria-label="Visa Application and Documentation Masterclass, 6h, $50">
                    <div className="tk-a">
                      <div className="tk-row">
                        <span className="tk-code">
                          VIS-101
                        </span>
                        <span className="tk-cat" style={{ "background": "#86D5FF" }}>
                          Visa
                        </span>
                      </div>
                      <span className="tk-t">
                        Visa Application and Documentation Masterclass
                      </span>
                    </div>
                    <div className="tk-b">
                      <span>
                        <i>
                          Duration
                        </i>
                        6h
                      </span>
                      <span>
                        <i>
                          Fare
                        </i>
                        $50
                      </span>
                      <span className="tk-bar" aria-hidden="true"></span>
                    </div>
                  </Link>
                  <Link className="tk" href="/courses/detail" aria-label="How Proof of Fund Works – Masterclass, 30h, $5">
                    <div className="tk-a">
                      <div className="tk-row">
                        <span className="tk-code">
                          POF-102
                        </span>
                        <span className="tk-cat" style={{ "background": "#FFB3C2" }}>
                          Proof of funds
                        </span>
                      </div>
                      <span className="tk-t">
                        How Proof of Fund Works – Masterclass
                      </span>
                    </div>
                    <div className="tk-b">
                      <span>
                        <i>
                          Duration
                        </i>
                        30h
                      </span>
                      <span>
                        <i>
                          Fare
                        </i>
                        $5
                      </span>
                      <span className="tk-bar" aria-hidden="true"></span>
                    </div>
                  </Link>
                  <Link className="tk" href="/courses/detail" aria-label="Flymatas Japa Companion Masterclass: Your Complete Guide to Smart Relocation, 4h 10m, $3.50">
                    <div className="tk-a">
                      <div className="tk-row">
                        <span className="tk-code">
                          JPA-201
                        </span>
                        <span className="tk-cat" style={{ "background": "#A9C1F5" }}>
                          Japa collection
                        </span>
                      </div>
                      <span className="tk-t">
                        Flymatas Japa Companion Masterclass: Your Complete Guide to Smart Relocation
                      </span>
                    </div>
                    <div className="tk-b">
                      <span>
                        <i>
                          Duration
                        </i>
                        4h 10m
                      </span>
                      <span>
                        <i>
                          Fare
                        </i>
                        $3.50
                      </span>
                      <span className="tk-bar" aria-hidden="true"></span>
                    </div>
                  </Link>
                  <Link className="tk" href="/courses/detail" aria-label="Mastering the Means of Japa: Smooth Relocation for Medical and Health Workers, 1h 10m, $4">
                    <div className="tk-a">
                      <div className="tk-row">
                        <span className="tk-code">
                          JPA-202
                        </span>
                        <span className="tk-cat" style={{ "background": "#A9C1F5" }}>
                          Japa collection
                        </span>
                      </div>
                      <span className="tk-t">
                        Mastering the Means of Japa: Smooth Relocation for Medical and Health Workers
                      </span>
                    </div>
                    <div className="tk-b">
                      <span>
                        <i>
                          Duration
                        </i>
                        1h 10m
                      </span>
                      <span>
                        <i>
                          Fare
                        </i>
                        $4
                      </span>
                      <span className="tk-bar" aria-hidden="true"></span>
                    </div>
                  </Link>
                  <Link className="tk" href="/courses/detail" aria-label="Air Hostess Training, [DURATION], $28">
                    <div className="tk-a">
                      <div className="tk-row">
                        <span className="tk-code">
                          CAB-301
                        </span>
                        <span className="tk-cat" style={{ "background": "#F8D27A" }}>
                          Travel careers
                        </span>
                      </div>
                      <span className="tk-t">
                        Air Hostess Training
                      </span>
                    </div>
                    <div className="tk-b">
                      <span>
                        <i>
                          Duration
                        </i>
                        [DURATION]
                      </span>
                      <span>
                        <i>
                          Fare
                        </i>
                        $28
                      </span>
                      <span className="tk-bar" aria-hidden="true"></span>
                    </div>
                  </Link>
                  <Link className="tk" href="/courses/detail" aria-label="Visa Application and Form Filling Training, 10h, [PRICE]">
                    <div className="tk-a">
                      <div className="tk-row">
                        <span className="tk-code">
                          VFF-302
                        </span>
                        <span className="tk-cat" style={{ "background": "#F8D27A" }}>
                          Travel careers
                        </span>
                      </div>
                      <span className="tk-t">
                        Visa Application and Form Filling Training
                      </span>
                    </div>
                    <div className="tk-b">
                      <span>
                        <i>
                          Duration
                        </i>
                        10h
                      </span>
                      <span>
                        <i>
                          Fare
                        </i>
                        [PRICE]
                      </span>
                      <span className="tk-bar" aria-hidden="true"></span>
                    </div>
                  </Link>
                  <Link className="tk" href="/courses/detail" aria-label="Flight Ticket Reservation Training, [DURATION], [PRICE]">
                    <div className="tk-a">
                      <div className="tk-row">
                        <span className="tk-code">
                          TKT-303
                        </span>
                        <span className="tk-cat" style={{ "background": "#F8D27A" }}>
                          Travel careers
                        </span>
                      </div>
                      <span className="tk-t">
                        Flight Ticket Reservation Training
                      </span>
                    </div>
                    <div className="tk-b">
                      <span>
                        <i>
                          Duration
                        </i>
                        [DURATION]
                      </span>
                      <span>
                        <i>
                          Fare
                        </i>
                        [PRICE]
                      </span>
                      <span className="tk-bar" aria-hidden="true"></span>
                    </div>
                  </Link>
                  <Link className="tk" href="/courses/detail" aria-label="Destination Specialist, [DURATION], [PRICE]">
                    <div className="tk-a">
                      <div className="tk-row">
                        <span className="tk-code">
                          DST-304
                        </span>
                        <span className="tk-cat" style={{ "background": "#F8D27A" }}>
                          Travel careers
                        </span>
                      </div>
                      <span className="tk-t">
                        Destination Specialist
                      </span>
                    </div>
                    <div className="tk-b">
                      <span>
                        <i>
                          Duration
                        </i>
                        [DURATION]
                      </span>
                      <span>
                        <i>
                          Fare
                        </i>
                        [PRICE]
                      </span>
                      <span className="tk-bar" aria-hidden="true"></span>
                    </div>
                  </Link>
                  <Link className="tk" href="/courses/detail" aria-label="Tour Operator Excellence, 10h, [PRICE]">
                    <div className="tk-a">
                      <div className="tk-row">
                        <span className="tk-code">
                          TOP-305
                        </span>
                        <span className="tk-cat" style={{ "background": "#F8D27A" }}>
                          Travel careers
                        </span>
                      </div>
                      <span className="tk-t">
                        Tour Operator Excellence
                      </span>
                    </div>
                    <div className="tk-b">
                      <span>
                        <i>
                          Duration
                        </i>
                        10h
                      </span>
                      <span>
                        <i>
                          Fare
                        </i>
                        [PRICE]
                      </span>
                      <span className="tk-bar" aria-hidden="true"></span>
                    </div>
                  </Link>
                  <Link className="tk" href="/courses/detail" aria-label="Travel Agency Management, 12 weeks, [PRICE]">
                    <div className="tk-a">
                      <div className="tk-row">
                        <span className="tk-code">
                          TAM-306
                        </span>
                        <span className="tk-cat" style={{ "background": "#F8D27A" }}>
                          Travel careers
                        </span>
                      </div>
                      <span className="tk-t">
                        Travel Agency Management
                      </span>
                    </div>
                    <div className="tk-b">
                      <span>
                        <i>
                          Duration
                        </i>
                        12 weeks
                      </span>
                      <span>
                        <i>
                          Fare
                        </i>
                        [PRICE]
                      </span>
                      <span className="tk-bar" aria-hidden="true"></span>
                    </div>
                  </Link>
                  <Link className="tk" href="/courses/detail" aria-hidden="true" tabIndex="-1">
                    <div className="tk-a">
                      <div className="tk-row">
                        <span className="tk-code">
                          VIS-101
                        </span>
                        <span className="tk-cat" style={{ "background": "#86D5FF" }}>
                          Visa
                        </span>
                      </div>
                      <span className="tk-t">
                        Visa Application and Documentation Masterclass
                      </span>
                    </div>
                    <div className="tk-b">
                      <span>
                        <i>
                          Duration
                        </i>
                        6h
                      </span>
                      <span>
                        <i>
                          Fare
                        </i>
                        $50
                      </span>
                      <span className="tk-bar" aria-hidden="true"></span>
                    </div>
                  </Link>
                  <Link className="tk" href="/courses/detail" aria-hidden="true" tabIndex="-1">
                    <div className="tk-a">
                      <div className="tk-row">
                        <span className="tk-code">
                          POF-102
                        </span>
                        <span className="tk-cat" style={{ "background": "#FFB3C2" }}>
                          Proof of funds
                        </span>
                      </div>
                      <span className="tk-t">
                        How Proof of Fund Works – Masterclass
                      </span>
                    </div>
                    <div className="tk-b">
                      <span>
                        <i>
                          Duration
                        </i>
                        30h
                      </span>
                      <span>
                        <i>
                          Fare
                        </i>
                        $5
                      </span>
                      <span className="tk-bar" aria-hidden="true"></span>
                    </div>
                  </Link>
                  <Link className="tk" href="/courses/detail" aria-hidden="true" tabIndex="-1">
                    <div className="tk-a">
                      <div className="tk-row">
                        <span className="tk-code">
                          JPA-201
                        </span>
                        <span className="tk-cat" style={{ "background": "#A9C1F5" }}>
                          Japa collection
                        </span>
                      </div>
                      <span className="tk-t">
                        Flymatas Japa Companion Masterclass: Your Complete Guide to Smart Relocation
                      </span>
                    </div>
                    <div className="tk-b">
                      <span>
                        <i>
                          Duration
                        </i>
                        4h 10m
                      </span>
                      <span>
                        <i>
                          Fare
                        </i>
                        $3.50
                      </span>
                      <span className="tk-bar" aria-hidden="true"></span>
                    </div>
                  </Link>
                  <Link className="tk" href="/courses/detail" aria-hidden="true" tabIndex="-1">
                    <div className="tk-a">
                      <div className="tk-row">
                        <span className="tk-code">
                          JPA-202
                        </span>
                        <span className="tk-cat" style={{ "background": "#A9C1F5" }}>
                          Japa collection
                        </span>
                      </div>
                      <span className="tk-t">
                        Mastering the Means of Japa: Smooth Relocation for Medical and Health Workers
                      </span>
                    </div>
                    <div className="tk-b">
                      <span>
                        <i>
                          Duration
                        </i>
                        1h 10m
                      </span>
                      <span>
                        <i>
                          Fare
                        </i>
                        $4
                      </span>
                      <span className="tk-bar" aria-hidden="true"></span>
                    </div>
                  </Link>
                  <Link className="tk" href="/courses/detail" aria-hidden="true" tabIndex="-1">
                    <div className="tk-a">
                      <div className="tk-row">
                        <span className="tk-code">
                          CAB-301
                        </span>
                        <span className="tk-cat" style={{ "background": "#F8D27A" }}>
                          Travel careers
                        </span>
                      </div>
                      <span className="tk-t">
                        Air Hostess Training
                      </span>
                    </div>
                    <div className="tk-b">
                      <span>
                        <i>
                          Duration
                        </i>
                        [DURATION]
                      </span>
                      <span>
                        <i>
                          Fare
                        </i>
                        $28
                      </span>
                      <span className="tk-bar" aria-hidden="true"></span>
                    </div>
                  </Link>
                  <Link className="tk" href="/courses/detail" aria-hidden="true" tabIndex="-1">
                    <div className="tk-a">
                      <div className="tk-row">
                        <span className="tk-code">
                          VFF-302
                        </span>
                        <span className="tk-cat" style={{ "background": "#F8D27A" }}>
                          Travel careers
                        </span>
                      </div>
                      <span className="tk-t">
                        Visa Application and Form Filling Training
                      </span>
                    </div>
                    <div className="tk-b">
                      <span>
                        <i>
                          Duration
                        </i>
                        10h
                      </span>
                      <span>
                        <i>
                          Fare
                        </i>
                        [PRICE]
                      </span>
                      <span className="tk-bar" aria-hidden="true"></span>
                    </div>
                  </Link>
                  <Link className="tk" href="/courses/detail" aria-hidden="true" tabIndex="-1">
                    <div className="tk-a">
                      <div className="tk-row">
                        <span className="tk-code">
                          TKT-303
                        </span>
                        <span className="tk-cat" style={{ "background": "#F8D27A" }}>
                          Travel careers
                        </span>
                      </div>
                      <span className="tk-t">
                        Flight Ticket Reservation Training
                      </span>
                    </div>
                    <div className="tk-b">
                      <span>
                        <i>
                          Duration
                        </i>
                        [DURATION]
                      </span>
                      <span>
                        <i>
                          Fare
                        </i>
                        [PRICE]
                      </span>
                      <span className="tk-bar" aria-hidden="true"></span>
                    </div>
                  </Link>
                  <Link className="tk" href="/courses/detail" aria-hidden="true" tabIndex="-1">
                    <div className="tk-a">
                      <div className="tk-row">
                        <span className="tk-code">
                          DST-304
                        </span>
                        <span className="tk-cat" style={{ "background": "#F8D27A" }}>
                          Travel careers
                        </span>
                      </div>
                      <span className="tk-t">
                        Destination Specialist
                      </span>
                    </div>
                    <div className="tk-b">
                      <span>
                        <i>
                          Duration
                        </i>
                        [DURATION]
                      </span>
                      <span>
                        <i>
                          Fare
                        </i>
                        [PRICE]
                      </span>
                      <span className="tk-bar" aria-hidden="true"></span>
                    </div>
                  </Link>
                  <Link className="tk" href="/courses/detail" aria-hidden="true" tabIndex="-1">
                    <div className="tk-a">
                      <div className="tk-row">
                        <span className="tk-code">
                          TOP-305
                        </span>
                        <span className="tk-cat" style={{ "background": "#F8D27A" }}>
                          Travel careers
                        </span>
                      </div>
                      <span className="tk-t">
                        Tour Operator Excellence
                      </span>
                    </div>
                    <div className="tk-b">
                      <span>
                        <i>
                          Duration
                        </i>
                        10h
                      </span>
                      <span>
                        <i>
                          Fare
                        </i>
                        [PRICE]
                      </span>
                      <span className="tk-bar" aria-hidden="true"></span>
                    </div>
                  </Link>
                  <Link className="tk" href="/courses/detail" aria-hidden="true" tabIndex="-1">
                    <div className="tk-a">
                      <div className="tk-row">
                        <span className="tk-code">
                          TAM-306
                        </span>
                        <span className="tk-cat" style={{ "background": "#F8D27A" }}>
                          Travel careers
                        </span>
                      </div>
                      <span className="tk-t">
                        Travel Agency Management
                      </span>
                    </div>
                    <div className="tk-b">
                      <span>
                        <i>
                          Duration
                        </i>
                        12 weeks
                      </span>
                      <span>
                        <i>
                          Fare
                        </i>
                        [PRICE]
                      </span>
                      <span className="tk-bar" aria-hidden="true"></span>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div className="seat l" aria-hidden="true"></div>
          <div className="seat r" aria-hidden="true"></div>
        </section>
        <section className="wrap hm-sec" aria-labelledby="pop-h">
          <div className="hm-head">
            <div>
              <h2 id="pop-h" className="hm-h2">
                Popular courses
              </h2>
              <p className="hm-p">
                Learn at your own pace, on your phone or laptop. Every course ends with a certificate.
              </p>
            </div>
            <Link href="/courses" style={{ "fontWeight": "600", "textDecoration": "none" }}>
              See all courses →
            </Link>
          </div>
          <div className="hm-tabs" role="tablist" aria-label="Course topics">
            {(v.tabs || []).map((t, __i6) => (
              <Fragment key={__i6}>
                <button type="button" role="tab" aria-selected={t.on} onClick={t.pick} style={{ "color": t.fg, "boxShadow": `inset 0 -2px 0 ${t.line}` }}>
                  {t.label}
                </button>
              </Fragment>
            ))}
          </div>
          <div className="cgrid">
            {(v.list || []).map((c, __i6) => (
              <Fragment key={__i6}>
                {" "}
                <Link href="/courses/detail" className="ccard" aria-label={`${c.title}, ${c.dur}, ${c.price}`}>
                  <div className="ccard-top" style={{ "background": c.tint }}>
                    <div className="ccard-row">
                      <span className="ccard-code">
                        {c.code}
                      </span>
                      <span className="ccard-cat">
                        {c.catL}
                      </span>
                    </div>
                    <h3 className="ccard-t">
                      {c.title}
                    </h3>
                  </div>
                  <div className="ccard-bot">
                    <span>
                      <i>
                        Duration
                      </i>
                      <b>
                        {c.dur}
                      </b>
                    </span>
                    <span>
                      <i>
                        Fare
                      </i>
                      <b>
                        {c.price}
                      </b>
                      {c.hasWas ? (
                        <>
                          <s>
                            {c.was}
                          </s>
                        </>
                      ) : null}
                    </span>
                    <span className="ccard-bar" aria-hidden="true"></span>
                  </div>
                </Link>
                {" "}
              </Fragment>
            ))}
          </div>
        </section>
        <section className="wrap hm-sec" aria-labelledby="how-h">
          <div className="hm-head">
            <div>
              <h2 id="how-h" className="hm-h2">
                How it works
              </h2>
              <p className="hm-p">
                Three simple steps from sign-up to certificate.
              </p>
            </div>
          </div>
          <div className="hm-steps">
            <div className="hm-step">
              <span className="hm-step-ic">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 3.6-6 8-6s8 2 8 6"></path>
                </svg>
              </span>
              <h3>
                Create a free account
              </h3>
              <p>
                Sign up in a minute with your email. No payment needed to look around.
              </p>
            </div>
            <div className="hm-step">
              <span className="hm-step-ic">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 5h16v14H4zM4 10h16M9 15h6"></path>
                </svg>
              </span>
              <h3>
                Choose a course
              </h3>
              <p>
                Pick a topic and pay in naira or dollars, whichever suits you.
              </p>
            </div>
            <div className="hm-step">
              <span className="hm-step-ic">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 15a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM9 14l-2 7 5-3 5 3-2-7"></path>
                </svg>
              </span>
              <h3>
                Learn and get certified
              </h3>
              <p>
                Watch the lessons, practise with quizzes and earn your certificate.
              </p>
            </div>
          </div>
        </section>
        <section className="wrap hm-sec" aria-labelledby="flag-h">
          <div className="hm-head">
            <div>
              <h2 id="flag-h" className="hm-h2">
                Flagship programmes
              </h2>
              <p className="hm-p">
                Longer programmes, taught fully online, with an internationally recognised certificate.
              </p>
            </div>
          </div>
          <div className="bpasses">
            <article className="bpass">
              <img src="/assets/career-switch.jpg" alt="Flyer: Career switch, become a professional travel agency management expert in 12 weeks" />
              <div className="bp-main">
                <span className="bp-tag">
                  Boarding pass · Enrolling now
                </span>
                <h3 className="bp-title">
                  Travel Agency Management
                </h3>
                <p className="bp-sub">
                  Career switch: become a professional travel agency management expert.
                </p>
                <div className="bp-fields">
                  <span>
                    <i>
                      Duration
                    </i>
                    <b>
                      12 weeks
                    </b>
                  </span>
                  <span>
                    <i>
                      Format
                    </i>
                    <b>
                      Online
                    </b>
                  </span>
                  <span>
                    <i>
                      Next intake
                    </i>
                    <b>
                      [Date]
                    </b>
                  </span>
                </div>
              </div>
              <div className="bp-stub">
                <span className="bp-code">
                  TAM 306
                </span>
                <span className="bp-bar" aria-hidden="true"></span>
                <Link className="btn btn-cyan" href="/courses/detail">
                  View programme
                </Link>
              </div>
            </article>
            <article className="bpass">
              <img src="/assets/masterclass.jpg" alt="Flyer: Tour Packages Masterclass for Graduates, 7 days intensive training" />
              <div className="bp-main">
                <span className="bp-tag">
                  Boarding pass · Enrolling now
                </span>
                <h3 className="bp-title">
                  Tour Packages Masterclass for Graduates
                </h3>
                <p className="bp-sub">
                  Seven days of intensive training that adds real value to a BSc, HND or MSc.
                </p>
                <div className="bp-fields">
                  <span>
                    <i>
                      Duration
                    </i>
                    <b>
                      7 days
                    </b>
                  </span>
                  <span>
                    <i>
                      Format
                    </i>
                    <b>
                      Online
                    </b>
                  </span>
                  <span>
                    <i>
                      Next intake
                    </i>
                    <b>
                      [Date]
                    </b>
                  </span>
                </div>
              </div>
              <div className="bp-stub">
                <span className="bp-code">
                  TPM 7D
                </span>
                <span className="bp-bar" aria-hidden="true"></span>
                <Link className="btn btn-ghost" href="/login">
                  Register interest
                </Link>
              </div>
            </article>
          </div>
        </section>
        <section className="wrap hm-sec" aria-label="From the founder">
          <figure className="hm-quote" style={{ "margin": "0" }}>
            <blockquote>
              “We foster a supportive learning environment, where students can collaborate and grow together.”
            </blockquote>
            <figcaption style={{ "marginTop": "18px", "color": "var(--mut)", "fontSize": "15px" }}>
              <strong style={{ "color": "var(--fg)" }}>
                Ayorinde Alex
              </strong>
              {" · Founder, Flymatas"}
            </figcaption>
          </figure>
        </section>
        <section className="wrap hm-sec">
          <div className="hm-duo">
            <div className="hm-box">
              <h3>
                Teach on the Varsity
              </h3>
              <p>
                Are you a travel professional? Create your own course, publish it to our learners and earn from every enrolment.
              </p>
              <Link className="btn btn-ghost" href="/instructor">
                Apply as an instructor
              </Link>
            </div>
            <form className="hm-box" aria-label="Newsletter" onSubmit={(e) => e.preventDefault()}>
              <h3>
                Get course updates
              </h3>
              <p>
                Special offers and new courses, straight to your inbox. No spam.
              </p>
              <div className="hm-form">
                <label htmlFor="v-nl" style={{ "position": "absolute", "width": "1px", "height": "1px", "overflow": "hidden", "clip": "rect(0 0 0 0)" }}>
                  Email address
                </label>
                <input id="v-nl" className="input" type="email" placeholder="you@email.com" autoComplete="email" />
                <button type="submit" className="btn btn-cyan">
                  Subscribe
                </button>
              </div>
            </form>
          </div>
        </section>
        <footer id="contact" style={{ "margin": "96px 14px 14px", "borderRadius": "32px", "background": "#0C0D12", "--bg": "#0C0D11", "--card": "#1A1B21", "--sunk": "#24252C", "--fg": "#FDFDFA", "--mut": "#A3A7B5", "--line": "rgba(255,255,255,.14)", "--ink": "#2CCBF5", "color": "var(--fg)" }}>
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
                <Link href="/login" style={{ "color": "var(--fg)" }}>
                  Student registration
                </Link>
                <Link href="/login" style={{ "color": "var(--fg)" }}>
                  Become an instructor
                </Link>
                <Link href="/checkout" style={{ "color": "var(--fg)" }}>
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
