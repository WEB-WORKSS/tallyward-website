import { icon, esc, badge, ctaBand, intakeVisual, matchVisual, choiceVisual, tariffVisual, owedCard, letterVisual, evidenceVisual } from '../lib.mjs';

const F = (id, n, title, stage, what, benefit, where, visual) => `
<article class="feature" id="${id}">
  <div class="f-copy">
    <div class="f-meta"><span class="f-num">0${n} / 05</span>${badge(stage)}</div>
    <h3>${title}</h3>
    ${what}
    <p class="benefit"><b>Why it matters:</b> ${benefit}</p>
    <p class="small muted mb-0">${icon('compass')} <b>In the workflow:</b> ${where}</p>
  </div>
  <div class="reveal">${visual}</div>
</article>`;

export default (c) => ({
  path: '/product/',
  title: 'Product: intake, payment matching, tariff check and follow-up',
  crumb: 'Product',
  description: `The ${c.name} product in detail: document intake, payment matching without claim references, tariff checks, HMO receivables ageing, and follow-up and escalation drafting. All in development.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Product</span>
    <h1>Every HMO payment, <em>accounted for.</em></h1>
    <p class="lede">${c.name} has five parts, built around the hospital's side of the claim: after it is sent, until it is paid in full. All five are in development, and the visuals on this page come from the in-browser demo, on a fictional hospital and fictional HMOs.</p>
    <div class="btn-row"><a class="btn btn-primary" href="/demo/">Explore the live demo ${icon('arrow')}</a><a class="btn btn-line" href="/how-it-works/">How it works</a></div>
  </div>
</section>

<section class="section">
  <div class="container features">
    ${F('document-intake', 1, 'Document intake', 'dev',
      `<p>${esc(c.name)} reads the documents your billing office already receives: claim forms, HMO remittance advice, tariff schedules and bank statements, whether they arrive scanned, as PDFs or as Excel files. Lines and tables become rows you can search and reconcile.</p><p>Anything it can't read with confidence, such as a smudged authorisation code or a handwritten note, is flagged for a person to confirm rather than guessed.</p>`,
      'nobody has to type remittance advice into a spreadsheet before reconciliation can start.',
      'the first step: everything else works on what intake reads.',
      intakeVisual('D2'))}
    ${F('payment-matching', 2, 'Payment matching', 'dev',
      `<p>Each bank credit and each remittance line is linked to the claims it settles. When the HMO gives claim numbers, that's straightforward. When it gives only enrollee IDs and service dates, ${esc(c.name)} matches on those. When a transfer arrives with no remittance advice at all, it finds the sets of open claims that add up to the amount.</p><p>Every match says how it was made. If more than one answer fits, a person chooses: ${esc(c.name)} doesn't guess.</p>`,
      'lump-sum payments stop sitting unallocated, and you can see exactly which claims a payment did, and didn\'t, cover.',
      'after intake, before the tariff check.',
      matchVisual('P2') + '<div style="height:14px"></div>' + choiceVisual())}
    ${F('tariff-check', 3, 'Tariff check', 'dev',
      `<p>For every matched claim, ${esc(c.name)} compares the amount paid with the tariff agreed in that HMO's contract for the date of service. It flags underpayments, such as a claim paid at a rate the contract has since replaced, and deductions the contract doesn't provide for.</p><p>Each flag shows the tariff, the payment and the gap, line by line, so the finance team can decide whether to chase it or accept it.</p>`,
      'short payments that look like full payments are caught, with the evidence to back up a query.',
      'after matching; its results feed the ageing view and the follow-up.',
      tariffVisual('CLM-0102'))}
    ${F('receivables-ageing', 4, 'HMO receivables ageing', 'dev',
      `<p>One view of what each HMO owes the hospital: unpaid claims and short payments together, split into 0–30, 31–60, 61–90 and over 90 days. Alongside it, how many days each HMO takes to pay on average.</p><p>Finance managers and medical directors get one number per HMO, and a list of the claims behind it.</p>`,
      'you know which HMO to call first, and you can plan cash flow around how each one actually pays.',
      'always up to date as new documents are read.',
      owedCard())}
    ${F('follow-up', 5, 'Follow-up &amp; escalation drafting', 'dev',
      `<p>${esc(c.name)} drafts a reconciliation statement and a polite reminder for each HMO, listing every open balance and the reason for it. Your team edits, approves and sends it; nothing goes out on its own.</p><p>If a balance stays unpaid after follow-up and the hospital decides to complain to the National Health Insurance Authority (NHIA), ${esc(c.name)} assembles an evidence pack: the claims, the contract tariff, the remittances, the bank lines and the record of reminders.</p>`,
      'chasing becomes routine rather than a project, and the relationship with each HMO stays professional.',
      'the last step, repeated until each balance is paid or settled.',
      letterVisual('H1') + '<div style="height:14px"></div>' + evidenceVisual('H2'))}
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">What's built</span><h2>Honest labels.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Status of each part of ${esc(c.name)}</caption>
        <thead><tr><th scope="col">Part</th><th scope="col">Status</th><th scope="col">Where you can try it today</th></tr></thead>
        <tbody>
          <tr><th scope="row">Document intake</th><td>${badge('dev')}</td><td>Demo shows sample documents with pre-written extractions; no file is read</td></tr>
          <tr><th scope="row">Payment matching</th><td>${badge('dev')}</td><td>Demo, using simple matching rules rather than AI</td></tr>
          <tr><th scope="row">Tariff check</th><td>${badge('dev')}</td><td>Demo, on fictional contract tariffs</td></tr>
          <tr><th scope="row">HMO receivables ageing</th><td>${badge('dev')}</td><td>Demo</td></tr>
          <tr><th scope="row">Follow-up &amp; escalation drafting</th><td>${badge('dev')}</td><td>Demo, using a letter template rather than AI; nothing is sent</td></tr>
          <tr><th scope="row">Connections to hospital management systems</th><td>${badge('roadmap')}</td><td>Not yet</td></tr>
          <tr><th scope="row">Workspace for outsourced billing firms</th><td>${badge('roadmap')}</td><td>Not yet</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

${ctaBand()}
`
});
