'use client';

import { useActionState } from 'react';
import Link from 'next/link';
import FormNote from '@/components/FormNote';

// A small centred card in the Varsity style, for one-off forms (password reset and the like).
export default function SimpleForm({ title, accent, intro, action, fields, submit, busyLabel }) {
  const [state, formAction, busy] = useActionState(action, null);
  return (
    <div className="th" data-theme="light" style={{ minHeight: '100vh', background: 'var(--bg)', color: 'var(--fg)', display: 'grid', placeItems: 'center', padding: '24px' }}>
      <form action={formAction} style={{ width: 'min(440px, 100%)', display: 'flex', flexDirection: 'column', gap: '16px', background: 'var(--card)', border: '1px solid var(--line)', borderRadius: '24px', padding: '32px' }}>
        <Link href="/" style={{ display: 'inline-flex' }}>
          <img src="/assets/varsity-logo-color.png" alt="Flymatas Aviation Varsity" style={{ height: '44px', width: 'auto' }} />
        </Link>
        <h1 className="h" style={{ fontSize: '32px', margin: 0 }}>
          {title} {accent ? <em className="acc">{accent}</em> : null}
        </h1>
        {intro ? <p style={{ margin: 0, color: 'var(--mut)' }}>{intro}</p> : null}
        {fields.map((f) => (
          <div key={f.name}>
            <label className="lbl" htmlFor={`f-${f.name}`}>{f.label}</label>
            <input id={`f-${f.name}`} className="input" {...f} label={undefined} />
          </div>
        ))}
        <FormNote state={state} />
        <button type="submit" className="btn btn-cyan" disabled={busy} style={{ border: 0, cursor: 'pointer' }}>
          {busy ? busyLabel || 'Saving…' : submit}
        </button>
      </form>
    </div>
  );
}
