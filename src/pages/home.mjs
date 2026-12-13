import { icon, esc, badge, yes, no, part, ctaBand, founderCards, owedCard, tariffVisual, matchVisual, intakeVisual, letterVisual, shortVisual } from '../lib.mjs';
import { STATS, SOURCE_NOTE } from './shared.mjs';

export default (c) => ({
  path: '/',
  title: `${c.name}: know what every HMO owes your hospital`,
  description: `${c.name} is building software for private hospitals and clinics in Nigeria that matches HMO payments to claims, flags underpaid and unpaid claims against contract tariffs, and drafts the follow-up. In development; pilots open.`,
  body: `
<section class="hero">
  <div class="container hero-grid">
    <div>
      <span class="pill"><span class="dot" aria-hidden="true"></span>In development · pilots open in Lagos and Abuja</span>
      <h1>Know what every HMO <em>owes your hospital.</em></h1>
      <p class="lede">${c.name} reads your claim batches, HMO remittance advice and bank statements, matches each payment to the claims it should cover, and flags every claim that was underpaid against the agreed tariff or never paid. Then it drafts the follow-up.</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="/contact/">Join the pilot ${icon('arrow')}</a>
        <a class="btn btn-line" href="/demo/">Explore the live demo</a>
      </div>
      <p class="hero-note">Built for the hospital's side of the claim. The figures in this card come from the demo: a fictional hospital, fictional HMOs and sample claims.</p>
    </div>
    <div class="hero-cards">
      ${owedCard()}
    </div>
  </div>
</section>

<section class="strip" aria-label="Who it's for">
  <div class="container strip-inner">
    <span class="strip-label">Built for</span>
    <ul class="strip-list">
      <li>${icon('hospital')}Private hospitals &amp; specialist clinics</li>
      <li>${icon('flask')}Diagnostic centres &amp; pharmacies</li>
      <li>${icon('users')}Finance managers &amp; billing officers</li>
      <li>${icon('building')}Medical directors</li>
    </ul>
  </div>
</section>

<section class="section-tight">
  <div class="container">
    <div class="hl-grid reveal">
      <div class="hl"><b>Any format</b><p>Scanned, PDF or Excel: remittance advice, claim forms, tariffs and bank statements. ${badge('dev')}</p></div>
      <div class="hl"><b>No reference? Still matched</b><p>Links lump-sum payments to claims even when the HMO gives no claim numbers. ${badge('dev')}</p></div>
      <div class="hl"><b>Every naira checked</b><p>Each amount paid, compared with the tariff in that HMO's contract. ${badge('dev')}</p></div>
      <div class="hl"><b>Follow-up drafted</b><p>Reconciliation statements and reminders, ready for your team to send. ${badge('dev')}</p></div>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">The problem</span><h2>You sent the claims. <em>Did you get paid for them?</em></h2>
      <p class="lede">Hospitals send thousands of claims to HMOs. Payments come back late, in lump sums, often without claim references, and sometimes at an old tariff or with deductions nobody explained. Matching them by hand takes days, so short payments go unnoticed and old balances stop being chased.</p></div>
    <div class="facts-grid">
      ${STATS.map((s) => `<article class="fact reveal"><b>${s.figure}</b><p>${esc(s.text)}</p><span class="src">Source: <a href="${s.url}" rel="noopener" target="_blank">${esc(s.source)}</a></span></article>`).join('')}
    </div>
    <p class="src-note">${SOURCE_NOTE}</p>
    <div class="grid g-2 mt-3">
      <div><h3>Why it's hard today</h3><p class="muted">Each HMO pays in its own way: some list claim numbers, some send a scanned schedule, some just transfer money. Each has its own contract and tariff, and tariffs change. A billing officer has to line all of that up against a bank statement and a spreadsheet of claims.</p></div>
      <div><h3>What it costs</h3><p class="muted">Underpayments that nobody spots are never recovered. Unpaid claims age until they are hard to chase. And without a clear statement of what each HMO owes, finance teams can't plan cash flow or have a confident conversation with the HMO.</p></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head center"><span class="label">Today vs. with ${esc(c.name)}</span><h2>From a pile of remittances to a clear balance.</h2></div>
    <div class="ba reveal">
      <div class="b"><h3>Today</h3><ul>
        <li>${icon('x')}<span>Remittance advice arrives as scans, PDFs and emails, typed in by hand.</span></li>
        <li>${icon('x')}<span>A lump-sum transfer with no claim numbers sits unmatched for weeks.</span></li>
        <li>${icon('x')}<span>Nobody checks whether each claim was paid at the current tariff.</span></li>
        <li>${icon('x')}<span>No one can say quickly what each HMO owes, or how old it is.</span></li>
        <li>${icon('x')}<span>Follow-ups depend on someone finding time to write them.</span></li>
      </ul></div>
      <div class="a"><h3>With ${esc(c.name)}</h3><ul>
        <li>${icon('check')}<span>Documents are read into rows automatically, with unclear items flagged.</span></li>
        <li>${icon('check')}<span>Each credit is matched to its claims, and every match shows how it was made.</span></li>
        <li>${icon('check')}<span>Every payment is checked against that HMO's contract tariff.</span></li>
        <li>${icon('check')}<span>One view of what each HMO owes, by age, and how fast each one pays.</span></li>
        <li>${icon('check')}<span>Reconciliation statements and reminders drafted for your team to send.</span></li>
      </ul></div>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Product</span><h2>Five parts, from document to recovered balance.</h2><p class="lede">All five are in development. See each one in detail on the <a class="text-link" href="/product/">product page</a>.</p></div>
    <div class="grid g-3">
      <a class="card card-link reveal" href="/product/#document-intake"><div class="ico">${icon('scan')}</div><h3>Document intake</h3><p class="muted">Reads claim forms, remittance advice, tariff schedules and bank statements: scanned, PDF or Excel.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#payment-matching"><div class="ico c">${icon('link')}</div><h3>Payment matching</h3><p class="muted">Links each bank credit and remittance line to the claims it settles, even without claim references.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#tariff-check"><div class="ico">${icon('scale')}</div><h3>Tariff check</h3><p class="muted">Flags underpayments and unexplained deductions against each HMO's agreed tariff.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#receivables-ageing"><div class="ico c">${icon('chart')}</div><h3>HMO receivables ageing</h3><p class="muted">What each HMO owes, how old it is, and how fast each one pays.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#follow-up"><div class="ico">${icon('mail')}</div><h3>Follow-up &amp; escalation</h3><p class="muted">Drafts statements and reminders, and assembles an evidence pack if a complaint goes to the NHIA.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/demo/"><div class="ico c">${icon('play')}</div><h3>Try it on sample data</h3><p class="muted">Match payments, check tariffs and draft a letter for a fictional hospital, in your browser.</p><span class="arrow-link">Open the demo</span></a>
    </div>
  </div>
</section>

<section class="section on-dark">
  <div class="container">
    <div class="head"><span class="label">How it works</span><h2>Five steps from documents <em>to money recovered.</em></h2></div>
    <ol class="steps reveal">
      <li><h3>Bring the documents</h3><p>Upload claim batches, remittance advice, tariffs and bank statements.</p></li>
      <li><h3>Read</h3><p>Lines and tables are pulled out of each document, whatever the format.</p></li>
      <li><h3>Match</h3><p>Each credit is linked to the claims it covers, with unclear cases sent to a person.</p></li>
      <li><h3>Check</h3><p>Each amount is compared with the contract tariff; gaps and deductions are flagged.</p></li>
      <li><h3>Follow up</h3><p>Statements and reminders are drafted for your team to send; an evidence pack if needed.</p></li>
    </ol>
    <p class="mt-2"><a class="arrow-link" href="/how-it-works/">See each step in detail</a></p>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div>
      <span class="label">Payment matching</span>
      <h2>A lump sum with no claim numbers, <em>matched.</em></h2>
      <p class="lede">When an HMO pays several claims in one transfer and lists only enrollee IDs and dates, ${esc(c.name)} lines each remittance line up with the claim it settles. When even that is missing, it finds the sets of open claims that add up to the payment and asks a person to choose.</p>
      <a class="arrow-link" href="/demo/#/matching">Try payment matching in the demo</a>
    </div>
    <div class="reveal">${matchVisual('P2')}</div>
  </div>
</section>

<section class="section section-white">
  <div class="container split">
    <div class="reveal">${tariffVisual('CLM-0102')}</div>
    <div>
      <span class="label">Tariff check</span>
      <h2>Paid, but not in full.</h2>
      <p class="lede">The commonest leak is a payment that looks right. ${esc(c.name)} compares every amount with the tariff in that HMO's contract on the date of service, so a claim paid at last year's rate, or with a deduction the contract doesn't allow, is flagged with the exact gap.</p>
      <a class="arrow-link" href="/demo/#/tariff">See the tariff check in the demo</a>
    </div>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div>
      <span class="label">Who it's for</span>
      <h2>For the people who chase HMO money.</h2>
      <ul class="list-check mt-2">
        <li>${icon('check')}<span><a class="text-link" href="/solutions/#hospitals">Private hospitals and specialist clinics</a> in Lagos, Abuja and Port Harcourt that serve several HMOs.</span></li>
        <li>${icon('check')}<span><a class="text-link" href="/solutions/#diagnostics-pharmacies">Diagnostic centres and pharmacies</a> on HMO panels.</span></li>
        <li>${icon('check')}<span><a class="text-link" href="/solutions/#finance-teams">Finance managers, billing officers and medical directors</a> who need one clear number per HMO.</span></li>
        <li>${icon('check')}<span>Later, <a class="text-link" href="/solutions/#billing-firms">outsourced billing firms</a> that serve smaller clinics.</span></li>
      </ul>
    </div>
    <div class="reveal">${shortVisual()}</div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Compared</span><h2>How hospitals reconcile HMO payments today.</h2></div>
    <div class="table-wrap reveal">
      <table>
        <caption class="sr-only">How ${esc(c.name)} compares with common ways of reconciling HMO payments</caption>
        <thead><tr><th scope="col">Capability</th><th scope="col">Spreadsheets &amp; manual matching</th><th scope="col">Hospital management system billing</th><th scope="col">Claims platforms built for HMOs</th><th scope="col" class="col-us">${esc(c.name)} (in development)</th></tr></thead>
        <tbody>
          <tr><th scope="row">Built for the hospital's side after a claim is sent</th><td>${yes()}</td><td>${part('Up to sending the claim')}</td><td>${no('Built for the payer')}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Reads scanned and PDF remittance advice</th><td>${no('Typed in by hand')}</td><td>${no()}</td><td>${part('Their own formats')}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Matches payments with no claim references</th><td>${part('Slowly, by hand')}</td><td>${no()}</td><td>${no()}</td><td class="col-us">${yes('With a person confirming unclear cases')}</td></tr>
          <tr><th scope="row">Checks each payment against the contract tariff</th><td>${part('If someone has time')}</td><td>${part('Billed amount only')}</td><td>${part('From the payer\'s view')}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">What each HMO owes, by age</th><td>${part('Manual')}</td><td>${part('Varies')}</td><td>${no()}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Drafts follow-ups and an evidence pack</th><td>${no()}</td><td>${no()}</td><td>${no()}</td><td class="col-us">${yes()}</td></tr>
        </tbody>
      </table>
    </div>
    <p class="table-note">Compares common ways of working, not named companies. ${esc(c.name)}'s column describes the product being built.</p>
  </div>
</section>

<section class="section">
  <div class="container ai-grid">
    <div>
      <span class="label">How the AI is used</span>
      <h2>AI that reads, matches and drafts. <em>People decide.</em></h2>
      <div class="dd mt-2">
        <div class="card"><h3>${icon('check')}What it does</h3><ul><li>Reads lines and tables from scanned, PDF and Excel documents.</li><li>Suggests which claims a payment covers when references are missing, and explains why.</li><li>Explains each gap between tariff and payment in plain words.</li><li>Drafts reconciliation statements and reminder letters.</li></ul></div>
        <div class="card"><h3>${icon('ban')}What it never does</h3><ul><li>Send anything to an HMO or the NHIA without a person approving it.</li><li>Change an amount from what the documents say.</li><li>Close an unclear match on its own: those go to a person.</li><li>Make clinical decisions or judge whether care was right.</li></ul></div>
      </div>
      <p class="mt-2"><a class="arrow-link" href="/demo/#/follow-up">See a drafted follow-up in the demo</a></p>
    </div>
    <div class="reveal">${letterVisual('H1')}<p class="mock-caption">Sample data. In the demo, letters come from a template, not AI.</p></div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Security &amp; data</span><h2>Claims hold health data. We treat them that way.</h2></div>
    <div class="grid g-3">
      <div class="card reveal"><div class="ico">${icon('lock')}</div><h3>Encrypted, private storage</h3><p class="muted">Source documents and evidence packs are planned to be stored encrypted, in private storage.</p></div>
      <div class="card reveal"><div class="ico c">${icon('eye')}</div><h3>Only what's needed</h3><p class="muted">Reconciliation needs claim numbers, enrollee IDs, dates, codes and amounts, not clinical notes.</p></div>
      <div class="card reveal"><div class="ico">${icon('hand')}</div><h3>A person approves</h3><p class="muted">Every letter, every escalation and every unclear match is decided by your team.</p></div>
    </div>
    <p class="mt-2"><a class="arrow-link" href="/security/">Read about security and data</a></p>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div class="reveal">${intakeVisual('D2')}</div>
    <div>
      <span class="label">Pricing</span>
      <h2>Paid by the hospital, sized to the hospital.</h2>
      <p class="lede">We plan a monthly subscription based on facility size or claim volume, with an optional share of underpayments recovered. Prices aren't set yet; pilot terms are agreed in writing.</p>
      <a class="arrow-link" href="/pricing/">See the pricing model</a>
    </div>
  </div>
</section>

<section class="section section-white" id="team">
  <div class="container">
    <div class="head"><span class="label">Team</span><h2>Who is building ${esc(c.name)}.</h2></div>
    ${c.founders.length ? founderCards(c) : `<p class="lede">${esc(c.name)} is an early-stage company founded in ${c.foundedYear}. To speak with the team, email <a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>.</p>`}
    <dl class="dl-facts mt-3">
      <div><dt>Founded</dt><dd>${c.foundedYear}</dd></div>
      <div><dt>First market</dt><dd>${esc(c.firstMarket)}</dd></div>
      <div><dt>Stage</dt><dd>Product in development</dd></div>
      ${c.founders.map((f) => `<div><dt>${esc(f.title)}</dt><dd>${esc(f.name)}</dd></div>`).join('')}
    </dl>
    <p class="mt-2"><a class="arrow-link" href="/about/#team">More about the company</a></p>
  </div>
</section>

${ctaBand()}
`
});
