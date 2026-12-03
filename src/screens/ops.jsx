import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  CreditCard, Banknote, RotateCcw, Receipt, FileDown, Truck, Boxes, Zap, KeyRound, Warehouse, ShieldAlert, MessageSquare, Camera, ChevronRight,
} from 'lucide-react';
import { PAYMENTS, REFUNDS, INVOICES, INBOUND, INVENTORY, INSTA_ORDERS, WAREHOUSES, TICKETS, NDR, RISK, CASES, CASE_STEPS, vendorById, productById, inr, num } from '../data';
import { useStore } from '../store';
import { Screen, Card, Kpi, Badge, Status, Notice, Sheet, Field, Seg, Chips, KV, ListItem, Timeline, OtpInput } from '../ui';

/* ================= Finance ================= */
export function FinancePayments() {
  const [f, setF] = useState('All');
  const list = PAYMENTS.filter(p => f === 'All' || (f === 'COD' ? p.method === 'COD' : p.method !== 'COD'));
  return (
    <Screen title="Payments & COD">
      <div className="kpis">
        <Kpi label="Captured today" icon={CreditCard} value="₹6.2 L" cap="Webhooks verified" />
        <Kpi label="COD not remitted" icon={Banknote} value="₹12,400" cap="Blocks vendor payouts" tone="red" />
      </div>
      <Seg value={f} onChange={setF} options={['All', 'Prepaid', 'COD']} />
      <div className="list">
        {list.map(p => <ListItem key={p.id} icon={p.method === 'COD' ? Banknote : CreditCard} title={<span className="mono">{p.order}</span>} sub={`${p.method} · ${p.webhook} · ${p.at}`} right={<div className="right"><div className="bold small">{inr(p.amount)}</div><Status s={p.status} /></div>} />)}
      </div>
    </Screen>
  );
}

export function FinanceRefunds() {
  const [r, setR] = useState(null);
  const { notify } = useStore();
  return (
    <Screen title="Refunds">
      <Notice tone="info">A refund counts as done only when the payment provider confirms it. Pending, Failed and Unknown are not Succeeded.</Notice>
      <div className="list">
        {REFUNDS.map(x => <ListItem key={x.id} icon={RotateCcw} title={`${x.id} · ${inr(x.amount)}`} sub={`${x.ref} · ${x.customer} · ${x.method}`} right={<Status s={x.status} />} onClick={() => setR(x)} />)}
      </div>
      <Sheet open={!!r} onClose={() => setR(null)} title={r?.id || ''} footer={r && (r.status === 'Awaiting Finance' || r.status === 'Failed') && <button className="btn primary block" onClick={() => { setR(null); notify('Refund sent to provider · status Pending'); }}>{r.status === 'Failed' ? 'Retry refund' : 'Execute refund'}</button>}>
        {r && <>
          <KV rows={[['Reference', r.ref], ['Customer', r.customer], ['Amount', inr(r.amount), 'total'], ['Method', r.method], r.provider && ['Provider ref', r.provider], ['Status', <Status key="s" s={r.status} />]]} />
          {r.vendorHold && <Notice tone="warn">Vendor payable for these units is on hold. If the vendor was already paid, a recovery is created against the next payout.</Notice>}
          {r.method.includes('bank') && <Field label="Verified bank account"><input className="input" disabled value="ICICI ••8812 · penny-drop verified" /></Field>}
        </>}
      </Sheet>
    </Screen>
  );
}

export function FinanceInvoices() {
  const [t, setT] = useState('All');
  const types = ['All', 'Seller invoice', 'Commission invoice', 'Credit note', 'Rent invoice'];
  return (
    <Screen title="Invoices">
      <Chips value={t} onChange={setT} options={types} />
      <div className="list">
        {INVOICES.filter(i => t === 'All' || i.type === t).map(i => <ListItem key={i.no} icon={Receipt} title={<span className="mono">{i.no}</span>} sub={`${i.type} · ${i.party} · ${i.date}`} right={<div className="right"><div className="bold small">{inr(i.amount)}</div><button className="btn xs ghost"><FileDown size={12} />PDF</button></div>} />)}
      </div>
      <p className="xs muted">Issued invoices are never edited. Corrections are made with credit notes.</p>
    </Screen>
  );
}

export function FinanceRecon() {
  return (
    <Screen title="Reconciliation">
      <Card title="Today · 1 Dec 2026">
        <KV rows={[['Gateway captures', inr(621480)], ['Matched to orders', inr(621480)], ['COD remitted by couriers', inr(84200)], ['COD expected', inr(96600)], ['Shortfall', inr(12400), 'total']]} />
      </Card>
      <Notice tone="bad">Delhivery remittance of 26 Nov is short by ₹12,400 for 3 orders. Payouts for those vendors are blocked until it arrives.</Notice>
      <Card title="Ledger entries (sub-order TN-24-118204-A)">
        <table className="table">
          <thead><tr><th>Entry</th><th className="right">Amount</th></tr></thead>
          <tbody>
            {[['Customer paid (incl. GST)', 38312.52], ['Vendor sale value', 33550], ['Platform commission', 2684], ['GST on commission', 483.12], ['GST TCS 0.5%', 167.75], ['Gateway fee', 452.22], ['Shipping (Insta)', 220]].map(([k, v]) => <tr key={k}><td>{k}</td><td className="right">{inr(v)}</td></tr>)}
          </tbody>
        </table>
        <div className="hint" style={{ marginTop: 8 }}>Commission, gateway fee, COD fee and shipping are kept as separate entries.</div>
      </Card>
      <button className="btn ghost block"><FileDown size={16} />Upload bank statement</button>
    </Screen>
  );
}

/* ================= Warehouse ================= */
const STAGES = ['Pick', 'Pack', 'Handover', 'Out for delivery'];

export function WarehouseInsta() {
  const [hub, setHub] = useState('WH-BHW');
  const [o, setO] = useState(null);
  const [otp, setOtp] = useState('');
  const { notify } = useStore();
  const list = INSTA_ORDERS.filter(x => x.hub === hub);
  return (
    <Screen title="TrimInsta ops">
      <select className="select" value={hub} onChange={e => setHub(e.target.value)}>{WAREHOUSES.map(w => <option key={w.id} value={w.id}>{w.name}</option>)}</select>
      <div className="kpis">
        {STAGES.map(s => <Kpi key={s} label={s} value={list.filter(x => x.stage === s).length} />)}
      </div>
      {list.map(x => (
        <button key={x.id} className="card link" style={{ textAlign: 'left', width: '100%', cursor: 'pointer' }} onClick={() => setO(x)}>
          <div className="row between"><span className="mono bold">{x.id}</span><Badge tone="insta" icon={Zap}>Due {x.due}</Badge></div>
          <div className="small" style={{ marginTop: 4 }}>{x.items}</div>
          <div className="row between xs muted" style={{ marginTop: 6 }}><span>{x.customer}</span><span>{x.cod ? 'COD' : 'Prepaid'} · {x.stage}</span></div>
        </button>
      ))}
      {!list.length && <p className="lead" style={{ textAlign: 'center', padding: 30 }}>No Insta orders at this hub right now.</p>}
      <Sheet open={!!o} onClose={() => { setO(null); setOtp(''); }} title={o?.id || ''} footer={o && (
        o.stage === 'Handover' ? <button className="btn primary block" disabled={otp.length < 6} onClick={() => { setO(null); setOtp(''); notify('Handed to delivery partner'); }}><KeyRound size={16} />Verify OTP & hand over</button>
          : o.stage === 'Out for delivery' ? null
          : <button className="btn primary block" onClick={() => { setO(null); notify(`${o.stage} confirmed`); }}>Confirm {o.stage.toLowerCase()}</button>
      )}>
        {o && <>
          <Timeline steps={STAGES} current={STAGES.indexOf(o.stage)} />
          <KV rows={[['Items', o.items], ['Customer', o.customer], ['Payment', o.cod ? 'COD — partner collects and transfers' : 'Prepaid'], ['Bin', 'A-03-2']]} />
          {o.stage === 'Pick' && <Notice tone="info">Scan each carton. Quantity must match exactly — picking reserved stock only.</Notice>}
          {o.stage === 'Handover' && <><p className="small">Enter the delivery partner's 6-digit handover OTP.</p><OtpInput value={otp} onChange={setOtp} /></>}
        </>}
      </Sheet>
    </Screen>
  );
}

export function WarehouseInbound() {
  const [r, setR] = useState(null);
  const { notify } = useStore();
  return (
    <Screen title="Inbound & receiving">
      <div className="list">
        {INBOUND.map(x => <ListItem key={x.id} icon={Truck} title={`${x.id} · ${vendorById(x.vendor).name}`} sub={`${x.items} · ETA ${x.eta}`} right={<Status s={x.status} />} onClick={() => setR(x)} />)}
      </div>
      <Sheet open={!!r} onClose={() => setR(null)} title={r?.id || ''} footer={r && (
        r.status === 'Requested' ? <><button className="btn danger" onClick={() => { setR(null); notify('Transfer request rejected'); }}>Reject</button><button className="btn primary" style={{ flex: 1 }} onClick={() => { setR(null); notify('Transfer approved · vendor can ship'); }}>Approve transfer</button></>
          : r.status === 'In transit' ? <button className="btn primary block" onClick={() => { setR(null); notify('Receipt saved · stock added after count'); }}>Save received count</button> : null
      )}>
        {r && <>
          <KV rows={[['Vendor', vendorById(r.vendor).name], ['Hub', WAREHOUSES.find(w => w.id === r.hub).name], ['Expected', r.items]]} />
          {r.status === 'In transit' && <><Field label="Counted quantity"><input className="input" inputMode="numeric" placeholder="Count every carton" /></Field><Field label="Damaged / short (if any)"><input className="input" inputMode="numeric" placeholder="0" /></Field><Field label="Photos"><div className="upload"><Camera size={18} /> Add photos</div></Field></>}
          {r.diff && <Notice tone="bad">{r.diff}. Vendor notified; 180 units moved to quarantine.</Notice>}
        </>}
      </Sheet>
    </Screen>
  );
}

export function WarehouseInventory() {
  const [hub, setHub] = useState('All');
  const list = INVENTORY.filter(i => hub === 'All' || i.hub === hub);
  return (
    <Screen title="Inventory & bins">
      <Chips value={hub} onChange={setHub} options={['All', ...WAREHOUSES.map(w => ({ value: w.id, label: w.name.split(' · ')[0] }))]} />
      {list.map(i => {
        const p = productById(i.p);
        const sellable = i.onHand - i.reserved - i.quarantine;
        return (
          <Card key={i.p + i.hub} className="tight">
            <div className="row between"><span className="bold small grow ellipsis">{p.name}</span><span className="mono xs">{i.bin}</span></div>
            <div className="xs muted">{vendorById(p.vendor).name} · {WAREHOUSES.find(w => w.id === i.hub).name}</div>
            <table className="table" style={{ marginTop: 6 }}>
              <thead><tr><th>On hand</th><th>Reserved</th><th>Quarantine</th><th>Sellable</th></tr></thead>
              <tbody><tr><td>{num(i.onHand)}</td><td>{num(i.reserved)}</td><td>{num(i.quarantine)}</td><td className="bold">{num(sellable)}</td></tr></tbody>
            </table>
          </Card>
        );
      })}
      <button className="btn ghost block"><Boxes size={16} />Stock adjustment (with reason)</button>
    </Screen>
  );
}

export function WarehouseRent() {
  return (
    <Screen title="Space & rent">
      <Notice tone="info">Vendors are billed monthly for the space they actually use, on a separate rent invoice. The rate per sq ft is set by Admin.</Notice>
      {[['NovaTex Manufacturing', 310, 'WH-BHW'], ['AccessoryPlus', 540, 'WH-BHW'], ['ZipKing International', 120, 'WH-OKH']].map(([v, sq, h]) => (
        <Card key={v} className="tight">
          <div className="row between"><span className="bold small">{v}</span><span className="small">{sq} sq ft</span></div>
          <div className="xs muted">{WAREHOUSES.find(w => w.id === h).name} · measured 30 Nov</div>
        </Card>
      ))}
      <button className="btn primary block"><Warehouse size={16} />Submit November measurements</button>
    </Screen>
  );
}

/* ================= Support ================= */
export function SupportTickets() {
  const [f, setF] = useState('Open');
  const list = TICKETS.filter(t => f === 'All' || (f === 'Open' ? t.status !== 'Closed' : t.status === 'Closed'));
  return (
    <Screen title="All tickets">
      <Seg value={f} onChange={setF} options={['Open', 'Closed', 'All']} />
      {list.map(t => (
        <Link key={t.id} to={`/support/tickets/${t.id}`} className="card link">
          <div className="row between"><span className="mono bold">{t.id}</span><Status s={t.priority} /></div>
          <div className="bold small" style={{ marginTop: 6 }}>{t.type} · {t.ref}</div>
          <div className="row between xs muted" style={{ marginTop: 4 }}><span>{t.party}</span><span>SLA {t.sla}</span></div>
          <div style={{ marginTop: 8 }}><Status s={t.status} /></div>
        </Link>
      ))}
    </Screen>
  );
}

export function SupportTicket() {
  const { id } = useParams();
  const t = TICKETS.find(x => x.id === id) || TICKETS[0];
  const c = CASES.find(x => x.id === t.ref);
  const [remedy, setRemedy] = useState('Refund');
  const { notify } = useStore();
  return (
    <Screen back title={t.id} cta={c && <><button className="btn ghost" onClick={() => notify('Evidence requested from customer')}>Request evidence</button><button className="btn primary" style={{ flex: 1 }} onClick={() => notify(`${remedy} sent to Finance for approval`)}>Approve {remedy.toLowerCase()}</button></>}>
      <Card><KV rows={[['Type', t.type], ['Reference', t.ref], ['Party', t.party], ['Priority', <Status key="p" s={t.priority} />], ['SLA', t.sla], ['Opened', t.opened]]} /></Card>
      {c && <>
        <Card title="Claim check">
          <KV rows={[['Product', productById(c.product).name], ['Damaged qty', num(c.qty)], ['Delivered', '25 Nov 2026'], ['Raised', `${c.opened} · within 7-day window`]]} />
          <div className="row" style={{ marginTop: 10 }}>{[1, 2, 3].map(i => <div key={i} className="thumb" style={{ width: 64, height: 64 }}><Camera size={18} /></div>)}</div>
        </Card>
        <Card title="Progress"><Timeline steps={CASE_STEPS} current={c.step} /></Card>
        <Field label="Remedy"><Seg value={remedy} onChange={setRemedy} options={['Refund', 'Replacement', 'Split']} /></Field>
        {remedy === 'Replacement' && <Notice tone="info">Creates a linked zero-value replacement order. No new sale or commission.</Notice>}
      </>}
      <Card title="Notes">
        <div className="small"><span className="bold">Rahul (Support):</span> Pickup booked with Delhivery for 2 Dec. Vendor informed.</div>
        <div className="row" style={{ marginTop: 10 }}><input className="input" placeholder="Add a note" /><button className="icon-btn light" aria-label="Send"><MessageSquare size={18} /></button></div>
      </Card>
    </Screen>
  );
}

export function SupportDisputes() {
  return (
    <Screen title="Return disputes">
      <Notice tone="warn">These claims have conflicting evidence between customer and vendor. Arrange inspection before deciding.</Notice>
      <div className="list">
        {CASES.concat([{ id: 'CS-4019', order: 'TN-24-117810-A', product: 'P-2003', qty: 200, reason: 'Slider not locking', status: 'Under review', opened: '30 Nov 2026' }]).map(c => (
          <ListItem key={c.id} icon={RotateCcw} title={`${c.id} · ${num(c.qty)} units`} sub={`${c.reason} · ${c.order}`} right={<Status s={c.status} />} to="/support/tickets/TK-9012" />
        ))}
      </div>
    </Screen>
  );
}

export function SupportNdr() {
  const { notify } = useStore();
  return (
    <Screen title="NDR cases">
      <p className="lead">Failed delivery attempts reported by the courier. Contact the customer before the next attempt.</p>
      {NDR.map(n => (
        <Card key={n.awb} title={<span className="mono">{n.awb}</span>} right={<Badge tone="amber">Attempt {n.attempts}</Badge>}>
          <KV rows={[['Order', n.order], ['Reason', n.reason], ['Next step', n.next]]} />
          <div className="row" style={{ marginTop: 10 }}><button className="btn secondary sm" onClick={() => notify('Re-attempt requested')}>Re-attempt</button><button className="btn danger sm" onClick={() => notify('Marked for RTO')}>Return to origin</button></div>
        </Card>
      ))}
    </Screen>
  );
}

export function SupportRisk() {
  const [r, setR] = useState(null);
  const { notify } = useStore();
  return (
    <Screen title="Risk flags & appeals">
      <Notice tone="info">Flags are raised automatically. Support reviews the evidence; only Admin can freeze or reactivate an account.</Notice>
      <div className="list">
        {RISK.map(x => <ListItem key={x.id} icon={ShieldAlert} title={x.who} sub={`${x.kind} · ${x.signal}${x.appeal ? ` · ${x.appeal}` : ''}`} right={<ChevronRight size={18} />} onClick={() => setR(x)} />)}
      </div>
      <Sheet open={!!r} onClose={() => setR(null)} title={r?.who || ''} footer={<><button className="btn ghost" onClick={() => { setR(null); notify('Flag cleared with note'); }}>Clear flag</button><button className="btn primary" style={{ flex: 1 }} onClick={() => { setR(null); notify('Sent to Admin with evidence'); }}>Escalate to Admin</button></>}>
        {r && <>
          <div className="row"><Status s={r.status} /><Badge>{r.kind}</Badge></div>
          <p className="small">{r.signal}</p>
          {r.appeal && <Notice tone="info">{r.appeal}: “Complaints were from one buyer's mislabelled batch, now corrected.”</Notice>}
          <Field label="Support review notes"><textarea className="textarea" /></Field>
        </>}
      </Sheet>
    </Screen>
  );
}

