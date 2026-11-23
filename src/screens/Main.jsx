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
    const C = [{"id": "vis", "code": "VIS-101", "title": "Visa Application and Documentation Masterclass", "cat": "visa", "catL": "Visa", "level": "All levels", "dur": "6h", "price": "$50", "was": "$55", "off": "−9%", "learners": "—", "bar": "#2CCBF5", "hasWas": true, "cert": false}, {"id": "pof", "code": "POF-102", "title": "How Proof of Fund Works – Masterclass", "cat": "pof", "catL": "Proof of funds", "level": "Beginner", "dur": "30h", "price": "$5", "was": "$8", "off": "−37%", "bar": "#FD6886", "hasWas": true, "cert": false}, {"id": "jpa1", "code": "JPA-201", "title": "Flymatas Japa Companion Masterclass: Your Complete Guide to Smart Relocation", "cat": "japa", "catL": "Japa collection", "level": "All levels", "dur": "4h 10m", "price": "$3.50", "was": "$6", "off": "−42%", "bar": "#255BD9", "hasWas": true, "cert": false}, {"id": "jpa2", "code": "JPA-202", "title": "Mastering the Means of Japa: Smooth Relocation for Medical and Health Workers", "cat": "japa", "catL": "Japa collection", "level": "All levels", "dur": "1h 10m", "price": "$4", "was": "$6", "off": "−33%", "bar": "#255BD9", "hasWas": true, "cert": false}, {"id": "cab", "code": "CAB-301", "title": "Air Hostess Training", "cat": "career", "catL": "Travel careers", "level": "Beginner", "dur": "[DURATION]", "price": "$28", "was": "$30", "off": "−7%", "bar": "#F5B82C", "hasWas": true, "cert": false}, {"id": "vff", "code": "VFF-302", "title": "Visa Application and Form Filling Training", "cat": "career", "catL": "Travel careers", "level": "Beginner", "dur": "10h", "price": "[PRICE]", "was": "", "off": "", "bar": "#F5B82C", "hasWas": false, "cert": false}, {"id": "tkt", "code": "TKT-303", "title": "Flight Ticket Reservation Training", "cat": "career", "catL": "Travel careers", "level": "Beginner", "dur": "[DURATION]", "price": "[PRICE]", "was": "", "off": "", "bar": "#F5B82C", "hasWas": false, "cert": false}, {"id": "dst", "code": "DST-304", "title": "Destination Specialist", "cat": "career", "catL": "Travel careers", "level": "Beginner", "dur": "[DURATION]", "price": "[PRICE]", "was": "", "off": "", "bar": "#F5B82C", "hasWas": false, "cert": false}, {"id": "top", "code": "TOP-305", "title": "Tour Operator Excellence", "cat": "career", "catL": "Travel careers", "level": "Beginner", "dur": "10h", "price": "[PRICE]", "was": "", "off": "", "bar": "#F5B82C", "hasWas": false, "cert": false}, {"id": "tam", "code": "TAM-306", "title": "Travel Agency Management", "cat": "career", "catL": "Travel careers", "level": "Beginner", "dur": "12 weeks", "price": "[PRICE]", "was": "", "off": "", "cert": true, "bar": "#F5B82C", "hasWas": false}];
    const cats = [['all', 'All routes'], ['visa', 'Visa'], ['pof', 'Proof of funds'], ['japa', 'Japa'], ['career', 'Travel careers']];
    const pick = k => () => this.setState({ cat: k });
    const R = [['visa', 'VIS', 'Visa', '#86D5FF'], ['pof', 'POF', 'Proof of funds', '#FFB3C2'], ['japa', 'JPA', 'Japa', '#A9C1F5'], ['career', 'CAR', 'Travel careers', '#F8D27A']];
    const tiles = R.map(([k, code, name, col]) => { const n = C.filter(c => c.cat === k).length; return { code, name, count: n + (n === 1 ? ' course' : ' courses'), on: s.cat === k ? 'true' : 'false', bg: s.cat === k ? '#0C0D12' : col, fg: s.cat === k ? '#FDFDFB' : '#0C0D12', pick: pick(k) }; });
    const allOn = s.cat === 'all';
    const listTitle = allOn ? 'Latest courses' : (R.find(r => r[0] === s.cat) || [])[2] + ' courses';
    const list = (s.cat === 'all' ? C : C.filter(c => c.cat === s.cat)).slice(0, 4);
    const v = { tiles, list, listTitle, allOn: allOn ? 'true' : 'false', allBg: allOn ? '#0C0D12' : 'var(--card)', allFg: allOn ? '#FDFDFB' : 'var(--fg)', pickAll: pick('all'), steps: [
      { tag: 'Step 1', t: 'Register', b: 'Create your free student account in a minute.', icon: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 3.5-6 8-6s8 2 8 6' },
      { tag: 'Step 2', t: 'Choose a course', b: 'Filter by route: visa, proof of funds, japa or careers.', icon: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3' },
      { tag: 'Step 3', t: 'Pay in ₦ or $', b: 'Checkout in naira or dollars, whichever suits you.', icon: 'M4 7h16v12H4zM4 7l12-4v4M16 13h.01' },
      { tag: 'Step 4', t: 'Learn anywhere', b: 'Watch, read and practise on your phone or laptop.', icon: 'M7 4l13 8-13 8V4z' },
      { tag: 'Step 5', t: 'Get certified', b: 'Finish the course and earn your certificate.', icon: 'M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.5 14L7 22l5-3 5 3-1.5-8' }
    ] };
    ['visa', 'pof', 'japa', 'career'].forEach(k => { v['pick_' + k] = pick(k); v['on_' + k] = s.cat === k ? 'true' : 'false'; v['ring_' + k] = s.cat === k ? '#2CCBF5' : 'transparent'; });
    return v;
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
                        Start learning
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
        <section className="wrap sec" aria-labelledby="routes-h">
          <div className="sec-head">
            <div>
              <span className="eyebrow">
                <i></i>
                Departures
              </span>
              <h2 id="routes-h" className="h2x">
                {"Four routes into "}
                <em>
                  travel.
                </em>
              </h2>
            </div>
            <p>
              Pick a route to see where it takes you. Every course is online, self-paced and ends with a certificate.
            </p>
          </div>
          <div className="routes">
            <div className="rtiles" role="group" aria-label="Filter courses by route">
              {(v.tiles || []).map((t, __i7) => (
                <Fragment key={__i7}>
                  <button type="button" className="rtile" onClick={t.pick} aria-pressed={t.on} style={{ "background": t.bg, "color": t.fg }}>
                    <span className="go" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M7 17L17 7M8 7h9v9"></path>
                      </svg>
                    </span>
                    <span className="code">
                      {t.code}
                    </span>
                    <span>
                      <span className="nm">
                        {t.name}
                      </span>
                      <span className="ct">
                        {t.count}
                      </span>
                    </span>
                  </button>
                </Fragment>
              ))}
              {" "}
              <button type="button" className="rall" onClick={v.pickAll} aria-pressed={v.allOn} style={{ "background": v.allBg, "color": v.allFg }}>
                {"All routes "}
                <span>
                  10 courses
                </span>
              </button>
            </div>
            <div className="rlist">
              <div className="rlist-h">
                <span>
                  {v.listTitle}
                </span>
                <Link href="/courses" style={{ "display": "inline-flex", "alignItems": "center", "gap": "6px", "fontSize": "14px" }}>
                  {"See all "}
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M7 17L17 7M8 7h9v9"></path>
                  </svg>
                </Link>
              </div>
              <div style={{ "display": "flex", "flexDirection": "column", "gap": "12px" }}>
                {(v.list || []).map((c, __i8) => (
                  <Fragment key={__i8}>
                    {" "}
                    <Link href="/courses/detail" className="strip lift" aria-label={c.title}>
                      {" "}
                      <span aria-hidden="true" style={{ "position": "absolute", "left": "0", "top": "0", "bottom": "0", "width": "8px", "background": c.bar }}></span>
                      <div style={{ "paddingLeft": "26px", "display": "flex", "flexDirection": "column", "justifyContent": "center", "gap": "4px" }}>
                        <span className="mono" style={{ "fontSize": "10px", "color": "#4B5B8C" }}>
                          CALLSIGN
                        </span>
                        <span style={{ "font": "700 17px 'Martian Mono', monospace", "letterSpacing": "-.03em", "whiteSpace": "nowrap" }}>
                          {c.code}
                        </span>
                      </div>
                      <div className="cell" style={{ "display": "flex", "flexDirection": "column", "justifyContent": "center", "gap": "6px" }}>
                        <span className="mono" style={{ "fontSize": "10px", "color": "#4B5B8C" }}>
                          {c.catL}{" · "}{c.level}
                        </span>
                        <span style={{ "font": "700 19px 'Outfit', sans-serif", "lineHeight": "1.25" }}>
                          {c.title}
                        </span>
                      </div>
                      <div className="cell hide-sm" style={{ "display": "flex", "flexDirection": "column", "justifyContent": "center", "gap": "6px" }}>
                        <span className="mono" style={{ "fontSize": "10px", "color": "#4B5B8C" }}>
                          FLIGHT TIME
                        </span>
                        <span style={{ "font": "600 17px 'Outfit', sans-serif" }}>
                          {c.dur}
                        </span>
                      </div>
                      <div className="cell hide-sm" style={{ "display": "flex", "flexDirection": "column", "justifyContent": "center", "alignItems": "flex-end", "gap": "4px", "background": "#E3EEFF" }}>
                        {c.hasWas ? (
                          <>
                            <span style={{ "display": "flex", "gap": "8px", "alignItems": "center" }}>
                              <span className="mono" style={{ "fontSize": "10px", "background": "#FD6886", "color": "#060B1F", "padding": "3px 6px", "borderRadius": "6px" }}>
                                {c.off}
                              </span>
                              <s style={{ "color": "#4B5B8C", "fontSize": "14px" }}>
                                {c.was}
                              </s>
                            </span>
                          </>
                        ) : null}
                        <span style={{ "font": "800 24px 'Outfit', sans-serif" }}>
                          {c.price}
                        </span>
                      </div>
                    </Link>
                    {" "}
                  </Fragment>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section className="wrap sec" aria-labelledby="flag-h">
          <div className="sec-head">
            <div>
              <span className="eyebrow">
                <i style={{ "background": "#F5B82C" }}></i>
                Flagship programmes
              </span>
              <h2 id="flag-h" className="h2x">
                {"Now boarding, "}
                <em>
                  online.
                </em>
              </h2>
            </div>
            <p>
              Our flagship programmes, taught fully online, end with an internationally recognised certificate. Join from anywhere.
            </p>
          </div>
          <div className="bpasses">
            <article className="bpass">
              <img src="/assets/career-switch.jpg" alt="Flyer: Career switch, become a professional travel agency management expert in 12 weeks" />
              <div className="bp-main">
                <div className="bp-top">
                  <span>
                    Boarding pass · Flymatas Aviation Varsity
                  </span>
                  <span className="bp-now">
                    Now boarding
                  </span>
                </div>
                <div>
                  <h3 className="bp-title">
                    Travel Agency Management
                  </h3>
                  <p className="bp-sub">
                    Career switch: become a professional travel agency management expert.
                  </p>
                </div>
                <div className="bp-fields">
                  <span>
                    <i>
                      Passenger
                    </i>
                    <b>
                      You
                    </b>
                  </span>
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
                      Gate
                    </i>
                    <b>
                      Online, any device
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
                <Link className="bp-btn" href="/courses/detail">
                  View programme
                </Link>
              </div>
            </article>
            <article className="bpass">
              <img src="/assets/masterclass.jpg" alt="Flyer: Tour Packages Masterclass for Graduates, 7 days intensive training" />
              <div className="bp-main">
                <div className="bp-top">
                  <span>
                    Boarding pass · Flymatas Aviation Varsity
                  </span>
                  <span className="bp-now">
                    Now boarding
                  </span>
                </div>
                <div>
                  <h3 className="bp-title">
                    Tour Packages Masterclass for Graduates
                  </h3>
                  <p className="bp-sub">
                    Seven days of intensive training that adds real value to a BSc, HND or MSc.
                  </p>
                </div>
                <div className="bp-fields">
                  <span>
                    <i>
                      Passenger
                    </i>
                    <b>
                      Graduates
                    </b>
                  </span>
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
                      Gate
                    </i>
                    <b>
                      Online, any device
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
                <Link className="bp-btn" href="/login">
                  Register interest
                </Link>
              </div>
            </article>
          </div>
        </section>
        <section className="wrap sec" aria-labelledby="plan-h">
          <div className="fplan dk">
            <div className="sec-head" style={{ "marginBottom": "0", "position": "relative" }}>
              <div>
                <span className="eyebrow" style={{ "background": "var(--card)" }}>
                  <i></i>
                  Flight plan
                </span>
                <h2 id="plan-h" className="h2x">
                  {"From sign-up to "}
                  <em>
                    certified.
                  </em>
                </h2>
              </div>
              <p>
                Five waypoints, no layovers. Register free, then learn at your own pace from anywhere.
              </p>
            </div>
            <svg className="fp-svg" viewBox="0 0 1000 160" aria-hidden="true">
              <path d="M -20 140 C 40 140 40 112 100 112 C 200 112 200 52 300 52 C 400 52 400 100 500 100 C 600 100 600 40 700 40 C 800 40 800 86 900 86 C 960 86 980 20 1030 14" fill="none" stroke="rgba(255,255,255,.28)" strokeWidth="2.5" strokeDasharray="2 10" strokeLinecap="round"></path>
              <text x="0" y="158" fill="#A3A7B5" fontFamily="Martian Mono, monospace" fontSize="12">
                DEP · SIGN-UP
              </text>
              <text x="1000" y="10" fill="#A3A7B5" fontFamily="Martian Mono, monospace" fontSize="12" textAnchor="end">
                ARR · CERTIFIED
              </text>
              <circle cx="100" cy="112" r="16" fill="#2CCBF5" opacity=".16"></circle>
              <circle cx="100" cy="112" r="8" fill="#0C0D12" stroke="#2CCBF5" strokeWidth="3"></circle>
              <circle cx="300" cy="52" r="16" fill="#2CCBF5" opacity=".16"></circle>
              <circle cx="300" cy="52" r="8" fill="#0C0D12" stroke="#2CCBF5" strokeWidth="3"></circle>
              <circle cx="500" cy="100" r="16" fill="#2CCBF5" opacity=".16"></circle>
              <circle cx="500" cy="100" r="8" fill="#0C0D12" stroke="#2CCBF5" strokeWidth="3"></circle>
              <circle cx="700" cy="40" r="16" fill="#2CCBF5" opacity=".16"></circle>
              <circle cx="700" cy="40" r="8" fill="#0C0D12" stroke="#2CCBF5" strokeWidth="3"></circle>
              <circle cx="900" cy="86" r="16" fill="#2CCBF5" opacity=".16"></circle>
              <circle cx="900" cy="86" r="8" fill="#0C0D12" stroke="#2CCBF5" strokeWidth="3"></circle>
              <g className="fp-plane">
                <path d="M-16 -2.2 L3 -2.2 L11 -11 L15.5 -11 L10 -2.2 L18 -2.2 Q23 0 18 2.2 L10 2.2 L15.5 11 L11 11 L3 2.2 L-16 2.2 L-19 7 L-22 7 L-20 0 L-22 -7 L-19 -7 Z" fill="#FDFDFA"></path>
                <animateMotion dur="16s" repeatCount="indefinite" rotate="auto" path="M -20 140 C 40 140 40 112 100 112 C 200 112 200 52 300 52 C 400 52 400 100 500 100 C 600 100 600 40 700 40 C 800 40 800 86 900 86 C 960 86 980 20 1030 14"></animateMotion>
              </g>
            </svg>
            <ol className="fp-steps">
              {(v.steps || []).map((st, __i7) => (
                <Fragment key={__i7}>
                  <li className="fp-step">
                    <span className="ic">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d={st.icon}></path>
                      </svg>
                    </span>
                    <span className="tg">
                      {st.tag}
                    </span>
                    <span className="t">
                      {st.t}
                    </span>
                    <span className="b">
                      {st.b}
                    </span>
                  </li>
                </Fragment>
              ))}
            </ol>
          </div>
        </section>
        <section id="about" className="wrap sec" aria-labelledby="pa-h">
          <div className="pa">
            <div className="pa-photo">
              <img src="/assets/founder-portrait.jpg" alt="Ayorinde Alex, founder of Flymatas" />
              <div className="pa-name">
                <span>
                  <strong style={{ "display": "block" }}>
                    Ayorinde Alex
                  </strong>
                  <span style={{ "fontSize": "13px", "opacity": ".8" }}>
                    Founder, Flymatas
                  </span>
                </span>
                <span style={{ "font": "700 11px 'Martian Mono', monospace" }}>
                  CAPT.
                </span>
              </div>
            </div>
            <div className="pa-card dk">
              <div className="pa-top">
                <span className="pa-chip">
                  <span className="eq" aria-hidden="true">
                    <i></i>
                    <i></i>
                    <i></i>
                    <i></i>
                    <i></i>
                  </span>
                  Cabin announcement
                </span>
                <span style={{ "font": "700 11px 'Martian Mono', monospace", "color": "#A3A7B5" }}>
                  FROM THE FLIGHT DECK
                </span>
              </div>
              <h2 id="pa-h" style={{ "position": "absolute", "width": "1px", "height": "1px", "overflow": "hidden", "clip": "rect(0 0 0 0)" }}>
                From the founder
              </h2>
              <blockquote className="pa-q">
                {"“We foster a supportive learning environment, where students can collaborate and "}
                <em>
                  grow together.
                </em>
                ”
              </blockquote>
              <div style={{ "display": "flex", "flexDirection": "column", "gap": "16px" }}>
                <p style={{ "margin": "0", "color": "#A3A7B5", "fontSize": "16px", "lineHeight": "1.6", "maxWidth": "560px" }}>
                  Beyond the lessons, every learner gets:
                </p>
                <div className="pa-perks">
                  <span>
                    Networking
                  </span>
                  <span>
                    Industry updates
                  </span>
                  <span>
                    Ongoing support from the Flymatas team
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="wrap sec" aria-labelledby="claim-h">
          <div className="sec-head">
            <div>
              <span className="eyebrow">
                <i style={{ "background": "#FD6886" }}></i>
                From past trainings
              </span>
              <h2 id="claim-h" className="h2x">
                {"Fresh off the "}
                <em>
                  belt.
                </em>
              </h2>
            </div>
            <p>
              Flyers and moments from our trainings and masterclasses. Hover the belt to stop it.
            </p>
          </div>
          <div className="claim" role="region" aria-label="Gallery of past training flyers">
            <div className="claim-rail">
              <div className="claim-track">
                <div className="bag">
                  <span className="ltag" aria-hidden="true">
                    EMPOWER · 12 WKS
                  </span>
                  <img src="/assets/varsity-dreams.jpg" alt="Flyer: Empower your dreams in 12 weeks" />
                </div>
                <div className="bag">
                  <span className="ltag" aria-hidden="true">
                    CAR · TAM 306
                  </span>
                  <img src="/assets/career-switch.jpg" alt="Flyer: Career switch, travel agency management" />
                </div>
                <div className="bag">
                  <span className="ltag" aria-hidden="true">
                    GRADS · 7 DAYS
                  </span>
                  <img src="/assets/masterclass.jpg" alt="Flyer: Tour packages masterclass for graduates" />
                </div>
                <div className="bag">
                  <span className="ltag" aria-hidden="true">
                    POF · 102
                  </span>
                  <img src="/assets/pof-ebook.jpg" alt="Flyer: How proof of funds works" />
                </div>
                <div className="bag">
                  <span className="ltag" aria-hidden="true">
                    JAPA · 201
                  </span>
                  <img src="/assets/japa-dreams.jpg" alt="Flyer: Japa companion masterclass" />
                </div>
                <div className="bag">
                  <span className="ltag" aria-hidden="true">
                    [PHOTO]
                  </span>
                  <div className="ph">
                    [Class photos and student testimonials go here]
                  </div>
                </div>
                <div className="bag" aria-hidden="true">
                  <span className="ltag" aria-hidden="true">
                    EMPOWER · 12 WKS
                  </span>
                  <img src="/assets/varsity-dreams.jpg" alt="" />
                </div>
                <div className="bag" aria-hidden="true">
                  <span className="ltag" aria-hidden="true">
                    CAR · TAM 306
                  </span>
                  <img src="/assets/career-switch.jpg" alt="" />
                </div>
                <div className="bag" aria-hidden="true">
                  <span className="ltag" aria-hidden="true">
                    GRADS · 7 DAYS
                  </span>
                  <img src="/assets/masterclass.jpg" alt="" />
                </div>
                <div className="bag" aria-hidden="true">
                  <span className="ltag" aria-hidden="true">
                    POF · 102
                  </span>
                  <img src="/assets/pof-ebook.jpg" alt="" />
                </div>
                <div className="bag" aria-hidden="true">
                  <span className="ltag" aria-hidden="true">
                    JAPA · 201
                  </span>
                  <img src="/assets/japa-dreams.jpg" alt="" />
                </div>
                <div className="bag" aria-hidden="true">
                  <span className="ltag" aria-hidden="true">
                    [PHOTO]
                  </span>
                  <div className="ph">
                    [Class photos and student testimonials go here]
                  </div>
                </div>
              </div>
            </div>
            <div className="belt" aria-hidden="true"></div>
            <div className="belt-base" aria-hidden="true"></div>
          </div>
        </section>
        <section className="wrap sec">
          <div className="duo">
            <div className="crew">
              <div className="lanyard" aria-hidden="true">
                <span className="strap"></span>
                <span className="clip"></span>
                <div className="idb">
                  <div className="bh">
                    <span>
                      CREW
                    </span>
                    <span>
                      FAV
                    </span>
                  </div>
                  <div className="av">
                    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 3.5-6 8-6s8 2 8 6"></path>
                    </svg>
                  </div>
                  <div className="nm">
                    Your name here
                  </div>
                  <div className="rl">
                    Instructor
                  </div>
                  <div className="bc"></div>
                </div>
              </div>
              <div className="crew-tx">
                <span className="eyebrow" style={{ "alignSelf": "flex-start", "background": "var(--sunk)" }}>
                  <i style={{ "background": "#F5B82C" }}></i>
                  Crew wanted
                </span>
                <h2>
                  {"Teach on the "}
                  <em>
                    Varsity.
                  </em>
                </h2>
                <p style={{ "margin": "0", "color": "var(--mut)", "fontSize": "16px", "lineHeight": "1.6" }}>
                  Are you a travel professional? Create your own course, publish it to our learners and earn from every enrolment.
                </p>
                <Link className="bp-btn" href="/instructor" style={{ "width": "auto", "alignSelf": "flex-start", "padding": "0 22px" }}>
                  Apply as an instructor
                </Link>
              </div>
            </div>
            <div className="airmail">
              <form className="postcard" aria-label="Newsletter" onSubmit={(e) => e.preventDefault()}>
                <div className="pc-l">
                  <small>
                    Postcard from the Varsity
                  </small>
                  <h2>
                    {"Wish you were "}
                    <em>
                      here.
                    </em>
                  </h2>
                  <p>
                    Special offers and course updates, straight to your inbox. No spam, just good news.
                  </p>
                </div>
                <span className="rule" aria-hidden="true"></span>
                <div className="pc-r">
                  <div className="stamp" aria-hidden="true">
                    <div className="stamp-in">
                      <span>
                        FAV
                      </span>
                      <svg width="30" height="30" viewBox="-24 -14 48 28">
                        <path d="M-16 -2.2 L3 -2.2 L11 -11 L15.5 -11 L10 -2.2 L18 -2.2 Q23 0 18 2.2 L10 2.2 L15.5 11 L11 11 L3 2.2 L-16 2.2 L-19 7 L-22 7 L-20 0 L-22 -7 L-19 -7 Z" fill="#FDFDFA"></path>
                      </svg>
                      <span>
                        NG
                      </span>
                    </div>
                  </div>
                  <span className="postmark" aria-hidden="true">
                    FLYMATAS
                    <br />
                    VARSITY
                    <br />
                    NG
                  </span>
                  {" "}
                  <label className="pc-to" htmlFor="v-nl">
                    To (your email)
                  </label>
                  {" "}
                  <input id="v-nl" className="pc-in" type="email" placeholder="you@email.com" autoComplete="email" />
                  {" "}
                  <span className="pc-line" aria-hidden="true"></span>
                  {" "}
                  <button type="submit" className="pc-btn">
                    Subscribe
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
        <footer id="contact" style={{ "margin": "96px 14px 14px", "borderRadius": "36px", "background": "#0C0D12", "--bg": "#0C0D11", "--card": "#1A1B21", "--sunk": "#24252C", "--fg": "#FDFDFA", "--mut": "#A3A7B5", "--line": "rgba(255,255,255,.14)", "--ink": "#2CCBF5", "color": "var(--fg)" }}>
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
