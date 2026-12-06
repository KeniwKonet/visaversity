"use client";

import { Fragment, useState } from 'react';

// Screen converted from the Certificate design. State and derived values mirror the design's logic.
const INITIAL_STATE = {};

class Logic {
  constructor(state, setState, props) {
    this.state = state;
    this.setState = setState;
    this.props = props || {};
  }

  renderVals() { return {}; }
}

export default function CertificateScreen(props) {
  const [state, setRaw] = useState(INITIAL_STATE);
  const setState = (patch) => setRaw((s) => ({ ...s, ...(typeof patch === 'function' ? patch(s) : patch) }));
  const v = new Logic(state, setState, props).renderVals();
  const C = props.cert;
  const body = (
    <>
      <div className="cert" style={{ "width": "1123px", "height": "794px", "boxSizing": "border-box", "position": "relative", "overflow": "hidden", "background": "#FDFDFA", "color": "#0B1A4D", "fontFamily": "'Outfit', sans-serif", "padding": "28px" }}>
        <div style={{ "position": "absolute", "inset": "0", "background": "radial-gradient(120% 80% at 100% 0%, rgba(44,203,245,.14), transparent 55%), radial-gradient(90% 70% at 0% 100%, rgba(37,91,217,.12), transparent 60%)" }}></div>
        <div style={{ "position": "relative", "height": "100%", "border": "2px solid #0B1A4D", "borderRadius": "18px", "padding": "44px 56px", "display": "flex", "flexDirection": "column", "justifyContent": "space-between" }}>
          <svg aria-hidden="true" width="620" height="200" viewBox="0 0 620 200" style={{ "position": "absolute", "right": "30px", "top": "40px", "opacity": ".16" }}>
            <path d="M0 190 L560 30" stroke="#255BD9" strokeWidth="8" strokeLinecap="round"></path>
            <path d="M0 170 L560 12" stroke="#2CCBF5" strokeWidth="8" strokeLinecap="round"></path>
          </svg>
          <div style={{ "display": "flex", "justifyContent": "space-between", "alignItems": "flex-start", "position": "relative" }}>
            <img src="/assets/varsity-logo-color.png" alt="Flymatas Aviation Varsity" style={{ "height": "64px", "width": "auto" }} />
            <div style={{ "textAlign": "right", "fontFamily": "'Martian Mono', monospace", "fontSize": "11px", "letterSpacing": ".02em", "color": "#4B5B8C", "lineHeight": "1.8" }}>
              CERTIFICATE ID
              <br />
              <span style={{ "color": "#0B1A4D", "fontSize": "14px", "fontWeight": "600" }}>
                {C ? C.code : 'FAV-TAM-[0000]'}
              </span>
            </div>
          </div>
          <div style={{ "position": "relative", "display": "flex", "flexDirection": "column", "gap": "14px" }}>
            <span style={{ "fontFamily": "'Martian Mono', monospace", "fontSize": "13px", "color": "#255BD9", "letterSpacing": ".04em" }}>
              CERTIFICATE OF COMPLETION
            </span>
            <span style={{ "fontSize": "20px", "color": "#4B5B8C" }}>
              This certifies that
            </span>
            <span style={{ "fontSize": "76px", "fontWeight": "700", "letterSpacing": "-.03em", "lineHeight": "1" }}>
              {C ? C.holder : '[Student Name]'}
            </span>
            <span style={{ "fontSize": "20px", "color": "#4B5B8C", "maxWidth": "760px", "lineHeight": "1.5" }}>
              {C ? 'has successfully completed the Flymatas Aviation Varsity course' : 'has successfully completed the 12-week professional programme in'}
            </span>
            <span style={{ "fontSize": "40px", "fontWeight": "700", "letterSpacing": "-.02em", "color": "#255BD9" }}>
              {C ? C.course : 'Travel Agency Management'}
            </span>
          </div>
          <div style={{ "position": "relative", "display": "flex", "justifyContent": "space-between", "alignItems": "flex-end", "gap": "32px" }}>
            <div style={{ "display": "flex", "gap": "56px" }}>
              <div style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "minWidth": "200px" }}>
                <span style={{ "fontSize": "30px", "fontStyle": "italic", "fontWeight": "600", "color": "#0B1A4D" }}>
                  Ayorinde Alex
                </span>
                <span style={{ "borderTop": "1.5px solid #0B1A4D", "paddingTop": "8px", "fontSize": "14px", "color": "#4B5B8C" }}>
                  Founder, Flymatas
                </span>
              </div>
              <div style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "minWidth": "200px" }}>
                <span style={{ "fontSize": "30px", "fontStyle": "italic", "fontWeight": "600", "color": "#0B1A4D" }}>
                  {C ? (C.lead || 'Varsity Faculty') : '[Name]'}
                </span>
                <span style={{ "borderTop": "1.5px solid #0B1A4D", "paddingTop": "8px", "fontSize": "14px", "color": "#4B5B8C" }}>
                  {C?.leadTitle || 'Programme Lead'}
                </span>
              </div>
            </div>
            <div style={{ "display": "flex", "alignItems": "center", "gap": "18px" }}>
              <div style={{ "textAlign": "right", "fontSize": "14px", "color": "#4B5B8C", "lineHeight": "1.6" }}>
                {C ? `Issued ${C.issued}` : 'Issued [DATE]'}
                <br />
                Flymatas Aviation Varsity
                <br />
                Verify at flymatasvarsity.com
              </div>
              <div aria-hidden="true" style={{ "width": "112px", "height": "112px", "borderRadius": "50%", "background": "conic-gradient(from 0deg, #255BD9, #2CCBF5, #255BD9)", "display": "grid", "placeItems": "center" }}>
                <div style={{ "width": "92px", "height": "92px", "borderRadius": "50%", "background": "#0B1A4D", "color": "#FDFDFA", "display": "grid", "placeItems": "center", "textAlign": "center", "fontFamily": "'Martian Mono', monospace", "fontSize": "9px", "lineHeight": "1.5" }}>
                  FLYMATAS
                  <br />
                  <span style={{ "fontSize": "18px", "fontFamily": "Outfit, sans-serif", "fontWeight": "700" }}>
                    FAV
                  </span>
                  <br />
                  CERTIFIED
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
  if (!props.framed) return body;
  return (
    <div style={{ "minHeight": "100vh", "background": "#E9EEF8", "padding": "24px 12px", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "16px" }}>
      <style>{`.cert-scale{width:1123px;transform-origin:top center}@media (max-width:1160px){.cert-scale{transform:scale(calc((100vw - 24px) / 1123px));margin-bottom:calc((100vw - 24px) / 1123 * 794px - 794px)}}@media print{@page{size:A4 landscape;margin:0}.cert-bar{display:none !important}body{background:#fff}.cert-scale{transform:none !important;margin:0 !important}}`}</style>
      <div className="cert-bar" style={{ "display": "flex", "gap": "10px", "flexWrap": "wrap", "justifyContent": "center" }}>
        <a className="btn btn-ghost" href={props.backHref || '/dashboard'} style={{ "background": "#fff", "color": "#0B1A4D" }}>Back</a>
        <button type="button" className="btn btn-cyan" onClick={() => window.print()} style={{ "border": 0, "cursor": "pointer" }}>Print or save as PDF</button>
        {C ? <a className="btn btn-ghost" href={`/verify?code=${encodeURIComponent(C.code)}`} style={{ "background": "#fff", "color": "#0B1A4D" }}>Verify link</a> : null}
      </div>
      <div className="cert-scale">{body}</div>
    </div>
  );
}