'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import FormNote from '@/components/FormNote';
import { Tabs, Panel, Table, Flap, Mono, Stat, Field, Btn, useRun, grid } from '@/components/live/ui';
import {
  confirmOrder, rejectOrder, proofLink, setCourseStatus, setFeatured, assignTutor, setUserRole,
  reviewApplication, enrolManually, setMessageStatus, saveCoupon, toggleCoupon, savePost, deletePost,
  savePayout, markPayoutPaid, saveSetting,
} from '@/app/actions/admin';

const naira = (n) => `₦${Math.round(Number(n) || 0).toLocaleString('en-NG')}`;
const dollars = (n) => `$${Number(n || 0).toFixed(2)}`;
const COURSE_STATUS = { draft: ['Draft', '#8A90A0'], pending: ['Pending review', '#F5B82C'], published: ['Published', '#2CCBF5'], archived: ['Archived', '#FD6886'] };
const search = (q, ...fields) => !q || fields.some((f) => String(f || '').toLowerCase().includes(q.toLowerCase()));

function SearchBox({ value, onChange, placeholder = 'Search' }) {
  return (
    <input className="input" type="search" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
      aria-label={placeholder} style={{ maxWidth: 260, minHeight: 44, marginLeft: 'auto' }} />
  );
}

// ───────────────── Orders: confirm bank transfers ─────────────────
function OrderActions({ o, run, pending }) {
  const viewProof = async () => {
    const r = await proofLink(o.proof);
    if (r.url) window.open(r.url, '_blank', 'noopener');
    else alert(r.error);
  };
  return (
    <span style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {o.proof ? <Btn onClick={viewProof}>Receipt</Btn> : null}
      {['pending', 'awaiting_confirmation'].includes(o.status) ? (
        <>
          <Btn kind="cyan" disabled={pending} onClick={() => confirm(`Confirm ${o.amount} for ${o.ref} and unlock the course?`) && run(() => confirmOrder(o.id), `${o.ref} confirmed.`)}>Confirm</Btn>
          <Btn disabled={pending} onClick={() => { const n = prompt('Reason (sent to the buyer):', 'We could not find this payment in our account.'); if (n !== null) run(() => rejectOrder(o.id, n), `${o.ref} rejected.`); }}>Reject</Btn>
        </>
      ) : null}
    </span>
  );
}

function OrdersTable({ orders, run, pending, compact }) {
  return (
    <Table
      cols={compact ? ['Order', 'Buyer', 'Amount', 'Status', ''] : ['Order', 'Buyer', 'Course', 'Amount', 'Paid by', 'Status', 'Date', '']}
      empty="No orders here."
      rows={orders.map((o) => ({
        key: o.id,
        cells: compact
          ? [<Mono key="r">{o.ref}</Mono>, o.buyer, <strong key="a">{o.amount}</strong>, <Flap key="s" color={o.color}>{o.statusLabel}</Flap>, <OrderActions key="x" o={o} run={run} pending={pending} />]
          : [<Mono key="r">{o.ref}</Mono>, <span key="b">{o.buyer}<br /><span className="muted" style={{ fontSize: 12 }}>{o.email}</span></span>, <Mono key="c">{o.courses}</Mono>, <strong key="a">{o.amount}</strong>, o.payer || '—', <Flap key="s" color={o.color}>{o.statusLabel}</Flap>, o.date, <OrderActions key="x" o={o} run={run} pending={pending} />],
      }))}
    />
  );
}

export function AdminOrdersLive({ orders, payouts, tutors }) {
  const [tab, setTab] = useState('waiting');
  const [q, setQ] = useState('');
  const { run, pending, note } = useRun();
  const [pf, setPf] = useState({ tutorId: '', amount: '', currency: 'ngn', period: '' });
  const lists = {
    waiting: orders.filter((o) => o.status === 'awaiting_confirmation'),
    unpaid: orders.filter((o) => o.status === 'pending'),
    all: orders,
  };
  return (
    <>
      <Tabs tabs={[['waiting', 'Check payment', lists.waiting.length], ['unpaid', 'Not paid yet', lists.unpaid.length], ['all', 'All orders'], ['payouts', 'Tutor payouts']]} value={tab} onChange={setTab}>
        {tab !== 'payouts' ? <SearchBox value={q} onChange={setQ} placeholder="Order, name or email" /> : null}
      </Tabs>
      <FormNote state={note} />
      {tab !== 'payouts' ? (
        <Panel>
          <OrdersTable orders={lists[tab].filter((o) => search(q, o.ref, o.buyer, o.email, o.courses))} run={run} pending={pending} />
        </Panel>
      ) : (
        <>
          <Panel title="Schedule a payout">
            <div style={grid(180)}>
              <Field label="Tutor" id="po-t">
                <select id="po-t" className="input" value={pf.tutorId} onChange={(e) => setPf({ ...pf, tutorId: e.target.value })}>
                  <option value="">Choose…</option>
                  {tutors.map((t) => <option key={t.id} value={t.id}>{t.full_name || t.email}</option>)}
                </select>
              </Field>
              <Field label="Amount" id="po-a"><input id="po-a" className="input" type="number" min="1" value={pf.amount} onChange={(e) => setPf({ ...pf, amount: e.target.value })} /></Field>
              <Field label="Currency" id="po-c">
                <select id="po-c" className="input" value={pf.currency} onChange={(e) => setPf({ ...pf, currency: e.target.value })}><option value="ngn">Naira</option><option value="usd">Dollars</option></select>
              </Field>
              <Field label="Period" id="po-p"><input id="po-p" className="input" placeholder="December 2026" value={pf.period} onChange={(e) => setPf({ ...pf, period: e.target.value })} /></Field>
            </div>
            <Btn kind="cyan" small={false} disabled={pending} style={{ alignSelf: 'flex-start' }} onClick={() => run(() => savePayout(pf), 'Payout scheduled.')}>Save payout</Btn>
          </Panel>
          <Panel title="Payouts">
            <Table cols={['Tutor', 'Amount', 'Period', 'Status', 'Date', '']} empty="No payouts yet."
              rows={payouts.map((p) => ({ key: p.id, cells: [p.tutor, <strong key="a">{p.amount}</strong>, p.period, <Flap key="s" color={p.status === 'paid' ? '#2CCBF5' : '#F5B82C'}>{p.status === 'paid' ? 'Paid' : 'Scheduled'}</Flap>, p.date,
                p.status !== 'paid' ? <Btn key="b" disabled={pending} onClick={() => run(() => markPayoutPaid(p.id), 'Marked as paid.')}>Mark paid</Btn> : null] }))} />
          </Panel>
        </>
      )}
    </>
  );
}

// ───────────────── Overview ─────────────────
export function AdminOverviewLive({ stats, waiting, messages, pending: pendingCourses }) {
  const { run, pending, note } = useRun();
  const [open, setOpen] = useState(null);
  return (
    <>
      <div style={grid(170)}>
        <Stat label="Students" value={stats.students ?? 0} />
        <Stat label="Courses live" value={stats.courses_live ?? 0} sub={`${stats.courses_pending ?? 0} waiting for review`} />
        <Stat label="Revenue" value={naira(stats.revenue_ngn)} sub={`+ ${dollars(stats.revenue_usd)}`} color="#22B573" />
        <Stat label="Payments to check" value={stats.orders_waiting ?? 0} color={stats.orders_waiting ? '#F5B82C' : 'var(--ink)'} />
        <Stat label="Enrolments" value={stats.enrollments ?? 0} sub={`${stats.certificates ?? 0} certificates`} />
        <Stat label="Tutor applications" value={stats.applications ?? 0} sub={`${stats.tutors ?? 0} tutors`} />
      </div>
      <FormNote state={note} />
      <div style={grid(420)}>
        <Panel title="Orders to handle" right={<Link href="/admin/orders" className="muted" style={{ fontSize: 14 }}>All orders</Link>}>
          <OrdersTable orders={waiting} run={run} pending={pending} compact />
        </Panel>
        <Panel title="Courses to review" right={<Link href="/admin/courses" className="muted" style={{ fontSize: 14 }}>All courses</Link>}>
          <Table cols={['Course', 'Tutor', '']} empty="Nothing waiting."
            rows={pendingCourses.map((c) => ({ key: c.id, cells: [<span key="t"><Mono>{c.code}</Mono><br />{c.title}</span>, c.tutor, <Link key="l" className="btn btn-ghost btn-sm" href="/admin/courses">Review</Link>] }))} />
        </Panel>
      </div>
      <Panel title={`Messages${stats.messages ? ` · ${stats.messages} new` : ''}`}>
        <Table cols={['From', 'Topic', 'Date', 'Status', '']} empty="No messages yet."
          rows={messages.map((m) => ({
            key: m.id,
            cells: [
              <span key="f">{m.name}<br /><a href={`mailto:${m.email}`} style={{ fontSize: 12 }}>{m.email}</a></span>,
              <span key="t">{m.subject || '—'}{open === m.id ? <span style={{ display: 'block', marginTop: 8, whiteSpace: 'pre-wrap', maxWidth: 520, color: 'var(--fg)' }}>{m.message}</span> : null}</span>,
              m.date,
              <Flap key="s" color={m.status === 'new' ? '#F5B82C' : m.status === 'replied' ? '#2CCBF5' : '#8A90A0'}>{m.status}</Flap>,
              <span key="a" style={{ display: 'flex', gap: 6 }}>
                <Btn onClick={() => { setOpen(open === m.id ? null : m.id); if (m.status === 'new') run(() => setMessageStatus(m.id, 'read')); }}>{open === m.id ? 'Hide' : 'Read'}</Btn>
                <a className="btn btn-ghost btn-sm" href={`mailto:${m.email}?subject=${encodeURIComponent('Re: ' + (m.subject || 'your message'))}`} onClick={() => run(() => setMessageStatus(m.id, 'replied'))}>Reply</a>
              </span>,
            ],
          }))} />
      </Panel>
    </>
  );
}

// ───────────────── Courses: review, publish, assign ─────────────────
export function AdminCoursesLive({ courses, tutors }) {
  const [tab, setTab] = useState('pending');
  const [q, setQ] = useState('');
  const { run, pending, note } = useRun();
  const shown = courses.filter((c) => (tab === 'all' || c.status === tab) && search(q, c.code, c.title, c.tutor));
  const count = (s) => courses.filter((c) => c.status === s).length;
  return (
    <>
      <Tabs tabs={[['pending', 'Pending review', count('pending')], ['published', 'Published', count('published')], ['draft', 'Drafts', count('draft')], ['archived', 'Archived'], ['all', 'All courses', courses.length]]} value={tab} onChange={setTab}>
        <SearchBox value={q} onChange={setQ} placeholder="Code, title or tutor" />
      </Tabs>
      <FormNote state={note} />
      <Panel right={<Link className="btn btn-cyan btn-sm" href="/tutor/builder?new=1" style={{ border: 0 }}>New course</Link>}>
        <Table cols={['Course', 'Tutor', 'Lessons', 'Learners', 'Price', 'Status', '']} empty="No courses here."
          rows={shown.map((c) => ({
            key: c.id,
            cells: [
              <span key="t"><Mono>{c.code}</Mono>{c.featured ? <Mono style={{ color: '#F5B82C' }}> · Featured</Mono> : null}<br /><Link href={`/courses/detail?c=${encodeURIComponent(c.slug)}`}>{c.title}</Link>{c.note ? <span className="muted" style={{ display: 'block', fontSize: 12 }}>Note: {c.note}</span> : null}</span>,
              <select key="tu" className="input" aria-label="Tutor" value={c.tutorId || ''} disabled={pending} onChange={(e) => run(() => assignTutor(c.id, e.target.value), 'Tutor updated.')} style={{ minHeight: 40, minWidth: 150 }}>
                <option value="">Faculty (none)</option>
                {tutors.map((t) => <option key={t.id} value={t.id}>{t.full_name || t.email}</option>)}
              </select>,
              c.lessons, c.learners, c.price,
              <Flap key="s" color={COURSE_STATUS[c.status][1]}>{COURSE_STATUS[c.status][0]}</Flap>,
              <span key="a" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                <Link className="btn btn-ghost btn-sm" href={`/tutor/builder?c=${encodeURIComponent(c.slug)}`}>Edit</Link>
                {c.status !== 'published' ? <Btn kind="cyan" disabled={pending} onClick={() => run(() => setCourseStatus(c.id, 'published'), `${c.code} published.`)}>Publish</Btn> : null}
                {c.status === 'pending' ? <Btn disabled={pending} onClick={() => { const n = prompt('What should the tutor change?'); if (n) run(() => setCourseStatus(c.id, 'draft', n), 'Sent back to the tutor.'); }}>Send back</Btn> : null}
                {c.status === 'published' ? <Btn disabled={pending} onClick={() => run(() => setFeatured(c.id, !c.featured))}>{c.featured ? 'Unfeature' : 'Feature'}</Btn> : null}
                {c.status === 'published' ? <Btn disabled={pending} onClick={() => confirm(`Hide ${c.code} from the site? Enrolled students keep access.`) && run(() => setCourseStatus(c.id, 'archived'), 'Archived.')}>Archive</Btn> : null}
              </span>,
            ],
          }))} />
      </Panel>
    </>
  );
}

// ───────────────── Users ─────────────────
export function AdminUsersLive({ apps, people, courses }) {
  const [tab, setTab] = useState(apps.some((a) => a.status === 'pending') ? 'apps' : 'student');
  const [q, setQ] = useState('');
  const [enrol, setEnrol] = useState({ email: '', course: '' });
  const { run, pending, note } = useRun();
  const byRole = (r) => people.filter((p) => p.role === r);
  return (
    <>
      <Tabs tabs={[['apps', 'Instructor applications', apps.filter((a) => a.status === 'pending').length], ['student', 'Students', byRole('student').length], ['tutor', 'Instructors', byRole('tutor').length], ['admin', 'Admins', byRole('admin').length]]} value={tab} onChange={setTab}>
        <SearchBox value={q} onChange={setQ} placeholder="Name or email" />
      </Tabs>
      <FormNote state={note} />
      {tab === 'apps' ? (
        <Panel>
          <Table cols={['Applicant', 'Area', 'Experience', 'Date', 'Status', '']} empty="No applications yet."
            rows={apps.filter((a) => search(q, a.name, a.email)).map((a) => ({
              key: a.id,
              cells: [
                <span key="n">{a.name}<br /><a href={`mailto:${a.email}`} style={{ fontSize: 12 }}>{a.email}</a></span>,
                a.expertise || '—',
                <span key="e" style={{ display: 'block', maxWidth: 360, whiteSpace: 'pre-wrap', fontSize: 14 }}>{a.course_idea || '—'}</span>,
                a.date,
                <Flap key="s" color={a.status === 'approved' ? '#2CCBF5' : a.status === 'rejected' ? '#FD6886' : '#F5B82C'}>{a.status}</Flap>,
                a.status === 'pending' ? (
                  <span key="x" style={{ display: 'flex', gap: 6 }}>
                    <Btn kind="cyan" disabled={pending} onClick={() => run(() => reviewApplication(a.id, true), `${a.name} approved.`)}>Approve</Btn>
                    <Btn disabled={pending} onClick={() => run(() => reviewApplication(a.id, false), 'Declined.')}>Decline</Btn>
                  </span>
                ) : null,
              ],
            }))} />
        </Panel>
      ) : (
        <>
          <Panel>
            <Table cols={['Name', 'Email', 'Phone', 'Joined', 'Role']} empty="Nobody here yet."
              rows={byRole(tab).filter((p) => search(q, p.full_name, p.email, p.phone)).map((p) => ({
                key: p.id,
                cells: [p.full_name || '—', <a key="e" href={`mailto:${p.email}`}>{p.email}</a>, p.phone || '—', p.date,
                  <select key="r" className="input" aria-label="Role" value={p.role} disabled={pending} style={{ minHeight: 40 }}
                    onChange={(e) => confirm(`Make ${p.full_name || p.email} a ${e.target.value}?`) && run(() => setUserRole(p.id, e.target.value), 'Role updated.')}>
                    <option value="student">Student</option><option value="tutor">Tutor</option><option value="admin">Admin</option>
                  </select>],
              }))} />
          </Panel>
          {tab === 'student' ? (
            <Panel title="Enrol a student by hand" style={{ maxWidth: 760 }}>
              <p className="muted" style={{ margin: 0, fontSize: 14 }}>For payments taken outside the website. The student must already have an account.</p>
              <div style={grid(220)}>
                <Field label="Student email" id="en-e"><input id="en-e" className="input" type="email" value={enrol.email} onChange={(e) => setEnrol({ ...enrol, email: e.target.value })} /></Field>
                <Field label="Course" id="en-c">
                  <select id="en-c" className="input" value={enrol.course} onChange={(e) => setEnrol({ ...enrol, course: e.target.value })}>
                    <option value="">Choose…</option>
                    {courses.map((c) => <option key={c.id} value={c.id}>{c.code} · {c.title}</option>)}
                  </select>
                </Field>
              </div>
              <Btn kind="cyan" small={false} disabled={pending || !enrol.email || !enrol.course} style={{ alignSelf: 'flex-start' }} onClick={() => run(() => enrolManually(enrol.email, enrol.course), 'Enrolled.')}>Enrol</Btn>
            </Panel>
          ) : null}
        </>
      )}
    </>
  );
}

// ───────────────── Marketing: coupons, blog, newsletter ─────────────────
const EMPTY_POST = { id: null, title: '', tag: '', excerpt: '', body: '', publish: true };

export function AdminMarketingLive({ coupons, posts, subs }) {
  const [tab, setTab] = useState('coupons');
  const { run, pending, note } = useRun();
  const [cf, setCf] = useState({ code: '', percent: '10', maxUses: '', expires: '' });
  const [post, setPost] = useState(EMPTY_POST);
  const csv = useMemo(() => 'email,name,source,joined\n' + subs.filter((x) => !x.unsubscribed_at).map((x) => [x.email, x.name || '', x.source || '', x.created_at].join(',')).join('\n'), [subs]);
  return (
    <>
      <Tabs tabs={[['coupons', 'Coupons', coupons.length], ['blog', 'Blog posts', posts.length], ['news', 'Newsletter', subs.length]]} value={tab} onChange={setTab} />
      <FormNote state={note} />
      {tab === 'coupons' ? (
        <>
          <Panel title="New coupon" style={{ maxWidth: 900 }}>
            <div style={grid(160)}>
              <Field label="Code" id="cp-c"><input id="cp-c" className="input" value={cf.code} placeholder="FLYMATAS10" onChange={(e) => setCf({ ...cf, code: e.target.value.toUpperCase() })} /></Field>
              <Field label="% off" id="cp-p"><input id="cp-p" className="input" type="number" min="1" max="100" value={cf.percent} onChange={(e) => setCf({ ...cf, percent: e.target.value })} /></Field>
              <Field label="Max uses (optional)" id="cp-m"><input id="cp-m" className="input" type="number" min="1" value={cf.maxUses} onChange={(e) => setCf({ ...cf, maxUses: e.target.value })} /></Field>
              <Field label="Expires (optional)" id="cp-x"><input id="cp-x" className="input" type="date" value={cf.expires} onChange={(e) => setCf({ ...cf, expires: e.target.value })} /></Field>
            </div>
            <Btn kind="cyan" small={false} disabled={pending} style={{ alignSelf: 'flex-start' }} onClick={() => run(() => saveCoupon(cf), 'Coupon saved.')}>Save coupon</Btn>
          </Panel>
          <Panel>
            <Table cols={['Code', 'Discount', 'Used', 'Expires', 'Status', '']} empty="No coupons yet."
              rows={coupons.map((c) => ({ key: c.code, cells: [<Mono key="c">{c.code}</Mono>, `${c.percent_off}%`, `${c.used_count}${c.max_uses ? ` / ${c.max_uses}` : ''}`, c.expires,
                <Flap key="s" color={c.active ? '#2CCBF5' : '#8A90A0'}>{c.active ? 'Active' : 'Off'}</Flap>,
                <Btn key="b" disabled={pending} onClick={() => run(() => toggleCoupon(c.code, !c.active))}>{c.active ? 'Turn off' : 'Turn on'}</Btn>] }))} />
          </Panel>
        </>
      ) : tab === 'blog' ? (
        <>
          <Panel title={post.id ? 'Edit post' : 'New post'}>
            <div style={grid(220)}>
              <Field label="Title" id="bp-t" wide><input id="bp-t" className="input" value={post.title} onChange={(e) => setPost({ ...post, title: e.target.value })} /></Field>
              <Field label="Tag" id="bp-g"><input id="bp-g" className="input" value={post.tag} placeholder="Visa" onChange={(e) => setPost({ ...post, tag: e.target.value })} /></Field>
              <Field label="Short summary" id="bp-x"><input id="bp-x" className="input" value={post.excerpt} onChange={(e) => setPost({ ...post, excerpt: e.target.value })} /></Field>
              <Field label="Post (leave a blank line between paragraphs)" id="bp-b" wide>
                <textarea id="bp-b" className="input" rows={10} value={post.body} onChange={(e) => setPost({ ...post, body: e.target.value })} style={{ padding: '12px 16px' }} />
              </Field>
            </div>
            <label style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <input type="checkbox" checked={post.publish} onChange={(e) => setPost({ ...post, publish: e.target.checked })} style={{ width: 18, height: 18, accentColor: '#2CCBF5' }} /> Publish on the blog
            </label>
            <span style={{ display: 'flex', gap: 8 }}>
              <Btn kind="cyan" small={false} disabled={pending} onClick={() => run(async () => { const r = await savePost(post); if (!r.error) setPost(EMPTY_POST); return r; }, 'Post saved.')}>Save post</Btn>
              {post.id ? <Btn small={false} onClick={() => setPost(EMPTY_POST)}>Cancel</Btn> : null}
            </span>
          </Panel>
          <Panel>
            <Table cols={['Title', 'Tag', 'Date', 'Status', '']} empty="No posts yet."
              rows={posts.map((p) => ({ key: p.id, cells: [<Link key="t" href={`/blog/${p.slug}`}>{p.title}</Link>, p.tag || '—', p.date,
                <Flap key="s" color={p.status === 'published' ? '#2CCBF5' : '#8A90A0'}>{p.status}</Flap>,
                <span key="a" style={{ display: 'flex', gap: 6 }}>
                  <Btn onClick={() => { setPost({ id: p.id, title: p.title, tag: p.tag || '', excerpt: p.excerpt || '', body: p.body || '', publish: p.status === 'published', slug: p.slug, published_at: p.published_at }); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Edit</Btn>
                  <Btn disabled={pending} onClick={() => confirm('Delete this post?') && run(() => deletePost(p.id), 'Deleted.')}>Delete</Btn>
                </span>] }))} />
          </Panel>
        </>
      ) : (
        <Panel title={`${subs.filter((x) => !x.unsubscribed_at).length} subscribers`}
          right={<a className="btn btn-ghost btn-sm" download="varsity-subscribers.csv" href={`data:text/csv;charset=utf-8,${encodeURIComponent(csv)}`}>Download CSV</a>}>
          <Table cols={['Email', 'Source', 'Joined']} empty="No subscribers yet."
            rows={subs.map((x) => ({ key: x.email, cells: [x.email, x.source || '—', x.date] }))} />
        </Panel>
      )}
    </>
  );
}

// ───────────────── Settings ─────────────────
export function AdminSettingsLive({ settings, admins }) {
  const [tab, setTab] = useState('pay');
  const { run, pending, note } = useRun();
  const [bank, setBank] = useState(settings.bank || {});
  const [fx, setFx] = useState(settings.exchange?.usd_to_ngn ?? 1600);
  const [share, setShare] = useState(settings.payouts?.tutor_share_percent ?? 70);
  const [contact, setContact] = useState({ email: '', whatsapp: '', ...(settings.contact || {}), phones: (settings.contact?.phones || []).join(', ') });
  const [cert, setCert] = useState({ lead_name: '', lead_title: 'Programme Lead', ...(settings.certificate || {}) });
  const input = (obj, set, key, props = {}) => <input className="input" value={obj[key] ?? ''} onChange={(e) => set({ ...obj, [key]: e.target.value })} {...props} />;
  return (
    <>
      <Tabs tabs={[['pay', 'Payments'], ['general', 'Contact'], ['cert', 'Certificates'], ['team', 'Admin team']]} value={tab} onChange={setTab} />
      <FormNote state={note} />
      {tab === 'pay' ? (
        <>
          <Panel title="Bank account for transfers" style={{ maxWidth: 900 }}>
            <p className="muted" style={{ margin: 0, fontSize: 14 }}>Shown at checkout and in the order email.</p>
            <div style={grid(220)}>
              <Field label="Bank" id="s-bn">{input(bank, setBank, 'bank_name', { id: 's-bn' })}</Field>
              <Field label="Account name" id="s-an">{input(bank, setBank, 'account_name', { id: 's-an' })}</Field>
              <Field label="Account number" id="s-ac">{input(bank, setBank, 'account_number', { id: 's-ac', inputMode: 'numeric' })}</Field>
              <Field label="Note for dollar payments" id="s-us" wide>{input(bank, setBank, 'usd_note', { id: 's-us' })}</Field>
            </div>
            <Btn kind="cyan" small={false} disabled={pending} style={{ alignSelf: 'flex-start' }} onClick={() => run(() => saveSetting('bank', bank), 'Bank details saved.')}>Save bank details</Btn>
          </Panel>
          <Panel title="Prices and tutor share" style={{ maxWidth: 900 }}>
            <div style={grid(220)}>
              <Field label="₦ per $1 (for courses without a naira price)" id="s-fx"><input id="s-fx" className="input" type="number" min="1" value={fx} onChange={(e) => setFx(e.target.value)} /></Field>
              <Field label="Tutor share of each sale (%)" id="s-sh"><input id="s-sh" className="input" type="number" min="0" max="100" value={share} onChange={(e) => setShare(e.target.value)} /></Field>
            </div>
            <Btn kind="cyan" small={false} disabled={pending} style={{ alignSelf: 'flex-start' }} onClick={() => run(async () => { const a = await saveSetting('exchange', { usd_to_ngn: Number(fx) }); return a.error ? a : saveSetting('payouts', { tutor_share_percent: Number(share) }); }, 'Saved.')}>Save</Btn>
          </Panel>
        </>
      ) : tab === 'general' ? (
        <Panel title="Contact details" style={{ maxWidth: 900 }}>
          <div style={grid(220)}>
            <Field label="Email" id="s-em">{input(contact, setContact, 'email', { id: 's-em', type: 'email' })}</Field>
            <Field label="WhatsApp" id="s-wa">{input(contact, setContact, 'whatsapp', { id: 's-wa' })}</Field>
            <Field label="Phone numbers (comma separated)" id="s-ph" wide>{input(contact, setContact, 'phones', { id: 's-ph' })}</Field>
          </div>
          <p className="muted" style={{ margin: 0, fontSize: 13 }}>Admin alerts go to the address in the ADMIN_NOTIFY_EMAIL setting on the server.</p>
          <Btn kind="cyan" small={false} disabled={pending} style={{ alignSelf: 'flex-start' }} onClick={() => run(() => saveSetting('contact', { ...contact, phones: contact.phones.split(',').map((x) => x.trim()).filter(Boolean) }), 'Saved.')}>Save</Btn>
        </Panel>
      ) : tab === 'cert' ? (
        <Panel title="Certificate signature" style={{ maxWidth: 900 }}>
          <p className="muted" style={{ margin: 0, fontSize: 14 }}>The second signature on every certificate. The founder signature stays as Ayorinde Alex.</p>
          <div style={grid(220)}>
            <Field label="Name" id="s-ln">{input(cert, setCert, 'lead_name', { id: 's-ln' })}</Field>
            <Field label="Title" id="s-lt">{input(cert, setCert, 'lead_title', { id: 's-lt' })}</Field>
          </div>
          <Btn kind="cyan" small={false} disabled={pending} style={{ alignSelf: 'flex-start' }} onClick={() => run(() => saveSetting('certificate', cert), 'Saved.')}>Save</Btn>
        </Panel>
      ) : (
        <Panel title="Admins" style={{ maxWidth: 900 }}>
          <Table cols={['Name', 'Email']} rows={admins.map((a) => ({ key: a.id, cells: [a.full_name || '—', a.email] }))} />
          <p className="muted" style={{ margin: 0, fontSize: 14 }}>To add an admin, ask them to sign up, then change their role under Users.</p>
        </Panel>
      )}
    </>
  );
}
