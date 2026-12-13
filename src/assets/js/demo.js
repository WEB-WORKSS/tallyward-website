// Tallyward in-browser demo. SAMPLE DATA ONLY. No AI, no file reading, no network calls; nothing is sent.
import { reconcile, letter, evidencePack, DOCS, SERVICES, BUCKETS, AS_AT, HOSPITAL, HOW, fmtDate, naira, hmoById } from './model.js';

const KEY = 'tallyward-demo-v1';
const app = document.getElementById('demo-app');
const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const STATUS = { paid: ['c-ok', 'Paid in full'], underpaid: ['c-warn', 'Underpaid'], deduction: ['c-warn', 'Unexplained deduction'], unpaid: ['c-risk', 'Unpaid'], accepted: ['c-muted', 'Short payment accepted'] };
const PAY = { matched: ['c-ok', 'Matched'], confirmed: ['c-ok', 'Matched · confirmed by you'], suggested: ['c-warn', 'Suggested match: confirm'], choose: ['c-warn', 'Two possible matches: choose'], unmatched: ['c-risk', 'Unmatched'], reviewed: ['c-muted', 'Reviewed: not an HMO payment'] };
const chip = ([cls, t]) => `<span class="chip ${cls}">${t}</span>`;
const addDays = (s, n) => { const d = new Date(Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)) + n * 86400000); return d.toISOString().slice(0, 10); };

function fresh() { return { choice: {}, reviewed: {}, accepted: {}, reminders: {}, letters: {}, packs: {}, doc: 'D2', filter: 'all', flash: '' }; }
let S;
try { S = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { S = fresh(); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage unavailable */ } };
const route = () => { const [view, id] = location.hash.replace(/^#\/?/, '').split('/'); return { view: view || 'owed', id }; };

function flash() {
  if (!S.flash) return '';
  const f = `<div class="flash" role="status">${esc(S.flash)}</div>`;
  S.flash = ''; save();
  return f;
}

function tabs(view, R) {
  const cur = view === 'claim' ? 'tariff' : view === 'hmo' ? 'follow-up' : view;
  const T = [['owed', 'Overview'], ['documents', '1 · Documents'], ['matching', `2 · Matching${R.totals.review ? `<span class="count">${R.totals.review}</span>` : ''}`], ['tariff', '3 · Tariff check'], ['follow-up', '4 · Follow-up']];
  return `<div class="demo-top"><nav class="demo-tabs" aria-label="Demo sections">${T.map(([k, l]) => `<a href="#/${k}"${cur === k ? ' aria-current="page"' : ''}>${l}</a>`).join('')}</nav><button type="button" class="btn btn-line btn-sm" data-act="reset">Reset demo</button></div>`;
}

/* ---------------- Overview ---------------- */
function viewOwed(R) {
  const t = R.totals;
  return `${flash()}
  <div class="demo-head"><div><h2 class="demo-h">What each HMO owes ${esc(HOSPITAL.name)}</h2><p class="small muted">A fictional hospital in ${esc(HOSPITAL.city)}, as at ${fmtDate(AS_AT)}. Ages count from the date each claim was submitted.</p></div></div>
  <div class="kpis">
    <div class="kpi"><span class="k">Owed by HMOs</span><b>${naira(t.owed)}</b><span>unpaid claims and short payments</span></div>
    <div class="kpi"><span class="k">Short-paid</span><b>${naira(t.short)}</b><span>${t.shortCount} claim${t.shortCount === 1 ? '' : 's'} paid below tariff</span></div>
    <div class="kpi alert"><span class="k">Over 90 days</span><b>${naira(t.over90)}</b><span>oldest balances</span></div>
    <div class="kpi${t.review ? ' alert' : ''}"><span class="k">Credits to review</span><b>${t.review}</b><span>${t.review ? '<a href="#/matching">review in Matching</a>' : 'all bank credits explained'}</span></div>
  </div>
  <div class="card flush"><div class="card-h"><h3 class="mb-0">Receivables by HMO</h3></div><div class="scroll"><table class="dtable">
    <caption class="sr-only">Amount owed by each sample HMO, by age, with average days to pay</caption>
    <thead><tr><th scope="col">HMO</th>${BUCKETS.map((b) => `<th scope="col" class="num">${b}</th>`).join('')}<th scope="col" class="num">Owed</th><th scope="col" class="num">Avg days to pay</th></tr></thead>
    <tbody>${R.hmos.map((h) => `<tr><th scope="row"><a href="#/hmo/${h.id}">${esc(h.name)}</a></th>${h.buckets.map((v, i) => `<td class="num"${i === 3 && v ? ' style="color:var(--risk);font-weight:700"' : ''}>${v ? naira(v) : '–'}</td>`).join('')}<td class="num"><b>${naira(h.owed)}</b></td><td class="num">${h.dtp == null ? 'No payment yet' : h.dtp}</td></tr>`).join('')}</tbody>
    <tfoot><tr><th scope="row">Total</th>${[0, 1, 2, 3].map((i) => `<td class="num">${naira(R.hmos.reduce((s, h) => s + h.buckets[i], 0))}</td>`).join('')}<td class="num">${naira(t.owed)}</td><td></td></tr></tfoot>
  </table></div></div>
  <p class="small muted">Change a match, accept a short payment or record a reminder in the other tabs, and these numbers update.</p>`;
}

/* ---------------- Documents ---------------- */
function viewDocuments() {
  const d = DOCS.find((x) => x.id === S.doc) || DOCS[0];
  return `<div class="demo-grid">
    <div class="card">
      <h2 class="demo-h">Documents received</h2>
      <p class="small muted">Six sample documents in the formats hospitals receive. Select one to see what intake would read from it.</p>
      <ul class="doc-list">${DOCS.map((x) => `<li><button type="button" data-doc="${x.id}" aria-pressed="${x.id === d.id}"><span class="doc-row"><span class="doc-ico" aria-hidden="true">${x.format === 'Excel' ? 'XLS' : x.format === 'PDF' ? 'PDF' : 'IMG'}</span><span><b>${esc(x.name)}</b><span class="small">${esc(x.kind)} · ${esc(x.format)} · ${x.check.length ? `${x.check.length} item${x.check.length > 1 ? 's' : ''} to check` : 'read cleanly'}</span></span></span></button></li>`).join('')}</ul>
      <p class="small muted mt-2 mb-0">Uploading is turned off in the demo. In the product, documents would be read with Amazon Textract.</p>
    </div>
    <div class="card">
      <h2 class="demo-h">${esc(d.kind)}</h2>
      <p class="small muted">${esc(d.name)} · from ${esc(d.from)} · ${d.rows.length} rows read (pre-written sample, no file is read)</p>
      <div class="scroll"><table class="dtable"><thead><tr>${d.cols.map((c) => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${d.rows.map((r) => `<tr>${r.map((v) => `<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
      ${d.check.length ? `<ul class="check-notes">${d.check.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : '<p class="small muted mt-1 mb-0">Nothing flagged for checking.</p>'}
    </div>
  </div>`;
}

/* ---------------- Matching ---------------- */
function matchTable(R, p) {
  return `<div class="scroll"><table class="ledger"><thead><tr><th scope="col">Claim</th><th scope="col">Enrollee</th><th scope="col">Seen</th><th scope="col" class="num">Paid</th></tr></thead><tbody>${p.matches.map((m) => { const c = R.byId[m.claim]; return `<tr><td><a href="#/claim/${c.id}">${c.id}</a></td><td class="mono">${c.enrollee}</td><td>${fmtDate(c.service)}</td><td class="num">${naira(m.amount)}${m.note ? ` <span class="chip c-warn">${esc(m.note)}</span>` : ''}</td></tr>`; }).join('')}</tbody></table></div>`;
}
function viewMatching(R) {
  return `${flash()}<div class="demo-head"><div><h2 class="demo-h">Bank credits and the claims they settle</h2><p class="small muted">Each match says how it was made. When more than one answer fits, you choose.</p></div></div>
  <ul class="pay-list">${R.pays.map((p) => {
    const h = p.hmo ? hmoById(p.hmo) : null;
    let body = '';
    if (p.status === 'matched' || p.status === 'confirmed') body = matchTable(R, p) + `<p class="rule">${HOW[p.rule]}.</p>${p.status === 'confirmed' ? `<button type="button" class="btn btn-line btn-sm mt-1" data-act="unchoose" data-pay="${p.id}">Undo this match</button>` : ''}`;
    else if (p.status === 'choose' || p.status === 'suggested') body = `<p class="rule">No remittance advice came with this transfer. ${p.options.length > 1 ? `${p.options.length} different sets of open ${esc(h.short)} claims add up to exactly ${naira(p.amount)}, so a person needs to choose. Check with the HMO if you're not sure.` : `One set of open ${esc(h.short)} claims adds up to exactly ${naira(p.amount)}.`}</p>
      <ul class="opt-list">${p.options.map((o) => `<li><span><b>${o.join(' + ')}</b><br><span class="small muted">${o.map((id) => `${id}: seen ${fmtDate(R.byId[id].service)}, ${naira(R.byId[id].expected)}`).join(' · ')}</span></span><button type="button" class="btn btn-primary btn-sm" data-act="choose" data-pay="${p.id}" data-opt="${o.join('+')}">Confirm this match</button></li>`).join('')}</ul>`;
    else if (p.status === 'unmatched') body = `<p class="rule">No HMO is named in the narration and no remittance advice came with it. Check with the bank or ask your HMOs which one sent it.</p><button type="button" class="btn btn-line btn-sm mt-1" data-act="review" data-pay="${p.id}">Mark as reviewed: not an HMO payment</button>`;
    else body = `<p class="rule">You marked this credit as not an HMO payment.</p><button type="button" class="btn btn-line btn-sm mt-1" data-act="unreview" data-pay="${p.id}">Undo</button>`;
    return `<li class="pay"><div class="pay-head"><div><span class="small muted">${fmtDate(p.date)} · ${h ? esc(h.name) : 'Sender unknown'}${p.doc ? ' · with remittance advice' : ''}</span><br><span class="mono small">${esc(p.narration)}</span></div><span class="num">${naira(p.amount)}</span><div>${chip(PAY[p.status])}</div></div>${body}</li>`;
  }).join('')}</ul>`;
}

/* ---------------- Tariff check ---------------- */
const FILTERS = [['all', 'All claims'], ['short', 'Short-paid'], ['unpaid', 'Unpaid'], ['paid', 'Paid in full'], ['accepted', 'Accepted']];
function viewTariff(R) {
  const f = S.filter;
  const list = R.claims.filter((c) => f === 'all' || (f === 'short' ? c.status === 'underpaid' || c.status === 'deduction' : c.status === f));
  return `${flash()}<div class="demo-head"><div><h2 class="demo-h">Every claim against its contract tariff</h2><p class="small muted">Tariff is what the HMO's contract says for the services on the claim. Select a claim to see the lines.</p></div>
    <div class="filters" role="group" aria-label="Filter claims">${FILTERS.map(([k, l]) => `<button type="button" data-filter="${k}" aria-pressed="${f === k}">${l}</button>`).join('')}</div></div>
  <div class="card flush"><div class="scroll"><table class="dtable">
    <caption class="sr-only">Sample claims with tariff, amount paid and gap</caption>
    <thead><tr><th scope="col">Claim</th><th scope="col">HMO</th><th scope="col">Seen</th><th scope="col" class="num">Tariff</th><th scope="col" class="num">Paid</th><th scope="col" class="num">Gap</th><th scope="col">Status</th></tr></thead>
    <tbody>${list.length ? list.map((c) => `<tr><th scope="row"><a href="#/claim/${c.id}">${c.id}</a></th><td>${esc(hmoById(c.hmo).short)}</td><td>${fmtDate(c.service)}</td><td class="num">${naira(c.expected)}</td><td class="num">${naira(c.paid)}</td><td class="num">${c.gap ? naira(c.gap) : '–'}</td><td>${chip(STATUS[c.status])}</td></tr>`).join('') : '<tr><td colspan="7" class="muted">No claims in this view.</td></tr>'}</tbody>
  </table></div></div>`;
}

function viewClaim(R, id) {
  const c = R.byId[id];
  if (!c) return `<div class="card"><h2 class="demo-h">Claim not found</h2><p><a href="#/tariff">Back to the tariff check</a></p></div>`;
  const h = hmoById(c.hmo); const old = h.oldTariff || {};
  const hasOld = c.lines.some(([k]) => old[k]);
  return `${flash()}<p class="back"><a href="#/tariff">← All claims</a></p>
  <div class="demo-grid">
    <div class="card">
      <div class="demo-head"><div><span class="mono small muted">${c.id}</span><h2 class="demo-h">${esc(h.name)}</h2></div>${chip(STATUS[c.status])}</div>
      <dl class="kv" style="margin-top:12px"><dt>Enrollee</dt><dd class="mono">${c.enrollee}</dd><dt>Seen</dt><dd>${fmtDate(c.service)}</dd><dt>Submitted</dt><dd>${fmtDate(c.submitted)} (${c.age} days ago)</dd><dt>Contract</dt><dd>${esc(h.contract)}</dd></dl>
      <div class="scroll mt-1"><table class="ledger lines-t"><thead><tr><th scope="col">Code</th><th scope="col">Service</th><th scope="col" class="num">Tariff</th>${hasOld ? '<th scope="col" class="num">Old rate</th>' : ''}</tr></thead><tbody>${c.lines.map(([k, q]) => `<tr><td>${k}</td><td>${esc(SERVICES[k])}${q > 1 ? ` × ${q}` : ''}</td><td class="num">${naira(h.tariff[k] * q)}</td>${hasOld ? `<td class="num">${old[k] ? naira(old[k] * q) : 'Same'}</td>` : ''}</tr>`).join('')}</tbody><tfoot><tr><th scope="row" colspan="2">Contract tariff</th><td class="num">${naira(c.expected)}</td>${hasOld ? '<td></td>' : ''}</tr></tfoot></table></div>
      <dl class="kv" style="margin-top:12px"><dt>Paid</dt><dd class="num">${naira(c.paid)}</dd><dt>Gap</dt><dd class="num"${c.gap ? ' style="color:var(--risk)"' : ''}>${naira(c.gap)}</dd></dl>
      <p class="why">${esc(c.reason || 'Paid in full against the contract tariff.')}</p>
    </div>
    <div class="card">
      <h2 class="demo-h">Payments for this claim</h2>
      ${c.payments.length ? `<ul class="checklist">${c.payments.map((p) => `<li><span><b>${naira(p.amount)} on ${fmtDate(p.date)}</b>${HOW[p.how]}${p.note ? `. Remittance note: “${esc(p.note)}”` : ''}.</span></li>`).join('')}</ul>` : '<p class="muted">No payment matched yet.</p>'}
      ${c.status === 'accepted' ? `<p class="small muted mt-2">You accepted this short payment, so it is not in the follow-up for ${esc(h.short)}.</p><button type="button" class="btn btn-line" data-act="unaccept" data-claim="${c.id}">Undo: chase this again</button>`
        : c.gap ? `<p class="small muted mt-2">Chase the gap in the follow-up to ${esc(h.short)}, or accept it if the hospital agrees with the HMO.</p><div class="btn-row"><a class="btn btn-primary btn-sm" href="#/hmo/${h.id}">Follow up with ${esc(h.short)}</a>${c.paid ? `<button type="button" class="btn btn-line btn-sm" data-act="accept" data-claim="${c.id}">Accept short payment</button>` : ''}</div>` : '<p class="small muted mt-2 mb-0">Nothing to chase.</p>'}
    </div>
  </div>`;
}

/* ---------------- Follow-up ---------------- */
const ESC = { none: ['c-ok', 'Nothing over 90 days'], 'remind-first': ['c-warn', 'Over 90 days: follow up first'], ready: ['c-risk', 'Over 90 days: evidence pack available'] };
function viewFollowUp(R) {
  return `${flash()}<div class="demo-head"><div><h2 class="demo-h">Follow up with each HMO</h2><p class="small muted">A reconciliation statement and reminder is drafted for every HMO with an open balance.</p></div></div>
  <div class="hmo-cards">${R.hmos.map((h) => `<a class="hmo-card" href="#/hmo/${h.id}"><h3>${esc(h.name)}</h3><span class="num big">${naira(h.owed)}</span><p class="small muted" style="margin:4px 0 10px">${h.open.length} open claim${h.open.length === 1 ? '' : 's'} · ${h.reminders.length} reminder${h.reminders.length === 1 ? '' : 's'} sent</p>${h.owed ? chip(ESC[h.escalation]) : chip(['c-ok', 'Nothing owed'])}</a>`).join('')}</div>`;
}

function viewHmo(R, id) {
  const h = R.hmos.find((x) => x.id === id);
  if (!h) return `<div class="card"><h2 class="demo-h">HMO not found</h2><p><a href="#/follow-up">Back to follow-up</a></p></div>`;
  const text = S.letters[id] != null ? S.letters[id] : letter(h);
  const pack = S.packs[id];
  let escBox;
  if (!h.owed) escBox = `<div class="esc-box locked"><h3 class="mb-0">Nothing owed</h3><p class="small muted mb-0">Every ${esc(h.short)} claim is paid or settled.</p></div>`;
  else if (h.escalation === 'none') escBox = `<div class="esc-box locked"><h3>Escalation</h3><p class="small muted mb-0">No ${esc(h.short)} balance is over 90 days. Keep following up.</p></div>`;
  else if (h.escalation === 'remind-first') escBox = `<div class="esc-box locked"><h3>Escalation</h3><p class="small muted mb-0">A balance is over 90 days. Send a follow-up first: most balances are settled with the HMO directly. Once a reminder is recorded, you can build an evidence pack.</p></div>`;
  else escBox = `<div class="esc-box"><h3>Escalation evidence pack</h3>${pack ? `<ul class="checklist">${evidencePack(h).map(([t, x]) => `<li><span><b>${esc(t)}</b>${esc(x)}</span></li>`).join('')}</ul><p class="small muted mt-1 mb-0">Built ${esc(pack)}. Prepared for the hospital to review. Whether to complain to the NHIA is the hospital's decision; Tallyward never files a complaint.</p>` : `<p class="small muted">A balance is over 90 days and ${h.reminders.length} reminder${h.reminders.length === 1 ? ' has' : 's have'} been sent. You can assemble the evidence in case the hospital decides to escalate to the NHIA.</p><button type="button" class="btn btn-primary btn-sm" data-act="pack" data-hmo="${h.id}">Build evidence pack</button>`}</div>`;
  return `${flash()}<p class="back"><a href="#/follow-up">← All HMOs</a></p>
  <div class="demo-grid">
    <div class="card">
      <h2 class="demo-h">Draft to ${esc(h.name)}</h2>
      <p class="small muted">Drafted from a template with the latest balances. Edit freely; in the product your team sends it from its own email. The demo sends nothing.</p>
      ${h.owed ? `<label class="sr-only" for="letter">Letter text</label><textarea id="letter" class="letter-edit" data-hmo="${h.id}">${esc(text)}</textarea>
      <div class="btn-row mt-1"><button type="button" class="btn btn-primary btn-sm" data-act="sent" data-hmo="${h.id}">Record as sent</button><button type="button" class="btn btn-line btn-sm" data-act="copy">Copy text</button><button type="button" class="btn btn-line btn-sm" data-act="redraft" data-hmo="${h.id}">Redraft from latest data</button></div>` : '<p class="muted">Nothing to send: no open balance.</p>'}
    </div>
    <div class="card">
      <h2 class="demo-h">${naira(h.owed)} open</h2>
      <div class="scroll"><table class="ledger"><thead><tr><th scope="col">Claim</th><th scope="col">Age</th><th scope="col" class="num">Balance</th></tr></thead><tbody>${h.open.length ? h.open.map((c) => `<tr><td><a href="#/claim/${c.id}">${c.id}</a></td><td>${c.age} days</td><td class="num">${naira(c.outstanding)}</td></tr>`).join('') : '<tr><td colspan="3" class="muted">No open claims.</td></tr>'}</tbody></table></div>
      <h3 class="mt-2" style="font-size:1rem">Reminders sent</h3>
      ${h.reminders.length ? `<ul class="checklist">${h.reminders.map((d, i) => `<li><span><b>Reminder ${i + 1}</b>${esc(d)} (sample date)</span></li>`).join('')}</ul>` : '<p class="small muted mb-0">None recorded yet.</p>'}
      ${escBox}
    </div>
  </div>`;
}

/* ---------------- Render & events ---------------- */
function render() {
  const R = reconcile(S);
  const { view, id } = route();
  const body = view === 'documents' ? viewDocuments() : view === 'matching' ? viewMatching(R) : view === 'tariff' ? viewTariff(R) : view === 'claim' ? viewClaim(R, id) : view === 'follow-up' ? viewFollowUp(R) : view === 'hmo' ? viewHmo(R, id) : viewOwed(R);
  app.innerHTML = tabs(view, R) + `<div class="demo-body">${body}</div>`;
}

app.addEventListener('input', (e) => {
  const t = e.target;
  if (t.id === 'letter') { S.letters[t.dataset.hmo] = t.value; save(); }
});

app.addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  const act = b.dataset.act;
  if (b.dataset.doc) { S.doc = b.dataset.doc; save(); render(); return; }
  if (b.dataset.filter) { S.filter = b.dataset.filter; save(); render(); return; }
  if (act === 'reset') { S = fresh(); save(); location.hash = '#/owed'; render(); return; }
  if (act === 'choose') { S.choice[b.dataset.pay] = b.dataset.opt; S.flash = `Matched ${b.dataset.opt.replace(/\+/g, ' and ')} to this payment. The balances are updated.`; }
  if (act === 'unchoose') { delete S.choice[b.dataset.pay]; S.flash = 'Match undone. The payment is back in the review list.'; }
  if (act === 'review') { S.reviewed[b.dataset.pay] = true; S.flash = 'Marked as reviewed. It no longer counts as a credit to review.'; }
  if (act === 'unreview') { delete S.reviewed[b.dataset.pay]; }
  if (act === 'accept') { S.accepted[b.dataset.claim] = true; S.flash = `Short payment on ${b.dataset.claim} accepted. It has been removed from the follow-up.`; }
  if (act === 'unaccept') { delete S.accepted[b.dataset.claim]; S.flash = `${b.dataset.claim} is back in the follow-up.`; }
  if (act === 'sent') {
    const id = b.dataset.hmo; const list = S.reminders[id] || (S.reminders[id] = []);
    list.push(fmtDate(addDays(AS_AT, 14 * list.length)));
    S.flash = `Recorded reminder ${list.length} to ${hmoById(id).name} (sample date). Nothing was sent.`;
  }
  if (act === 'redraft') { delete S.letters[b.dataset.hmo]; S.flash = 'Draft rebuilt from the latest balances.'; }
  if (act === 'pack') { S.packs[b.dataset.hmo] = fmtDate(AS_AT); S.flash = 'Evidence pack assembled for review. Nothing was filed.'; }
  if (act === 'copy') {
    const ta = document.getElementById('letter');
    const done = () => { b.textContent = 'Copied'; setTimeout(() => { b.textContent = 'Copy text'; }, 1500); };
    if (navigator.clipboard && ta) navigator.clipboard.writeText(ta.value).then(done, () => { ta.select(); });
    return;
  }
  if (act) { save(); render(); }
});

window.addEventListener('hashchange', () => { render(); app.scrollIntoView({ block: 'start' }); });
render();
