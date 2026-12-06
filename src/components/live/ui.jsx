'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';

// Small building blocks for the live tutor and admin panels, using the design's own classes
// (.chips, .panel, .tbl, .flap, .btn, .input, .lbl) so they match the screens around them.

export function Tabs({ tabs, value, onChange, children }) {
  return (
    <div role="tablist" className="chips">
      {tabs.map(([k, label, count]) => {
        const on = value === k;
        return (
          <button key={k} type="button" role="tab" aria-selected={on ? 'true' : 'false'} onClick={() => onChange(k)}
            style={{ background: on ? 'var(--inv)' : 'transparent', color: on ? 'var(--inv-fg)' : 'var(--mut)', borderColor: on ? 'var(--inv)' : 'var(--line)' }}>
            <span aria-hidden="true" style={{ width: 7, height: 7, borderRadius: '50%', background: on ? 'var(--rc)' : 'var(--line)' }} />
            {label}
            {count != null ? <span style={{ opacity: 0.7 }}> · {count}</span> : null}
          </button>
        );
      })}
      {children}
    </div>
  );
}

export function Panel({ children, style, title, right }) {
  return (
    <div className="panel" style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 14, ...style }}>
      {title || right ? (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          {title ? <h2 className="h" style={{ fontSize: 24, margin: 0 }}>{title}</h2> : <span />}
          {right}
        </div>
      ) : null}
      {children}
    </div>
  );
}

export function Table({ cols, rows, empty = 'Nothing here yet.' }) {
  if (!rows.length) return <p className="muted" style={{ margin: '6px 0' }}>{empty}</p>;
  return (
    <div style={{ overflowX: 'auto', margin: '-6px 0' }}>
      <table className="tbl">
        <thead>
          <tr>{cols.map((c, i) => <th key={i} scope="col">{c}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r.key ?? i}>{r.cells.map((c, j) => <td key={j}>{c}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export const Flap = ({ color, children }) => <span className="flap" style={{ color }}>{children}</span>;
export const Mono = ({ children, style, className = '' }) => <span className={`mono ${className}`} style={style}>{children}</span>;

export function Stat({ label, value, sub, color = 'var(--ink)' }) {
  return (
    <div className="panel" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 6 }}>
      <span className="mono muted">{label}</span>
      <span className="h" style={{ fontSize: 34, color }}>{value}</span>
      {sub ? <span className="muted" style={{ fontSize: 13 }}>{sub}</span> : null}
    </div>
  );
}

export function Field({ label, id, children, wide }) {
  return (
    <div style={wide ? { gridColumn: '1 / -1' } : undefined}>
      <label className="lbl" htmlFor={id}>{label}</label>
      {children}
    </div>
  );
}

// Runs a server action, shows its error, then refreshes the page's server data.
export function useRun() {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [note, setNote] = useState(null);
  const run = (fn, okMsg) =>
    start(async () => {
      setNote(null);
      const r = await fn();
      if (r?.error) setNote({ error: r.error });
      else {
        if (okMsg) setNote({ message: okMsg });
        router.refresh();
      }
    });
  return { run, pending, note, setNote };
}

export function Btn({ children, kind = 'ghost', small = true, style, ...rest }) {
  return (
    <button type="button" className={`btn btn-${kind}${small ? ' btn-sm' : ''}`} style={{ cursor: 'pointer', ...(kind === 'cyan' ? { border: 0 } : {}), ...style }} {...rest}>
      {children}
    </button>
  );
}

export const grid = (min = 220) => ({ display: 'grid', gridTemplateColumns: `repeat(auto-fit, minmax(min(${min}px, 100%), 1fr))`, gap: 14 });
