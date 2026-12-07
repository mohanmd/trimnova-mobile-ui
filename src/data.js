// Mock data for the iLabelKart / TrimNova mobile UI.
// Replace with API calls when the backend is ready.

export const CLASSIFICATIONS = [
  { id: 'labels', name: 'Labels & Tags', count: 614 },
  { id: 'pack', name: 'Packaging & Bags', count: 358 },
  { id: 'merch', name: 'Apparel, Drinkware & Gifts', count: 449 },
  { id: 'office', name: 'Diaries, Stationery & Signage', count: 497 },
];

export const CATEGORIES = [
  { id: 'labels', name: 'Labels', cls: 'labels', products: 342, commission: 8, gst: 12, attrs: ['Width', 'Height', 'Material', 'Finish'] },
  { id: 'tags', name: 'Tags', cls: 'labels', products: 272, commission: 8, gst: 12, attrs: ['GSM', 'Size', 'Finish'] },
  { id: 'packaging', name: 'Packaging', cls: 'pack', products: 195, commission: 5, gst: 18, attrs: ['Size', 'Material', 'Print'] },
  { id: 'bags', name: 'Bags', cls: 'pack', products: 163, commission: 6, gst: 18, attrs: ['Size', 'Material', 'Handle'] },
  { id: 'apparel', name: 'Apparel', cls: 'merch', products: 187, commission: 7, gst: 12, attrs: ['Sizes', 'Fabric', 'GSM'] },
  { id: 'drinkware', name: 'Drinkware', cls: 'merch', products: 96, commission: 8, gst: 18, attrs: ['Capacity', 'Material', 'Print'] },
  { id: 'gifts', name: 'Personalised Gifts', cls: 'merch', products: 121, commission: 10, gst: 18, attrs: ['Size', 'Material'] },
  { id: 'awards', name: 'Awards & Certificates', cls: 'merch', products: 45, commission: 9, gst: 18, attrs: ['Size', 'Material'] },
  { id: 'diaries', name: 'Calendars & Diaries', cls: 'office', products: 158, commission: 7, gst: 18, attrs: ['Size', 'Pages', 'Binding'] },
  { id: 'stationery', name: 'Stationery & Stamps', cls: 'office', products: 231, commission: 7, gst: 18, attrs: ['Size', 'Material'] },
  { id: 'signage', name: 'Signage & Posters', cls: 'office', products: 108, commission: 8, gst: 18, attrs: ['Size', 'Material'] },
];

export const CERTS = ['OEKO-TEX', 'GOTS', 'FSC', 'GINETEX', 'REACH'];

export const VENDORS = [
  { id: 'V-101', name: 'NovaTex Manufacturing', city: 'Mumbai, Maharashtra', tier: 'ELITE', rating: 4.8, gstin: '27AAACN4567R1Z9', status: 'Active', complaints: 2, since: 'Mar 2026' },
  { id: 'V-102', name: 'TagTech Solutions', city: 'Bengaluru, Karnataka', tier: 'ELITE', rating: 4.6, gstin: '29AAFCT1122P1Z3', status: 'Active', complaints: 1, since: 'Apr 2026' },
  { id: 'V-103', name: 'ZipKing International', city: 'Delhi NCR', tier: 'ELITE', rating: 4.5, gstin: '07AAHCZ7781L1Z2', status: 'Active', complaints: 11, since: 'Feb 2026' },
  { id: 'V-104', name: 'AccessoryPlus', city: 'Tiruppur, Tamil Nadu', tier: 'GROWTH', rating: 4.3, gstin: '33AAKCA3344K1Z8', status: 'Active', complaints: 4, since: 'May 2026' },
  { id: 'V-105', name: 'AuraFastener Industries', city: 'Ludhiana, Punjab', tier: 'BASIC', rating: 4.1, gstin: '03AABCA9921H1Z1', status: 'Frozen', complaints: 14, since: 'Jan 2026' },
  { id: 'V-106', name: 'FuseRight Textiles', city: 'Surat, Gujarat', tier: 'BASIC', rating: 4.2, gstin: '24AAGCF5512M1Z4', status: 'Active', complaints: 0, since: 'Jun 2026' },
  { id: 'V-107', name: 'Ribbonex India', city: 'Jaipur, Rajasthan', tier: 'GROWTH', rating: 4.4, gstin: '08AAJCR6631Q1Z7', status: 'Pending activation', complaints: 0, since: 'Nov 2026' },
];

const tiers = (base, unit = 'pcs', q = [1000, 5000, 20000]) => [
  { min: q[0], max: q[1] - 1, price: base },
  { min: q[1], max: q[2] - 1, price: +(base * 0.89).toFixed(2) },
  { min: q[2], max: null, price: +(base * 0.83).toFixed(2) },
].map(t => ({ ...t, unit }));

export const PRODUCTS = [
  { id: 'P-1001', sku: 'NTX-WL-2201', hsn: '58071020', name: 'Woven Damask Main Label, 50 × 20 mm', cat: 'labels', vendor: 'V-101', unit: 'pcs', moq: 1000, step: 500, insta: true, std: 72, stock: 184000, hubStock: 42000, certs: ['GOTS', 'OEKO-TEX'], tiers: tiers(2.62), desc: 'High-density damask woven label with ultrasonic-cut edges. Soft hand-feel, colour-fast to 60 °C wash. Ideal for shirts and premium knits.', specs: { Width: '50 mm', Height: '20 mm', Weave: 'Damask', Fold: 'End fold', Yarn: '50D polyester', 'Wash fastness': 'Grade 4–5' } },
  { id: 'P-1002', sku: 'NTX-CL-1180', hsn: '58071090', name: 'Printed Satin Care Label with GINETEX Symbols', cat: 'labels', vendor: 'V-101', unit: 'pcs', moq: 2000, step: 1000, insta: false, std: 48, stock: 520000, certs: ['GINETEX', 'OEKO-TEX'], tiers: tiers(0.93, 'pcs', [2000, 10000, 50000]), desc: 'Soft satin care label printed with GINETEX-compliant wash symbols. Variable content per style.', specs: { Width: '30 mm', Material: 'Polyester satin', Print: 'Thermal transfer' } },
  { id: 'P-1003', sku: 'NTX-HT-3502', hsn: '48219010', name: 'Kraft Paper Hang Tag with Barcode, 350 GSM', cat: 'tags', vendor: 'V-101', unit: 'pcs', moq: 1000, step: 500, insta: false, std: 96, stock: 7800, certs: ['FSC'], tiers: tiers(3.41), desc: 'Recycled kraft hang tag with variable barcode printing and cotton string.', specs: { GSM: '350', Size: '50 × 90 mm', Finish: 'Matte' } },
  { id: 'P-1004', sku: 'NTX-KB-2504', hsn: '48193000', name: 'Kraft Paper Carry Bag, Twisted Handle', cat: 'bags', vendor: 'V-101', unit: 'pcs', moq: 500, step: 100, insta: true, std: 72, stock: 64000, hubStock: 9000, certs: ['FSC'], tiers: tiers(7.34, 'pcs', [500, 2000, 10000]), desc: 'Sturdy kraft carry bag with twisted paper handles and one-colour logo print.', specs: { Size: '10 × 4 × 12 in', Material: 'Kraft paper, 120 GSM', Handle: 'Twisted paper' } },
  { id: 'P-2001', sku: 'TTS-RF-M750', hsn: '85235200', name: 'UHF RFID Hang Tag Inlay, M750 Chip', cat: 'tags', vendor: 'V-102', unit: 'pcs', moq: 1000, step: 1000, insta: false, std: 120, stock: 96000, certs: ['REACH'], tiers: tiers(19.8), desc: 'UHF RFID inlay for retail inventory, encoded to your EPC range.', specs: { Chip: 'Impinj M750', Frequency: '860–960 MHz', Size: '70 × 15 mm' } },
  { id: 'P-2003', sku: 'ZK-CP-0608', hsn: '63053900', name: 'Cotton Drawstring Pouch, 6 × 8 in', cat: 'bags', vendor: 'V-103', unit: 'pcs', moq: 500, step: 100, insta: true, std: 72, stock: 31000, hubStock: 4000, certs: ['GOTS'], tiers: tiers(15.41, 'pcs', [500, 2000, 10000]), desc: 'Natural cotton pouch with drawstring closure, printed with your logo.', specs: { Size: '6 × 8 in', Material: 'Cotton', Handle: 'Drawstring' } },
  { id: 'P-2004', sku: 'AP-PB-1216', hsn: '39232100', name: 'LDPE Garment Poly Bag with Suffocation Warning, 12 × 16"', cat: 'packaging', vendor: 'V-104', unit: 'pcs', moq: 2000, step: 1000, insta: true, std: 48, stock: 250000, hubStock: 60000, certs: [], tiers: tiers(1.89, 'pcs', [2000, 10000, 50000]), desc: 'Self-adhesive LDPE bag with printed suffocation warning.', specs: { Size: '12 × 16 in', Micron: '50', Print: '1 colour' } },
  { id: 'P-2005', sku: 'AP-MB-0862', hsn: '48191010', name: 'Corrugated Mailer Box, 8 × 6 × 2 in', cat: 'packaging', vendor: 'V-104', unit: 'pcs', moq: 500, step: 100, insta: false, std: 72, stock: 12000, certs: [], tiers: tiers(7.85, 'pcs', [500, 2000, 10000]), desc: 'Die-cut self-locking mailer box for e-commerce shipments.', specs: { Size: '8 × 6 × 2 in', Material: '3-ply corrugated', Print: '1 colour' } },
  { id: 'P-2006', sku: 'AF-ST-50GL', hsn: '48211020', name: 'Die-cut Brand Sticker, 50 mm, Gloss', cat: 'labels', vendor: 'V-105', unit: 'pcs', moq: 1000, step: 500, insta: false, std: 96, stock: 0, certs: ['REACH'], tiers: tiers(3.94), desc: 'Self-adhesive die-cut sticker for packaging and products.', specs: { Width: '50 mm', Height: '50 mm', Material: 'Vinyl', Finish: 'Gloss' } },
  { id: 'P-2007', sku: 'FR-NB-A6', hsn: '48201020', name: 'Ruled Pocket Notebook, A6', cat: 'diaries', vendor: 'V-106', unit: 'pcs', moq: 200, step: 50, insta: false, std: 72, stock: 18000, certs: ['FSC'], tiers: tiers(25.8, 'pcs', [200, 1000, 5000]), desc: 'Soft-cover A6 ruled notebook with printed cover.', specs: { Size: 'A6', Pages: '80', Binding: 'Perfect bound' } },
  { id: 'P-2008', sku: 'RX-BP-01BL', hsn: '96081019', name: 'Printed Ball Pen, Blue Ink', cat: 'stationery', vendor: 'V-107', unit: 'pcs', moq: 250, step: 50, insta: false, std: 72, stock: 9500, certs: [], tiers: tiers(10.15, 'pcs', [250, 1000, 5000]), desc: 'Retractable ball pen with one-colour logo print.', specs: { Size: '14 cm', Material: 'ABS plastic' } },
  { id: 'P-2009', sku: 'RX-LB-25EN', hsn: '71179090', name: 'Enamel Lapel Badge, 25 mm', cat: 'gifts', vendor: 'V-107', unit: 'pcs', moq: 100, step: 25, insta: false, std: 144, stock: 2200, certs: [], tiers: tiers(35.52, 'pcs', [100, 500, 2000]), desc: 'Soft enamel badge with your logo and butterfly clutch.', specs: { Size: '25 mm', Material: 'Zinc alloy' } },
  { id: 'P-3001', sku: 'NTX-TS-180', hsn: '61091000', name: 'Cotton Round Neck T-shirt, 180 GSM', cat: 'apparel', vendor: 'V-101', unit: 'pcs', moq: 100, step: 50, insta: true, std: 72, stock: 12000, hubStock: 2400, certs: ['OEKO-TEX'], tiers: tiers(189, 'pcs', [100, 500, 2000]), desc: 'Bio-washed cotton T-shirt ready for logo print.', specs: { Sizes: 'S–XXL', Fabric: 'Combed cotton', GSM: '180' } },
  { id: 'P-3002', sku: 'AP-PT-220', hsn: '61051010', name: 'Polo T-shirt with Embroidered Logo', cat: 'apparel', vendor: 'V-104', unit: 'pcs', moq: 50, step: 25, insta: false, std: 72, stock: 4200, certs: [], tiers: tiers(329, 'pcs', [50, 250, 1000]), desc: 'Cotton pique polo with chest embroidery.', specs: { Sizes: 'S–XXL', Fabric: 'Cotton pique', GSM: '220' } },
  { id: 'P-3003', sku: 'TTS-MG-330', hsn: '69111011', name: 'White Ceramic Photo Mug, 330 ml', cat: 'drinkware', vendor: 'V-102', unit: 'pcs', moq: 100, step: 50, insta: true, std: 72, stock: 8600, hubStock: 1720, certs: [], tiers: tiers(119, 'pcs', [100, 500, 2000]), desc: 'Full-wrap printed ceramic mug.', specs: { Capacity: '330 ml', Material: 'Ceramic', Print: 'Sublimation' } },
  { id: 'P-3004', sku: 'ZK-SB-750', hsn: '73239390', name: 'Stainless Steel Water Bottle, 750 ml', cat: 'drinkware', vendor: 'V-103', unit: 'pcs', moq: 50, step: 25, insta: false, std: 72, stock: 3100, certs: ['REACH'], tiers: tiers(279, 'pcs', [50, 250, 1000]), desc: 'Single-wall steel bottle with engraved logo.', specs: { Capacity: '750 ml', Material: 'Stainless steel', Print: 'Laser engraving' } },
  { id: 'P-3005', sku: 'FR-HD-A5', hsn: '48201010', name: 'Hardbound Corporate Diary, A5', cat: 'diaries', vendor: 'V-106', unit: 'pcs', moq: 100, step: 50, insta: false, std: 72, stock: 5400, certs: ['FSC'], tiers: tiers(175, 'pcs', [100, 500, 2000]), desc: 'Dated A5 diary with foil-stamped cover.', specs: { Size: 'A5', Pages: '192', Binding: 'Hardbound' } },
  { id: 'P-3006', sku: 'RX-DC-2027', hsn: '49100010', name: 'Desk Calendar 2027, 12 Leaves', cat: 'diaries', vendor: 'V-107', unit: 'pcs', moq: 100, step: 50, insta: true, std: 72, stock: 7000, hubStock: 1400, certs: ['FSC'], tiers: tiers(98, 'pcs', [100, 500, 2000]), desc: 'Wiro-bound desk calendar with your branding.', specs: { Size: '8 × 6 in', Pages: '12', Binding: 'Wiro' } },
  { id: 'P-3007', sku: 'AP-SD-36', hsn: '49111090', name: 'Roll-up Standee, 3 × 6 ft', cat: 'signage', vendor: 'V-104', unit: 'pcs', moq: 5, step: 1, insta: false, std: 72, stock: 140, certs: [], tiers: tiers(1150, 'pcs', [5, 25, 100]), desc: 'Aluminium roll-up standee with printed graphic.', specs: { Size: '3 × 6 ft', Material: 'Star flex' } },
  { id: 'P-3008', sku: 'TTS-TR-08', hsn: '70139900', name: 'Acrylic Trophy, 8 in, Laser Engraved', cat: 'awards', vendor: 'V-102', unit: 'pcs', moq: 10, step: 5, insta: false, std: 72, stock: 620, certs: [], tiers: tiers(420, 'pcs', [10, 50, 200]), desc: 'Clear acrylic award engraved with name and logo.', specs: { Size: '8 in', Material: 'Clear acrylic' } },
];

// Sample product images (one illustration per category). Replace with real photos / API URLs later.
const PRODUCT_IMAGES = import.meta.glob('./assets/products/*.svg', { eager: true, import: 'default' });
export const productImage = p => PRODUCT_IMAGES[`./assets/products/${p.cat}.svg`];

export const catById = id => CATEGORIES.find(c => c.id === id);
export const vendorById = id => VENDORS.find(v => v.id === id);
export const productById = id => PRODUCTS.find(p => p.id === id);

export const priceFor = (p, qty) => {
  const t = [...p.tiers].reverse().find(t => qty >= t.min) || p.tiers[0];
  return t.price;
};

export const inr = (n, d = 2) => '₹' + Number(n).toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d });
export const num = n => Number(n).toLocaleString('en-IN');

export const ADDRESSES = [
  { id: 'A1', label: 'Thane Unit (default)', line: 'Plot 14, Wagle Estate, Thane West', pin: '400606', gstin: '27AABCR1234M1Z5' },
  { id: 'A2', label: 'Bengaluru Unit', line: '42 Peenya Industrial Area, Phase 2', pin: '560058', gstin: '29AABCR1234M1Z1' },
  { id: 'A3', label: 'Vapi Unit', line: 'GIDC Phase 3, Vapi', pin: '396195', gstin: '24AABCR1234M1Z3' },
];

export const ORDERS = [
  {
    id: 'TN-24-118204', placed: '28 Nov 2026', pay: 'UPI', total: 48210.4, address: 'A1',
    subs: [
      { id: 'TN-24-118204-A', vendor: 'V-101', route: 'Insta', status: 'Delivered', awb: 'TI-88213', eta: 'Delivered 28 Nov, 4:12 PM', invoice: 'NTX/26-27/04411', lines: [{ p: 'P-1001', qty: 10000, price: 2.34 }, { p: 'P-1004', qty: 2000, price: 6.53 }], returnUntil: '5 Dec 2026' },
      { id: 'TN-24-118204-B', vendor: 'V-103', route: 'Standard', status: 'In Transit', awb: 'DLV1048823311', eta: 'Expected 2 Dec', lines: [{ p: 'P-2003', qty: 1000, price: 15.41 }] },
    ],
  },
  {
    id: 'TN-24-117951', placed: '21 Nov 2026', pay: 'COD', total: 21240, address: 'A2',
    subs: [
      { id: 'TN-24-117951-A', vendor: 'V-104', route: 'Standard', status: 'Delivered', awb: 'DLV1047719020', eta: 'Delivered 25 Nov', invoice: 'AP/26-27/00918', lines: [{ p: 'P-2004', qty: 10000, price: 1.68 }], returnUntil: '2 Dec 2026' },
    ],
  },
  {
    id: 'TN-24-117402', placed: '12 Nov 2026', pay: 'Card', total: 9214.5, address: 'A1',
    subs: [
      { id: 'TN-24-117402-A', vendor: 'V-105', route: 'Standard', status: 'Rejected by vendor', awb: null, eta: 'Refund ₹9,214.50 succeeded 13 Nov', lines: [{ p: 'P-2006', qty: 2000, price: 3.94 }] },
    ],
  },
];

export const CASES = [
  { id: 'CS-4012', order: 'TN-24-117951-A', product: 'P-2004', qty: 1200, reason: 'Torn / punctured bags', status: 'Reverse pickup scheduled', remedy: 'Refund', opened: '27 Nov 2026', step: 3 },
  { id: 'CS-3987', order: 'TN-24-116022-A', product: 'P-1002', qty: 3000, reason: 'Wrong wash symbols printed', status: 'Refund succeeded', remedy: 'Replacement', opened: '9 Nov 2026', step: 6 },
];

export const CASE_STEPS = ['Claim raised', 'Evidence reviewed', 'Claim valid', 'Reverse pickup', 'Inspection', 'Remedy decided', 'Closed'];

export const NOTIFICATIONS = [
  { id: 1, title: 'Sub-order TN-24-118204-B dispatched', body: 'AWB DLV1048823311 · Delhivery', at: '2h ago', tone: 'teal' },
  { id: 2, title: 'Claim CS-4012: pickup on 2 Dec', body: 'Keep 1,200 damaged bags packed for the courier', at: '5h ago', tone: 'amber' },
  { id: 3, title: 'Invoice NTX/26-27/04411 is ready', body: 'NovaTex Manufacturing · ₹38,312.52', at: '1d ago', tone: 'blue' },
];

/* Vendor */
export const VENDOR_ORDERS = [
  { id: 'TN-24-118311-A', buyer: 'Raymond Garments · Thane', placed: '1 Dec, 10:12', dispatchBy: '4 Dec 2026', status: 'New', pay: 'Prepaid', lines: [{ p: 'P-1001', qty: 20000, price: 2.18 }], route: 'Standard' },
  { id: 'TN-24-118290-A', buyer: 'Arvind Apparel · Bengaluru', placed: '30 Nov, 16:40', dispatchBy: '3 Dec 2026', status: 'New', pay: 'COD', lines: [{ p: 'P-1002', qty: 10000, price: 0.83 }], route: 'Standard' },
  { id: 'TN-24-118204-A', buyer: 'Raymond Garments · Thane', placed: '28 Nov, 09:02', dispatchBy: '28 Nov 2026', status: 'Delivered', pay: 'Prepaid', lines: [{ p: 'P-1001', qty: 10000, price: 2.34 }], route: 'Insta' },
  { id: 'TN-24-118150-A', buyer: 'Shahi Exports · Gurugram', placed: '27 Nov, 12:30', dispatchBy: '30 Nov 2026', status: 'Accepted', pay: 'Prepaid', lines: [{ p: 'P-1003', qty: 5000, price: 3.03 }], route: 'Standard', late: true },
  { id: 'TN-24-118102-A', buyer: 'Page Industries · Bengaluru', placed: '26 Nov, 11:05', dispatchBy: '29 Nov 2026', status: 'In Transit', pay: 'Prepaid', lines: [{ p: 'P-1004', qty: 4000, price: 6.53 }], route: 'Standard', awb: 'DLV1048711203' },
];

export const KYC_DOCS = [
  { id: 'pan', name: 'PAN card', status: 'Approved', note: 'Verified against NSDL', file: 'PAN_NovaTex.pdf' },
  { id: 'gst', name: 'GST registration certificate', status: 'Approved', note: 'GSTIN 27AAACN4567R1Z9 active', file: 'GST_REG06.pdf' },
  { id: 'bank', name: 'Cancelled cheque / bank letter', status: 'Approved', note: 'Penny-drop matched · HDFC ••4410', file: 'Cheque.jpg' },
  { id: 'gots', name: 'GOTS scope certificate', status: 'Approved', note: 'Valid till 31 Aug 2027', file: 'GOTS_SC.pdf' },
  { id: 'fsc', name: 'FSC chain-of-custody', status: 'On Hold', note: 'Certificate number not readable. Upload a clearer scan.', file: 'FSC.jpg' },
  { id: 'reach', name: 'REACH declaration', status: 'Rejected', note: 'Declaration expired Mar 2026. Upload current version.', file: 'REACH_2025.pdf' },
];

export const SETTLEMENTS = [
  { id: 'ST-2026-0412', orders: 6, gross: 184220, commission: 13640, tcs: 852.4, fees: 2210, net: 167517.6, status: 'Paid', utr: 'HDFCN52026112811042', date: '28 Nov 2026' },
  { id: 'ST-2026-0419', orders: 3, gross: 62110, commission: 4600, tcs: 287.5, fees: 640, net: 56582.5, status: 'Eligible', utr: null, date: null },
  { id: 'ST-2026-0423', orders: 4, gross: 41820, commission: 3100, tcs: 193.6, fees: 0, net: 38526.4, status: 'On hold', hold: 'Return window open until 5 Dec', utr: null, date: null },
  { id: 'ST-2026-0398', orders: 2, gross: 21500, commission: 1590, tcs: 99.5, fees: 410, net: 19400.5, status: 'Pending', note: 'Transfer failed · beneficiary bank timeout', utr: null, date: null },
];

/* Approver */
export const REVIEW_QUEUE = [
  { id: 'RV-881', type: 'Product revision', vendor: 'V-101', item: 'P-1001', title: 'Woven Damask Main Label, 50 × 20 mm', age: '2 days', changes: [{ f: 'Base price (₹/pcs)', old: '2.42', new: '2.29' }, { f: 'Wash fastness', old: 'Grade 4', new: 'Grade 4–5' }] },
  { id: 'RV-879', type: 'New listing', vendor: 'V-107', item: null, title: 'Satin Gift Ribbon, 10 mm', age: '1 day', changes: [] },
  { id: 'RV-877', type: 'KYC document', vendor: 'V-107', item: null, title: 'GST registration certificate', age: '6 hours', changes: [] },
  { id: 'RV-874', type: 'KYC document', vendor: 'V-101', item: null, title: 'FSC chain-of-custody (resubmitted)', age: '3 hours', changes: [] },
  { id: 'RV-870', type: 'Discount request', vendor: 'V-104', item: 'P-2004', title: '10% off poly bags, 1–15 Dec', age: '4 hours', changes: [{ f: 'Discount', old: '—', new: '10% · vendor-funded' }] },
];

export const DECISIONS = [
  { id: 'RV-866', title: 'Kraft Paper Hang Tag — price revision', vendor: 'V-101', decision: 'Approved', by: 'approver@trimnova.in', at: '30 Nov, 17:20', version: 'v4', comment: 'Tier prices consistent with MOQ change.' },
  { id: 'RV-861', title: 'REACH declaration', vendor: 'V-101', decision: 'Rejected', by: 'approver@trimnova.in', at: '29 Nov, 11:02', version: 'doc v2', comment: 'Expired March 2026.' },
  { id: 'RV-858', title: 'Printed Ball Pen — new listing', vendor: 'V-107', decision: 'On Hold', by: 'approver@trimnova.in', at: '28 Nov, 15:44', version: 'v1', comment: 'Add product photos from 2 angles.' },
  { id: 'RV-850', title: 'PAN card', vendor: 'V-107', decision: 'Approved', by: 'approver@trimnova.in', at: '27 Nov, 10:15', version: 'doc v1', comment: 'Matches registration.' },
];

/* Admin / finance / warehouse / support */
export const ESCALATIONS = [
  { id: 'ES-301', kind: 'Partial acceptance request', ref: 'TN-24-118290-A', detail: 'Vendor can supply 6,000 of 10,000 care labels. Policy not yet decided — needs Admin and customer agreement.', tone: 'amber' },
  { id: 'ES-299', kind: 'Vendor rejection after payment', ref: 'TN-24-117402-A', detail: 'AuraFastener rejected (stock-out). Auto-refund ₹9,214.50 succeeded.', tone: 'blue' },
  { id: 'ES-297', kind: 'Freeze request', ref: 'V-103 ZipKing International', detail: 'Complaints on 11 distinct orders (threshold >10). Support evidence attached.', tone: 'red' },
  { id: 'ES-295', kind: 'COD shortfall', ref: 'Delhivery remittance 26 Nov', detail: '₹12,400 COD not yet remitted for 3 delivered orders. Vendor payouts blocked.', tone: 'red' },
  { id: 'ES-292', kind: 'Late return claim', ref: 'CS-4019', detail: 'Claim raised on day 9 (window 7 days). Needs Admin exception or rejection.', tone: 'amber' },
];

export const COUPONS = [
  { code: 'WINTER10', desc: '10% off poly bags · vendor-funded', vendor: 'AccessoryPlus', valid: '1–15 Dec', status: 'Pending approval' },
  { code: 'LABELS500', desc: '₹500 off orders above ₹20,000 · platform-funded', vendor: 'All', valid: '20 Nov – 31 Dec', status: 'Active' },
  { code: 'POUCH5', desc: '5% off pouches · vendor-funded', vendor: 'ZipKing International', valid: 'Expired 15 Nov', status: 'Expired' },
];

export const STAFF = [
  { name: 'Priya Nair', email: 'approver@trimnova.in', role: 'Approver', mfa: true, status: 'Active' },
  { name: 'Rahul Mehta', email: 'support@trimnova.in', role: 'Support', mfa: true, status: 'Active' },
  { name: 'Anita Desai', email: 'finance@trimnova.in', role: 'Finance', mfa: true, status: 'Active' },
  { name: 'Vikram Rao', email: 'warehouse@trimnova.in', role: 'Warehouse', mfa: true, status: 'Active' },
  { name: 'Kiran Shah', email: 'kiran@trimnova.in', role: 'Admin', mfa: false, status: 'Invited' },
];

export const WAREHOUSES = [
  { id: 'WH-BHW', name: 'Mumbai · Bhiwandi Hub', radius: 6, zones: ['400601–400615', '421302'], sqft: 12000, used: 8420, status: 'Live' },
  { id: 'WH-PNY', name: 'Bengaluru · Peenya Hub', radius: 6, zones: ['560058', '560022'], sqft: 8000, used: 5110, status: 'Live' },
  { id: 'WH-OKH', name: 'Delhi · Okhla Hub', radius: 6, zones: ['110020', '110025'], sqft: 9000, used: 6320, status: 'Live' },
  { id: 'WH-TPR', name: 'Tiruppur Hub', radius: 6, zones: ['641601–641607'], sqft: 6000, used: 2880, status: 'Live' },
];

export const AUDIT = [
  { at: '1 Dec 14:02', actor: 'ROOT-01 (Admin)', action: 'Commission changed', detail: 'Labels 7% → 8% · effective 1 Dec', reason: 'Quarterly policy review' },
  { at: '1 Dec 11:40', actor: 'finance@trimnova.in', action: 'Payout recorded', detail: 'ST-2026-0412 · ₹1,67,517.60 · UTR HDFCN52026112811042', reason: '—' },
  { at: '30 Nov 17:20', actor: 'approver@trimnova.in', action: 'Product approved', detail: 'P-1003 v4', reason: 'Tier prices consistent' },
  { at: '30 Nov 09:12', actor: 'ROOT-01 (Admin)', action: 'Vendor frozen', detail: 'V-105 AuraFastener Industries', reason: '14 distinct-order complaints' },
  { at: '29 Nov 18:00', actor: 'support@trimnova.in', action: 'Refund requested', detail: 'CS-3987 · 3,000 pcs · ₹2,790.00', reason: 'Wrong symbols verified' },
];

export const PAYMENTS = [
  { id: 'pay_P7x1A', order: 'TN-24-118204', method: 'UPI', amount: 48210.4, status: 'Captured', webhook: 'Verified', at: '28 Nov 08:58' },
  { id: 'pay_P7v2K', order: 'TN-24-118311', method: 'Net banking', amount: 51240.8, status: 'Captured', webhook: 'Verified', at: '1 Dec 10:12' },
  { id: 'cod_D1188', order: 'TN-24-117951', method: 'COD', amount: 21240, status: 'Remitted', webhook: 'Courier file', at: '27 Nov' },
  { id: 'cod_D1201', order: 'TN-24-118290', method: 'COD', amount: 9296, status: 'Awaiting delivery', webhook: '—', at: '—' },
  { id: 'cod_D1179', order: 'TN-24-117810', method: 'COD', amount: 12400, status: 'Not remitted', webhook: 'Overdue 3 days', at: '—' },
];

export const REFUNDS = [
  { id: 'RF-2210', ref: 'CS-4012', customer: 'Arvind Apparel', amount: 2378.88, method: 'COD → bank transfer', status: 'Awaiting Finance', vendorHold: true },
  { id: 'RF-2207', ref: 'TN-24-117402-A (vendor rejected)', customer: 'Raymond Garments', amount: 9214.5, method: 'Card', status: 'Succeeded', provider: 'rfnd_K82Hs1' },
  { id: 'RF-2203', ref: 'CS-3987', customer: 'Raymond Garments', amount: 3124.8, method: 'UPI', status: 'Pending', provider: 'rfnd_K80Qa9' },
  { id: 'RF-2199', ref: 'CS-3961', customer: 'Shahi Exports', amount: 1188, method: 'Net banking', status: 'Failed', provider: 'rfnd_K7zP02' },
];

export const INVOICES = [
  { no: 'NTX/26-27/04411', type: 'Seller invoice', party: 'NovaTex → Raymond Garments', amount: 38312.52, date: '28 Nov 2026' },
  { no: 'TN/COM/26-27/0882', type: 'Commission invoice', party: 'TrimNova → NovaTex', amount: 16095.2, date: '30 Nov 2026' },
  { no: 'TN/CN/26-27/0114', type: 'Credit note', party: 'TrimNova → AccessoryPlus', amount: 141.6, date: '29 Nov 2026' },
  { no: 'TN/RENT/26-27/0031', type: 'Rent invoice', party: 'TrimNova → NovaTex', amount: 18880, date: '1 Dec 2026' },
];

export const INBOUND = [
  { id: 'IN-552', vendor: 'V-101', hub: 'WH-BHW', items: 'Damask main label × 40,000 · Kraft carry bag × 6,000', status: 'Requested', eta: '3 Dec' },
  { id: 'IN-549', vendor: 'V-104', hub: 'WH-BHW', items: 'LDPE poly bag 12×16 × 60,000', status: 'In transit', eta: '2 Dec' },
  { id: 'IN-545', vendor: 'V-103', hub: 'WH-OKH', items: 'Cotton drawstring pouch × 5,000', status: 'Received · discrepancy', eta: '29 Nov', diff: 'Counted 4,820 of 5,000 (−180)' },
];

export const INVENTORY = [
  { p: 'P-1001', hub: 'WH-BHW', bin: 'A-03-2', onHand: 42000, reserved: 6000, quarantine: 0 },
  { p: 'P-1004', hub: 'WH-BHW', bin: 'A-07-1', onHand: 9000, reserved: 2000, quarantine: 200 },
  { p: 'P-2004', hub: 'WH-BHW', bin: 'C-01-4', onHand: 60000, reserved: 10000, quarantine: 0 },
  { p: 'P-2003', hub: 'WH-OKH', bin: 'B-02-3', onHand: 4000, reserved: 1000, quarantine: 180 },
];

export const INSTA_ORDERS = [
  { id: 'TN-24-118320-A', hub: 'WH-BHW', customer: 'Raymond Garments · 4.2 km', items: 'Damask main label × 5,000', stage: 'Pick', due: '16:40', cod: false },
  { id: 'TN-24-118318-A', hub: 'WH-BHW', customer: 'Welspun · 5.1 km', items: 'LDPE poly bag × 4,000', stage: 'Pack', due: '15:55', cod: true },
  { id: 'TN-24-118309-A', hub: 'WH-BHW', customer: 'Arvind · 3.8 km', items: 'Kraft carry bag × 1,000', stage: 'Handover', due: '14:30', cod: false },
  { id: 'TN-24-118301-A', hub: 'WH-PNY', customer: 'Page Industries · 2.9 km', items: 'Damask main label × 2,000', stage: 'Out for delivery', due: '13:10', cod: true },
];

export const TICKETS = [
  { id: 'TK-9012', type: 'Damage claim', ref: 'CS-4012', party: 'Arvind Apparel', priority: 'High', status: 'Reverse pickup', sla: '6h left', opened: '27 Nov' },
  { id: 'TK-9008', type: 'Failed delivery (NDR)', ref: 'TN-24-118102-A', party: 'Page Industries', priority: 'Medium', status: 'Awaiting customer', sla: '1d left', opened: '29 Nov' },
  { id: 'TK-9004', type: 'Suspicious activity', ref: 'Buyer BX-2231', party: 'Krishna Traders', priority: 'High', status: 'Under review', sla: '3h left', opened: '30 Nov' },
  { id: 'TK-8998', type: 'Vendor complaint', ref: 'V-103', party: 'ZipKing International', priority: 'Medium', status: 'Evidence requested', sla: '2d left', opened: '26 Nov' },
  { id: 'TK-8990', type: 'Damage claim', ref: 'CS-3987', party: 'Raymond Garments', priority: 'Low', status: 'Closed', sla: '—', opened: '9 Nov' },
];

export const NDR = [
  { awb: 'DLV1048711203', order: 'TN-24-118102-A', reason: 'Consignee premises closed', attempts: 1, next: 'Re-attempt 2 Dec' },
  { awb: 'DLV1048690021', order: 'TN-24-118077-A', reason: 'Customer refused COD', attempts: 2, next: 'RTO if 3rd attempt fails' },
];

export const RISK = [
  { id: 'RK-77', who: 'ZipKing International', kind: 'Vendor', signal: 'Complaints on 11 distinct orders (>10)', status: 'Flagged — still accessible', appeal: null },
  { id: 'RK-74', who: 'AuraFastener Industries', kind: 'Vendor', signal: '14 distinct-order complaints', status: 'Frozen by Admin', appeal: 'Appeal submitted 30 Nov' },
  { id: 'RK-71', who: 'Krishna Traders (BX-2231)', kind: 'Customer', signal: '4 suspicious returns (>3)', status: 'Flagged', appeal: null },
];
