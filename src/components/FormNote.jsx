'use client';

// Inline result line for a form action: { error } in pink, { message } in green.
export default function FormNote({ state, style }) {
  if (!state || (!state.error && !state.message)) return null;
  const bad = Boolean(state.error);
  return (
    <p
      role={bad ? 'alert' : 'status'}
      style={{
        margin: 0,
        padding: '12px 14px',
        borderRadius: '10px',
        fontSize: '14px',
        lineHeight: 1.45,
        background: bad ? 'rgba(253,104,134,.12)' : 'rgba(37,211,102,.12)',
        color: bad ? '#C23559' : '#11804A',
        border: `1px solid ${bad ? 'rgba(253,104,134,.4)' : 'rgba(37,211,102,.4)'}`,
        ...style,
      }}
    >
      {state.error || state.message}
    </p>
  );
}
