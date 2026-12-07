import { createContext, useContext, useState, useCallback } from 'react';
import { productById, priceFor } from './data';
import { REVIEW_QUEUE, REVIEWER } from './approverData';

const Ctx = createContext(null);

export const ROLES = {
  customer: { label: 'Buyer', who: 'Raymond Garments', sub: 'buyer@raymondgarments.in', home: '/' },
  vendor: { label: 'Vendor', who: 'NovaTex Manufacturing', sub: 'procurement@novatex.in', home: '/vendor' },
  approver: { label: 'Approver', who: 'Kavya Iyer', sub: 'approver@trimnova.in', home: '/approver' },
  admin: { label: 'Admin', who: 'Super Admin', sub: 'ROOT-01', home: '/admin' },
  finance: { label: 'Finance', who: 'Anita Desai', sub: 'finance@trimnova.in', home: '/finance' },
  warehouse: { label: 'Warehouse', who: 'Vikram Rao', sub: 'warehouse@trimnova.in', home: '/warehouse' },
  support: { label: 'Support', who: 'Rahul Mehta', sub: 'support@trimnova.in', home: '/support' },
};

export function StoreProvider({ children }) {
  // Role survives a page reload within the tab (demo only; real app uses the auth session)
  const [role, setRoleState] = useState(() => { try { return sessionStorage.getItem('ilk-role'); } catch { return null; } });
  const setRole = r => { setRoleState(r); try { if (r) sessionStorage.setItem('ilk-role', r); else sessionStorage.removeItem('ilk-role'); } catch { /* storage unavailable */ } };
  const [cart, setCart] = useState([
    { p: 'P-1001', qty: 5000, route: 'Standard' },
    { p: 'P-2003', qty: 500, route: 'Standard' },
  ]);
  const [toast, setToast] = useState(null);

  const notify = useCallback(msg => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  }, []);

  // Approver decisions made this session: they leave the queue and head the history
  const [decided, setDecided] = useState([]);
  const pendingReviews = REVIEW_QUEUE.filter(r => !decided.some(d => d.id === r.id));
  const decide = (r, decision, note) => setDecided(list => [{
    id: r.id,
    at: new Date().toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true }),
    vendor: r.vendor, ref: r.sku || r.title, version: r.version, kind: r.kind === 'doc' ? 'Document' : 'Listing', decision, note, by: REVIEWER,
  }, ...list]);

  const addToCart = (p, qty, route) => {
    setCart(c => {
      const i = c.findIndex(x => x.p === p);
      if (i >= 0) { const n = [...c]; n[i] = { ...n[i], qty, route }; return n; }
      return [...c, { p, qty, route }];
    });
  };
  const updateQty = (p, qty) => setCart(c => c.map(x => (x.p === p ? { ...x, qty } : x)));
  const removeFromCart = p => setCart(c => c.filter(x => x.p !== p));
  const clearCart = () => setCart([]);

  const cartLines = cart.map(l => {
    const prod = productById(l.p);
    const unit = priceFor(prod, l.qty);
    return { ...l, prod, unit, amount: unit * l.qty };
  });

  return (
    <Ctx.Provider value={{ role, setRole, cart, cartLines, addToCart, updateQty, removeFromCart, clearCart, toast, notify, pendingReviews, decided, decide }}>
      {children}
    </Ctx.Provider>
  );
}

export const useStore = () => useContext(Ctx);
