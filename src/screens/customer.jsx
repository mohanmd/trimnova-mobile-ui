import { useContext, useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  Search, SlidersHorizontal, Zap, Truck, ShieldCheck, ShoppingCart, Package, FileDown, Camera,
  MapPin, ChevronRight, Bell, LogOut, MessageSquareQuote, Store, Trash2, Clock, LifeBuoy, CreditCard, Smartphone, Landmark, Banknote,
} from 'lucide-react';
import {
  CLASSIFICATIONS, CATEGORIES, CERTS, PRODUCTS, ORDERS, CASES, CASE_STEPS, ADDRESSES, NOTIFICATIONS,
  catById, vendorById, productById, priceFor, inr, num,
} from '../data';
import { CAT_ICON } from '../icons';
import { useStore, ROLES } from '../store';
import {
  Screen, SectionHead, Card, Badge, Status, ProductCard, Thumb, KV, Notice, Sheet, Field, Chips, Seg, QtyStepper, Timeline, Empty, ListItem, LayoutCtx,
} from '../ui';

const SearchBar = ({ value = '', autoFocus, onFilter, active }) => {
  const nav = useNavigate();
  const [q, setQ] = useState(value);
  return (
    <div className="searchbar">
      <form className="search" onSubmit={e => { e.preventDefault(); nav(`/categories?q=${encodeURIComponent(q)}`); }}>
        <Search size={18} />
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search by product, SKU or HSN" autoFocus={autoFocus} aria-label="Search products" />
      </form>
      <button type="button" className="search-filter" aria-label="Filters" onClick={onFilter || (() => nav('/categories?filters=1'))}>
        <SlidersHorizontal size={19} />{active > 0 && <span className="dot">{active}</span>}
      </button>
    </div>
  );
};

const CartButton = () => {
  const { cart } = useStore();
  return <Link to="/cart" className="icon-btn" aria-label="Cart"><ShoppingCart size={19} />{cart.length > 0 && <span className="dot">{cart.length}</span>}</Link>;
};

/* ---------- Home ---------- */
export function Home() {
  const { openDrawer } = useContext(LayoutCtx);
  const { who } = ROLES.customer;
  return (
    <Screen bell="/notifications" actions={<CartButton />} search={<SearchBar />} lead={
      <div className="greet">
        <button className="avatar" aria-label="Menu" onClick={openDrawer}>{who[0]}</button>
        <div className="grow"><div className="xs muted">Welcome back</div><div className="who ellipsis">{who}</div></div>
      </div>
    }>
      <nav className="cats" aria-label="Shop by category">
        <Link to="/categories?delivery=insta"><span className="ic tint-insta"><Zap size={26} strokeWidth={1.6} /></span>TrimInsta 6-Hour</Link>
        {CATEGORIES.map(c => {
          const I = CAT_ICON[c.id];
          return <Link key={c.id} to={`/categories?cat=${c.id}`}><span className={`ic tint-${c.cls}`}><I size={26} strokeWidth={1.6} /></span>{c.name}</Link>;
        })}
      </nav>
      <Link to="/quote" className="btn secondary block"><MessageSquareQuote size={17} />Request a quote</Link>

      <div className="banners">
        <div className="banner">
          <Package className="deco" size={170} strokeWidth={1.2} aria-hidden="true" />
          <h2>Custom Print & Packaging for Your Business</h2>
          <p>Labels, tags, packaging, bags, apparel and diaries from verified Indian manufacturers. Tiered bulk pricing and GST invoices per supplier.</p>
          <Link to="/categories" className="btn sm">Shop products</Link>
        </div>
        <div className="banner warm">
          <Zap className="deco" size={170} strokeWidth={1.2} aria-hidden="true" />
          <h2>TrimInsta 6-Hour delivery</h2>
          <p>Urgent order? Stock held in 4 hubs. Standard orders dispatch in 48 hours.</p>
          <Link to="/categories?delivery=insta" className="btn sm"><Zap size={15} />Shop TrimInsta</Link>
        </div>
      </div>

      <SectionHead title="Newly launched" />
      <div className="prow">{['P-3007', 'P-3008', 'P-2008', 'P-2001'].map(productById).map(p => <ProductCard key={p.id} p={p} />)}</div>

      <SectionHead title="Popular with manufacturers" to="/categories" />
      <div className="pgrid">{['P-1001', 'P-3001', 'P-3003', 'P-1004', 'P-3005', 'P-2004'].map(productById).map(p => <ProductCard key={p.id} p={p} />)}</div>

      <SectionHead title="Apparel" to="/categories?cat=apparel" />
      <div className="pgrid">{PRODUCTS.filter(p => p.cat === 'apparel').map(p => <ProductCard key={p.id} p={p} />)}</div>

      <SectionHead title="Packaging & Bags" to="/categories?cls=pack" />
      <div className="prow">{PRODUCTS.filter(p => catById(p.cat).cls === 'pack').map(p => <ProductCard key={p.id} p={p} />)}</div>

      <SectionHead title="Drinkware" to="/categories?cat=drinkware" />
      <div className="pgrid">{PRODUCTS.filter(p => p.cat === 'drinkware').map(p => <ProductCard key={p.id} p={p} />)}</div>

      <SectionHead title="Calendars & Diaries" to="/categories?cat=diaries" />
      <div className="prow">{PRODUCTS.filter(p => p.cat === 'diaries').map(p => <ProductCard key={p.id} p={p} />)}</div>

      <Card>
        <div className="row top">
          <div className="li-icon" style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--brand-50)', color: 'var(--brand-700)', display: 'grid', placeItems: 'center', flexShrink: 0 }}><ShieldCheck size={18} /></div>
          <div><h3>Certified supply chain</h3><p className="small muted" style={{ marginTop: 4 }}>Each supplier's certificates are verified individually. Expired certificates are hidden and block sales automatically.</p></div>
        </div>
        <div className="row wrap" style={{ marginTop: 10 }}>{CERTS.map(c => <Badge key={c} tone="outline">{c}</Badge>)}</div>
      </Card>
    </Screen>
  );
}

/* ---------- Categories / search results ---------- */
export function Categories() {
  const [params] = useSearchParams();
  const [cls, setCls] = useState(params.get('cls') || 'all');
  const [cat, setCat] = useState(params.get('cat') || 'all');
  const [cert, setCert] = useState('any');
  const [delivery, setDelivery] = useState(params.get('delivery') || 'any');
  const [maxMoq, setMaxMoq] = useState('');
  const [sort, setSort] = useState('Relevance');
  const [filters, setFilters] = useState(params.get('filters') === '1');
  const q = (params.get('q') || '').toLowerCase();

  const results = useMemo(() => {
    let r = PRODUCTS.filter(p => {
      const c = catById(p.cat);
      if (q && !`${p.name} ${p.sku} ${p.hsn} ${c.name}`.toLowerCase().includes(q)) return false;
      if (cls !== 'all' && c.cls !== cls) return false;
      if (cat !== 'all' && p.cat !== cat) return false;
      if (cert !== 'any' && !p.certs.includes(cert)) return false;
      if (delivery === 'insta' && !p.insta) return false;
      if (maxMoq && p.moq > Number(maxMoq)) return false;
      return true;
    });
    if (sort === 'Price: low to high') r = [...r].sort((a, b) => a.tiers[0].price - b.tiers[0].price);
    if (sort === 'Price: high to low') r = [...r].sort((a, b) => b.tiers[0].price - a.tiers[0].price);
    if (sort === 'MOQ: lowest first') r = [...r].sort((a, b) => a.moq - b.moq);
    return r;
  }, [q, cls, cat, cert, delivery, maxMoq, sort]);

  const active = [cls !== 'all', cat !== 'all', cert !== 'any', delivery !== 'any', !!maxMoq].filter(Boolean).length;

  return (
    <Screen title={q ? `“${params.get('q')}”` : 'Marketplace'} actions={<CartButton />} search={<SearchBar value={params.get('q') || ''} onFilter={() => setFilters(true)} active={active} />}>
      <Chips value={cls} onChange={v => { setCls(v); setCat('all'); }} options={[{ value: 'all', label: 'All' }, ...CLASSIFICATIONS.map(c => ({ value: c.id, label: c.name }))]} />
      <div className="row between">
        <span className="small muted">{results.length} results · prices pre-tax</span>
        <div className="row">
          <select className="select" style={{ height: 34, width: 'auto', fontSize: 13, borderRadius: 999 }} value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort">
            {['Relevance', 'Price: low to high', 'Price: high to low', 'MOQ: lowest first'].map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
      </div>
      {results.length ? <div className="pgrid">{results.map(p => <ProductCard key={p.id} p={p} />)}</div>
        : <Empty icon={Search} title="No products match">Try removing a filter or searching by HSN code.</Empty>}

      <Sheet open={filters} onClose={() => setFilters(false)} title="Filters"
        footer={<><button className="btn ghost" onClick={() => { setCls('all'); setCat('all'); setCert('any'); setDelivery('any'); setMaxMoq(''); }}>Clear all</button><button className="btn primary" style={{ flex: 1 }} onClick={() => setFilters(false)}>Show {results.length} results</button></>}>
        <Field label="Category">
          <select className="select" value={cat} onChange={e => setCat(e.target.value)}>
            <option value="all">All categories</option>
            {CATEGORIES.filter(c => cls === 'all' || c.cls === cls).map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </Field>
        <Field label="Certification"><Chips value={cert} onChange={setCert} options={[{ value: 'any', label: 'Any' }, ...CERTS]} /></Field>
        <Field label="Delivery type"><Seg value={delivery === 'insta' ? 'TrimInsta 6-Hour' : 'Any'} onChange={v => setDelivery(v === 'Any' ? 'any' : 'insta')} options={['Any', 'TrimInsta 6-Hour']} /></Field>
        <Field label="Max MOQ"><input className="input" inputMode="numeric" value={maxMoq} onChange={e => setMaxMoq(e.target.value.replace(/\D/g, ''))} placeholder="e.g. 1000" /></Field>
      </Sheet>
    </Screen>
  );
}

/* ---------- Product detail ---------- */
export function Product() {
  const { id } = useParams();
  const p = productById(id) || PRODUCTS[0];
  const v = vendorById(p.vendor);
  const c = catById(p.cat);
  const HeroIcon = CAT_ICON[p.cat];
  const { addToCart, notify } = useStore();
  const nav = useNavigate();
  const [qty, setQty] = useState(p.moq);
  const [route, setRoute] = useState('Standard');
  const [addr, setAddr] = useState('A1');
  const unit = priceFor(p, qty);
  const sub = unit * qty;
  const gst = sub * c.gst / 100;
  const qtyError = qty < p.moq ? `Minimum order is ${num(p.moq)} ${p.unit}` : (qty - p.moq) % p.step !== 0 ? `Order in steps of ${num(p.step)} ${p.unit}` : null;
  const oos = p.stock === 0;
  const others = [
    { vendor: 'FuseRight Textiles', price: +(p.tiers[0].price * 1.06).toFixed(2), lead: '96h', moq: p.moq * 2 },
    { vendor: 'AccessoryPlus', price: +(p.tiers[0].price * 1.11).toFixed(2), lead: '72h', moq: p.moq },
  ];

  return (
    <Screen back title={c.name} actions={<CartButton />} cta={
      <>
        <div className="grow"><div className="price">{inr(sub + gst)}</div><div className="xs muted">incl. GST {c.gst}%</div></div>
        <button className="btn primary" disabled={!!qtyError || oos} onClick={() => { addToCart(p.id, qty, route); notify('Added to cart'); nav('/cart'); }}><ShoppingCart size={17} />Add to cart</button>
      </>
    }>
      <div className={`thumb gallery tint-${c.cls}`}>{p.insta && <Badge tone="insta" icon={Zap}>TrimInsta Available</Badge>}<HeroIcon size={120} strokeWidth={0.9} aria-hidden="true" /></div>
      <div className="stack">
        <div className="small muted">SKU <span className="mono bold">{p.sku}</span> · HSN <span className="mono bold">{p.hsn}</span></div>
        <h1>{p.name}</h1>
        <div className="row"><span className="price" style={{ fontSize: 24 }}>{inr(unit)}</span><span className="muted small">/ {p.unit} · pre-tax</span></div>
        <div className="small muted">MOQ {num(p.moq)} {p.unit} · pack multiple {num(p.step)}</div>
        {oos ? <Badge tone="red">Out of stock</Badge> : p.stock < 10000 ? <Badge tone="amber">Low stock · {num(p.stock)} left</Badge> : <Badge tone="green">In stock · {num(p.stock)} {p.unit}</Badge>}
        <p className="small" style={{ color: 'var(--slate-600)' }}>{p.desc}</p>
      </div>

      <Card title="Volume pricing">
        <div className="tiers">
          {p.tiers.map((t, i) => (
            <button key={t.min} className={`tier ${unit === t.price ? 'on' : ''}`} onClick={() => setQty(t.min)}>
              <div className="q">{num(t.min)}{t.max ? `–${num(t.max)}` : '+'}</div>
              <div className="p">{inr(t.price)}</div>
              <div className="s">{i === 0 ? 'Base price' : `Save ${Math.round((1 - t.price / p.tiers[0].price) * 100)}%`}</div>
            </button>
          ))}
        </div>
      </Card>

      <Card title="Quantity & delivery">
        <div className="stack lg">
          <div className="row between">
            <QtyStepper value={qty} onChange={setQty} step={p.step} min={p.moq} />
            <span className="small muted">{p.unit}</span>
          </div>
          {qtyError && <div className="error-text">{qtyError}</div>}
          <Field label="Deliver to">
            <select className="select" value={addr} onChange={e => setAddr(e.target.value)}>{ADDRESSES.map(a => <option key={a.id} value={a.id}>{a.label} · {a.pin}</option>)}</select>
          </Field>
          <label className={`radio-card ${route === 'Standard' ? 'on' : ''}`}>
            <input type="radio" checked={route === 'Standard'} onChange={() => setRoute('Standard')} />
            <div><div className="bold row"><Truck size={15} />Standard delivery</div><div className="small muted">Direct from the vendor's factory. Dispatch in {p.std}h. Courier assigned by TrimNova.</div></div>
          </label>
          <label className={`radio-card ${route === 'Insta' ? 'on' : ''}`} style={!p.insta || addr === 'A3' ? { opacity: .5 } : undefined}>
            <input type="radio" disabled={!p.insta || addr === 'A3'} checked={route === 'Insta'} onChange={() => setRoute('Insta')} />
            <div><div className="bold row"><Zap size={15} color="var(--insta)" />TrimInsta 6-hour</div>
              <div className="small muted">{p.insta && addr !== 'A3' ? `From Bhiwandi Hub (4.2 km) · ${num(p.hubStock)} ${p.unit} at hub` : 'Not available for this product or address (needs hub stock within 6 km).'}</div></div>
          </label>
          <KV rows={[[`${num(qty)} × ${inr(unit)}`, inr(sub)], [`GST (${c.gst}%)`, inr(gst)], ['Total payable', inr(sub + gst), 'total']]} />
          <div className="hint">Shipping is calculated at checkout. One GST invoice from this supplier.</div>
        </div>
      </Card>

      <Card>
        <div className="row top">
          <div className="thumb" style={{ width: 44, height: 44, fontSize: 18 }}>{v.name[0]}</div>
          <div className="grow">
            <div className="row between"><h3>{v.name}</h3><Badge tone="dark">{v.tier}</Badge></div>
            <div className="small muted">{v.city} · ★ {v.rating}</div>
            <div className="verified"><ShieldCheck size={13} />Official Verified Supplier · GST verified</div>
          </div>
        </div>
        <div className="row wrap" style={{ marginTop: 10 }}>{p.certs.map(x => <Badge key={x} tone="green">{x}</Badge>)}</div>
      </Card>

      <Card title="Also sold by" right={<span className="xs muted">same product</span>}>
        {others.map(o => (
          <div key={o.vendor} className="row between" style={{ padding: '8px 0', borderTop: '1px solid var(--slate-100)' }}>
            <div><div className="bold small">{o.vendor}</div><div className="xs muted">MOQ {num(o.moq)} · dispatch {o.lead}</div></div>
            <div className="right"><div className="bold">{inr(o.price)}</div><button className="btn xs ghost">View offer</button></div>
          </div>
        ))}
      </Card>

      <Card title="Technical specifications">
        <KV rows={Object.entries(p.specs)} />
        <div className="row" style={{ marginTop: 12 }}><button className="btn ghost sm"><FileDown size={15} />TDS PDF</button><button className="btn secondary sm">Request sample</button></div>
      </Card>
    </Screen>
  );
}

/* ---------- Cart ---------- */
export function Cart() {
  const { cartLines, updateQty, removeFromCart } = useStore();
  const nav = useNavigate();
  const groups = useMemo(() => {
    const g = {};
    cartLines.forEach(l => { (g[l.prod.vendor] = g[l.prod.vendor] || []).push(l); });
    return Object.entries(g);
  }, [cartLines]);
  const sub = cartLines.reduce((s, l) => s + l.amount, 0);
  const gst = cartLines.reduce((s, l) => s + l.amount * catById(l.prod.cat).gst / 100, 0);
  const invalid = cartLines.some(l => l.qty < l.prod.moq || (l.qty - l.prod.moq) % l.prod.step !== 0);

  if (!cartLines.length) return <Screen title="Cart"><Empty icon={ShoppingCart} title="Your cart is empty">Add products from verified suppliers to start an order.</Empty><Link to="/" className="btn primary block">Browse marketplace</Link></Screen>;

  return (
    <Screen title={`Cart (${cartLines.length})`} cta={
      <>
        <div className="grow"><div className="price">{inr(sub + gst)}</div><div className="xs muted">{groups.length} sellers · incl. GST</div></div>
        <button className="btn primary" disabled={invalid} onClick={() => nav('/checkout')}>Checkout</button>
      </>
    }>
      <Notice tone="info">Items are grouped by seller. Each seller ships separately and issues its own GST invoice.</Notice>
      {groups.map(([vid, lines]) => {
        const v = vendorById(vid);
        const vs = lines.reduce((s, l) => s + l.amount, 0);
        return (
          <Card key={vid} title={<span className="row"><Store size={16} />{v.name}</span>} right={<span className="small bold">{inr(vs)}</span>}>
            <div className="stack lg">
              {lines.map(l => {
                const err = l.qty < l.prod.moq ? `Min ${num(l.prod.moq)}` : (l.qty - l.prod.moq) % l.prod.step !== 0 ? `Steps of ${num(l.prod.step)}` : null;
                return (
                  <div key={l.p} className="cart-line">
                    <Thumb p={l.prod} size={68} />
                    <div className="grow stack" style={{ gap: 6 }}>
                      <Link to={`/product/${l.p}`} className="bold small" style={{ color: 'var(--navy-800)' }}>{l.prod.name}</Link>
                      <div className="row"><Badge tone={l.route === 'Insta' ? 'insta' : ''}>{l.route === 'Insta' ? '6-hr Insta' : 'Standard'}</Badge><span className="xs muted">{inr(l.unit)}/{l.prod.unit}</span></div>
                      <div className="row between">
                        <QtyStepper value={l.qty} onChange={q => updateQty(l.p, q)} step={l.prod.step} min={l.prod.moq} />
                        <button className="icon-btn light" aria-label="Remove" onClick={() => removeFromCart(l.p)}><Trash2 size={16} /></button>
                      </div>
                      {err && <div className="error-text">{err}</div>}
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        );
      })}
      <Card title="Price details">
        <KV rows={[['Subtotal (pre-tax)', inr(sub)], ['GST', inr(gst)], ['Shipping', 'At checkout'], ['Total', inr(sub + gst), 'total']]} />
      </Card>
    </Screen>
  );
}

/* ---------- Checkout ---------- */
export function Checkout() {
  const { cartLines, clearCart } = useStore();
  const nav = useNavigate();
  const [addr, setAddr] = useState('A1');
  const [pay, setPay] = useState('upi');
  const [paying, setPaying] = useState(false);
  const sub = cartLines.reduce((s, l) => s + l.amount, 0);
  const gst = cartLines.reduce((s, l) => s + l.amount * catById(l.prod.cat).gst / 100, 0);
  const vendors = [...new Set(cartLines.map(l => l.prod.vendor))];
  const shipping = vendors.length * 180;
  const total = sub + gst + shipping;
  const codOk = cartLines.every(l => l.p !== 'P-2001');
  const methods = [
    { id: 'upi', label: 'UPI', icon: Smartphone, sub: 'Up to ₹1,00,000 per payment' },
    { id: 'card', label: 'Credit / debit card', icon: CreditCard, sub: 'Visa, Mastercard, RuPay' },
    { id: 'nb', label: 'Net banking', icon: Landmark, sub: 'All major Indian banks' },
    { id: 'cod', label: 'Cash on delivery', icon: Banknote, sub: codOk ? 'Eligible for every item in this order' : 'Not eligible: RFID tags are prepaid only', disabled: !codOk },
  ];

  return (
    <Screen back title="Checkout" cta={
      <>
        <div className="grow"><div className="price">{inr(total)}</div><div className="xs muted">{vendors.length} sub-orders</div></div>
        <button className="btn primary" disabled={paying} onClick={() => { setPaying(true); setTimeout(() => { clearCart(); nav('/order-confirmation'); }, 900); }}>{paying ? 'Processing…' : pay === 'cod' ? 'Place order' : `Pay ${inr(total, 0)}`}</button>
      </>
    }>
      <h2>Delivery address</h2>
      <div className="stack">
        {ADDRESSES.map(a => (
          <label key={a.id} className={`radio-card ${addr === a.id ? 'on' : ''}`}>
            <input type="radio" checked={addr === a.id} onChange={() => setAddr(a.id)} />
            <div><div className="bold">{a.label}</div><div className="small muted">{a.line} · {a.pin}</div><div className="xs muted mono">GSTIN {a.gstin}</div></div>
          </label>
        ))}
      </div>

      <h2>Shipments</h2>
      {vendors.map((vid, i) => {
        const lines = cartLines.filter(l => l.prod.vendor === vid);
        return (
          <Card key={vid} className="tight">
            <div className="row between"><span className="bold small">Sub-order {String.fromCharCode(65 + i)} · {vendorById(vid).name}</span><span className="small">{inr(lines.reduce((s, l) => s + l.amount, 0))}</span></div>
            {lines.map(l => <div key={l.p} className="xs muted" style={{ marginTop: 4 }}>{num(l.qty)} × {l.prod.name.split(',')[0]} · {l.route === 'Insta' ? '6-hour Insta' : `Standard, dispatch ${l.prod.std}h`}</div>)}
          </Card>
        );
      })}

      <h2>Payment</h2>
      <div className="stack">
        {methods.map(m => (
          <label key={m.id} className={`radio-card ${pay === m.id ? 'on' : ''}`} style={m.disabled ? { opacity: .5 } : undefined}>
            <input type="radio" disabled={m.disabled} checked={pay === m.id} onChange={() => setPay(m.id)} />
            <m.icon size={20} color="var(--brand-700)" />
            <div><div className="bold">{m.label}</div><div className="small muted">{m.sub}</div></div>
          </label>
        ))}
      </div>

      <Card title="Order summary">
        <KV rows={[['Items (pre-tax)', inr(sub)], ['GST', inr(gst)], [`Shipping (${vendors.length} shipments)`, inr(shipping)], ['Total payable', inr(total), 'total']]} />
      </Card>
      <Notice tone="warn">Orders cannot be cancelled or edited after they are placed. If a seller rejects its part, that amount is refunded automatically.</Notice>
    </Screen>
  );
}

export function OrderConfirmation() {
  const o = ORDERS[0];
  return (
    <Screen title="Order placed" back="/">
      <div className="stack" style={{ alignItems: 'center', textAlign: 'center', padding: '16px 0' }}>
        <div className="li-icon" style={{ width: 64, height: 64, borderRadius: 999, background: 'var(--green-50)', color: 'var(--green-700)', display: 'grid', placeItems: 'center' }}><ShieldCheck size={32} /></div>
        <h1>Payment received</h1>
        <p className="lead">Order <span className="mono bold">TN-24-118340</span> is confirmed. Each seller will accept its sub-order and you will get tracking updates by SMS and email.</p>
      </div>
      <div className="list">
        {o.subs.map(s => <ListItem key={s.id} icon={Store} title={vendorById(s.vendor).name} sub={`${s.id.replace('118204', '118340')} · awaiting seller acceptance`} right={<Status s="New" />} />)}
      </div>
      <Link to="/orders" className="btn primary block">Track my orders</Link>
      <Link to="/" className="btn ghost block">Continue shopping</Link>
    </Screen>
  );
}

/* ---------- Orders ---------- */
export function Orders() {
  const [tab, setTab] = useState('All');
  const list = ORDERS.filter(o => tab === 'All' || (tab === 'Active' ? o.subs.some(s => !['Delivered', 'Rejected by vendor'].includes(s.status)) : o.subs.every(s => ['Delivered', 'Rejected by vendor'].includes(s.status))));
  return (
    <Screen title="My orders" bell="/notifications">
      <Seg value={tab} onChange={setTab} options={['All', 'Active', 'Completed']} />
      {list.map(o => (
        <Link key={o.id} to={`/orders/${o.id}`} className="card link">
          <div className="row between"><span className="mono bold">{o.id}</span><ChevronRight size={18} color="var(--slate-500)" /></div>
          <div className="small muted">Placed {o.placed} · {o.pay} · {inr(o.total)}</div>
          <div className="stack" style={{ marginTop: 10, gap: 6 }}>
            {o.subs.map(s => (
              <div key={s.id} className="row between small">
                <span className="ellipsis grow">{vendorById(s.vendor).name}</span>
                <Status s={s.status} />
              </div>
            ))}
          </div>
        </Link>
      ))}
    </Screen>
  );
}

const STD_STEPS = ['Placed', 'Accepted', 'Dispatched', 'In Transit', 'Out for Delivery', 'Delivered'];

export function OrderDetail() {
  const { id } = useParams();
  const o = ORDERS.find(x => x.id === id) || ORDERS[0];
  const a = ADDRESSES.find(x => x.id === o.address);
  return (
    <Screen back title={o.id}>
      <Card>
        <KV rows={[['Placed', o.placed], ['Payment', o.pay], ['Deliver to', `${a.label}, ${a.pin}`], ['Order total', inr(o.total), 'total']]} />
      </Card>
      {o.subs.map(s => {
        const v = vendorById(s.vendor);
        const idx = STD_STEPS.indexOf(s.status);
        const rejected = s.status === 'Rejected by vendor';
        return (
          <Card key={s.id} title={<span className="mono">{s.id}</span>} right={<Status s={s.status} />}>
            <div className="stack lg">
              <div className="row between small"><span className="bold">{v.name}</span><Badge tone={s.route === 'Insta' ? 'insta' : ''}>{s.route}</Badge></div>
              {s.lines.map(l => { const p = productById(l.p); return <div key={l.p} className="row between small"><span className="grow ellipsis">{num(l.qty)} × {p.name}</span><span>{inr(l.qty * l.price)}</span></div>; })}
              {rejected ? <Notice tone="ok">{s.eta}. The other sub-orders in this order are not affected.</Notice> : (
                <>
                  {s.awb && <div className="small">AWB <span className="mono bold">{s.awb}</span> · {s.eta}</div>}
                  <Timeline steps={STD_STEPS.map(t => ({ title: t, sub: t === 'Dispatched' && idx >= 2 ? 'OTP-verified handover to courier' : null }))} current={idx === STD_STEPS.length - 1 ? idx + 1 : idx} />
                </>
              )}
              {s.invoice && <button className="btn ghost sm"><FileDown size={15} />Tax invoice {s.invoice}</button>}
              {s.status === 'Delivered' && (
                <div className="row between">
                  <span className="xs muted"><Clock size={12} /> Damage claims until {s.returnUntil}</span>
                  <Link to={`/cases/new?sub=${s.id}`} className="btn secondary sm">Report damage</Link>
                </div>
              )}
            </div>
          </Card>
        );
      })}
    </Screen>
  );
}

/* ---------- Damage claims ---------- */
export function Cases() {
  return (
    <Screen title="Damage claims" actions={<Link to="/cases/new" className="btn sm primary">New claim</Link>}>
      <Notice tone="info">Claims can be raised within 7 days of delivery, for the damaged quantity only, with photo or video evidence.</Notice>
      {CASES.map(c => {
        const p = productById(c.product);
        return (
          <Link key={c.id} to={`/cases/${c.id}`} className="card link">
            <div className="row between"><span className="mono bold">{c.id}</span><Status s={c.status} /></div>
            <div className="small bold" style={{ marginTop: 6 }}>{num(c.qty)} × {p.name}</div>
            <div className="xs muted">{c.reason} · sub-order {c.order} · opened {c.opened}</div>
            <div className="progress" style={{ marginTop: 10 }}><span style={{ width: `${(c.step / (CASE_STEPS.length - 1)) * 100}%` }} /></div>
          </Link>
        );
      })}
    </Screen>
  );
}

export function CaseDetail() {
  const { id } = useParams();
  const c = CASES.find(x => x.id === id) || CASES[0];
  const p = productById(c.product);
  return (
    <Screen back title={c.id}>
      <Card>
        <div className="row between"><Status s={c.status} /><span className="xs muted">Opened {c.opened}</span></div>
        <h3 style={{ marginTop: 8 }}>{p.name}</h3>
        <KV rows={[['Sub-order', c.order], ['Damaged quantity', `${num(c.qty)} ${p.unit}`], ['Reason', c.reason], ['Remedy requested', c.remedy]]} />
      </Card>
      <Card title="Progress"><Timeline steps={CASE_STEPS} current={c.step} /></Card>
      {c.step === 3 && <Notice tone="warn">Courier pickup on 2 Dec between 10 AM and 2 PM. Keep the damaged units packed with the original labels.</Notice>}
      <Card title="Evidence">
        <div className="row">{[1, 2, 3].map(i => <div key={i} className="thumb" style={{ width: 72, height: 72 }}><Camera size={20} /></div>)}</div>
      </Card>
      <button className="btn ghost block"><LifeBuoy size={16} />Message Support</button>
    </Screen>
  );
}

export function NewCase() {
  const [params] = useSearchParams();
  const nav = useNavigate();
  const { notify } = useStore();
  const delivered = ORDERS.flatMap(o => o.subs).filter(s => s.status === 'Delivered');
  const [sub, setSub] = useState(params.get('sub') || delivered[0].id);
  const s = delivered.find(x => x.id === sub) || delivered[0];
  const [line, setLine] = useState(s.lines[0].p);
  const l = s.lines.find(x => x.p === line) || s.lines[0];
  const [qty, setQty] = useState('');
  const [remedy, setRemedy] = useState('Refund');
  const tooMany = Number(qty) > l.qty;

  return (
    <Screen back title="Report damage" cta={<button className="btn primary block" disabled={!qty || tooMany} onClick={() => { notify('Claim CS-4031 submitted'); nav('/cases'); }}>Submit claim</button>}>
      <Notice tone="info">Claim window for this sub-order closes on {s.returnUntil}.</Notice>
      <Field label="Sub-order"><select className="select" value={sub} onChange={e => { setSub(e.target.value); }}>{delivered.map(d => <option key={d.id} value={d.id}>{d.id} · {vendorById(d.vendor).name}</option>)}</select></Field>
      <Field label="Product"><select className="select" value={line} onChange={e => setLine(e.target.value)}>{s.lines.map(x => <option key={x.p} value={x.p}>{productById(x.p).name}</option>)}</select></Field>
      <Field label="Damaged quantity" hint={`Delivered: ${num(l.qty)}. Only the damaged quantity is eligible.`}>
        <input className="input" inputMode="numeric" value={qty} onChange={e => setQty(e.target.value.replace(/\D/g, ''))} placeholder="e.g. 1200" />
      </Field>
      {tooMany && <div className="error-text">Damaged quantity can't be more than the delivered quantity.</div>}
      <Field label="What's wrong?"><select className="select"><option>Torn / punctured</option><option>Wrong print or symbols</option><option>Colour mismatch</option><option>Wrong size</option><option>Short quantity</option></select></Field>
      <Field label="Describe the damage"><textarea className="textarea" placeholder="Where did you find the damage, how many cartons are affected…" /></Field>
      <Field label="Photo or video evidence (required)"><div className="upload"><Camera size={22} /><div style={{ marginTop: 6 }}>Tap to add photos or a video</div><div className="xs">Up to 6 files · 50 MB each</div></div></Field>
      <Field label="Preferred remedy"><Seg value={remedy} onChange={setRemedy} options={['Refund', 'Replacement']} /></Field>
    </Screen>
  );
}

/* ---------- Quote, account, notifications ---------- */
export function Quote() {
  const { notify } = useStore();
  const nav = useNavigate();
  return (
    <Screen back title="Request a quote" cta={<button className="btn primary block" onClick={() => { notify('Quote request sent to verified suppliers'); nav('/'); }}>Send request</button>}>
      <p className="lead">Need custom labels or volumes above list tiers? Verified suppliers quote within 24 hours.</p>
      <Field label="Category"><select className="select">{CATEGORIES.map(c => <option key={c.id}>{c.name}</option>)}</select></Field>
      <Field label="Specification"><textarea className="textarea" placeholder="Size, material, colours, finish, certifications needed…" /></Field>
      <Field label="Quantity"><input className="input" inputMode="numeric" placeholder="e.g. 2,00,000 pcs" /></Field>
      <Field label="Needed by"><input className="input" type="date" /></Field>
      <Field label="Artwork"><div className="upload">Upload AI, PDF or PNG artwork</div></Field>
    </Screen>
  );
}

export function Account() {
  const { setRole } = useStore();
  const nav = useNavigate();
  return (
    <Screen title="Account">
      <Card>
        <div className="row"><div className="thumb" style={{ width: 52, height: 52, fontSize: 20 }}>R</div><div><h3>Raymond Garments Pvt Ltd</h3><div className="small muted">buyer@raymondgarments.in · +91 98200 12345</div><div className="verified"><ShieldCheck size={13} />Mobile verified</div></div></div>
      </Card>
      <div className="list">
        <ListItem icon={Package} title="My orders" to="/orders" right={<ChevronRight size={18} />} />
        <ListItem icon={LifeBuoy} title="Damage claims" sub="2 cases" to="/cases" right={<ChevronRight size={18} />} />
        <ListItem icon={MessageSquareQuote} title="Quote requests" to="/quote" right={<ChevronRight size={18} />} />
        <ListItem icon={Bell} title="Notifications" to="/notifications" right={<ChevronRight size={18} />} />
      </div>
      <SectionHead title="Delivery addresses" />
      <div className="list">{ADDRESSES.map(a => <ListItem key={a.id} icon={MapPin} title={a.label} sub={`${a.line} · ${a.pin} · GSTIN ${a.gstin}`} />)}</div>
      <button className="btn ghost block">Add address</button>
      <SectionHead title="Company" />
      <Card><KV rows={[['Legal name', 'Raymond Garments Pvt Ltd'], ['GSTIN', '27AABCR1234M1Z5'], ['PAN', 'AABCR1234M']]} /></Card>
      <button className="btn danger block" onClick={() => { setRole(null); nav('/login'); }}><LogOut size={16} />Sign out</button>
    </Screen>
  );
}

export function Notifications() {
  return (
    <Screen back title="Notifications">
      <div className="list">
        {NOTIFICATIONS.map(n => <ListItem key={n.id} icon={Bell} title={n.title} sub={`${n.body} · ${n.at}`} />)}
      </div>
    </Screen>
  );
}

