import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ShoppingBag, Store, BadgeCheck, Shield, CreditCard, Warehouse, LifeBuoy, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useStore, ROLES } from '../store';
import { Field, OtpInput, Notice, Seg } from '../ui';

const ROLE_ICONS = { customer: ShoppingBag, vendor: Store, approver: BadgeCheck, admin: Shield, finance: CreditCard, warehouse: Warehouse, support: LifeBuoy };
const STAFF = ['approver', 'admin', 'finance', 'warehouse', 'support'];

export function Login() {
  const { setRole } = useStore();
  const nav = useNavigate();
  const [role, pick] = useState('customer');
  const [step, setStep] = useState('id'); // id → otp → mfa
  const [id, setId] = useState('');
  const [otp, setOtp] = useState('');
  const [totp, setTotp] = useState('');
  const staff = STAFF.includes(role);

  const finish = () => { setRole(role); nav(ROLES[role].home); };

  return (
    <main className="content" style={{ background: '#fff' }}>
      <div className="auth-top">
        {step !== 'id' && <button className="icon-btn" aria-label="Back" onClick={() => setStep(step === 'mfa' ? 'otp' : 'id')} style={{ marginBottom: 14 }}><ArrowLeft size={20} /></button>}
        <div className="brand">Trim<span>Nova</span></div>
        <p>One login for buyers, vendors and the TrimNova team. Sign in with a one-time code sent to your mobile.</p>
      </div>
      <div className="page" style={{ paddingTop: 20 }}>
        {step === 'id' && (
          <>
            <div className="field">
              <label>Sign in as (demo)</label>
              <div className="role-grid">
                {Object.entries(ROLES).map(([k, r]) => {
                  const I = ROLE_ICONS[k];
                  return <button key={k} className={`role-btn ${role === k ? 'on' : ''}`} onClick={() => pick(k)}><span className="ic"><I size={16} /></span>{r.label}</button>;
                })}
              </div>
              <div className="hint">In production the role is detected from the account. This picker exists only for the demo.</div>
            </div>
            <Field label={staff ? 'Work email or staff ID' : 'Mobile number or email'}>
              <input className="input" value={id} onChange={e => setId(e.target.value)} placeholder={staff ? ROLES[role].sub : '+91 98200 12345'} />
            </Field>
            <button className="btn primary block" onClick={() => setStep('otp')}>Send OTP</button>
            <p className="small muted" style={{ textAlign: 'center' }}>New here? <Link to="/register">Create a buyer account</Link> or <Link to="/register?type=vendor">become a vendor</Link></p>
          </>
        )}
        {step === 'otp' && (
          <>
            <div><h1>Enter the 6-digit code</h1><p className="lead" style={{ marginTop: 6 }}>Sent to {id || ROLES[role].sub}. Code expires in 5 minutes.</p></div>
            <OtpInput value={otp} onChange={setOtp} />
            <button className="btn primary block" onClick={() => (staff ? setStep('mfa') : finish())}>Verify & continue</button>
            <button className="btn ghost block">Resend code in 0:28</button>
          </>
        )}
        {step === 'mfa' && (
          <>
            <div><h1>Staff verification</h1><p className="lead" style={{ marginTop: 6 }}>Staff accounts need a second factor. Enter the code from your authenticator app.</p></div>
            <OtpInput value={totp} onChange={setTotp} />
            <Notice tone="teal">Every staff action is recorded in the audit log with your name and time.</Notice>
            <button className="btn primary block" onClick={finish}>Verify & sign in</button>
          </>
        )}
      </div>
    </main>
  );
}

export function Register() {
  const [params] = useSearchParams();
  const [type, setType] = useState(params.get('type') === 'vendor' ? 'Vendor' : 'Buyer');
  const [done, setDone] = useState(false);
  const nav = useNavigate();

  if (done) {
    return (
      <main className="content" style={{ background: '#fff' }}>
        <div className="page" style={{ paddingTop: 60, alignItems: 'center', textAlign: 'center' }}>
          <CheckCircle2 size={56} color="var(--brand-700)" />
          <h1>{type === 'Vendor' ? 'Registration received' : 'Account created'}</h1>
          <p className="lead">{type === 'Vendor'
            ? 'Registration is free. We will email you an invitation to upload PAN, GST, bank and certificate documents. Your portal opens after the Approver verifies them and an Admin activates your account.'
            : 'Your mobile number is verified. You can now browse approved products and place orders.'}</p>
          <button className="btn primary block" onClick={() => nav('/login')}>Go to sign in</button>
        </div>
      </main>
    );
  }

  return (
    <main className="content" style={{ background: '#fff' }}>
      <div className="auth-top">
        <button className="icon-btn" aria-label="Back" onClick={() => nav('/login')} style={{ marginBottom: 14 }}><ArrowLeft size={20} /></button>
        <div className="brand">Create account</div>
        <p>{type === 'Vendor' ? 'Sell print, packaging and merchandise to businesses across India.' : 'Buy print, packaging and merchandise from verified Indian manufacturers with GST invoices per supplier.'}</p>
      </div>
      <div className="page">
        <Seg value={type} onChange={setType} options={['Buyer', 'Vendor']} />
        <Field label="Company / business name"><input className="input" placeholder={type === 'Vendor' ? 'NovaTex Manufacturing' : 'Raymond Garments Pvt Ltd'} /></Field>
        <Field label="GSTIN" hint={type === 'Buyer' ? 'Optional, but needed to claim input tax credit' : 'Required. You will upload the certificate after invitation.'}><input className="input mono" placeholder="27AAACN4567R1Z9" /></Field>
        <Field label="Contact person"><input className="input" placeholder="Full name" /></Field>
        <Field label="Mobile number" hint="We will send an OTP to verify this number"><input className="input" inputMode="tel" placeholder="+91" /></Field>
        <Field label="Work email"><input className="input" type="email" placeholder="name@company.in" /></Field>
        {type === 'Vendor' && <Field label="Main product categories"><select className="select"><option>Labels</option><option>Tags</option><option>Packaging</option><option>Bags</option><option>Apparel</option><option>Drinkware</option><option>Calendars & Diaries</option><option>Stationery & Stamps</option></select></Field>}
        <label className="check"><input type="checkbox" defaultChecked /> <span>I agree to the Terms of Use and Privacy Policy, and consent to verification of my business details.</span></label>
        <button className="btn primary block" onClick={() => setDone(true)}>{type === 'Vendor' ? 'Submit registration' : 'Verify mobile & create account'}</button>
      </div>
    </main>
  );
}
