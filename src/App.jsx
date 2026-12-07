import { HashRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { StoreProvider, useStore } from './store';
import { RoleLayout } from './shell';
import { Login, Register } from './screens/auth';
import * as C from './screens/customer';
import * as V from './screens/vendor';
import * as A from './screens/approver';
import * as AD from './screens/admin';
import * as O from './screens/ops';

function Guard() {
  const { role } = useStore();
  return role ? <Outlet /> : <Navigate to="/login" replace />;
}

function Toast() {
  const { toast } = useStore();
  return toast ? <div className="toast" role="status"><CheckCircle2 size={18} color="var(--accent)" />{toast}</div> : null;
}

export default function App() {
  return (
    <StoreProvider>
      <HashRouter>
        <div className="device">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route element={<Guard />}>
              {/* Customer (buyer) */}
              <Route element={<RoleLayout role="customer" />}>
                <Route path="/" element={<C.Home />} />
                <Route path="/categories" element={<C.Categories />} />
                <Route path="/product/:id" element={<C.Product />} />
                <Route path="/cart" element={<C.Cart />} />
                <Route path="/checkout" element={<C.Checkout />} />
                <Route path="/order-confirmation" element={<C.OrderConfirmation />} />
                <Route path="/orders" element={<C.Orders />} />
                <Route path="/orders/:id" element={<C.OrderDetail />} />
                <Route path="/cases" element={<C.Cases />} />
                <Route path="/cases/new" element={<C.NewCase />} />
                <Route path="/cases/:id" element={<C.CaseDetail />} />
                <Route path="/quote" element={<C.Quote />} />
                <Route path="/account" element={<C.Account />} />
                <Route path="/notifications" element={<C.Notifications />} />
              </Route>

              {/* Vendor */}
              <Route element={<RoleLayout role="vendor" />}>
                <Route path="/vendor" element={<V.VendorDashboard />} />
                <Route path="/vendor/onboarding" element={<V.VendorOnboarding />} />
                <Route path="/vendor/kyc" element={<V.VendorKyc />} />
                <Route path="/vendor/capabilities" element={<V.VendorCapabilities />} />
                <Route path="/vendor/catalog" element={<V.VendorCatalog />} />
                <Route path="/vendor/catalog/new" element={<V.VendorProductEdit />} />
                <Route path="/vendor/catalog/:id" element={<V.VendorProduct />} />
                <Route path="/vendor/catalog/:id/edit" element={<V.VendorProductEdit />} />
                <Route path="/vendor/orders" element={<V.VendorOrders />} />
                <Route path="/vendor/settlements" element={<V.VendorSettlements />} />
                <Route path="/vendor/subscription" element={<V.VendorSubscription />} />
              </Route>

              {/* Approver */}
              <Route element={<RoleLayout role="approver" />}>
                <Route path="/approver" element={<A.ApproverQueue />} />
                <Route path="/approver/review/:id" element={<A.ApproverReview />} />
                <Route path="/approver/history" element={<A.ApproverHistory />} />
              </Route>

              {/* Admin & Super Admin */}
              <Route element={<RoleLayout role="admin" />}>
                <Route path="/admin" element={<AD.AdminDashboard />} />
                <Route path="/admin/escalations" element={<AD.AdminEscalations />} />
                <Route path="/admin/margin" element={<AD.AdminMargin />} />
                <Route path="/admin/coupons" element={<AD.AdminCoupons />} />
                <Route path="/admin/subscriptions" element={<AD.AdminSubscriptions />} />
                <Route path="/admin/settlements" element={<AD.AdminSettlements />} />
                <Route path="/admin/vendors" element={<AD.AdminVendors />} />
                <Route path="/admin/vendors/:id" element={<AD.AdminVendorDetail />} />
                <Route path="/admin/config" element={<AD.AdminConfig />} />
                <Route path="/admin/config/staff" element={<AD.AdminStaff />} />
                <Route path="/admin/config/warehouses" element={<AD.AdminWarehouses />} />
                <Route path="/admin/config/audit" element={<AD.AdminAudit />} />
                <Route path="/admin/reports" element={<AD.AdminReports />} />
              </Route>

              {/* Finance */}
              <Route element={<RoleLayout role="finance" />}>
                <Route path="/finance" element={<O.FinancePayments />} />
                <Route path="/finance/refunds" element={<O.FinanceRefunds />} />
                <Route path="/finance/invoices" element={<O.FinanceInvoices />} />
                <Route path="/finance/reconciliation" element={<O.FinanceRecon />} />
              </Route>

              {/* Warehouse */}
              <Route element={<RoleLayout role="warehouse" />}>
                <Route path="/warehouse" element={<O.WarehouseInsta />} />
                <Route path="/warehouse/inbound" element={<O.WarehouseInbound />} />
                <Route path="/warehouse/inventory" element={<O.WarehouseInventory />} />
                <Route path="/warehouse/rent" element={<O.WarehouseRent />} />
              </Route>

              {/* Support */}
              <Route element={<RoleLayout role="support" />}>
                <Route path="/support" element={<O.SupportTickets />} />
                <Route path="/support/tickets/:id" element={<O.SupportTicket />} />
                <Route path="/support/disputes" element={<O.SupportDisputes />} />
                <Route path="/support/ndr" element={<O.SupportNdr />} />
                <Route path="/support/risk" element={<O.SupportRisk />} />
              </Route>
            </Route>

            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
          <Toast />
        </div>
      </HashRouter>
    </StoreProvider>
  );
}
