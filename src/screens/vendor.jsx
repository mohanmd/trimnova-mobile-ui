import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ClipboardList, AlertTriangle, Boxes, Hourglass, Plus, FileUp, Truck, KeyRound, FileDown, Crown, Zap, MapPin, Check, Wallet,
} from 'lucide-react';
import { PRODUCTS, CATEGORIES, VENDOR_ORDERS, KYC_DOCS, SETTLEMENTS, catById, productById, inr, num } from '../data';
import { useStore } from '../store';
import { Screen, Card, Kpi, Badge, Status, Notice, Sheet, Field, Chips, KV, Timeline, ListItem, SectionHead, Thumb, OtpInput } from '../ui';

const MY = PRODUCTS.filter(p => p.vendor === 'V-101');
const STATE = { 'P-1001': 'Live · revision pending', 'P-1002': 'Live', 'P-1003': 'Live', 'P-1004': 'Live' };

/* Vendor price = selling price minus category commission (commission is added on top of vendor price) */
const vendorBase = p => +(p.tiers[0].price / (1 + catById(p.cat).commission / 100)).toFixed(2);

export function VendorDashboard() {
  const late = VENDOR_ORDERS.filter(o => o.late).length;
  const fresh = VENDOR_ORDERS.filter(o => o.status === 'New').length;
  return (
    <Screen title="NovaTex Manufacturing" bell="/vendor/orders">
      <Notice tone="ok">Account active · ELITE subscription until 31 Mar 2027</Notice>
      <div className="kpis">
        <Kpi label="New orders" icon={ClipboardList} value={fresh} cap="Accept or reject" to="/vendor/orders" />
        <Kpi label="Late dispatch" icon={AlertTriangle} value={late} cap="Past dispatch-by date" tone={late ? 'red' : ''} to="/vendor/orders" />
        <Kpi label="Low stock" icon={Boxes} value={1} cap="SKUs below reorder level" tone="amber" to="/vendor/catalog" />
        <Kpi label="Pending approvals" icon={Hourglass} value={1} cap="With the Approver" to="/vendor/catalog" />
      </div>
      <Card title="Earnings this month" right={<Link to="/vendor/settlements" className="small bold">Payouts</Link>}>
        <div className="price" style={{ fontSize: 26 }}>{inr(287940, 0)}</div>
        <div className="small muted">Net of commission and fees · {inr(56582.5)} eligible for payout</div>
        <div className="bars" style={{ marginTop: 16, marginBottom: 18 }}>
          {[42, 58, 35, 71, 64, 88, 76].map((h, i) => <div key={i} style={{ height: `${h}%` }}><span>{['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7'][i]}</span></div>)}
        </div>
      </Card>
      <SectionHead title="Recent orders" to="/vendor/orders" />
      <div className="list">
        {VENDOR_ORDERS.slice(0, 3).map(o => <ListItem key={o.id} icon={ClipboardList} title={<span className="mono">{o.id}</span>} sub={`${o.buyer} · dispatch by ${o.dispatchBy}`} right={<Status s={o.status} />} to="/vendor/orders" />)}
      </div>
    </Screen>
  );
}

export function VendorOnboarding() {
  const steps = [
    { title: 'Registration submitted', sub: 'Free · 12 Mar 2026' },
    { title: 'Invitation accepted', sub: '13 Mar 2026' },
    { title: 'Documents uploaded', sub: '6 of 6 uploaded' },
    { title: 'Approver review', sub: '4 approved · 1 on hold · 1 rejected' },
    { title: 'Admin activation', sub: 'Portal unlocks after required documents are approved' },
  ];
  return (
    <Screen title="Onboarding">
      <Card title="Your onboarding" right={<Badge tone="green">Active</Badge>}>
        <div className="progress"><span style={{ width: '88%' }} /></div>
        <div className="xs muted" style={{ marginTop: 6 }}>Required documents approved. Optional certificates need attention.</div>
      </Card>
      <Card><Timeline steps={steps} current={3} /></Card>
      <Notice tone="warn">FSC and REACH certificates are not approved, so products that claim them stay hidden until you fix them.</Notice>
      <Link to="/vendor/kyc" className="btn primary block">Open KYC & documents</Link>
    </Screen>
  );
}

export function VendorKyc() {
  const [doc, setDoc] = useState(null);
  const { notify } = useStore();
  return (
    <Screen title="KYC & documents">
      <p className="lead">The Approver checks each document separately. A rejected required document blocks activation.</p>
      <div className="list">
        {KYC_DOCS.map(d => (
          <ListItem key={d.id} icon={FileUp} title={d.name} sub={d.note} onClick={() => setDoc(d)} right={<Status s={d.status} />} />
        ))}
      </div>
      <Card title="Bank account for payouts"><KV rows={[['Account', 'HDFC Bank ••4410'], ['IFSC', 'HDFC0000123'], ['Beneficiary', 'NovaTex Manufacturing'], ['Status', <Badge key="b" tone="green">Penny-drop verified</Badge>]]} /></Card>
      <Sheet open={!!doc} onClose={() => setDoc(null)} title={doc?.name || ''}
        footer={doc && doc.status !== 'Approved' ? <button className="btn primary block" onClick={() => { setDoc(null); notify('Document resubmitted for review'); }}>Resubmit for review</button> : null}>
        {doc && (
          <>
            <div className="row between"><span className="small mono">{doc.file}</span><Status s={doc.status} /></div>
            <Notice tone={doc.status === 'Approved' ? 'ok' : doc.status === 'Rejected' ? 'bad' : 'warn'}>Approver: {doc.note}</Notice>
            {doc.status !== 'Approved' && <Field label="Upload new version"><div className="upload"><FileUp size={20} /><div>PDF, JPG or PNG · max 10 MB</div></div></Field>}
            {doc.status !== 'Approved' && <Field label="Certificate valid until"><input className="input" type="date" /></Field>}
          </>
        )}
      </Sheet>
    </Screen>
  );
}

export function VendorCapabilities() {
  const [insta, setInsta] = useState(false);
  const { notify } = useStore();
  return (
    <Screen title="Capabilities">
      <Card title="Approved categories" right={<button className="btn xs ghost">Request more</button>}>
        <div className="row wrap">{['Woven & Printed Labels', 'Barcode & Hang Tags', 'Elastic & Webbing'].map(c => <Badge key={c} tone="teal">{c}</Badge>)}</div>
      </Card>
      <Card title="Dispatch">
        <KV rows={[['Pickup address', 'Thane factory · 400604'], ['Daily capacity', '2,50,000 pcs'], ['Normal dispatch', '72 hours'], ['Bulk dispatch (>50k)', '120 hours']]} />
      </Card>
      <Card title="TrimInsta warehouse stock" right={<Badge tone="insta" icon={Zap}>Insta</Badge>}>
        <p className="small muted">Send stock to a TrimNova hub to offer 6-hour delivery. Transfers need platform approval first. Rent is billed monthly on the space you actually use.</p>
        <div className="stack" style={{ marginTop: 10 }}>
          <div className="row between small"><span><MapPin size={13} /> Bhiwandi Hub</span><span className="bold">42,000 pcs · 310 sq ft</span></div>
        </div>
        <button className="btn secondary sm" style={{ marginTop: 12 }} onClick={() => setInsta(true)}><Plus size={15} />Request stock transfer</button>
      </Card>
      <Sheet open={insta} onClose={() => setInsta(false)} title="Stock transfer request" footer={<button className="btn primary block" onClick={() => { setInsta(false); notify('Transfer request IN-553 sent for approval'); }}>Submit for approval</button>}>
        <Field label="Destination hub"><select className="select"><option>Mumbai · Bhiwandi Hub</option><option>Bengaluru · Peenya Hub</option><option>Delhi · Okhla Hub</option><option>Tiruppur Hub</option></select></Field>
        <Field label="Product"><select className="select">{MY.map(p => <option key={p.id}>{p.name}</option>)}</select></Field>
        <Field label="Quantity"><input className="input" inputMode="numeric" placeholder="e.g. 20,000" /></Field>
        <Field label="Planned dispatch date"><input className="input" type="date" /></Field>
      </Sheet>
    </Screen>
  );
}

export function VendorCatalog() {
  const [tab, setTab] = useState('All');
  const items = [
    ...MY.map(p => ({ p, state: STATE[p.id] })),
    { p: { ...PRODUCTS[1], id: 'D-1', name: 'Cotton Twill Tape, 15 mm', sku: 'NTX-TT-1501' }, state: 'Draft' },
    { p: { ...PRODUCTS[2], id: 'R-1', name: 'FSC Hang Tag, 400 GSM', sku: 'NTX-HT-4001' }, state: 'Rejected' },
  ];
  const shown = items.filter(i => tab === 'All' || i.state.startsWith(tab) || (tab === 'Pending' && i.state.includes('pending')));
  return (
    <Screen title="My catalog" actions={<Link to="/vendor/catalog/new" className="btn sm primary"><Plus size={15} />New</Link>}>
      <Chips value={tab} onChange={setTab} options={['All', 'Live', 'Pending', 'Draft', 'Rejected']} />
      <div className="stack">
        {shown.map(({ p, state }) => (
          <Link key={p.id} to={`/vendor/catalog/${p.id}`} className="pcard">
            <Thumb p={p} size={64} font={9} />
            <div className="grow">
              <div className="name">{p.name}</div>
              <div className="xs muted mono">{p.sku}</div>
              <div className="row between" style={{ marginTop: 6 }}>
                <span className="small">Stock {num(p.stock)}</span>
                <Badge tone={state.includes('pending') ? 'amber' : state === 'Live' ? 'green' : state === 'Rejected' ? 'red' : ''}>{state}</Badge>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </Screen>
  );
}

export function VendorProduct() {
  const { id } = useParams();
  const p = productById(id) || MY[0];
  const c = catById(p.cat);
  const [stock, setStock] = useState(p.stock);
  const { notify } = useStore();
  const base = vendorBase(p);
  const pending = id === 'P-1001' || !productById(id);
  const rejected = id === 'R-1';
  return (
    <Screen back title={p.sku}>
      <h1>{p.name}</h1>
      {rejected && <Notice tone="bad">Rejected by Approver: “FSC claim needs a valid chain-of-custody certificate.” Fix and resubmit.</Notice>}
      {pending && !rejected && <Notice tone="warn">A revision is waiting for the Approver. Customers still see the live approved version below.</Notice>}
      <Card title="Live version" right={<Badge tone="green">v3 · approved</Badge>}>
        <KV rows={[['Category', c.name], ['Your base price', `${inr(base)} / ${p.unit}`], [`Commission (${c.commission}%, category-wide)`, inr(p.tiers[0].price - base)], ['Customer price (pre-tax)', inr(p.tiers[0].price), 'total'], ['MOQ / step', `${num(p.moq)} / ${num(p.step)}`]]} />
      </Card>
      {pending && !rejected && (
        <Card title="Pending revision" right={<Badge tone="amber">v4 · in review</Badge>}>
          <div className="diff"><div className="old">Base ₹2.42</div><div className="new">Base ₹2.29</div><div className="old">Wash grade 4</div><div className="new">Wash grade 4–5</div></div>
        </Card>
      )}
      <Card title="Stock" right={<span className="xs muted">No approval needed</span>}>
        <div className="row"><input className="input" inputMode="numeric" value={stock} onChange={e => setStock(Number(e.target.value.replace(/\D/g, '')))} /><button className="btn primary" onClick={() => notify('Stock updated and logged')}>Save</button></div>
        <div className="hint" style={{ marginTop: 6 }}>Shown as Low Stock below 10,000 and Out of Stock at 0.</div>
      </Card>
      <Link to={`/vendor/catalog/${p.id}/edit`} className={`btn block ${rejected ? 'danger' : 'secondary'}`}>{rejected ? 'Fix & resubmit' : 'Edit listing (needs re-approval)'}</Link>
    </Screen>
  );
}

export function VendorProductEdit() {
  const { id } = useParams();
  const p = productById(id);
  const nav = useNavigate();
  const { notify } = useStore();
  const [cat, setCat] = useState(p?.cat || 'woven');
  const [base, setBase] = useState(p ? vendorBase(p) : 2);
  const [moqOn, setMoqOn] = useState(true);
  const [tiers, setTiers] = useState([{ min: 1000, price: p ? vendorBase(p) : 2 }, { min: 5000, price: p ? +(vendorBase(p) * .89).toFixed(2) : 1.8 }]);
  const c = catById(cat);
  const sell = +(base * (1 + c.commission / 100)).toFixed(2);

  return (
    <Screen back title={p ? 'Edit listing' : 'New product'} cta={
      <>
        <button className="btn ghost" onClick={() => { notify('Draft saved'); nav('/vendor/catalog'); }}>Save draft</button>
        <button className="btn primary" style={{ flex: 1 }} onClick={() => { notify('Submitted for Approver review'); nav('/vendor/catalog'); }}>Submit for review</button>
      </>
    }>
      <Field label="Category"><select className="select" value={cat} onChange={e => setCat(e.target.value)}>{CATEGORIES.map(x => <option key={x.id} value={x.id}>{x.name}</option>)}</select></Field>
      <Field label="Product title"><input className="input" defaultValue={p?.name} placeholder="e.g. Woven Damask Main Label, 50 × 20 mm" /></Field>
      <div className="row"><Field label="Your SKU"><input className="input mono" defaultValue={p?.sku} /></Field><Field label="HSN code"><input className="input mono" defaultValue={p?.hsn} /></Field></div>
      <Field label="Photos (min 2)"><div className="upload"><FileUp size={20} /><div>Add product photos</div></div></Field>
      <Field label="Description"><textarea className="textarea" defaultValue={p?.desc} /></Field>
      <Card title={`Required attributes · ${c.name}`}>
        <div className="stack">{c.attrs.map(a => <Field key={a} label={a}><input className="input" defaultValue={p?.specs?.[a]} /></Field>)}</div>
      </Card>
      <Card title="Pricing">
        <div className="stack lg">
          <Field label="Your base price (₹ per unit, pre-tax)"><input className="input" inputMode="decimal" value={base} onChange={e => setBase(e.target.value)} /></Field>
          <div className="notice teal" style={{ display: 'block' }}>
            <KV rows={[['Your price', inr(base)], [`+ Category commission ${c.commission}%`, inr(sell - base)], ['Customer sees (pre-tax)', inr(sell), 'total'], [`GST ${c.gst}% added at checkout`, '']]} />
          </div>
          <label className="check"><input type="checkbox" checked={moqOn} onChange={e => setMoqOn(e.target.checked)} /><span>Set a minimum order quantity (optional)</span></label>
          {moqOn && <div className="row"><Field label="MOQ"><input className="input" inputMode="numeric" defaultValue={p?.moq || 1000} /></Field><Field label="Pack step"><input className="input" inputMode="numeric" defaultValue={p?.step || 500} /></Field></div>}
          <div className="bold small">Bulk price tiers</div>
          {tiers.map((t, i) => (
            <div key={i} className="row">
              <Field label="From qty"><input className="input" inputMode="numeric" value={t.min} onChange={e => setTiers(ts => ts.map((x, j) => j === i ? { ...x, min: e.target.value } : x))} /></Field>
              <Field label="Your price ₹"><input className="input" inputMode="decimal" value={t.price} onChange={e => setTiers(ts => ts.map((x, j) => j === i ? { ...x, price: e.target.value } : x))} /></Field>
            </div>
          ))}
          <button className="btn ghost sm" onClick={() => setTiers(t => [...t, { min: '', price: '' }])}><Plus size={14} />Add tier</button>
        </div>
      </Card>
      <Card title="Stock & dispatch">
        <div className="row"><Field label="Stock"><input className="input" inputMode="numeric" defaultValue={p?.stock} /></Field><Field label="Dispatch (hours)"><input className="input" inputMode="numeric" defaultValue={p?.std || 72} /></Field></div>
      </Card>
    </Screen>
  );
}

const ORDER_TABS = { New: ['New'], 'To dispatch': ['Accepted'], Shipped: ['In Transit', 'Dispatched'], Done: ['Delivered'] };

export function VendorOrders() {
  const [tab, setTab] = useState('New');
  const [open, setOpen] = useState(null);
  const [mode, setMode] = useState(null); // reject | handover
  const [otp, setOtp] = useState('');
  const { notify } = useStore();
  const list = VENDOR_ORDERS.filter(o => ORDER_TABS[tab].includes(o.status));
  const close = () => { setOpen(null); setMode(null); setOtp(''); };

  return (
    <Screen title="Orders">
      <Chips value={tab} onChange={setTab} options={Object.keys(ORDER_TABS).map(k => ({ value: k, label: k, n: VENDOR_ORDERS.filter(o => ORDER_TABS[k].includes(o.status)).length }))} />
      {list.map(o => {
        const l = o.lines[0]; const p = productById(l.p);
        return (
          <button key={o.id} className="card link" style={{ textAlign: 'left', width: '100%', cursor: 'pointer' }} onClick={() => setOpen(o)}>
            <div className="row between"><span className="mono bold">{o.id}</span><Status s={o.status} /></div>
            <div className="small" style={{ marginTop: 4 }}>{num(l.qty)} × {p.name}</div>
            <div className="row between xs muted" style={{ marginTop: 6 }}><span>{o.buyer}</span><span>{o.pay}</span></div>
            <div className="row between" style={{ marginTop: 8 }}>
              <span className={`xs ${o.late ? 'bold' : 'muted'}`} style={o.late ? { color: 'var(--red-600)' } : undefined}>{o.late ? 'Overdue · ' : ''}Dispatch by {o.dispatchBy}</span>
              <span className="bold small">{inr(l.qty * l.price)}</span>
            </div>
          </button>
        );
      })}
      {!list.length && <p className="lead" style={{ textAlign: 'center', padding: 30 }}>Nothing here right now.</p>}

      <Sheet open={!!open} onClose={close} title={open?.id || ''} footer={open && (
        open.status === 'New' && mode !== 'reject' ? <><button className="btn danger" onClick={() => setMode('reject')}>Reject</button><button className="btn primary" style={{ flex: 1 }} onClick={() => { close(); notify('Order accepted · courier will be assigned'); }}>Accept order</button></>
          : mode === 'reject' ? <button className="btn danger block" onClick={() => { close(); notify('Order rejected · customer refund started'); }}>Confirm rejection</button>
          : open.status === 'Accepted' ? (mode === 'handover' ? <button className="btn primary block" disabled={otp.length < 6} onClick={() => { close(); notify('Handover verified · AWB DLV1048830012'); }}>Verify OTP & hand over</button> : <button className="btn primary block" onClick={() => setMode('handover')}><KeyRound size={16} />Hand over to courier</button>)
          : <button className="btn ghost block"><FileDown size={16} />Download seller invoice</button>
      )}>
        {open && (() => {
          const l = open.lines[0]; const p = productById(l.p);
          return (
            <>
              <KV rows={[['Buyer', open.buyer], ['Product', p.name], ['Quantity', `${num(l.qty)} ${p.unit}`], ['Your price', `${inr(l.price)} / ${p.unit}`], ['Payment', open.pay], ['Route', open.route], ['Dispatch by', open.dispatchBy], open.awb && ['AWB', open.awb]]} />
              {mode === 'reject' && (
                <>
                  <Field label="Reason (shared with customer and Admin)"><select className="select"><option>Out of stock</option><option>Cannot meet dispatch date</option><option>Specification not possible</option></select></Field>
                  <Notice tone="warn">Rejecting refunds the customer automatically. Partial acceptance is not allowed yet — reject the whole sub-order or ask Admin.</Notice>
                </>
              )}
              {open.status === 'Accepted' && mode !== 'handover' && <Notice tone="info"><Truck size={14} /> Courier assigned by TrimNova: Delhivery · pickup window today 3–6 PM.</Notice>}
              {mode === 'handover' && (
                <>
                  <p className="small">Ask the courier for the 6-digit handover OTP shown in their app. The parcel is marked dispatched only after it matches.</p>
                  <OtpInput value={otp} onChange={setOtp} />
                </>
              )}
            </>
          );
        })()}
      </Sheet>
    </Screen>
  );
}

export function VendorSettlements() {
  const [s, setS] = useState(null);
  return (
    <Screen title="Settlements">
      <div className="kpis">
        <Kpi label="Eligible now" value={inr(56582.5, 0)} cap="Admin will transfer" />
        <Kpi label="On hold" value={inr(38526.4, 0)} cap="Return window open" tone="amber" />
      </div>
      <Notice tone="info">You are paid order-wise after delivery, once the return window closes, funds are reconciled and no dispute is open.</Notice>
      <div className="list">
        {SETTLEMENTS.map(x => <ListItem key={x.id} icon={Wallet} title={<span className="mono">{x.id}</span>} sub={`${x.orders} orders · net ${inr(x.net)}`} right={<Status s={x.status} />} onClick={() => setS(x)} />)}
      </div>
      <button className="btn ghost block"><FileDown size={16} />Download statement (Nov 2026)</button>
      <Sheet open={!!s} onClose={() => setS(null)} title={s?.id || ''}>
        {s && (
          <>
            <KV rows={[['Gross sales (your price + commission)', inr(s.gross)], ['Platform commission', `− ${inr(s.commission)}`], ['GST TCS (0.5%)', `− ${inr(s.tcs)}`], ['Gateway / COD fees', `− ${inr(s.fees)}`], ['Net payable', inr(s.net), 'total']]} />
            {s.utr && <Notice tone="ok">Paid {s.date} · UTR <span className="mono">{s.utr}</span></Notice>}
            {s.hold && <Notice tone="warn">{s.hold}</Notice>}
            {s.note && <Notice tone="bad">{s.note}. Still pending — Admin will retry.</Notice>}
          </>
        )}
      </Sheet>
    </Screen>
  );
}

export function VendorSubscription() {
  const plans = [
    { name: 'Basic', perks: ['Standard search ranking', 'Up to 50 listings'] },
    { name: 'Growth', perks: ['Higher ranking for eligible products', 'Up to 300 listings', '1 spotlight slot / month'] },
    { name: 'Elite', perks: ['Top ranking for eligible products', 'Unlimited listings', '4 spotlight slots / month', 'ELITE badge'], current: true },
  ];
  return (
    <Screen title="Subscription">
      <Notice tone="info">Subscriptions improve ranking and spotlight placement for your whole account. There is no bidding or pay-per-click.</Notice>
      {plans.map(p => (
        <Card key={p.name} title={<span className="row"><Crown size={16} />{p.name}</span>} right={p.current ? <Badge tone="green">Current · till 31 Mar 2027</Badge> : <span className="small muted">Price set by Admin</span>}>
          <div className="stack" style={{ gap: 4 }}>{p.perks.map(x => <div key={x} className="small row"><Check size={14} color="var(--teal-700)" />{x}</div>)}</div>
          {!p.current && <button className="btn secondary sm" style={{ marginTop: 10 }}>Request change</button>}
        </Card>
      ))}
    </Screen>
  );
}

