import { createContext, useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Menu, Bell, X, ShieldCheck, Zap, Info, AlertTriangle, CheckCircle2, XCircle, Package, Minus, Plus, ArrowUpRight, Star } from 'lucide-react';
import { CAT_ICON } from './icons';
import { catById, vendorById, productImage, inr, num } from './data';

/* Layout context: lets a screen open the drawer and know if a tab bar is shown */
export const LayoutCtx = createContext({ openDrawer: () => {}, hasTabs: false });

const STATUS_TONE = {
  Approved: 'green', Active: 'green', Live: 'green', Delivered: 'green', Paid: 'green', Succeeded: 'green', Captured: 'green', Remitted: 'green', Verified: 'green', Closed: 'green', 'Refund succeeded': 'green', Eligible: 'teal',
  'On Hold': 'amber', 'On hold': 'amber', Pending: 'amber', 'Pending approval': 'amber', 'Pending activation': 'amber', 'Awaiting Finance': 'amber', 'Awaiting delivery': 'amber', Invited: 'amber', Requested: 'amber', 'Evidence requested': 'amber', 'Awaiting customer': 'amber', 'Under review': 'amber', Flagged: 'amber', 'Flagged — still accessible': 'amber', Accepted: 'blue', New: 'blue', 'In Transit': 'blue', 'In transit': 'blue', Dispatched: 'blue', 'Out for Delivery': 'blue', 'Out for delivery': 'blue', 'Reverse pickup scheduled': 'blue', 'Reverse pickup': 'blue',
  Rejected: 'red', Failed: 'red', Frozen: 'red', 'Frozen by Admin': 'red', 'Not remitted': 'red', 'Rejected by vendor': 'red', RTO: 'red', Expired: 'red', 'Received · discrepancy': 'red', High: 'red', Medium: 'amber', Low: 'teal',
};

export const Badge = ({ tone, children, icon: Icon }) => (
  <span className={`badge ${tone || ''}`}>{Icon && <Icon size={12} />}{children}</span>
);
export const Status = ({ s }) => <Badge tone={STATUS_TONE[s] || ''}>{s}</Badge>;

export function Screen({ title, back, brand, lead, actions, children, search, cta, noPad, bell }) {
  const nav = useNavigate();
  const { openDrawer, hasTabs } = useContext(LayoutCtx);
  const cls = ['content', hasTabs ? 'with-tabs' : '', cta ? 'with-cta' : ''].join(' ');
  return (
    <>
      <header className="topbar">
        {lead ? lead : back ? (
          <button className="icon-btn" aria-label="Back" onClick={() => (typeof back === 'string' ? nav(back) : nav(-1))}><ArrowLeft size={20} /></button>
        ) : (
          <button className="icon-btn" aria-label="Menu" onClick={openDrawer}><Menu size={20} /></button>
        )}
        {!lead && (brand ? <div className="brand">Trim<span>Nova</span></div> : <div className="title">{title}</div>)}
        {brand && <div className="spacer" />}
        {actions}
        {bell && <Link to={bell} className="icon-btn" aria-label="Notifications"><Bell size={19} /><span className="dot">3</span></Link>}
      </header>
      {search}
      <main className={cls}>
        {noPad ? children : <div className="page">{children}</div>}
      </main>
      {cta && <div className={`cta-bar ${hasTabs ? 'above-tabs' : ''}`}>{cta}</div>}
    </>
  );
}

export const SectionHead = ({ title, eyebrow, to, link = 'View all' }) => (
  <div className="section-head"><div>{eyebrow && <div className="eyebrow">{eyebrow}</div>}<h2>{title}</h2></div>{to && <Link to={to}>{link}</Link>}</div>
);

export const Card = ({ title, right, children, className = '', ...rest }) => (
  <div className={`card ${className}`} {...rest}>
    {(title || right) && <div className="card-title"><h3>{title}</h3>{right}</div>}
    {children}
  </div>
);

export const Kpi = ({ label, value, cap, icon: Icon, tone, to }) => {
  const C = to ? Link : 'div';
  return (
    <C to={to} className={`kpi ${tone || ''}`}>
      <div className="k-label">{Icon && <Icon size={14} />}{label}</div>
      <div className="k-value">{value}</div>
      {cap && <div className="k-cap">{cap}</div>}
    </C>
  );
};

export const ListItem = ({ icon: Icon, title, sub, right, to, onClick }) => {
  const C = to ? Link : onClick ? 'button' : 'div';
  return (
    <C to={to} onClick={onClick} className="list-item" style={onClick ? { width: '100%', border: 0, background: 'none', textAlign: 'left', cursor: 'pointer', borderBottom: '1px solid var(--slate-100)' } : undefined}>
      {Icon && <div className="li-icon"><Icon size={18} /></div>}
      <div className="li-main"><div className="li-title">{title}</div>{sub && <div className="li-sub">{sub}</div>}</div>
      {right}
    </C>
  );
};

export const Notice = ({ tone = 'info', children }) => {
  const I = { info: Info, warn: AlertTriangle, ok: CheckCircle2, bad: XCircle, teal: ShieldCheck }[tone];
  return <div className={`notice ${tone}`}><I size={16} /><div>{children}</div></div>;
};

export function Sheet({ open, onClose, title, children, footer }) {
  if (!open) return null;
  return (
    <>
      <div className="scrim" onClick={onClose} />
      <div className="sheet" role="dialog" aria-label={title}>
        <div className="grab" />
        <div className="sheet-head"><h2>{title}</h2><button className="icon-btn light" aria-label="Close" onClick={onClose}><X size={18} /></button></div>
        <div className="sheet-body">{children}</div>
        {footer && <div className="sheet-foot">{footer}</div>}
      </div>
    </>
  );
}

export const Field = ({ label, hint, children }) => (
  <div className="field"><label>{label}</label>{children}{hint && <div className="hint">{hint}</div>}</div>
);

export const Seg = ({ value, onChange, options }) => (
  <div className="seg">{options.map(o => <button key={o} className={value === o ? 'on' : ''} onClick={() => onChange(o)}>{o}</button>)}</div>
);

export const Chips = ({ value, onChange, options }) => (
  <div className="chips">
    {options.map(o => {
      const v = typeof o === 'string' ? o : o.value;
      const l = typeof o === 'string' ? o : o.label;
      return <button key={v} className={`chip ${value === v ? 'on' : ''}`} onClick={() => onChange(v)}>{l}{o.n != null && <span className="n">{o.n}</span>}</button>;
    })}
  </div>
);

export const Empty = ({ icon: Icon = Package, title, children }) => (
  <div className="empty"><div className="ic"><Icon size={24} /></div><h3>{title}</h3><div className="small">{children}</div></div>
);

export const Thumb = ({ p, size = 92 }) => {
  const cls = catById(p.cat).cls;
  const Icon = CAT_ICON[p.cat];
  const img = productImage(p);
  return <div className={`thumb tint-${cls}`} style={{ width: size, height: size }} aria-hidden="true">{img ? <img src={img} alt="" loading="lazy" /> : <Icon size={Math.round(size * 0.4)} strokeWidth={1.5} />}</div>;
};

export const ProductCard = ({ p }) => {
  const v = vendorById(p.vendor);
  const cls = catById(p.cat).cls;
  const Icon = CAT_ICON[p.cat];
  return (
    <Link to={`/product/${p.id}`} className="gcard">
      <div className={`art tint-${cls}`}>
        {p.insta && <Badge tone="insta" icon={Zap}>Insta</Badge>}
        {productImage(p) ? <img src={productImage(p)} alt={p.name} loading="lazy" /> : <Icon size={54} strokeWidth={1.1} aria-hidden="true" />}
        <span className="go" aria-hidden="true"><ArrowUpRight size={17} /></span>
      </div>
      <div className="body">
        <div className="name">{p.name}</div>
        <div className="row xs muted meta"><Star size={12} fill="#f5a524" color="#f5a524" aria-label="Seller rating" />{v.rating}<span className="ellipsis">· {v.name}</span></div>
        <span className="price">{inr(p.tiers[0].price)} <small>/{p.unit}</small></span>
        <span className="xs muted">Min. qty {num(p.moq)}</span>
        {p.stock === 0 ? <Badge tone="red">Out of stock</Badge> : p.stock < 10000 ? <Badge tone="amber">Low stock</Badge> : null}
      </div>
    </Link>
  );
};

export const KV = ({ rows }) => (
  <dl className="kv">
    {rows.filter(Boolean).map(([k, v, cls]) => (
      <div key={k} style={{ display: 'contents' }}><dt className={cls}>{k}</dt><dd className={cls}>{v}</dd></div>
    ))}
  </dl>
);

export const Timeline = ({ steps, current, bad }) => (
  <ol className="timeline">
    {steps.map((s, i) => {
      const st = typeof s === 'string' ? { title: s } : s;
      const cls = bad && i === current ? 'bad' : i < current ? 'done' : i === current ? 'now' : '';
      return <li key={st.title} className={cls}><span className="tdot" /><div className="t-title">{st.title}</div>{st.sub && <div className="t-sub">{st.sub}</div>}</li>;
    })}
  </ol>
);

export function QtyStepper({ value, onChange, step = 1, min = 1 }) {
  return (
    <div className="stepper">
      <button aria-label="Decrease" onClick={() => onChange(Math.max(min, value - step))}><Minus size={16} /></button>
      <input inputMode="numeric" value={value} onChange={e => onChange(Number(e.target.value.replace(/\D/g, '')) || 0)} aria-label="Quantity" />
      <button aria-label="Increase" onClick={() => onChange(value + step)}><Plus size={16} /></button>
    </div>
  );
}

export function OtpInput({ length = 6, value, onChange }) {
  const digits = value.padEnd(length, ' ').slice(0, length).split('');
  return (
    <div className="otp">
      {digits.map((d, i) => (
        <input key={i} inputMode="numeric" maxLength={1} value={d.trim()} aria-label={`Digit ${i + 1}`}
          onChange={e => {
            const ch = e.target.value.replace(/\D/g, '').slice(-1);
            const arr = value.padEnd(length, ' ').split('');
            arr[i] = ch || ' ';
            onChange(arr.join('').trimEnd());
            if (ch && e.target.nextSibling) e.target.nextSibling.focus();
          }} />
      ))}
    </div>
  );
}

export function useSheet() {
  const [open, setOpen] = useState(null);
  return [open, setOpen];
}
