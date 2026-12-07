// Mock approver data, mirroring the TrimNova web approver desk.
// Replace with API calls when the backend is ready.

export const REVIEWER = 'Kavya Iyer (AP-1042)';
const TODAY = new Date('2026-12-07');

const NOVA = 'NovaTex Manufacturing';
const TAG = 'TagTech Solutions';
const ZIP = 'ZipKing International';
const THREAD = 'ThreadWorks Manufacturing Pvt Ltd';
const RIBBON = 'Ribbonex India';
const AURA = 'AuraFastener Industries';

const hours = (d, h) => d * 24 + h;
export const waiting = h => `${Math.floor(h / 24)}d ${h % 24}h`;

/* ---------- Vendor documents ---------- */
const doc = (id, title, version, vendor, wait, uploaded, docType, number, from, to, file) =>
  ({ id, kind: 'doc', title, version, vendor, hours: wait, uploaded, docType, number, from, to, file });

const DOCS = [
  doc('D-101', 'ISO 14001 Certificate', 'v1', TAG, hours(13, 19), '23 Nov 2026', 'ISO 14001', 'EMS-MH-11873', '2026-11-01', '2029-10-31', 'ISO14001_TagTech.pdf'),
  doc('D-102', 'OEKO-TEX Standard 100 Certificate', 'v2', THREAD, hours(13, 1), '24 Nov 2026', 'OEKO-TEX Standard 100', 'SH025 184220', '2026-10-15', '2027-10-14', 'OEKOTEX_ThreadWorks.pdf'),
  doc('D-103', 'REACH Certificate', 'v1', RIBBON, hours(12, 16), '24 Nov 2026', 'REACH', 'RCH-2026-0912', '2026-09-01', '2027-08-31', 'REACH_Ribbonex.pdf'),
  doc('D-104', 'GST Registration Certificate (address amendment)', 'v2', RIBBON, hours(12, 0), '25 Nov 2026', 'GST registration', '08AAJCR6631Q1Z7', null, null, 'GST_Ribbonex_v2.pdf'),
  doc('D-105', 'GST Registration Certificate', 'v1', NOVA, hours(9, 18), '27 Nov 2026', 'GST registration', '27AAACN4567R1Z9', null, null, 'GST_NovaTex.pdf'),
  doc('D-106', 'PAN (Company)', 'v1', NOVA, hours(9, 18), '27 Nov 2026', 'PAN', 'AAACN4567R', null, null, 'PAN_NovaTex.pdf'),
  doc('D-107', 'GOTS Certificate', 'v1', NOVA, hours(9, 18), '27 Nov 2026', 'GOTS', 'GOTS-CU-884120', '2026-09-01', '2027-08-31', 'GOTS_NovaTex.pdf'),
  doc('D-108', 'Cancelled Cheque', 'v1', NOVA, hours(5, 18), '1 Dec 2026', 'Bank proof', 'HDFC ••4410', null, null, 'Cheque_NovaTex.jpg'),
];

const day = iso => new Date(iso).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
export const validity = d => (d.from ? `${day(d.from)} → ${day(d.to)}` : 'No expiry');

export const docChecks = d => [
  ...(d.from ? [
    { ok: new Date(d.to) > TODAY, label: 'Expiry date is in the future', detail: `${day(d.to)} · ${Math.ceil((new Date(d.to) - TODAY) / 864e5)} days left` },
    { ok: new Date(d.from) < new Date(d.to), label: 'Issue date before expiry', detail: day(d.from) },
  ] : []),
  { ok: !!d.number, label: `${d.from ? 'Certificate' : 'Document'} number present`, detail: d.number },
];

/* ---------- Listings and revisions ---------- */
// Tier rows: [quantity range, vendor price, buyer price]
const THREAD_LISTING = {
  Title: 'Viscose Embroidery Thread, 120D/2, 5000 m', Description: 'High-sheen viscose embroidery thread for multi-head machines.',
  'HSN · Unit': '54031000 · cone', 'MOQ · Pack': '100 · ×10', 'Price tiers': [['100–499', 118, 125.08], ['500+', 109, 115.54]],
  'Proposed discount': 'None', Photos: '3 photo(s)', Shades: ['Ruby', 'Emerald', 'Gold'],
  Attributes: ['Tex: 30', 'Length per cone: 5000 m', 'Fibre: Viscose'], 'Technical specs': '—', 'TDS PDF': '—', 'Lead time': '3 day(s)', TrimInsta: 'No',
};
const SNAP_LISTING = {
  Title: 'Plastic Ring Snap Fastener, 12 mm (Kidswear)', Description: 'Nickel-free plastic ring snaps for kidswear.',
  'HSN · Unit': '96061000 · set', 'MOQ · Pack': '1,000 · ×500', 'Price tiers': [['1,000–4,999', 2.4, 2.57], ['5,000+', 2.1, 2.25]],
  'Proposed discount': 'None', Photos: '2 photo(s)', Shades: ['White', 'Pink', 'Sky'],
  Attributes: ['Size: 12 mm', 'Material: POM'], 'Technical specs': ['Pull strength: ≥ 90 N'], 'TDS PDF': '—', 'Lead time': '4 day(s)', TrimInsta: 'No',
};
const SIZE_LISTING = {
  Title: 'Woven Size Label Set (XS–XXL), Taffeta', Description: 'Taffeta woven size labels, supplied as XS–XXL sets.',
  'HSN · Unit': '58071020 · pcs', 'MOQ · Pack': '2,000 · ×500', 'Price tiers': [['2,000–9,999', 0.82, 0.89], ['10,000+', 0.71, 0.77]],
  'Proposed discount': 'None', Photos: '3 photo(s)', Shades: ['White', 'Black'],
  Attributes: ['Width: 15 mm', 'Weave: Taffeta'], 'Technical specs': ['Wash fastness: Grade 4'], 'TDS PDF': '—', 'Lead time': '3 day(s)', TrimInsta: 'No',
};

const ZIP_V1 = {
  Title: '#5 Metal Zipper, Antique Brass, Auto-lock Slider, 18 cm', Description: 'Closed-end metal zipper for jeans and jackets. Smooth glide, 4,000-cycle tested.',
  'HSN · Unit': '96071100 · pcs', 'MOQ · Pack': '500 · ×100',
  'Price tiers': [['500–2,499', 14.2, 15.41], ['2,500–9,999', 12.9, 14.0], ['10,000+', 11.8, 12.8]],
  'Proposed discount': 'None', Photos: '3 photo(s)', Shades: ['Antique Brass', 'Nickel', 'Black Oxide'],
  Attributes: ['Gauge: #5', 'Teeth: Metal', 'Slider: Auto-lock'], 'Technical specs': ['Cycle test: 4,000 cycles', 'Crosswise strength: ≥ 500 N'],
  'TDS PDF': '—', 'Lead time': '3 day(s)', TrimInsta: 'Insta',
};
const ZIP_V2 = {
  ...ZIP_V1,
  'Price tiers': [['500–2,499', 13.5, 14.65], ['2,500–9,999', 12.4, 13.45], ['10,000–49,999', 11.2, 12.15], ['50,000+', 10.6, 11.5]],
  'Proposed discount': '5% · 01 Dec 2026 → 31 Dec 2026',
};
const RFID_V1 = {
  Title: 'UHF RFID Hang Tag Inlay, M750 Chip', Description: 'UHF RFID inlay for retail inventory.',
  'HSN · Unit': '85235200 · pcs', 'MOQ · Pack': '1,000 · ×1,000', 'Price tiers': [['1,000–4,999', 19.8, 21.48], ['5,000+', 17.6, 19.1]],
  'Proposed discount': 'None', Photos: '2 photo(s)', Shades: ['White'],
  Attributes: ['Chip: Impinj M750', 'Size: 70 × 15 mm'], 'Technical specs': ['Frequency: 860–960 MHz'], 'TDS PDF': '—', 'Lead time': '5 day(s)', TrimInsta: 'No',
};
const RFID_V2 = {
  ...RFID_V1,
  Description: 'UHF RFID inlay for retail inventory, encoded to your EPC range.',
  'Technical specs': ['Frequency: 860–960 MHz', 'Memory: 96-bit EPC'],
};
const DAMASK_V3 = {
  Title: 'Woven Damask Main Label, 50 × 20 mm', Description: 'High-density damask woven label with ultrasonic-cut edges.',
  'HSN · Unit': '58071020 · pcs', 'MOQ · Pack': '1,000 · ×500', 'Price tiers': [['1,000–4,999', 2.42, 2.62], ['5,000+', 2.16, 2.34]],
  'Proposed discount': 'None', Photos: '2 photo(s)', Shades: ['Navy', 'Black', 'White'],
  Attributes: ['Width: 50 mm', 'Height: 20 mm'], 'Technical specs': ['Weave: Damask'], 'TDS PDF': '—', 'Lead time': '3 day(s)', TrimInsta: 'Insta',
};
const DAMASK_V4 = {
  ...DAMASK_V3,
  Description: 'High-density damask woven label with ultrasonic-cut edges. Soft hand-feel, colour-fast to 60 °C wash.',
  'Price tiers': [['1,000–4,999', 2.29, 2.48], ['5,000+', 2.04, 2.21]],
  Photos: '3 photo(s)',
};

const item = (id, kind, sku, vendor, wait, category, commission, proposed, extra = {}) =>
  ({ id, kind, sku, vendor, hours: wait, category, commission, proposed, title: proposed.Title, vendorStatus: 'Active', compliance: { ok: true, text: 'Valid: OEKO-TEX Standard 100' }, version: 'v1', ...extra });

const LISTINGS = [
  item('L-201', 'listing', 'TW-EM-1202', THREAD, hours(15, 21), 'Sewing Threads', '6.0%', THREAD_LISTING, { compliance: { ok: false, text: 'Needs one valid certificate of: OEKO-TEX Standard 100 / GOTS' } }),
  item('L-202', 'listing', 'AF-RS-1210', AURA, hours(12, 1), 'Snap Fasteners', '7.0%', SNAP_LISTING, { vendorStatus: 'Frozen', compliance: { ok: true, text: 'Valid: REACH' } }),
  item('L-203', 'listing', 'NTX-WL-2310', NOVA, hours(11, 22), 'Labels', '8.0%', SIZE_LISTING),
];

const REVISIONS = [
  item('R-301', 'revision', 'ZK-MZ-0518', ZIP, hours(14, 17), 'Zippers & Sliders', '8.5%', ZIP_V2, { live: ZIP_V1, from: 'v1', version: 'v2', compliance: { ok: true, text: 'Valid: REACH, OEKO-TEX Standard 100' } }),
  item('R-302', 'revision', 'TT-RF-0750', TAG, hours(14, 0), 'Tags', '8.0%', RFID_V2, { live: RFID_V1, from: 'v1', version: 'v2', compliance: { ok: true, text: 'Valid: REACH' } }),
  item('R-303', 'revision', 'NTX-WL-2201', NOVA, hours(12, 19), 'Labels', '8.0%', DAMASK_V4, { live: DAMASK_V3, from: 'v3', version: 'v4' }),
];

export const REVIEW_QUEUE = [...DOCS, ...LISTINGS, ...REVISIONS];

export const changedFields = r => Object.keys(r.proposed).filter(k => JSON.stringify(r.proposed[k]) !== JSON.stringify(r.live[k]));

export const publishGate = r => [
  { ok: r.vendorStatus === 'Active', label: 'Vendor is active', detail: `${r.vendor} · ${r.vendorStatus}` },
  { ok: true, label: 'Category is active', detail: r.category },
  { ok: !!r.commission, label: 'Commission configured', detail: `${r.commission} · category-level` },
  { ok: r.compliance.ok, label: 'Compliance valid', detail: r.compliance.text },
  { ok: ['Title', 'HSN · Unit', 'Photos', 'Price tiers'].every(k => r.proposed[k]?.length), label: 'Listing complete', detail: 'Title, HSN, photos and price present' },
];

/* ---------- Decision history (newest first) ---------- */
// [date, time, vendor, item, version, 'Listing' | 'Document', decision, note]
export const DECISIONS = [
  ['19 Nov 2026', '11:20 am', NOVA, 'NTX-EL-0940', 'v1', 'Listing', 'Rejected', 'Photos show a 35 mm elastic but the title and spec say 40 mm.'],
  ['03 Sep 2026', '10:00 am', NOVA, 'NTX-WL-2201', 'v3', 'Listing'],
  ['11 Jun 2026', '10:00 am', NOVA, 'NTX-WL-2201', 'v2', 'Listing'],
  ['06 May 2026', '10:00 am', NOVA, 'NTX-EL-0525', 'v1', 'Listing'],
  ['05 Apr 2026', '10:00 am', NOVA, 'NTX-HT-3501', 'v1', 'Listing'],
  ['05 Apr 2026', '10:00 am', ZIP, 'OEKO-TEX Standard 100 Certificate', 'v1', 'Document'],
  ['02 Apr 2026', '10:00 am', NOVA, 'NTX-CL-1180', 'v1', 'Listing'],
  ['20 Mar 2026', '10:00 am', NOVA, 'NTX-WL-2201', 'v1', 'Listing'],
  ['25 Feb 2026', '10:00 am', RIBBON, 'RX-SQ-1212', 'v1', 'Listing'],
  ['20 Feb 2026', '10:00 am', RIBBON, 'RX-HL-2020', 'v1', 'Listing'],
  ['17 Feb 2026', '10:00 am', RIBBON, 'OEKO-TEX Standard 100 Certificate', 'v1', 'Document'],
  ['17 Feb 2026', '10:00 am', RIBBON, 'GST Registration Certificate (address amendment)', 'v1', 'Document'],
  ['15 Jan 2026', '10:00 am', 'FuseRight Textiles', 'FR-NW-4010', 'v1', 'Listing'],
  ['09 Jan 2026', '10:00 am', 'FuseRight Textiles', 'OEKO-TEX Standard 100 Certificate', 'v1', 'Document'],
  ['05 Jan 2026', '10:00 am', ZIP, 'REACH Certificate', 'v1', 'Document'],
  ['10 Dec 2025', '10:00 am', AURA, 'AF-SN-1515', 'v1', 'Listing'],
  ['05 Dec 2025', '10:00 am', AURA, 'REACH Certificate', 'v1', 'Document'],
  ['10 Nov 2025', '10:00 am', THREAD, 'TW-ST-2705', 'v1', 'Listing'],
  ['03 Nov 2025', '10:00 am', THREAD, 'OEKO-TEX Standard 100 Certificate', 'v1', 'Document'],
  ['03 Nov 2025', '10:00 am', THREAD, 'ISO 9001 Certificate', 'v1', 'Document'],
  ['05 Oct 2025', '10:00 am', 'AccessoryPlus', 'AP-PB-1216', 'v1', 'Listing'],
  ['05 Oct 2025', '10:00 am', 'AccessoryPlus', 'AP-HG-1702', 'v1', 'Listing'],
  ['02 Oct 2025', '10:00 am', 'AccessoryPlus', 'REACH Certificate', 'v1', 'Document'],
  ['02 Oct 2025', '10:00 am', 'AccessoryPlus', 'FSC Certificate', 'v1', 'Document'],
  ['01 Sep 2025', '10:00 am', ZIP, 'ZK-MZ-0518', 'v1', 'Listing'],
  ['01 Jul 2025', '10:00 am', TAG, 'TT-RF-0750', 'v1', 'Listing'],
  ['11 Jun 2025', '10:00 am', TAG, 'REACH Certificate', 'v1', 'Document'],
].map(([date, time, vendor, ref, version, kind, decision = 'Approved', note = ''], i) =>
  ({ id: `H-${i}`, at: `${date}, ${time}`, vendor, ref, version, kind, decision, note, by: REVIEWER }));
