import { useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  ShoppingBag, Users, AlertOctagon, Landmark, IndianRupee, Hourglass, Percent, Ticket, Crown, FileDown, UserPlus, Warehouse, ScrollText,
  BarChart3, ShieldCheck, Snowflake, Play, Check, X, Settings, Star,
} from 'lucide-react';
import { CATEGORIES, CLASSIFICATIONS, VENDORS, ESCALATIONS, COUPONS, SETTLEMENTS, STAFF, WAREHOUSES, AUDIT, vendorById, inr, num } from '../data';
import { useStore } from '../store';
import { Screen, Card, Kpi, Badge, Status, Notice, Sheet, Field, Seg, Chips, KV, ListItem, SectionHead } from '../ui';

export function AdminDashboard() {
  return (
    <Screen title="Admin dashboard" bell="/admin/escalations">
      <div className="kpis">
        <Kpi label="GMV today" icon={IndianRupee} value="₹8.4 L" cap="142 sub-orders" />
        <Kpi label="Commission today" icon={Percent} value="₹61,820" cap="Category-wide rates" />
        <Kpi label="Escalations" icon={AlertOctagon} value={ESCALATIONS.length} cap="Need a decision" tone="red" to="/admin/escalations" />
        <Kpi label="Payouts eligible" icon={Landmark} value="₹4.1 L" cap="18 vendors" to="/admin/settlements" />
        <Kpi label="Vendors pending" icon={Hourglass} value="3" cap="Awaiting activation" tone="amber" to="/admin/vendors" />
        <Kpi label="Late dispatches" icon={ShoppingBag} value="7" cap="Past dispatch-by" tone="amber" />
      </div>
      <SectionHead title="Needs attention" to="/admin/escalations" />
      <div className="list">
        {ESCALATIONS.slice(0, 3).map(e => <ListItem key={e.id} icon={AlertOctagon} title={e.kind} sub={e.ref} to="/admin/escalations" right={<Badge tone={e.tone}>{e.tone === 'red' ? 'Urgent' : 'Review'}</Badge>} />)}
      </div>
      <SectionHead title="Recent audit events" to="/admin/config/audit" link="Full log" />
      <div className="list">{AUDIT.slice(0, 3).map(a => <ListItem key={a.at} icon={ScrollText} title={a.action} sub={`${a.actor} · ${a.at}`} />)}</div>
    </Screen>
  );
}

export function AdminEscalations() {
  const [e, setE] = useState(null);
  const { notify } = useStore();
  return (
    <Screen title="Escalations">
      {ESCALATIONS.map(x => (
        <button key={x.id} className="card link" style={{ textAlign: 'left', width: '100%', cursor: 'pointer' }} onClick={() => setE(x)}>
          <div className="row between"><Badge tone={x.tone}>{x.kind}</Badge><span className="mono xs muted">{x.id}</span></div>
          <div className="bold small" style={{ marginTop: 8 }}>{x.ref}</div>
          <div className="small muted" style={{ marginTop: 2 }}>{x.detail}</div>
        </button>
      ))}
      <Sheet open={!!e} onClose={() => setE(null)} title={e?.kind || ''} footer={<><button className="btn ghost" onClick={() => { setE(null); notify('Sent back to Support for more evidence'); }}>Need evidence</button><button className="btn primary" style={{ flex: 1 }} onClick={() => { setE(null); notify('Decision recorded in audit log'); }}>Record decision</button></>}>
        {e && <>
          <div className="mono small">{e.ref}</div>
          <p className="small">{e.detail}</p>
          {e.kind === 'Partial acceptance request' && <Notice tone="warn">Partial acceptance is an open business decision. Nothing is changed automatically — Admin, Support and the customer must agree.</Notice>}
          <Field label="Decision"><select className="select"><option>Approve</option><option>Reject</option>{e.kind === 'Freeze request' && <option>Freeze account</option>}</select></Field>
          <Field label="Reason (required, saved in audit log)"><textarea className="textarea" /></Field>
        </>}
      </Sheet>
    </Screen>
  );
}

export function AdminMargin() {
  const [cls, setCls] = useState('all');
  const [edit, setEdit] = useState(null);
  const { notify } = useStore();
  const list = CATEGORIES.filter(c => cls === 'all' || c.cls === cls);
  return (
    <Screen title="Categories & commission">
      <Notice tone="info">One commission rate per category, added on top of the vendor's price. There are no vendor or product overrides.</Notice>
      <Chips value={cls} onChange={setCls} options={[{ value: 'all', label: 'All' }, ...CLASSIFICATIONS.map(c => ({ value: c.id, label: c.name }))]} />
      <div className="list">
        {list.map(c => <ListItem key={c.id} icon={Percent} title={c.name} sub={`${c.products} products · GST ${c.gst}% · ${c.attrs.length} required attributes`} right={<span className="bold">{c.commission}%</span>} onClick={() => setEdit(c)} />)}
      </div>
      <button className="btn ghost block">Add category</button>
      <Sheet open={!!edit} onClose={() => setEdit(null)} title={edit?.name || ''} footer={<button className="btn primary block" onClick={() => { setEdit(null); notify('Rate change scheduled · audit logged'); }}>Schedule change</button>}>
        {edit && <>
          <div className="row"><Field label="Current rate"><input className="input" disabled value={`${edit.commission}%`} /></Field><Field label="New rate %"><input className="input" inputMode="decimal" defaultValue={edit.commission} /></Field></div>
          <Field label="Effective from" hint="Existing orders keep the rate saved at checkout"><input className="input" type="date" /></Field>
          <Field label="Required attributes"><div className="row wrap">{edit.attrs.map(a => <Badge key={a} tone="outline">{a}</Badge>)}<button className="btn xs ghost">+ Add</button></div></Field>
          <Field label="Reason (audit log)"><input className="input" placeholder="e.g. Quarterly policy review" /></Field>
          <div className="notice teal" style={{ display: 'block' }}><KV rows={[['Example vendor price', '₹100.00'], [`+ ${edit.commission}% commission`, inr(edit.commission)], ['Customer price (pre-tax)', inr(100 + edit.commission), 'total']]} /></div>
        </>}
      </Sheet>
    </Screen>
  );
}

export function AdminCoupons() {
  const { notify } = useStore();
  return (
    <Screen title="Coupons & discounts">
      <Notice tone="info">Vendor discounts go live only after Admin approval. Every discount records who funds it.</Notice>
      {COUPONS.map(c => (
        <Card key={c.code} title={<span className="mono">{c.code}</span>} right={<Status s={c.status} />}>
          <div className="small">{c.desc}</div>
          <div className="xs muted" style={{ marginTop: 4 }}>{c.vendor} · {c.valid}</div>
          {c.status === 'Pending approval' && <div className="row" style={{ marginTop: 10 }}><button className="btn danger sm" onClick={() => notify('Discount rejected')}><X size={14} />Reject</button><button className="btn primary sm" onClick={() => notify('Discount approved')}><Check size={14} />Approve</button></div>}
        </Card>
      ))}
      <button className="btn primary block"><Ticket size={16} />Create platform coupon</button>
    </Screen>
  );
}

export function AdminSubscriptions() {
  const [slots, setSlots] = useState(['NovaTex Manufacturing', 'TagTech Solutions', 'ZipKing International']);
  const { notify } = useStore();
  return (
    <Screen title="Subscriptions & spotlight">
      <Notice tone="warn">Tier prices and durations are not decided yet. They stay editable here and are not shown to vendors until set.</Notice>
      {['Basic', 'Growth', 'Elite'].map((t, i) => (
        <Card key={t} title={<span className="row"><Crown size={16} />{t}</span>} right={<Badge tone="amber">Price TBD</Badge>}>
          <div className="row"><Field label="Price ₹ / year"><input className="input" placeholder="Not set" /></Field><Field label="Ranking weight"><input className="input" defaultValue={[1, 1.3, 1.6][i]} /></Field></div>
          <div className="xs muted" style={{ marginTop: 6 }}>{[22, 9, 4][i]} vendors on this tier</div>
        </Card>
      ))}
      <Card title="Home page spotlight (manual)" right={<span className="xs muted">Audit logged</span>}>
        {slots.map((s, i) => <div key={s} className="row between small" style={{ padding: '6px 0' }}><span className="row"><Star size={14} color="var(--amber-700)" />Slot {i + 1} · {s}</span><button className="btn xs ghost" onClick={() => { setSlots(x => x.filter(y => y !== s)); notify('Spotlight slot cleared'); }}>Remove</button></div>)}
        <button className="btn secondary sm" style={{ marginTop: 8 }}>Assign slot</button>
      </Card>
    </Screen>
  );
}

export function AdminSettlements() {
  const [pay, setPay] = useState(null);
  const [utr, setUtr] = useState('');
  const { notify } = useStore();
  const rows = SETTLEMENTS.map((s, i) => ({ ...s, vendor: VENDORS[i % 3].name }));
  return (
    <Screen title="Vendor settlements">
      <Notice tone="info">Pay only when all four checks pass. Transfers are made manually in the bank, then recorded here.</Notice>
      {rows.map(s => (
        <Card key={s.id} title={s.vendor} right={<Status s={s.status} />}>
          <div className="row between small"><span className="mono">{s.id} · {s.orders} orders</span><span className="bold">{inr(s.net)}</span></div>
          <div className="row wrap" style={{ marginTop: 8 }}>
            <Badge tone="green"><Check size={11} />Delivered</Badge>
            <Badge tone={s.status === 'On hold' ? 'amber' : 'green'}>{s.status === 'On hold' ? <Hourglass size={11} /> : <Check size={11} />}Return window</Badge>
            <Badge tone="green"><Check size={11} />Funds reconciled</Badge>
            <Badge tone="green"><Check size={11} />No dispute</Badge>
          </div>
          {s.utr && <div className="xs muted" style={{ marginTop: 8 }}>Paid {s.date} · UTR {s.utr}</div>}
          {s.note && <div className="xs" style={{ marginTop: 8, color: 'var(--red-600)' }}>{s.note}</div>}
          {(s.status === 'Eligible' || s.status === 'Pending') && <button className="btn primary sm" style={{ marginTop: 10 }} onClick={() => setPay(s)}>Record payout</button>}
        </Card>
      ))}
      <Sheet open={!!pay} onClose={() => setPay(null)} title="Record payout" footer={<button className="btn primary block" disabled={utr.length < 8} onClick={() => { setPay(null); setUtr(''); notify('Payout recorded · vendor notified'); }}>Save payout</button>}>
        {pay && <>
          <KV rows={[['Vendor', pay.vendor], ['Settlement', pay.id], ['Net payable', inr(pay.net), 'total']]} />
          <Field label="Amount transferred (₹)"><input className="input" inputMode="decimal" defaultValue={pay.net} /></Field>
          <Field label="Transfer date"><input className="input" type="date" /></Field>
          <Field label="UTR / bank reference"><input className="input mono" value={utr} onChange={e => setUtr(e.target.value.toUpperCase())} placeholder="HDFCN5202612…" /></Field>
          <Field label="Recorded by"><input className="input" disabled value="ROOT-01 (Admin)" /></Field>
          <Field label="Result"><Seg value="Success" onChange={() => {}} options={['Success', 'Failed']} /></Field>
          <div className="hint">A failed transfer stays Pending and can be retried.</div>
        </>}
      </Sheet>
    </Screen>
  );
}

export function AdminVendors() {
  const [f, setF] = useState('All');
  const list = VENDORS.filter(v => f === 'All' || v.status.startsWith(f));
  return (
    <Screen title="Vendors">
      <Chips value={f} onChange={setF} options={['All', 'Active', 'Pending', 'Frozen'].map(x => ({ value: x, label: x, n: x === 'All' ? VENDORS.length : VENDORS.filter(v => v.status.startsWith(x)).length }))} />
      <div className="list">
        {list.map(v => <ListItem key={v.id} icon={Users} title={v.name} sub={`${v.city} · ${v.tier} · ${v.complaints} complaint orders`} right={<Status s={v.status} />} to={`/admin/vendors/${v.id}`} />)}
      </div>
    </Screen>
  );
}

export function AdminVendorDetail() {
  const { id } = useParams();
  const v = vendorById(id) || VENDORS[0];
  const [act, setAct] = useState(null);
  const { notify } = useStore();
  return (
    <Screen back title={v.name}>
      <Card><KV rows={[['Vendor ID', v.id], ['GSTIN', v.gstin], ['Location', v.city], ['Tier', v.tier], ['Rating', `★ ${v.rating}`], ['Since', v.since], ['Status', <Status key="s" s={v.status} />]]} /></Card>
      {v.complaints > 10 && <Notice tone="bad">Complaints on {v.complaints} distinct orders (threshold is more than 10). The vendor stays accessible until you decide.</Notice>}
      <Card title="Onboarding gates">
        {['PAN approved', 'GST approved', 'Bank verified', 'Required certificates approved'].map((g, i) => <div key={g} className="row small" style={{ padding: '4px 0' }}>{v.status === 'Pending activation' && i === 3 ? <Hourglass size={15} color="var(--amber-700)" /> : <ShieldCheck size={15} color="var(--green-700)" />}{g}</div>)}
      </Card>
      {v.status === 'Pending activation' && <button className="btn primary block" onClick={() => setAct('Activate')}><Play size={16} />Activate vendor</button>}
      {v.status === 'Active' && <button className="btn danger block" onClick={() => setAct('Freeze')}><Snowflake size={16} />Freeze account</button>}
      {v.status === 'Frozen' && <><Notice tone="warn">Appeal submitted 30 Nov. Review Support's notes before reactivating.</Notice><button className="btn primary block" onClick={() => setAct('Reactivate')}><Play size={16} />Reactivate account</button></>}
      <Sheet open={!!act} onClose={() => setAct(null)} title={`${act} ${v.name}`} footer={<button className={`btn block ${act === 'Freeze' ? 'danger' : 'primary'}`} onClick={() => { setAct(null); notify(`${act} recorded · vendor notified`); }}>Confirm {act?.toLowerCase()}</button>}>
        <Field label="Reason (required)"><textarea className="textarea" /></Field>
        {act === 'Freeze' && <Notice tone="warn">Freezing hides all listings and blocks new orders. Open orders and payouts continue to be handled. The vendor can appeal.</Notice>}
      </Sheet>
    </Screen>
  );
}

export function AdminConfig() {
  const { notify } = useStore();
  return (
    <Screen title="Platform settings">
      <div className="list">
        <ListItem icon={Users} title="Staff & roles" sub="5 staff · MFA required" to="/admin/config/staff" />
        <ListItem icon={Warehouse} title="Warehouses & Insta zones" sub="4 hubs · 6 km radius" to="/admin/config/warehouses" />
        <ListItem icon={ScrollText} title="Audit log" sub="Every approval, money action and export" to="/admin/config/audit" />
      </div>
      <Card title="Returns & refunds">
        <div className="stack lg">
          <Field label="Damage claim window (days)" hint="Allowed range 5–7"><Seg value="7" onChange={() => {}} options={['5', '6', '7']} /></Field>
          <Field label="Refund completion SLA"><input className="input" placeholder="Not decided yet" /></Field>
          <Field label="Reverse pickup paid by"><select className="select"><option>Not decided — set per reason</option><option>Vendor (damage)</option><option>Platform</option></select></Field>
        </div>
      </Card>
      <Card title="Orders & stock">
        <div className="stack lg">
          <Field label="Vendor partial acceptance"><select className="select"><option>Not allowed (pending decision)</option><option>Allowed with customer consent</option></select></Field>
          <Field label="Low-stock threshold (units)"><input className="input" inputMode="numeric" defaultValue="10000" /></Field>
          <Field label="COD eligibility"><select className="select"><option>Per product & quantity</option></select></Field>
        </div>
      </Card>
      <Card title="Risk flags">
        <div className="row"><Field label="Vendor: complaint orders >"><input className="input" defaultValue="10" /></Field><Field label="Window"><select className="select"><option>Not decided</option><option>30 days</option><option>90 days</option><option>Lifetime</option></select></Field></div>
        <Field label="Customer: suspicious returns >"><input className="input" defaultValue="3" /></Field>
      </Card>
      <button className="btn primary block" onClick={() => notify('Settings saved · audit logged')}><Settings size={16} />Save settings</button>
    </Screen>
  );
}

export function AdminStaff() {
  const [inv, setInv] = useState(false);
  const { notify } = useStore();
  return (
    <Screen back title="Staff & roles" actions={<button className="btn sm primary" onClick={() => setInv(true)}><UserPlus size={15} />Invite</button>}>
      <div className="list">
        {STAFF.map(s => <ListItem key={s.email} icon={Users} title={s.name} sub={`${s.role} · ${s.email} · ${s.mfa ? 'MFA on' : 'MFA not set up'}`} right={<Status s={s.status} />} />)}
      </div>
      <Sheet open={inv} onClose={() => setInv(false)} title="Invite staff" footer={<button className="btn primary block" onClick={() => { setInv(false); notify('Invitation sent'); }}>Send invitation</button>}>
        <Field label="Name"><input className="input" /></Field>
        <Field label="Work email"><input className="input" type="email" /></Field>
        <Field label="Role"><select className="select">{['Approver', 'Admin', 'Support', 'Finance', 'Warehouse'].map(r => <option key={r}>{r}</option>)}</select></Field>
        <Field label="Sensitive permissions"><label className="check"><input type="checkbox" /> Can record payouts</label><label className="check"><input type="checkbox" /> Can freeze accounts</label><label className="check"><input type="checkbox" /> Can export reports</label></Field>
        <Notice tone="teal">MFA is required on first sign-in for every staff account.</Notice>
      </Sheet>
    </Screen>
  );
}

export function AdminWarehouses() {
  return (
    <Screen back title="Warehouses">
      {WAREHOUSES.map(w => (
        <Card key={w.id} title={w.name} right={<Status s={w.status} />}>
          <KV rows={[['Insta radius', `${w.radius} km`], ['Serviceable PINs', w.zones.join(', ')], ['Space used', `${num(w.used)} / ${num(w.sqft)} sq ft`]]} />
          <div className="progress" style={{ marginTop: 10 }}><span style={{ width: `${(w.used / w.sqft) * 100}%` }} /></div>
        </Card>
      ))}
      <button className="btn ghost block">Add warehouse</button>
    </Screen>
  );
}

export function AdminAudit() {
  return (
    <Screen back title="Audit log" actions={<button className="icon-btn" aria-label="Export"><FileDown size={18} /></button>}>
      <input className="input" placeholder="Search actor, action or reference" />
      {AUDIT.map(a => (
        <Card key={a.at + a.action} className="tight">
          <div className="row between"><span className="bold small">{a.action}</span><span className="xs muted">{a.at}</span></div>
          <div className="small" style={{ marginTop: 4 }}>{a.detail}</div>
          <div className="xs muted" style={{ marginTop: 4 }}>{a.actor} · reason: {a.reason}</div>
        </Card>
      ))}
    </Screen>
  );
}

export function AdminReports() {
  const [range, setRange] = useState('This month');
  const reports = ['Sales by vendor', 'Sales by category', 'Commission earned', 'Refunds & claims', 'Settlements & UTRs', 'Inventory & low stock', 'COD collection', 'Complaints & risk flags'];
  return (
    <Screen title="Reports">
      <Seg value={range} onChange={setRange} options={['This week', 'This month', 'Custom']} />
      <Card title="GMV by week (₹ lakh)">
        <div className="bars" style={{ marginBottom: 18 }}>{[38, 52, 47, 61, 58, 73, 69, 84].map((h, i) => <div key={i} style={{ height: `${h}%` }}><span>W{i + 1}</span></div>)}</div>
      </Card>
      <div className="list">
        {reports.map(r => <ListItem key={r} icon={BarChart3} title={r} sub={range} right={<div className="row"><button className="btn xs ghost">Excel</button><button className="btn xs ghost">PDF</button></div>} />)}
      </div>
      <p className="xs muted">Exports only include data your role can see, and each export is recorded in the audit log.</p>
    </Screen>
  );
}

