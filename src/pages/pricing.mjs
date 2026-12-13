import { icon, esc, yes, no, part, ctaBand } from '../lib.mjs';

const li = (t) => `<li>${icon('check')}<span>${t}</span></li>`;

export default (c) => ({
  path: '/pricing/',
  title: 'Pricing: a monthly subscription, sized to the facility',
  crumb: 'Pricing',
  description: `How ${c.name} plans to charge hospitals and clinics: a monthly subscription by facility size or claim volume, with an optional percentage of underpayments recovered. Prices in naira are not set yet.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Pricing</span>
    <h1>Priced so recovered money <em>pays for it.</em></h1>
    <p class="lede">This is the pricing model we plan to test. The hospital or clinic pays; there is no charge to HMOs. Naira prices aren't set yet, and pilot terms are agreed in writing with each early partner.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <p class="notice">${icon('info')}<span><b>Prices are not set yet.</b> The structure below is a working assumption that pilots will test, and it may change. Nothing is charged today.</span></p>
    <div class="plans mt-3">
      <article class="plan">
        <h3>Clinics &amp; centres</h3>
        <p class="for">Specialist clinics, diagnostic centres and pharmacies on HMO panels.</p>
        <p><b>Monthly subscription</b>, priced by claim volume.</p>
        <ul>${li('Document intake and payment matching')}${li('Tariff check for each HMO contract')}${li('Receivables ageing by HMO')}${li('Drafted statements, reminders and evidence packs')}</ul>
        <a class="btn btn-line" href="/contact/?plan=clinic">Talk to us</a>
      </article>
      <article class="plan featured">
        <span class="ribbon">First pilots</span>
        <h3>Hospitals</h3>
        <p class="for">Private hospitals that serve several HMOs.</p>
        <p><b>Monthly subscription</b>, priced by facility size or claim volume.</p>
        <ul>${li('Everything for clinics and centres, across several HMOs')}${li('Roles for billing officers, finance managers and medical directors')}${li('Fee-for-service claims first in pilots')}${li('Later: connection to your hospital management system')}</ul>
        <a class="btn btn-primary" href="/contact/?plan=hospital">Join the hospital pilot</a>
      </article>
    </div>
    <div class="card mt-3">
      <h3>Optional: recovery share</h3>
      <p class="muted mb-0">As an alternative or addition to part of the subscription, a percentage of the underpayments that are actually recovered after ${esc(c.name)} flags them. Whether to offer this, and at what rate, will be decided after pilots.</p>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Compare</span><h2>What's included.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">What clinics and hospitals get</caption>
        <thead><tr><th scope="col">Feature</th><th scope="col">Clinics &amp; centres</th><th scope="col">Hospitals</th></tr></thead>
        <tbody>
          <tr><th scope="row">Monthly price</th><td>Not set</td><td>Not set</td></tr>
          <tr><th scope="row">Document intake (scans, PDF, Excel)</th><td>${yes()}</td><td>${yes()}</td></tr>
          <tr><th scope="row">Payment matching, including no-reference payments</th><td>${yes()}</td><td>${yes()}</td></tr>
          <tr><th scope="row">Tariff check per HMO contract</th><td>${yes()}</td><td>${yes()}</td></tr>
          <tr><th scope="row">Receivables ageing by HMO</th><td>${yes()}</td><td>${yes()}</td></tr>
          <tr><th scope="row">Drafted statements and reminders</th><td>${yes()}</td><td>${yes()}</td></tr>
          <tr><th scope="row">Escalation evidence packs</th><td>${yes()}</td><td>${yes()}</td></tr>
          <tr><th scope="row">User roles</th><td>${yes()}</td><td>${yes()}</td></tr>
          <tr><th scope="row">Hospital management system connection</th><td>${part('Roadmap')}</td><td>${part('Roadmap')}</td></tr>
          <tr><th scope="row">Recovery share</th><td colspan="2">Optional, under consideration (rate not set)</td></tr>
        </tbody>
      </table>
    </div>
    <p class="table-note">${esc(c.name)} never receives HMO payments on a hospital's behalf. Money goes from the HMO to the hospital's own bank account.</p>
  </div>
</section>

${ctaBand()}
`
});
