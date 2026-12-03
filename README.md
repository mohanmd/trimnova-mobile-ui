# iLabelKart (TrimNova) — Mobile UI in React

Mobile-first React UI for every module of the iLabelKart marketplace, styled after the TrimNova web reference (navy + teal, Inter / IBM Plex Sans, pill buttons). It uses mock data, so every screen works without a backend.

## Run

```bash
npm install
npm run dev            # http://localhost:5173
npm run build          # production build in dist/
npm run build:single   # one self-contained HTML file in dist-single/ (for sharing a preview)
```

Sign in on the login screen by choosing a role (Buyer, Vendor, Approver, Admin, Finance, Warehouse, Support). Any OTP works in the demo. Staff roles get an extra MFA step.

## Stack

- React 19 + Vite
- react-router-dom (HashRouter, so the build works from any static host or a single file)
- lucide-react icons
- Plain CSS with design tokens in `src/styles.css` (no UI library)

## Structure

```
src/
  App.jsx            all routes, grouped by role
  shell.jsx          role layout: bottom tab bar + side drawer per role
  ui.jsx             shared components (Screen, Card, Badge, Sheet, KV, Timeline, OTP input, qty stepper…)
  store.jsx          demo session (role), cart and toast state
  data.js            mock data — replace with API calls
  styles.css         theme and components
  screens/
    auth.jsx         login (OTP + staff MFA), buyer / vendor registration
    customer.jsx     buyer app
    vendor.jsx       vendor portal
    approver.jsx     approver portal
    admin.jsx        admin & super admin
    ops.jsx          finance, warehouse and support desks
```

## Screens by module (55 screens, 63 routes checked)

| Module | Screens |
| --- | --- |
| Auth | Login with mobile OTP, staff MFA, buyer registration, vendor registration |
| Buyer | Home, categories & search with filters/sort, product detail (tiers, MOQ/step check, Standard vs Insta, GST total, other sellers), cart grouped by seller, checkout (address, payment incl. COD eligibility), order confirmation, orders, order detail (sub-orders, tracking, invoices), damage claims list / new claim / claim detail, request a quote, account & addresses, notifications |
| Vendor | Dashboard, onboarding progress, KYC & documents (re-upload), capabilities & Insta stock transfer, catalog (live / pending / draft / rejected), product detail (live vs pending revision, stock edit), product editor (category attributes, base price + commission preview, optional MOQ, bulk tiers), orders (accept / reject / OTP handover to courier), settlements (commission, TCS, fees, UTR), subscription |
| Approver | Review queue (KYC, new listings, revisions, discounts), review with old → new diff and mandatory comment, decision history |
| Admin | Dashboard, escalations, categories & commission (effective date), coupons & vendor discounts, subscriptions & spotlight, settlements (4 eligibility checks, manual payout with UTR), vendors, vendor detail (activate / freeze / reactivate), platform settings, staff & roles, warehouses, audit log, reports (Excel / PDF) |
| Finance | Payments & COD, refunds (provider-confirmed status), invoices & credit notes, reconciliation & ledger |
| Warehouse | TrimInsta ops (pick → pack → OTP handover), inbound & receiving (discrepancies), inventory & bins (on hand / reserved / quarantine / sellable), space & rent |
| Support | Tickets, ticket detail (claim check, remedy), return disputes, NDR cases, risk flags & appeals |

## Notes for the backend team

- Open business decisions (partial acceptance, refund SLA, return pickup cost, subscription prices, vendor flag window) are shown as unset settings, not hard-coded rules.
- Prices shown to buyers = vendor base price + category commission (pre-tax). GST is added per category rate at checkout.
- The demo role picker on the login screen must be removed in production; the role comes from the authenticated account.
