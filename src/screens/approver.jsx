import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { FileText, Package, Percent, ChevronRight, Image } from 'lucide-react';
import { REVIEW_QUEUE, DECISIONS, vendorById, productById, inr } from '../data';
import { useStore } from '../store';
import { Screen, Card, Badge, Chips, Seg, Field, KV, Notice, ListItem } from '../ui';

const TYPE_ICON = { 'Product revision': Package, 'New listing': Package, 'KYC document': FileText, 'Discount request': Percent };

export function ApproverQueue() {
  const [f, setF] = useState('All');
  const types = ['All', 'KYC document', 'New listing', 'Product revision', 'Discount request'];
  const list = REVIEW_QUEUE.filter(r => f === 'All' || r.type === f);
  return (
    <Screen title="Review queue">
      <Chips value={f} onChange={setF} options={types.map(t => ({ value: t, label: t === 'All' ? 'All' : t, n: t === 'All' ? REVIEW_QUEUE.length : REVIEW_QUEUE.filter(r => r.type === t).length }))} />
      {list.map(r => {
        const I = TYPE_ICON[r.type];
        return (
          <Link key={r.id} to={`/approver/review/${r.id}`} className="card link">
            <div className="row between"><Badge tone="blue" icon={I}>{r.type}</Badge><span className="xs muted">waiting {r.age}</span></div>
            <div className="bold" style={{ marginTop: 8 }}>{r.title}</div>
            <div className="row between small muted" style={{ marginTop: 4 }}><span>{vendorById(r.vendor).name}</span><ChevronRight size={16} /></div>
          </Link>
        );
      })}
    </Screen>
  );
}

export function ApproverReview() {
  const { id } = useParams();
  const r = REVIEW_QUEUE.find(x => x.id === id) || REVIEW_QUEUE[0];
  const v = vendorById(r.vendor);
  const p = r.item && productById(r.item);
  const [d, setD] = useState('Approve');
  const [comment, setComment] = useState('');
  const { notify } = useStore();
  const nav = useNavigate();

  return (
    <Screen back title={r.id} cta={<button className={`btn block ${d === 'Reject' ? 'danger' : 'primary'}`} disabled={!comment.trim()} onClick={() => { notify(`${d === 'Approve' ? 'Approved' : d === 'Reject' ? 'Rejected' : 'Put on hold'} · vendor notified`); nav('/approver'); }}>Record decision: {d}</button>}>
      <Badge tone="blue">{r.type}</Badge>
      <h1>{r.title}</h1>
      <Card><KV rows={[['Vendor', v.name], ['Vendor status', v.status], ['GSTIN', v.gstin], ['Submitted', `${r.age} ago`], p && ['Live price', inr(p.tiers[0].price)]]} /></Card>

      {r.type === 'KYC document' && (
        <Card title="Document">
          <div className="thumb" style={{ width: '100%', height: 180 }}><FileText size={36} /></div>
          <div className="small muted" style={{ marginTop: 8 }}>Check name, number and validity against the registration details.</div>
        </Card>
      )}
      {r.type === 'New listing' && (
        <Card title="Listing">
          <div className="row">{[1, 2].map(i => <div key={i} className="thumb" style={{ width: 90, height: 90 }}><Image size={22} /></div>)}</div>
          <KV rows={[['Category', 'Elastic & Webbing'], ['Base price', '₹4.20 / m'], ['Customer price', '₹4.49 / m'], ['MOQ', '500 m'], ['Required attributes', 'All filled']]} />
        </Card>
      )}
      {r.changes.length > 0 && (
        <Card title="What changed (old → new)">
          <div className="stack">
            {r.changes.map(c => <div key={c.f}><div className="xs muted bold" style={{ marginBottom: 4 }}>{c.f}</div><div className="diff"><div className="old">{c.old}</div><div className="new">{c.new}</div></div></div>)}
          </div>
          {r.type === 'Product revision' && <Notice tone="info">The approved version stays live while this revision is reviewed. A rejection does not change the live listing.</Notice>}
        </Card>
      )}

      <h2>Decision</h2>
      <Seg value={d} onChange={setD} options={['Approve', 'On Hold', 'Reject']} />
      <Field label="Comment (required, shared with the vendor)"><textarea className="textarea" value={comment} onChange={e => setComment(e.target.value)} placeholder={d === 'Approve' ? 'e.g. Matches GST records' : 'Say exactly what the vendor must fix'} /></Field>
      <p className="xs muted">Your name, the time and the exact version are saved permanently.</p>
    </Screen>
  );
}

export function ApproverHistory() {
  const [f, setF] = useState('All');
  const list = DECISIONS.filter(x => f === 'All' || x.decision === f);
  return (
    <Screen title="Decision history">
      <Seg value={f} onChange={setF} options={['All', 'Approved', 'On Hold', 'Rejected']} />
      <div className="list">
        {list.map(x => (
          <ListItem key={x.id} icon={x.decision === 'Approved' ? Package : FileText} title={x.title}
            sub={`${vendorById(x.vendor).name} · ${x.version} · ${x.at} · “${x.comment}”`}
            right={<Badge tone={x.decision === 'Approved' ? 'green' : x.decision === 'Rejected' ? 'red' : 'amber'}>{x.decision}</Badge>} />
        ))}
      </div>
    </Screen>
  );
}
