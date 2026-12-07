import { useState } from 'react';
import { NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  Home, LayoutGrid, ShoppingCart, Package, User, LifeBuoy, ClipboardList, Wallet, BadgeCheck, Store,
  ListChecks, History, Gauge, AlertOctagon, Percent, Ticket, Landmark, Users, Settings, ScrollText, Warehouse, BarChart3,
  CreditCard, RotateCcw, Receipt, Scale, Truck, Boxes, Zap, Inbox, ShieldAlert, PhoneOff, LogOut, Crown, Sparkles, Bell,
} from 'lucide-react';
import { LayoutCtx } from './ui';
import { useStore, ROLES } from './store';

const NAV = {
  customer: {
    tabs: [
      { to: '/', label: 'Home', icon: Home, end: true },
      { to: '/categories', label: 'Categories', icon: LayoutGrid },
      { to: '/cart', label: 'Cart', icon: ShoppingCart, badge: 'cart' },
      { to: '/orders', label: 'Orders', icon: Package },
      { to: '/account', label: 'Account', icon: User },
    ],
    groups: [
      { name: 'Shop', items: [{ to: '/', label: 'Marketplace', icon: Home, end: true }, { to: '/categories', label: 'Categories', icon: LayoutGrid }] },
      { name: 'My account', items: [{ to: '/orders', label: 'My orders', icon: Package }, { to: '/cases', label: 'Damage claims', icon: LifeBuoy }, { to: '/notifications', label: 'Notifications', icon: Bell }, { to: '/account', label: 'Profile & addresses', icon: User }] },
    ],
  },
  vendor: {
    tabs: [
      { to: '/vendor', label: 'Home', icon: Gauge, end: true },
      { to: '/vendor/catalog', label: 'Catalog', icon: Store },
      { to: '/vendor/orders', label: 'Orders', icon: ClipboardList, badge: '2' },
      { to: '/vendor/settlements', label: 'Payouts', icon: Wallet },
      { to: '/vendor/kyc', label: 'KYC', icon: BadgeCheck },
    ],
    groups: [{ name: 'Vendor portal', items: [
      { to: '/vendor', label: 'Dashboard', icon: Gauge, end: true },
      { to: '/vendor/onboarding', label: 'Onboarding', icon: ListChecks },
      { to: '/vendor/kyc', label: 'KYC & documents', icon: BadgeCheck },
      { to: '/vendor/capabilities', label: 'Capabilities', icon: Sparkles },
      { to: '/vendor/catalog', label: 'My catalog', icon: Store },
      { to: '/vendor/orders', label: 'Orders', icon: ClipboardList, count: 2 },
      { to: '/vendor/settlements', label: 'Settlements', icon: Wallet },
      { to: '/vendor/subscription', label: 'Subscription', icon: Crown },
    ] }],
  },
  approver: {
    tabs: [
      { to: '/approver', label: 'Queue', icon: Inbox, end: true, badge: 'reviews' },
      { to: '/approver/history', label: 'History', icon: History },
    ],
    groups: [{ name: 'Approver', items: [{ to: '/approver', label: 'Review queue', icon: Inbox, end: true, count: 'reviews' }, { to: '/approver/history', label: 'Decision history', icon: History }] }],
  },
  admin: {
    tabs: [
      { to: '/admin', label: 'Home', icon: Gauge, end: true },
      { to: '/admin/escalations', label: 'Escalations', icon: AlertOctagon, badge: '4' },
      { to: '/admin/vendors', label: 'Vendors', icon: Users },
      { to: '/admin/settlements', label: 'Payouts', icon: Landmark },
      { to: '/admin/config', label: 'Config', icon: Settings },
    ],
    groups: [
      { name: 'Admin', items: [
        { to: '/admin', label: 'Dashboard', icon: Gauge, end: true },
        { to: '/admin/escalations', label: 'Escalations', icon: AlertOctagon, count: 4 },
        { to: '/admin/margin', label: 'Categories & commission', icon: Percent },
        { to: '/admin/coupons', label: 'Coupons & discounts', icon: Ticket },
        { to: '/admin/subscriptions', label: 'Subscriptions & spotlight', icon: Crown },
        { to: '/admin/settlements', label: 'Settlements', icon: Landmark },
        { to: '/admin/vendors', label: 'Vendors', icon: Users },
        { to: '/admin/reports', label: 'Reports', icon: BarChart3 },
      ] },
      { name: 'Platform config', items: [
        { to: '/admin/config', label: 'Platform settings', icon: Settings, end: true },
        { to: '/admin/config/staff', label: 'Staff & roles', icon: Users, sub: true },
        { to: '/admin/config/warehouses', label: 'Warehouses', icon: Warehouse, sub: true },
        { to: '/admin/config/audit', label: 'Audit log', icon: ScrollText, sub: true },
      ] },
      { name: 'Other desks', items: [
        { to: '/finance', label: 'Finance desk', icon: CreditCard },
        { to: '/warehouse', label: 'Warehouse desk', icon: Warehouse },
        { to: '/support', label: 'Support desk', icon: LifeBuoy },
      ] },
    ],
  },
  finance: {
    tabs: [
      { to: '/finance', label: 'Payments', icon: CreditCard, end: true },
      { to: '/finance/refunds', label: 'Refunds', icon: RotateCcw, badge: '2' },
      { to: '/finance/invoices', label: 'Invoices', icon: Receipt },
      { to: '/finance/reconciliation', label: 'Recon', icon: Scale },
    ],
    groups: [{ name: 'Finance', items: [
      { to: '/finance', label: 'Payments & COD', icon: CreditCard, end: true },
      { to: '/finance/refunds', label: 'Refunds', icon: RotateCcw, count: 2 },
      { to: '/finance/invoices', label: 'Invoices & credit notes', icon: Receipt },
      { to: '/finance/reconciliation', label: 'Reconciliation & ledger', icon: Scale },
      { to: '/admin/settlements', label: 'Vendor settlements', icon: Landmark },
    ] }],
  },
  warehouse: {
    tabs: [
      { to: '/warehouse', label: 'Insta ops', icon: Zap, end: true },
      { to: '/warehouse/inbound', label: 'Inbound', icon: Truck },
      { to: '/warehouse/inventory', label: 'Inventory', icon: Boxes },
      { to: '/warehouse/rent', label: 'Space', icon: Warehouse },
    ],
    groups: [{ name: 'Warehouse', items: [
      { to: '/warehouse', label: 'TrimInsta ops', icon: Zap, end: true },
      { to: '/warehouse/inbound', label: 'Inbound & receiving', icon: Truck },
      { to: '/warehouse/inventory', label: 'Inventory & bins', icon: Boxes },
      { to: '/warehouse/rent', label: 'Space & rent', icon: Warehouse },
    ] }],
  },
  support: {
    tabs: [
      { to: '/support', label: 'Tickets', icon: Inbox, end: true, badge: '4' },
      { to: '/support/disputes', label: 'Disputes', icon: RotateCcw },
      { to: '/support/ndr', label: 'NDR', icon: PhoneOff },
      { to: '/support/risk', label: 'Risk', icon: ShieldAlert },
    ],
    groups: [{ name: 'Support', items: [
      { to: '/support', label: 'All tickets', icon: Inbox, end: true, count: 4 },
      { to: '/support/disputes', label: 'Return disputes', icon: RotateCcw },
      { to: '/support/ndr', label: 'NDR cases', icon: PhoneOff },
      { to: '/support/risk', label: 'Risk flags & appeals', icon: ShieldAlert },
    ] }],
  },
};

export function RoleLayout({ role }) {
  const [drawer, setDrawer] = useState(false);
  const { cart, setRole, pendingReviews } = useStore();
  const live = { cart: cart.length, reviews: pendingReviews.length };
  const nav = useNavigate();
  const loc = useLocation();
  const cfg = NAV[role];
  const r = ROLES[role];
  // Hide tab bar on deep, task-focused screens (checkout, editors, detail pages with their own action bar)
  const hideTabs = /^\/(checkout|order-confirmation|product\/|cases\/new|vendor\/catalog\/new|vendor\/catalog\/.+\/edit|approver\/review\/)/.test(loc.pathname);

  return (
    <LayoutCtx.Provider value={{ openDrawer: () => setDrawer(true), hasTabs: !hideTabs }}>
      <Outlet />
      {!hideTabs && (
        <nav className="tabbar" aria-label="Main">
          {cfg.tabs.map(t => (
            <NavLink key={t.to} to={t.to} end={t.end}>
              <t.icon size={21} />
              <span className="label">{t.label}</span>
              {t.badge in live ? (live[t.badge] > 0 && <span className="badge-dot">{live[t.badge]}</span>) : t.badge && <span className="badge-dot">{t.badge}</span>}
            </NavLink>
          ))}
        </nav>
      )}
      {drawer && (
        <>
          <div className="scrim" onClick={() => setDrawer(false)} />
          <aside className="drawer" aria-label="Menu">
            <div className="drawer-head">
              <div className="row between"><span className="brand" style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: 18 }}>Trim<span style={{ color: 'var(--accent)' }}>Nova</span></span><span className="role-chip">{r.label}</span></div>
              <div className="who">{r.who}</div>
              <div className="sub">{r.sub}</div>
            </div>
            <nav onClick={() => setDrawer(false)}>
              {cfg.groups.map(g => (
                <div key={g.name}>
                  <div className="group">{g.name}</div>
                  {g.items.map(i => (
                    <NavLink key={i.to} to={i.to} end={i.end} className={i.sub ? 'sub' : ''}>
                      <i.icon size={18} />{i.label}{i.count && <span className="count">{live[i.count] ?? i.count}</span>}
                    </NavLink>
                  ))}
                </div>
              ))}
              <div className="group">Session</div>
              <a href="#/login" onClick={e => { e.preventDefault(); setRole(null); nav('/login'); }}><LogOut size={18} />Switch role / sign out</a>
            </nav>
          </aside>
        </>
      )}
    </LayoutCtx.Provider>
  );
}

export { NAV };
