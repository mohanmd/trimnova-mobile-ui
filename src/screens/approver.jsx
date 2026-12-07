import { useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { FileText, FilePlus2, GitCompare, Clock, ChevronRight, CheckCircle2, XCircle, Image, Search, Download, ShieldCheck } from 'lucide-react';
import { REVIEW_QUEUE, DECISIONS, waiting, validity, docChecks, publishGate, changedFields } from '../approverData';
import { inr } from '../data';
import { useStore } from '../store';
import { Screen, Card, Badge, Status, Chips, Field, KV, Notice, Kpi, ListItem, Empty } from '../ui';

const TABS = [
  { value: 'doc', label: 'Documents', icon: FileText },
  { value: 'listing', label: 'Listings', icon: FilePlus2 },
  { value: 'revision', label: 'Revisions', icon: GitCompare },
];

const SearchBar = ({ value, onChange, placeholder }) => (
  <div className="searchbar">
    <label className="search"><Search size={18} /><input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} aria-label={placeholder} /></label>
  </div>
);

const matches = (q, ...fields) => fields.join(' ').toLowerCase().includes(q.trim().toLowerCase());

export function ApproverQueue() {
  const { pendingReviews } = useStore();
  const [tab, setTab] = useState(() => sessionStorage.getItem('ilk-review-tab') || 'doc');
  const [q, setQ] = useState('');
  const pick = t => { setTab(t); sessionStorage.setItem('ilk-review-tab', t); };
  const count = kind => pendingReviews.filter(r => r.kind === kind).length;
  const list = pendingReviews.filter(r => r.kind === tab && matches(q, r.title, r.vendor, r.sku || '')).sort((a, b) => b.hours - a.hours);
  const oldest = Math.max(0, ...pendingReviews.map(r => r.hours));
  const TabIcon = TABS.find(t => t.value === tab).icon;

  return (
    <Screen title="Review queue" search={<SearchBar value={q} onChange={setQ} placeholder="Search item, SKU or vendor" />}>
      <p className="lead">Vendors submit; only you publish.</p>
      <div className="kpis">
        <Kpi label="Vendor documents" icon={FileText} value={count('doc')} cap="Pending review" />
        <Kpi label="New listings" icon={FilePlus2} value={count('listing')} cap="Not yet live" />
        <Kpi label="Revisions" icon={GitCompare} value={count('revision')} cap="Live version unchanged" />
        <Kpi label="Oldest waiting" icon={Clock} tone="red" value={waiting(oldest)} cap={`${pendingReviews.filter(r => r.hours > 48).length} item(s) over 48h`} />
      </div>
      <Chips value={tab} onChange={pick} options={TABS.map(t => ({ value: t.value, label: t.label, n: count(t.value) }))} />
      <div className="small muted bold">{list.length} waiting · oldest first</div>
      {list.length === 0 ? <Empty title="Nothing to review">{q ? 'No item matches your search.' : 'This queue is clear.'}</Empty> : (
        <div className="list">
          {list.map(r => (
            <ListItem key={r.id} icon={TabIcon} to={`/approver/review/${r.id}`}
              title={r.kind === 'doc' ? `${r.title} ${r.version}` : r.title}
              sub={<>
                <div>{r.vendor}{r.sku && ` · ${r.sku}`}</div>
                {r.kind === 'revision' && <div>{changedFields(r).join(', ')}</div>}
                <Badge tone={r.hours > 48 ? 'red' : 'amber'} icon={Clock}>{waiting(r.hours)}</Badge>
              </>}
              right={<ChevronRight size={18} />} />
          ))}
        </div>
      )}
    </Screen>
  );
}

const Checks = ({ title, items }) => (
  <Card title={title}>
    <ul className="checks">
      {items.map(c => (
        <li key={c.label} className={c.ok ? 'ok' : 'bad'}>
          {c.ok ? <CheckCircle2 size={18} aria-label="Passed" /> : <XCircle size={18} aria-label="Failed" />}
          <div><div className="bold small">{c.label}</div><div className="xs muted">{c.detail}</div></div>
        </li>
      ))}
    </ul>
  </Card>
);

const FieldValue = ({ field, value }) => {
  if (field === 'Price tiers') return <div className="stack-sm">{value.map(([range, base, buyer]) => <div key={range}>{range}: {inr(base)} → buyer {inr(buyer)}</div>)}</div>;
  if (Array.isArray(value)) return <div className="stack-sm">{value.map(v => <div key={v}>{v}</div>)}</div>;
  return value;
};

function Listing({ r }) {
  const [all, setAll] = useState(false);
  const revision = r.kind === 'revision';
  const changed = revision ? changedFields(r) : [];
  const fields = revision && !all ? changed : Object.keys(r.proposed);
  return (
    <>
      <Checks title="Publish gate" items={publishGate(r)} />
      {changed.includes('Proposed discount') && <Notice tone="info">The proposed discount is approved separately by Admin in Coupons. Publishing here does not activate it.</Notice>}
      <Card title={revision ? 'Old vs new' : 'Proposed listing'} right={revision && <button className="btn ghost sm" onClick={() => setAll(a => !a)}>{all ? 'Changed only' : 'All fields'}</button>}>
        {!revision && <div className="row" style={{ marginBottom: 12 }}>{[1, 2, 3].slice(0, parseInt(r.proposed.Photos, 10)).map(i => <div key={i} className="thumb" style={{ width: 72, height: 72 }}><Image size={20} /></div>)}</div>}
        <div className="fields">
          {fields.map(f => (
            <div key={f}>
              <div className="xs muted bold">{f}{revision && changed.includes(f) && <> <Badge tone="amber">Changed</Badge></>}</div>
              {revision && changed.includes(f) ? (
                <div className="diff">
                  <div className="old"><div className="xs bold">Live {r.from}</div><FieldValue field={f} value={r.live[f]} /></div>
                  <div className="new"><div className="xs bold">Proposed {r.version}</div><FieldValue field={f} value={r.proposed[f]} /></div>
                </div>
              ) : <div className="small"><FieldValue field={f} value={r.proposed[f]} /></div>}
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}

function Document({ r }) {
  return (
    <>
      <Card title="Document">
        <div className="docpreview">
          <div className="row between"><span className="xs bold">{r.docType}</span><ShieldCheck size={18} /></div>
          <div className="xs muted">Issued to</div>
          <div className="bold">{r.vendor}</div>
          <div className="mono small">{r.number}</div>
          <div className="xs muted">{r.file}</div>
        </div>
      </Card>
      <Card><KV rows={[['Vendor', r.vendor], ['Type', r.docType], ['Number', r.number], ['Validity', validity(r)], ['Version', r.version], ['Uploaded', r.uploaded]]} /></Card>
      <Checks title="Automatic checks" items={docChecks(r)} />
    </>
  );
}

export function ApproverReview() {
  const { id } = useParams();
  const { pendingReviews, decide, notify } = useStore();
  const nav = useNavigate();
  const [d, setD] = useState('');
  const [note, setNote] = useState('');
  const r = REVIEW_QUEUE.find(x => x.id === id);
  // Already decided or unknown: back to the queue
  if (!r || !pendingReviews.includes(r)) return <Navigate to="/approver" replace />;

  const isDoc = r.kind === 'doc';
  const blocked = !isDoc && publishGate(r).some(c => !c.ok);
  const approve = isDoc ? 'Approve' : 'Approve & Publish';
  const options = isDoc ? [approve, 'On Hold', 'Reject'] : [approve, 'Reject'];
  const needsNote = d && d !== approve;
  const ready = d && (!needsNote || note.trim());
  const hint = isDoc ? 'Decisions are final and recorded in the immutable history.'
    : r.kind === 'revision' ? `Rejecting keeps live ${r.from} unchanged.` : 'Rejected listings stay hidden from buyers.';

  const record = () => {
    const decision = d === 'Reject' ? 'Rejected' : d === 'On Hold' ? 'On Hold' : 'Approved';
    decide(r, decision, note.trim());
    notify(`${decision === 'Approved' && !isDoc ? 'Published' : decision} · vendor notified`);
    nav('/approver', { replace: true });
  };

  return (
    <Screen back="/approver" title={isDoc ? 'Document review' : r.kind === 'listing' ? 'New listing' : `Revision ${r.from} → ${r.version}`}
      cta={<button className={`btn block ${d === 'Reject' ? 'danger' : 'primary'}`} disabled={!ready} onClick={record}>{d ? `Record decision: ${d}` : 'Choose a decision'}</button>}>
      <div className="stack">
        <h1>{r.title}{isDoc && ` ${r.version}`}</h1>
        <div className="small muted">{r.vendor}{r.sku && ` · ${r.sku} · ${r.category}`}</div>
        <Badge tone={r.hours > 48 ? 'red' : 'amber'} icon={Clock}>Waiting {waiting(r.hours)}</Badge>
      </div>

      {isDoc ? <Document r={r} /> : <Listing r={r} />}

      <h2>Decision</h2>
      {blocked && <Notice tone="warn">Can't publish yet. Every gate check must pass. You can still reject with a reason, or wait for the vendor or Admin to fix the blocker.</Notice>}
      <div className="seg" role="group" aria-label="Decision">
        {options.map(o => <button key={o} className={d === o ? 'on' : ''} aria-pressed={d === o} disabled={blocked && o === approve} onClick={() => setD(o)}>{o}</button>)}
      </div>
      {needsNote && <Field label="Reason (required, shared with the vendor)"><textarea className="textarea" value={note} onChange={e => setNote(e.target.value)} placeholder="Say exactly what the vendor must fix" /></Field>}
      <p className="xs muted">{hint}</p>
    </Screen>
  );
}

const csv = rows => [['When', 'Vendor', 'Item', 'Version', 'Type', 'Decision', 'Reason / note', 'Reviewer'], ...rows.map(x => [x.at, x.vendor, x.ref, x.version, x.kind, x.decision, x.note, x.by])]
  .map(line => line.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\r\n');

const downloadCsv = rows => {
  const url = URL.createObjectURL(new Blob(['﻿', csv(rows)], { type: 'text/csv;charset=utf-8' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: 'decision-history.csv' });
  a.click();
  URL.revokeObjectURL(url);
};

export function ApproverHistory() {
  const { decided } = useStore();
  const [f, setF] = useState('All');
  const [q, setQ] = useState('');
  const all = [...decided, ...DECISIONS];
  const list = all.filter(x => (f === 'All' || x.kind === f) && matches(q, x.vendor, x.ref, x.by));
  const count = kind => all.filter(x => x.kind === kind).length;

  return (
    <Screen title="Decision history" search={<SearchBar value={q} onChange={setQ} placeholder="Search vendor, item, reviewer" />}
      actions={<><div className="spacer" /><button className="icon-btn" aria-label="Export to Excel (CSV)" onClick={() => downloadCsv(list)}><Download size={19} /></button></>}>
      <Notice tone="info"><b>Immutable log.</b> Entries can't be edited or deleted. To change an outcome, the vendor submits a new version, which is reviewed as a new entry.</Notice>
      <Chips value={f} onChange={setF} options={[{ value: 'All', label: 'All', n: all.length }, { value: 'Document', label: 'Documents', n: count('Document') }, { value: 'Listing', label: 'Listings', n: count('Listing') }]} />
      {list.length === 0 ? <Empty title="No decisions found">Try a different search.</Empty> : (
        <div className="list">
          {list.map(x => (
            <ListItem key={`${x.id}-${x.at}`} title={`${x.ref} · ${x.version}`}
              sub={<><div>{x.vendor} · {x.kind}</div><div>{x.at} · {x.by}</div>{x.note && <div>“{x.note}”</div>}</>}
              right={<Status s={x.decision} />} />
          ))}
        </div>
      )}
    </Screen>
  );
}
