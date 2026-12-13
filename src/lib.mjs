// Shared layout, icons and product visuals for the Tallyward site build.
import { reconcile, letter, evidencePack, DOCS, SERVICES, HMOS, BUCKETS, AS_AT, HOSPITAL, HOW, fmtDate, naira, hmoById } from './assets/js/model.js';

export const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* ---------------- Icons ---------------- */
const P = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  minus: '<path d="M5 12h14"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  play: '<path d="M6 4l14 8-14 8z"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
  scan: '<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 9h10M7 12h10M7 15h6"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
  scale: '<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7a4 4 0 0 0 6 0zM19 7l-3 7a4 4 0 0 0 6 0z"/>',
  chart: '<path d="M3 3v18h18"/><path d="M7 15v3M12 10v8M17 6v12"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="m9 13 2 2 4-4"/>',
  hospital: '<path d="M4 21V7l8-4 8 4v14"/><path d="M10 21v-5h4v5M12 8v5M9.5 10.5h5"/>',
  flask: '<path d="M9 3h6M10 3v6L4.5 18.5A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-2.5L14 9V3"/><path d="M7 15h10"/>',
  users: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 3.1a4 4 0 0 1 0 7.8M22 21a7 7 0 0 0-4-6.3"/>',
  building: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1M10 21v-3h4v3"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  alert: '<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',
  hand: '<path d="M7 11V5a2 2 0 0 1 4 0v5M11 10V4a2 2 0 0 1 4 0v6M15 10V6a2 2 0 0 1 4 0v7a8 8 0 0 1-8 8h-1a7 7 0 0 1-5.6-2.8L2 15a2 2 0 0 1 3-2.6L7 14"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
  ban: '<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/>',
  wallet: '<path d="M20 7H5a2 2 0 0 1 0-4h13v4"/><path d="M3 5v14a2 2 0 0 0 2 2h15V7"/><path d="M16 14h.01"/>'
};
export const icon = (n, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[n] || ''}</svg>`;

/* ---------------- Logo: four tally strokes, struck through ---------------- */
export function logoMark(size = 32) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><rect width="32" height="32" rx="8" fill="#0a2e2a"/><path d="M9.5 8.5v15M13.8 8.5v15M18.1 8.5v15M22.4 8.5v15" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><path d="M6.5 20.5 25.5 11.5" stroke="#e3a01a" stroke-width="3.2" stroke-linecap="round"/></svg>`;
}
const wordmark = '<span class="wordmark">Tally<b>ward</b></span>';

/* ---------------- Badges & chips ---------------- */
const B = { now: ['badge-now', 'Available now'], dev: ['badge-dev', 'In development'], roadmap: ['badge-roadmap', 'Roadmap'], proposed: ['badge-proposed', 'Proposed'], sample: ['badge-sample', 'Sample data'] };
export const badge = (k, t) => `<span class="badge ${B[k][0]}">${t || B[k][1]}</span>`;
export const yes = (t = 'Yes') => `<span class="yes">${icon('check')}${t}</span>`;
export const no = (t = 'No') => `<span class="no">${icon('minus')}${t}</span>`;
export const part = (t) => `<span class="part">${icon('clock')}${t}</span>`;
export const STATUS = { paid: ['c-ok', 'Paid in full'], underpaid: ['c-warn', 'Underpaid'], deduction: ['c-warn', 'Unexplained deduction'], unpaid: ['c-risk', 'Unpaid'], accepted: ['c-muted', 'Short payment accepted'] };
export const statusChip = (k) => `<span class="chip ${STATUS[k][0]}">${STATUS[k][1]}</span>`;

/* ---------------- Navigation & layout ---------------- */
export const NAV = [['/product/', 'Product'], ['/how-it-works/', 'How it works'], ['/solutions/', 'Who it\'s for'], ['/technology/', 'Technology'], ['/security/', 'Security'], ['/pricing/', 'Pricing'], ['/about/', 'About'], ['/about/#team', 'Team']];

export const initials = (name) => name.split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase();
export function founderCards(c) {
  return `<div class="team">${c.founders.map((f) => `
    <article class="person">
      ${f.photo ? `<img src="${esc(f.photo)}" alt="${esc(f.name)}" width="84" height="84" loading="lazy">` : `<span class="initials" aria-hidden="true">${esc(initials(f.name))}</span>`}
      <h3>${esc(f.name)}</h3>
      <span class="role">${esc(f.title)}, ${esc(c.name)}</span>
      ${f.bio ? `<p>${esc(f.bio)}</p>` : ''}
      ${f.linkedin ? `<a class="arrow-link" href="${esc(f.linkedin)}" rel="noopener" target="_blank">LinkedIn profile</a>` : ''}
    </article>`).join('')}</div>`;
}
const founderLine = (c) => c.founders.map((f) => `<a href="/about/#team">${esc(f.name)}</a>${f.title && f.title !== 'Founder' ? `, ${esc(f.title)}` : ''}`).join('; ');

export function header(c, p) {
  return `<header class="site-header">
  <div class="container header-inner">
    <a class="brand" href="/" aria-label="${esc(c.name)} home">${logoMark()}${wordmark}</a>
    <nav class="nav" aria-label="Main">
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-menu" aria-label="Open menu">${icon('menu', 'i-open')}${icon('x', 'i-close')}</button>
      <div class="nav-menu" id="nav-menu">
        <ul class="nav-links">${NAV.map(([h, l]) => `<li><a href="${h}"${p.path === h ? ' aria-current="page"' : ''}>${esc(l)}</a></li>`).join('')}</ul>
        <div class="nav-actions">
          <a class="nav-demo" href="/demo/"${p.path === '/demo/' ? ' aria-current="page"' : ''}>${icon('play')}Live demo</a>
          <a class="btn btn-primary btn-sm" href="/contact/">Join the pilot</a>
        </div>
      </div>
    </nav>
  </div>
</header>`;
}

export function footer(c) {
  const legal = c.legalName ? `${esc(c.legalName)}${c.registrationCountry ? `, registered in ${esc(c.registrationCountry)}` : ''}.` : '';
  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a class="brand" href="/" aria-label="${esc(c.name)} home">${logoMark()}${wordmark}</a>
        <p>Know what every HMO owes your hospital. HMO payment reconciliation and recovery for private hospitals and clinics, starting in ${esc(c.firstMarket)}.</p>
        ${c.founders.length ? `<p>Founded in ${c.foundedYear} by ${founderLine(c)}.</p>` : ''}
        <p><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></p>
        ${c.address ? `<p>${esc(c.address)}</p>` : ''}
        ${c.companyLinkedin ? `<p><a href="${esc(c.companyLinkedin)}" rel="noopener">LinkedIn</a></p>` : ''}
      </div>
      <div><h2>Product</h2><ul>
        <li><a href="/product/#document-intake">Document intake</a></li><li><a href="/product/#payment-matching">Payment matching</a></li><li><a href="/product/#tariff-check">Tariff check</a></li><li><a href="/product/#receivables-ageing">HMO receivables ageing</a></li><li><a href="/product/#follow-up">Follow-up &amp; escalation</a></li><li><a href="/demo/">Live demo</a></li></ul></div>
      <div><h2>For</h2><ul>
        <li><a href="/solutions/#hospitals">Private hospitals &amp; clinics</a></li><li><a href="/solutions/#diagnostics-pharmacies">Diagnostic centres &amp; pharmacies</a></li><li><a href="/solutions/#finance-teams">Finance &amp; billing teams</a></li><li><a href="/solutions/#billing-firms">Outsourced billing firms</a></li></ul></div>
      <div><h2>Company</h2><ul>
        <li><a href="/about/">About</a></li><li><a href="/about/#team">Team</a></li><li><a href="/security/">Security</a></li><li><a href="/technology/">Technology</a></li><li><a href="/pricing/">Pricing</a></li><li><a href="/contact/">Contact</a></li></ul></div>
    </div>
    <div class="footer-status">
      <p>${esc(c.name)} is in development and not yet available. It is not an HMO, an insurer or a debt collector, and it does not send anything to an HMO or the NHIA on its own: the hospital reviews and sends every letter. The demo runs on a fictional hospital, fictional HMOs and sample claims.</p>
      <p>© ${c.foundedYear} ${esc(c.name)}. ${legal} <a href="/privacy/">Privacy</a> · <a href="/terms/">Terms</a></p>
    </div>
  </div>
</footer>`;
}

export function layout(c, p) {
  const site = `https://www.${c.domain}`;
  const url = site + p.path;
  const title = p.path === '/' ? p.title : `${p.title} | ${c.name}`;
  const org = {
    '@context': 'https://schema.org', '@type': 'Organization', name: c.name,
    ...(c.legalName ? { legalName: c.legalName } : {}),
    url: site + '/', logo: site + '/assets/img/logo-mark.svg', email: c.email, foundingDate: String(c.foundedYear),
    slogan: 'Know what every HMO owes your hospital.',
    description: 'Tallyward is building software that helps private hospitals and clinics in Nigeria reconcile and recover payments from HMOs: it reads remittance advice and bank statements, matches payments to claims, checks them against contract tariffs, and drafts follow-ups.',
    ...(c.founders.length ? { founder: c.founders.map((f) => ({ '@type': 'Person', name: f.name, jobTitle: f.title, ...(f.linkedin ? { sameAs: [f.linkedin] } : {}) })) } : {}),
    ...(c.address ? { address: c.address } : {}),
    ...(c.companyLinkedin ? { sameAs: [c.companyLinkedin] } : {}),
    contactPoint: [{ '@type': 'ContactPoint', contactType: 'sales', email: c.email }]
  };
  const ld = [org];
  if (p.path === '/') ld.push({ '@context': 'https://schema.org', '@type': 'WebSite', name: c.name, url: site + '/' });
  if (p.path !== '/' && !p.noindex) ld.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: site + '/' }, { '@type': 'ListItem', position: 2, name: p.crumb || p.title, item: url }] });
  return `<!doctype html>
<html lang="en" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(p.description)}">
${p.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(c.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site}/assets/img/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0a2e2a">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600..800&family=Public+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;600;700&display=swap">
<link rel="stylesheet" href="/assets/css/site.css">
${p.styles || ''}
<script>document.documentElement.classList.remove('no-js')</script>
<script type="application/ld+json">${JSON.stringify(ld.length === 1 ? ld[0] : ld)}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${header(c, p)}
<main id="main" tabindex="-1">
${p.body}
</main>
${footer(c)}
<script src="/assets/js/site.js" defer></script>
${p.scripts || ''}
</body>
</html>
`;
}

export function ctaBand(title = 'Pilot Tallyward with us', text = 'We are looking for private hospitals and clinics in Lagos and Abuja that bill several HMOs and want to see exactly what each one owes.') {
  return `<section class="section-tight"><div class="container">
  <div class="cta reveal">
    <div><h2>${title}</h2><p>${text}</p></div>
    <div class="btn-row"><a class="btn btn-tally" href="/contact/">Join the pilot ${icon('arrow')}</a><a class="btn btn-ghost-dark" href="/demo/">Explore the live demo</a></div>
  </div>
</div></section>`;
}

/* ---------------- Visuals (computed from the demo model) ---------------- */
const R = reconcile();
const bar = (b, total) => `<span class="bar" aria-hidden="true">${b.map((v, i) => (v ? `<i class="b${i}" style="width:${(v / total) * 100}%"></i>` : '')).join('')}</span>`;
const mock = (title, label, body) => `<div class="mock" role="img" aria-label="${esc(label)}"><div class="mock-bar"><span class="mock-title">${title}</span><span class="tag">Demo data</span></div><div class="mock-body">${body}</div></div>`;
const docIco = (fmt) => `<span class="doc-ico" aria-hidden="true">${fmt === 'Excel' ? 'XLS' : fmt === 'PDF' ? 'PDF' : 'IMG'}</span>`;

export function owedCard() {
  const rows = R.hmos.slice().sort((a, b) => b.owed - a.owed);
  return mock(`What each HMO owes · as at ${fmtDate(AS_AT)}`, `Sample receivables ageing for a fictional hospital: the amount each fictional HMO owes, split by age, and how many days each takes to pay. Total ${naira(R.totals.owed)}.`,
    `<table class="ledger"><thead><tr><th scope="col">HMO</th><th scope="col" style="width:38%">By age</th><th scope="col" class="num">Owed</th></tr></thead><tbody>${rows.map((h) => `<tr><th scope="row">${esc(h.short)}<span class="reg">${h.dtp ? `pays in ~${h.dtp} days` : 'no payment matched yet'}</span></th><td>${bar(h.buckets, h.owed)}</td><td class="num">${naira(h.owed)}</td></tr>`).join('')}</tbody><tfoot><tr><th scope="row">Total</th><td></td><td class="num">${naira(R.totals.owed)}</td></tr></tfoot></table>
    <div class="key">${BUCKETS.map((b, i) => `<span><i class="b${i}"></i>${b}</span>`).join('')}</div>`);
}

export function matchVisual(pid = 'P2') {
  const p = R.pays.find((x) => x.id === pid);
  return mock('Payment matching', `Sample bank credit of ${naira(p.amount)} from a fictional HMO, matched to ${p.matches.length} claims without claim references.`,
    `<div class="doc-row" style="justify-content:space-between"><div><span class="small muted">Bank credit · ${fmtDate(p.date)}</span><b class="mono" style="font-size:12px">${esc(p.narration)}</b></div><b class="num">${naira(p.amount)}</b></div>
    <table class="ledger" style="margin-top:10px"><thead><tr><th scope="col">Claim</th><th scope="col">Enrollee</th><th scope="col" class="num">Paid</th></tr></thead><tbody>${p.matches.map((m) => { const c = R.byId[m.claim]; return `<tr><td class="mono">${c.id}</td><td class="mono">${c.enrollee}</td><td class="num">${naira(m.amount)}</td></tr>`; }).join('')}</tbody></table>
    <p class="small muted" style="margin:10px 0 0">${icon('link')} ${HOW[p.rule]}.</p>`);
}

export function choiceVisual() {
  const p = R.pays.find((x) => x.id === 'P4');
  return mock('Needs a person · two possible matches', `Sample transfer of ${naira(p.amount)} with no remittance advice: two different sets of open claims add up to the same amount, so a person chooses.`,
    `<div class="doc-row" style="justify-content:space-between"><div><span class="small muted">Bank credit · ${fmtDate(p.date)} · no remittance advice</span><b class="mono" style="font-size:12px">${esc(p.narration)}</b></div><b class="num">${naira(p.amount)}</b></div>
    <ul class="checklist q" style="margin-top:12px">${p.options.map((o, i) => `<li><span><b>Option ${i + 1}: ${o.join(' + ')}</b>${o.map((id) => `${id} ${naira(R.byId[id].expected)}`).join(' · ')}</span></li>`).join('')}</ul>
    <p class="small muted" style="margin:10px 0 0">Both add up to ${naira(p.amount)}. Tallyward asks; it doesn't guess.</p>`);
}

export function tariffVisual(id = 'CLM-0102') {
  const c = R.byId[id]; const h = hmoById(c.hmo);
  const old = h.oldTariff || {};
  return mock(`Tariff check · ${c.id}`, `Sample claim checked against a fictional HMO's contract tariff: tariff ${naira(c.expected)}, paid ${naira(c.paid)}, short by ${naira(c.gap)}.`,
    `<table class="ledger"><thead><tr><th scope="col">Service</th><th scope="col" class="num">Tariff</th><th scope="col" class="num">Old rate</th></tr></thead><tbody>${c.lines.map(([k, q]) => `<tr><td>${esc(SERVICES[k])}${q > 1 ? ` × ${q}` : ''}</td><td class="num">${naira(h.tariff[k] * q)}</td><td class="num">${old[k] ? naira(old[k] * q) : 'Same'}</td></tr>`).join('')}</tbody></table>
    <dl class="kv" style="margin-top:12px"><dt>Contract tariff (${esc(h.contract)})</dt><dd class="num">${naira(c.expected)}</dd><dt>Paid by ${esc(h.short)}</dt><dd class="num">${naira(c.paid)}</dd><dt>Short by</dt><dd class="num" style="color:var(--risk)">${naira(c.gap)}</dd></dl>
    <div style="margin-top:12px">${statusChip(c.status)}</div><p class="small muted" style="margin:8px 0 0">${esc(c.reason)}</p>`);
}

export function shortVisual() {
  const list = R.claims.filter((c) => c.outstanding > 0 && c.status !== 'unpaid');
  return mock('Tariff check · short payments', `Sample list of ${list.length} claims paid below the contract tariff, with the gap for each.`,
    `<table class="ledger"><thead><tr><th scope="col">Claim</th><th scope="col">HMO</th><th scope="col" class="num">Gap</th></tr></thead><tbody>${list.map((c) => `<tr><td class="mono">${c.id}</td><td>${esc(hmoById(c.hmo).short)} ${c.status === 'deduction' ? '<span class="chip c-warn" style="margin-left:4px">Deduction</span>' : ''}</td><td class="num">${naira(c.gap)}</td></tr>`).join('')}</tbody><tfoot><tr><th scope="row" colspan="2">Short-paid in total</th><td class="num">${naira(R.totals.short)}</td></tr></tfoot></table>`);
}

export function intakeVisual(id = 'D2') {
  const d = DOCS.find((x) => x.id === id);
  return mock('Document intake', `Sample ${d.kind.toLowerCase()} (${d.format.toLowerCase()}) read into rows, with items flagged for a person to check.`,
    `<div class="doc-row">${docIco(d.format)}<div><b>${esc(d.name)}</b><span class="small muted">${esc(d.kind)} · ${esc(d.format)} · ${d.rows.length} lines read</span></div></div>
    <table class="ledger" style="margin-top:10px"><thead><tr>${d.cols.slice(0, 4).map((h, i) => `<th scope="col"${i === 3 ? ' class="num"' : ''}>${esc(h)}</th>`).join('')}</tr></thead><tbody>${d.rows.map((r) => `<tr>${r.slice(0, 4).map((v, i) => `<td${i === 3 ? ' class="num"' : i < 2 ? ' class="mono"' : ''}>${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table>
    ${d.check.length ? `<ul class="flags" style="margin-top:10px">${d.check.map((x) => `<li style="background:var(--warn-bg);color:#6a4600">${esc(x)}</li>`).join('')}</ul>` : ''}`);
}

export function letterVisual(hid = 'H1') {
  const h = R.hmos.find((x) => x.id === hid);
  const text = letter(h).split('\n').slice(0, 11).join('\n');
  return mock(`Draft follow-up · ${esc(h.short)}`, `Sample draft reconciliation letter to a fictional HMO listing open balances, for the hospital to edit and send.`,
    `<pre class="letter">${esc(text)}\n…</pre><p class="small muted" style="margin:10px 0 0">Drafted for the finance team to edit. Nothing is sent without a person.</p>`);
}

export function evidenceVisual(hid = 'H2') {
  const h = { ...R.hmos.find((x) => x.id === hid), reminders: ['3 Nov 2026', '17 Nov 2026'] };
  return mock(`Evidence pack · ${esc(h.short)}`, `Sample escalation evidence pack for a fictional HMO with a balance over 90 days and two reminders already sent.`,
    `<ul class="checklist">${evidencePack(h).map(([t, x]) => `<li><span><b>${esc(t)}</b>${esc(x)}</span></li>`).join('')}</ul>
    <p class="small muted" style="margin:10px 0 0">Prepared for the hospital to review. Whether to complain to the NHIA is the hospital's decision.</p>`);
}

export { R, HMOS, HOSPITAL, naira, fmtDate, AS_AT };
