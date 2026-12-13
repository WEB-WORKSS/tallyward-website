// Tallyward demo model. SAMPLE DATA ONLY.
// The hospital, HMOs, enrollee IDs, claims, tariffs, payments and documents are
// fictional. Matching, tariff checks and letters are simple rules written for this
// demo; no AI and no document reading run in the demo. Shared by /demo and the build.

export const AS_AT = '2026-12-01';
export const HOSPITAL = { name: 'Harbourview Specialist Hospital', city: 'Lagos' };

export const SERVICES = {
  'CONS-GP': 'General consultation',
  'CONS-SP': 'Specialist consultation',
  'LAB-FBC': 'Full blood count',
  'LAB-MP': 'Malaria parasite test',
  'RAD-CXR': 'Chest X-ray',
  'RAD-USS': 'Abdominal ultrasound',
  'ADM-DAY': 'Ward admission, per day',
  'PROC-CS': 'Caesarean section, package'
};

// Fictional HMOs and the fee-for-service tariff agreed in each one's contract (₦).
export const HMOS = [
  { id: 'H1', name: 'Kestrel Health HMO', short: 'Kestrel', contract: 'Tariff schedule Rev. 2026-07', revised: '1 Jul 2026', remits: 'Claim reference on every line',
    tariff: { 'CONS-GP': 6000, 'CONS-SP': 12000, 'LAB-FBC': 4500, 'LAB-MP': 2500, 'RAD-CXR': 9000, 'RAD-USS': 12000, 'ADM-DAY': 18000, 'PROC-CS': 350000 },
    oldTariff: { 'CONS-SP': 9000, 'ADM-DAY': 15000 } },
  { id: 'H2', name: 'Bluepalm Care', short: 'Bluepalm', contract: 'Tariff schedule 2026', remits: 'Lump sums; enrollee and date, no claim references',
    tariff: { 'CONS-GP': 5500, 'CONS-SP': 11000, 'LAB-FBC': 4000, 'LAB-MP': 2500, 'RAD-CXR': 8500, 'RAD-USS': 11500, 'ADM-DAY': 17000, 'PROC-CS': 320000 } },
  { id: 'H3', name: 'Northgate Health Plans', short: 'Northgate', contract: 'Tariff schedule 2026', remits: 'Claim reference on every line',
    tariff: { 'CONS-GP': 6500, 'CONS-SP': 13000, 'LAB-FBC': 5000, 'LAB-MP': 3000, 'RAD-CXR': 9500, 'RAD-USS': 12500, 'ADM-DAY': 20000, 'PROC-CS': 380000 } },
  { id: 'H4', name: 'Amberline HMO', short: 'Amberline', contract: 'Tariff schedule 2025', remits: 'Bank transfers with no remittance advice',
    tariff: { 'CONS-GP': 5000, 'CONS-SP': 10000, 'LAB-FBC': 4000, 'LAB-MP': 2000, 'RAD-CXR': 8000, 'RAD-USS': 11000, 'ADM-DAY': 16000, 'PROC-CS': 300000 } }
];

export const CLAIMS = [
  { id: 'CLM-0101', hmo: 'H1', enrollee: 'ENR-K-2231', service: '2026-08-04', submitted: '2026-08-11', lines: [['CONS-SP', 1], ['LAB-FBC', 1]] },
  { id: 'CLM-0102', hmo: 'H1', enrollee: 'ENR-K-1187', service: '2026-08-19', submitted: '2026-08-25', lines: [['ADM-DAY', 3], ['CONS-SP', 1], ['LAB-MP', 1]] },
  { id: 'CLM-0103', hmo: 'H1', enrollee: 'ENR-K-3045', service: '2026-09-02', submitted: '2026-09-08', lines: [['CONS-GP', 1], ['LAB-MP', 1]] },
  { id: 'CLM-0104', hmo: 'H1', enrollee: 'ENR-K-2098', service: '2026-09-21', submitted: '2026-09-28', lines: [['RAD-USS', 1], ['CONS-SP', 1]] },
  { id: 'CLM-0105', hmo: 'H1', enrollee: 'ENR-K-4410', service: '2026-10-14', submitted: '2026-10-20', lines: [['CONS-GP', 1], ['LAB-FBC', 1]] },
  { id: 'CLM-0201', hmo: 'H2', enrollee: 'ENR-B-0912', service: '2026-07-07', submitted: '2026-07-14', lines: [['PROC-CS', 1], ['ADM-DAY', 3]] },
  { id: 'CLM-0202', hmo: 'H2', enrollee: 'ENR-B-1440', service: '2026-08-12', submitted: '2026-08-18', lines: [['CONS-SP', 1], ['RAD-USS', 1]] },
  { id: 'CLM-0203', hmo: 'H2', enrollee: 'ENR-B-0377', service: '2026-08-29', submitted: '2026-09-04', lines: [['CONS-GP', 1], ['LAB-MP', 1], ['LAB-FBC', 1]] },
  { id: 'CLM-0204', hmo: 'H2', enrollee: 'ENR-B-2215', service: '2026-09-16', submitted: '2026-09-22', lines: [['RAD-CXR', 1], ['CONS-GP', 1]] },
  { id: 'CLM-0205', hmo: 'H2', enrollee: 'ENR-B-1802', service: '2026-10-27', submitted: '2026-11-02', lines: [['CONS-SP', 1]] },
  { id: 'CLM-0301', hmo: 'H3', enrollee: 'ENR-N-5521', service: '2026-09-09', submitted: '2026-09-14', lines: [['CONS-SP', 1], ['LAB-FBC', 1]] },
  { id: 'CLM-0302', hmo: 'H3', enrollee: 'ENR-N-6630', service: '2026-09-30', submitted: '2026-10-05', lines: [['ADM-DAY', 2], ['CONS-SP', 1]] },
  { id: 'CLM-0303', hmo: 'H3', enrollee: 'ENR-N-7104', service: '2026-11-03', submitted: '2026-11-09', lines: [['RAD-CXR', 1], ['CONS-GP', 1]] },
  { id: 'CLM-0401', hmo: 'H4', enrollee: 'ENR-A-3310', service: '2026-09-11', submitted: '2026-09-17', lines: [['CONS-GP', 1], ['LAB-MP', 1]] },
  { id: 'CLM-0402', hmo: 'H4', enrollee: 'ENR-A-2087', service: '2026-09-25', submitted: '2026-10-01', lines: [['CONS-SP', 1], ['RAD-CXR', 1]] },
  { id: 'CLM-0403', hmo: 'H4', enrollee: 'ENR-A-4471', service: '2026-08-06', submitted: '2026-08-12', lines: [['RAD-USS', 1], ['CONS-SP', 1], ['LAB-FBC', 1]] }
];

// Bank credits, with the remittance advice each one came with (if any).
export const PAYMENTS = [
  { id: 'P1', date: '2026-10-30', narration: 'KESTREL HEALTH HMO/SETTLEMENT/OCT26', amount: 99500, hmo: 'H1', doc: 'D1',
    lines: [{ claim: 'CLM-0101', paid: 13500 }, { claim: 'CLM-0102', paid: 56500 }, { claim: 'CLM-0103', paid: 8500 }, { claim: 'CLM-0104', paid: 21000 }] },
  { id: 'P2', date: '2026-11-06', narration: 'BLUEPALM CARE/HARBOURVIEW/BATCH 2611', amount: 41000, hmo: 'H2', doc: 'D2',
    lines: [{ enrollee: 'ENR-B-1440', service: '2026-08-12', paid: 22500 }, { enrollee: 'ENR-B-0377', service: '2026-08-29', paid: 12000 }, { enrollee: 'ENR-B-2215', service: '2026-09-16', paid: 6500, note: 'Admin deduction' }] },
  { id: 'P3', date: '2026-10-27', narration: 'NORTHGATE HEALTH PLANS SETTLEMENT', amount: 71000, hmo: 'H3', doc: 'D6',
    lines: [{ claim: 'CLM-0301', paid: 18000 }, { claim: 'CLM-0302', paid: 53000 }] },
  { id: 'P4', date: '2026-11-13', narration: 'NIP TRF FRM AMBERLINE HMO', amount: 25000, hmo: 'H4', doc: null, lines: null },
  { id: 'P5', date: '2026-11-20', narration: 'TRF/REF 88231/HARBOURVIEW', amount: 15000, hmo: null, doc: null, lines: null }
];

/* ---------------- Helpers ---------------- */
const MS = 86400000;
const d = (s) => Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10));
export const days = (a, b) => Math.round((d(b) - d(a)) / MS);
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const fmtDate = (s) => `${+s.slice(8, 10)} ${MON[+s.slice(5, 7) - 1]} ${s.slice(0, 4)}`;
export const naira = (n) => '₦' + Math.round(n).toLocaleString('en-NG');
export const hmoById = (id) => HMOS.find((h) => h.id === id);
export const BUCKETS = ['0–30 days', '31–60 days', '61–90 days', 'Over 90 days'];
export const bucketOf = (age) => (age <= 30 ? 0 : age <= 60 ? 1 : age <= 90 ? 2 : 3);
export const expectedOf = (c) => { const t = hmoById(c.hmo).tariff; return c.lines.reduce((s, [k, q]) => s + t[k] * q, 0); };

function combos(arr, max) {
  const out = [];
  const walk = (start, pick) => { if (pick.length) out.push(pick); if (pick.length === max) return; for (let i = start; i < arr.length; i++) walk(i + 1, [...pick, arr[i]]); };
  walk(0, []);
  return out;
}

export const HOW = {
  ref: 'Matched by claim reference on the remittance advice',
  enrollee: 'Matched by enrollee ID and service date (no claim reference given)',
  amount: 'Matched by amount, confirmed by a person (no remittance advice)'
};

/**
 * Reconcile payments against claims and tariffs.
 * st: { choice: {payId: 'CLM-a+CLM-b'}, reviewed: {payId: true}, accepted: {claimId: true}, reminders: {hmoId: [dateStrings]} }
 */
export function reconcile(st = {}) {
  const claims = CLAIMS.map((c) => ({ ...c, expected: expectedOf(c), paid: 0, payments: [] }));
  const byId = Object.fromEntries(claims.map((c) => [c.id, c]));
  const pays = PAYMENTS.map((p) => {
    const r = { ...p, matches: [], options: [], status: 'unmatched', rule: '' };
    if (p.lines) {
      for (const l of p.lines) {
        const c = l.claim ? byId[l.claim] : claims.find((x) => x.hmo === p.hmo && x.enrollee === l.enrollee && x.service === l.service);
        const how = l.claim ? 'ref' : 'enrollee';
        if (!c) continue;
        c.paid += l.paid;
        c.payments.push({ pay: p.id, date: p.date, amount: l.paid, how, note: l.note || '' });
        r.matches.push({ claim: c.id, amount: l.paid, how, note: l.note || '' });
      }
      r.status = 'matched'; r.rule = p.lines[0].claim ? 'ref' : 'enrollee';
    } else if (p.hmo) {
      const open = claims.filter((c) => c.hmo === p.hmo && c.paid === 0);
      r.options = combos(open, 3).filter((s) => s.reduce((a, c) => a + c.expected, 0) === p.amount).map((s) => s.map((c) => c.id));
      const pick = st.choice && st.choice[p.id];
      if (pick && r.options.some((o) => o.join('+') === pick)) {
        for (const id of pick.split('+')) {
          const c = byId[id];
          c.paid += c.expected;
          c.payments.push({ pay: p.id, date: p.date, amount: c.expected, how: 'amount', note: '' });
          r.matches.push({ claim: id, amount: c.expected, how: 'amount', note: '' });
        }
        r.status = 'confirmed'; r.rule = 'amount';
      } else r.status = r.options.length > 1 ? 'choose' : r.options.length === 1 ? 'suggested' : 'unmatched';
    } else if (st.reviewed && st.reviewed[p.id]) r.status = 'reviewed';
    return r;
  });

  for (const c of claims) {
    const h = hmoById(c.hmo);
    const gap = c.expected - c.paid;
    const ded = c.payments.find((x) => x.note);
    if (c.paid === 0) c.status = 'unpaid';
    else if (gap <= 0) c.status = 'paid';
    else c.status = ded ? 'deduction' : 'underpaid';
    c.reason = '';
    if (c.status === 'underpaid' && h.oldTariff) {
      const old = c.lines.reduce((s, [k, q]) => s + (h.oldTariff[k] || h.tariff[k]) * q, 0);
      if (old === c.paid) c.reason = `Paid at the rates in force before ${h.revised}. The service date is after the new tariff took effect.`;
    }
    if (c.status === 'underpaid' && !c.reason) c.reason = 'Paid less than the contract tariff, with no reason given.';
    if (ded) c.reason = `The remittance advice says “${ded.note}”. The contract has no such deduction.`;
    if (c.status === 'unpaid') c.reason = 'No payment found for this claim yet.';
    c.gap = Math.max(0, gap);
    if (c.gap && st.accepted && st.accepted[c.id]) { c.status = 'accepted'; c.reason = 'Short payment accepted by the hospital. Removed from follow-up.'; }
    c.outstanding = c.status === 'accepted' ? 0 : c.gap;
    c.age = days(c.submitted, AS_AT);
  }

  const hmos = HMOS.map((h) => {
    const cs = claims.filter((c) => c.hmo === h.id);
    const buckets = [0, 0, 0, 0];
    for (const c of cs) if (c.outstanding) buckets[bucketOf(c.age)] += c.outstanding;
    const paidCs = cs.filter((c) => c.payments.length);
    const dtp = paidCs.length ? Math.round(paidCs.reduce((s, c) => s + days(c.submitted, c.payments[0].date), 0) / paidCs.length) : null;
    const reminders = (st.reminders && st.reminders[h.id]) || [];
    const over90 = buckets[3] > 0;
    return { ...h, claims: cs, open: cs.filter((c) => c.outstanding > 0), buckets, owed: buckets.reduce((a, b) => a + b, 0), dtp, reminders,
      escalation: over90 ? (reminders.length ? 'ready' : 'remind-first') : 'none' };
  });

  const open = claims.filter((c) => c.outstanding > 0);
  const totals = {
    owed: open.reduce((s, c) => s + c.outstanding, 0),
    short: open.filter((c) => c.status === 'underpaid' || c.status === 'deduction').reduce((s, c) => s + c.outstanding, 0),
    shortCount: open.filter((c) => c.status === 'underpaid' || c.status === 'deduction').length,
    unpaid: open.filter((c) => c.status === 'unpaid').length,
    over90: open.filter((c) => c.age > 90).reduce((s, c) => s + c.outstanding, 0),
    review: pays.filter((p) => ['choose', 'suggested', 'unmatched'].includes(p.status)).length
  };
  return { claims, pays, hmos, totals, byId };
}

/** A polite reconciliation statement and reminder for one HMO. Drafted from a template; a person edits and sends it. */
export function letter(h) {
  const lines = h.open.map((c) => `- ${c.id} · ${c.enrollee} · seen ${fmtDate(c.service)} · tariff ${naira(c.expected)} · paid ${naira(c.paid)} · balance ${naira(c.outstanding)}${c.status === 'unpaid' ? ' (no payment received)' : c.status === 'deduction' ? ' (deduction not in contract)' : c.reason.startsWith('Paid at the rates') ? ` (paid at rates before ${h.revised})` : ''}`);
  const total = h.open.reduce((s, c) => s + c.outstanding, 0);
  return `Subject: Reconciliation of outstanding claims, ${HOSPITAL.name}, as at ${fmtDate(AS_AT)}

Dear ${h.name} Claims Team,

Thank you for your recent settlements. We have reconciled your payments against the claims we submitted and our agreed tariff (${h.contract}). The following balances remain open:

${lines.join('\n')}

Total outstanding: ${naira(total)}

Could you please confirm when these will be settled, or tell us if any claim needs more information from us? The claim details and remittance references for each item are attached.

Kind regards,
Finance Office
${HOSPITAL.name}, ${HOSPITAL.city}`;
}

/** What goes into an escalation evidence pack for one HMO. */
export function evidencePack(h) {
  const docs = [...new Set(h.claims.flatMap((c) => c.payments.map((p) => PAYMENTS.find((x) => x.id === p.pay).doc)).filter(Boolean))];
  return [
    ['Claims schedule', `${h.open.length} open claim${h.open.length === 1 ? '' : 's'} with submission dates, tariff amounts, payments and balances`],
    ['Contract tariff', `${h.name}: ${h.contract}`],
    ['Remittance advice', docs.length ? docs.map((id) => DOCS.find((x) => x.id === id).name).join('; ') : 'None received: payments arrived without remittance advice'],
    ['Bank statement lines', `${PAYMENTS.filter((p) => p.hmo === h.id).length} credit${PAYMENTS.filter((p) => p.hmo === h.id).length === 1 ? '' : 's'} from ${h.short}, with dates and narrations`],
    ['Follow-up record', h.reminders.length ? `${h.reminders.length} reminder${h.reminders.length === 1 ? '' : 's'} sent: ${h.reminders.join(', ')}` : 'No reminders recorded yet'],
    ['Summary note', 'A one-page timeline of each open claim, written for the hospital to review before anything is sent']
  ];
}

/* ---------------- Sample documents (what intake would extract) ---------------- */
const remitRows = (pid) => PAYMENTS.find((p) => p.id === pid).lines.map((l) => [l.claim || '(none)', l.enrollee || CLAIMS.find((c) => c.id === l.claim).enrollee, fmtDate(l.service || CLAIMS.find((c) => c.id === l.claim).service), naira(l.paid), l.note || '']);
export const DOCS = [
  { id: 'D1', name: 'Kestrel remittance advice, Oct 2026.pdf', kind: 'Remittance advice', format: 'PDF', from: 'Kestrel Health HMO', cols: ['Claim ref', 'Enrollee', 'Service date', 'Paid', 'Note'], rows: remitRows('P1'), check: [] },
  { id: 'D2', name: 'Bluepalm payment schedule (scanned).jpg', kind: 'Remittance advice', format: 'Scanned image', from: 'Bluepalm Care', cols: ['Claim ref', 'Enrollee', 'Service date', 'Paid', 'Note'], rows: remitRows('P2'), check: ['No claim references on this advice: lines will be matched by enrollee ID and service date.', 'One handwritten note read as “Admin deduction”. Please confirm.'] },
  { id: 'D6', name: 'Northgate remittance advice, Oct 2026.pdf', kind: 'Remittance advice', format: 'PDF', from: 'Northgate Health Plans', cols: ['Claim ref', 'Enrollee', 'Service date', 'Paid', 'Note'], rows: remitRows('P3'), check: [] },
  { id: 'D3', name: 'Bank statement, Oct to Nov 2026.xlsx', kind: 'Bank statement', format: 'Excel', from: 'The hospital’s bank', cols: ['Date', 'Narration', 'Credit'], rows: PAYMENTS.map((p) => [fmtDate(p.date), p.narration, naira(p.amount)]), check: ['2 credits have no remittance advice.'] },
  { id: 'D4', name: 'Kestrel tariff schedule Rev. 2026-07.pdf', kind: 'Tariff schedule', format: 'PDF', from: 'Kestrel Health HMO contract', cols: ['Code', 'Service', 'Tariff', 'Before 1 Jul 2026'], rows: Object.keys(SERVICES).map((k) => [k, SERVICES[k], naira(HMOS[0].tariff[k]), HMOS[0].oldTariff[k] ? naira(HMOS[0].oldTariff[k]) : 'Same']), check: [] },
  { id: 'D5', name: 'Claim form CLM-0201 (scanned).jpg', kind: 'Claim form', format: 'Scanned image', from: 'Harbourview billing office', cols: ['Field', 'Read as'], rows: [['Claim number', 'CLM-0201'], ['HMO', 'Bluepalm Care'], ['Enrollee ID', 'ENR-B-0912'], ['Date of service', fmtDate('2026-07-07')], ['Authorisation code', 'PA-DEMO-55120'], ['Services', 'PROC-CS × 1, ADM-DAY × 3'], ['Amount claimed', naira(expectedOf(CLAIMS[5]))]], check: ['Authorisation code is partly smudged. Please confirm.'] }
];
