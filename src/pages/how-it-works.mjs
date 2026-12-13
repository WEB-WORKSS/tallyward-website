import { icon, esc, ctaBand, intakeVisual, matchVisual, tariffVisual, owedCard, letterVisual } from '../lib.mjs';

const step = (n, title, lead, items, visual) => `
<div class="flow-step">
  <span class="flow-num" aria-hidden="true">${n}</span>
  <div><h3>${title}</h3><p>${lead}</p><ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul></div>
  <div class="flow-visual reveal">${visual}</div>
</div>`;

export default (c) => ({
  path: '/how-it-works/',
  title: 'How it works: from remittance advice to recovered balances',
  crumb: 'How it works',
  description: `How ${c.name} works, step by step: bring in claims, remittance advice, tariffs and bank statements; read them; match payments to claims; check each against the contract tariff; then follow up with each HMO.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">How it works</span>
    <h1>Five steps from documents <em>to a clear balance.</em></h1>
    <p class="lede">This is the path a billing office takes through ${esc(c.name)}, and what stays in the team's hands. Everything shown is in development; the visuals come from the demo, on a fictional hospital and fictional HMOs.</p>
  </div>
</section>

<section class="section">
  <div class="container flow">
    ${step(1, 'Bring in the documents', 'Upload what the billing office already has, or, later, connect the hospital management system.', ['Claim batches and claim forms.', 'Remittance advice from each HMO, in whatever format it arrives.', 'Each HMO\'s contract tariff schedule, including revisions and their effective dates.', 'Bank statements covering the period.'], `<div class="mock"><div class="mock-bar"><span class="mock-title">Documents this month</span><span class="tag">Demo data</span></div><div class="mock-body"><dl class="kv"><dt>Claims submitted</dt><dd class="num">16</dd><dt>Remittance advices</dt><dd class="num">3</dd><dt>Tariff schedules</dt><dd class="num">4</dd><dt>Bank credits</dt><dd class="num">5</dd></dl></div></div>`)}
    ${step(2, 'Read', 'Lines and tables are pulled out of each document, whatever its format.', ['Scanned images, PDFs and Excel files.', 'Claim numbers, enrollee IDs, dates, service codes and amounts.', 'Anything unclear, like a smudged code or a handwritten note, is flagged for a person to confirm.'], intakeVisual('D2'))}
    ${step(3, 'Match', 'Each bank credit and remittance line is linked to the claims it settles.', ['By claim number when the HMO provides it.', 'By enrollee ID and service date when it doesn\'t.', 'By amount when there is no remittance at all, with a person confirming the choice.', 'Credits that match nothing are listed for review.'], matchVisual('P2'))}
    ${step(4, 'Check against the tariff', 'Each matched claim is compared with the tariff in that HMO\'s contract for the date of service.', ['Underpayments, including payment at a superseded rate.', 'Deductions the contract doesn\'t allow.', 'Claims with no payment at all, by age.', 'The finance team can accept a short payment and drop it from follow-up.'], tariffVisual('CLM-0102'))}
    ${step(5, 'Follow up', 'A clear balance per HMO, and the paperwork to collect it.', ['What each HMO owes by age, and how fast each one pays.', 'A reconciliation statement and reminder per HMO, drafted for your team to edit and send.', 'If a balance stays unpaid and the hospital decides to complain to the NHIA, an evidence pack ready to review.'], owedCard())}
  </div>
</section>

<section class="section section-white">
  <div class="container split" style="align-items:start">
    <div>
      <span class="label">Who decides</span>
      <h2>Your team stays in charge.</h2>
      <p class="lede">Hospitals depend on the HMOs they bill, so ${esc(c.name)} is built to help them follow up, not only dispute.</p>
    </div>
    <ul class="list-check">
      <li>${icon('check')}<span><b>Unclear matches go to a person.</b> When more than one set of claims fits a payment, your team picks.</span></li>
      <li>${icon('check')}<span><b>You choose what to chase.</b> Accept a short payment and it leaves the follow-up list.</span></li>
      <li>${icon('check')}<span><b>Letters are drafts.</b> Your team edits and sends them from its own email.</span></li>
      <li>${icon('check')}<span><b>Escalation is your decision.</b> The evidence pack is prepared for review; ${esc(c.name)} never files a complaint itself.</span></li>
    </ul>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div class="reveal">${letterVisual('H1')}</div>
    <div>
      <span class="label">Where value comes first</span>
      <h2>Fee-for-service claims first.</h2>
      <p class="lede">Capitation is a fixed amount per enrollee and is harder to query, so early pilots will focus on fee-for-service claims, where each payment can be checked line by line against a tariff.</p>
      <div class="notice neutral mt-2">${icon('info')}<p class="mb-0">${esc(c.name)} is reconciliation software. It is not an HMO, an insurer or a debt collector, and it doesn't make clinical judgements. <a class="text-link" href="/security/">Read about security and data</a>.</p></div>
    </div>
  </div>
</section>

${ctaBand('See it for yourself', 'The demo walks through matching, the tariff check, ageing and a drafted follow-up for a fictional hospital.')}
`
});
