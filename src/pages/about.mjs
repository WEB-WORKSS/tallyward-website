import { icon, esc, ctaBand, founderCards } from '../lib.mjs';
import { STATS, SUN, ALLAFRICA } from './shared.mjs';

export default (c) => ({
  path: '/about/',
  title: 'About the company, mission and team',
  crumb: 'About',
  description: `${c.name} was founded in ${c.foundedYear} as an early-stage health-finance startup building software that helps private hospitals and clinics in Nigeria reconcile and recover payments from HMOs.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">About</span>
    <h1>Hospitals should be paid <em>what they're owed.</em></h1>
    <p class="lede">${c.name} helps private hospitals and clinics get paid in full by the HMOs they serve: every payment matched, every tariff checked, every balance followed up.</p>
  </div>
</section>

<section class="section">
  <div class="container split" style="align-items:start">
    <div>
      <h2>Why we started</h2>
      <p>Health insurance in Nigeria is growing. The NHIA reported 23.06 million people covered as of October 2026, up from 16.20 million in late 2023 (<a class="text-link" href="${STATS[0].url}" rel="noopener" target="_blank">ICIR</a>). More enrollees means more claims for hospitals to collect.</p>
      <p>Collecting them is hard. For 2024, the NHIA sanctioned 47 HMOs, for infractions that included delays in settling agreed, reconciled payments (<a class="text-link" href="${STATS[1].url}" rel="noopener" target="_blank">ICIR</a>). ${esc(SUN.text)} (<a class="text-link" href="${SUN.url}" rel="noopener" target="_blank">${esc(SUN.source)}</a>). ${esc(ALLAFRICA.text)} (<a class="text-link" href="${ALLAFRICA.url}" rel="noopener" target="_blank">${esc(ALLAFRICA.source)}</a>).</p>
      <p class="mb-0">The tools we found either serve the payer or run the hospital's records. None focuses on the hospital's side after a claim is sent: matching HMO payments to claims, checking them against contract tariffs and chasing the balance. That's what ${c.name} is for.</p>
    </div>
    <div class="card reveal">
      <span class="label">Mission</span>
      <p class="lede" style="font-size:1.15rem">Make sure every private hospital in Nigeria knows exactly what each HMO owes it, and has what it needs to collect it.</p>
      <hr class="rule" style="margin:20px 0">
      <dl class="dl-facts">
        <div><dt>Founded</dt><dd>${c.foundedYear}</dd></div>
        <div><dt>First market</dt><dd>${esc(c.firstMarket)}</dd></div>
        <div><dt>Stage</dt><dd>Product in development</dd></div>
        <div><dt>Company type</dt><dd>Privately held</dd></div>
        ${c.legalName ? `<div><dt>Legal entity</dt><dd>${esc(c.legalName)}${c.registrationCountry ? `, ${esc(c.registrationCountry)}` : ''}</dd></div>` : ''}
        ${c.address ? `<div><dt>Address</dt><dd>${esc(c.address)}</dd></div>` : ''}
        <div><dt>Email</dt><dd><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></dd></div>
      </dl>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">What's next</span><h2>Where we are.</h2><p class="lede">Our plan may change based on what pilot hospitals and legal advice teach us.</p></div>
    <ol class="roadmap reveal">
      <li><span class="when">Now</span><h3>Build</h3><p>The reconciliation product, the architecture on AWS, and the in-browser demo.</p></li>
      <li><span class="when">Next</span><h3>Pilot</h3><p>Settle our data protection obligations, then pilot with private hospitals in Lagos and Abuja, starting with fee-for-service claims, to prove matching accuracy and set prices.</p></li>
      <li><span class="when">Then</span><h3>Grow</h3><p>Port Harcourt, diagnostic centres and pharmacies, connections to hospital management systems, and outsourced billing firms.</p></li>
    </ol>
  </div>
</section>

<section class="section" id="team">
  <div class="container">
    <div class="head"><span class="label">Team</span><h2>The people building ${esc(c.name)}.</h2></div>
    ${c.founders.length ? `${founderCards(c)}<p class="mt-2 muted">To reach the team, email <a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>.</p>` : `<p class="lede">To speak with the team, email <a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>.</p>`}
  </div>
</section>

<section class="section on-dark">
  <div class="container">
    <div class="head"><span class="label">How we work</span><h2>Three rules.</h2></div>
    <div class="grid g-3">
      <div class="card reveal"><div class="ico">${icon('eye')}</div><h3>Show the working</h3><p>Every match, flag and balance comes with how it was worked out.</p></div>
      <div class="card reveal"><div class="ico">${icon('hand')}</div><h3>Follow up before disputing</h3><p>Hospitals depend on their HMOs. The product helps keep those relationships professional.</p></div>
      <div class="card reveal"><div class="ico">${icon('lock')}</div><h3>Health data is serious</h3><p>Only the fields reconciliation needs, handled with care, and never sent anywhere without the hospital.</p></div>
    </div>
  </div>
</section>

${ctaBand('Work with us', 'We are looking for pilot hospitals and clinics, billing professionals and partners in Nigeria.')}
`
});
