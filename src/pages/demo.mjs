import { icon } from '../lib.mjs';

export default (c) => ({
  path: '/demo/',
  title: 'Live demo on sample data',
  crumb: 'Live demo',
  description: `Try ${c.name} in your browser on sample data: see what each HMO owes a fictional hospital, review documents, match payments to claims, check them against contract tariffs, and draft a follow-up.`,
  styles: '<link rel="stylesheet" href="/assets/css/demo.css">',
  scripts: '<script type="module" src="/assets/js/demo.js"></script>',
  body: `
<section class="page-hero demo-hero">
  <div class="container">
    <span class="label">Live demo</span>
    <h1>Reconcile a hospital's HMO payments. <em>On sample data.</em></h1>
    <p class="lede">See what each HMO owes, look at what intake reads from each document, confirm an unclear match, check claims against the tariff, and draft a follow-up.</p>
  </div>
</section>

<section class="demo-section">
  <div class="container">
    <div class="demo-note" role="note">${icon('info')}<p><b>Demo · Sample data.</b> The hospital, the four HMOs, enrollee IDs, claims, tariffs, bank credits and documents are fictional. Matching, tariff checks and letters use simple rules and templates in your browser, not AI, and no file is read. Nothing is sent to any HMO or the NHIA. ${c.name} itself is in development. Your changes are saved only in this browser until you reset.</p></div>
    <div class="demo-app" id="demo-app" aria-live="polite">
      <noscript><div class="card"><h2>The demo needs JavaScript</h2><p>Turn on JavaScript to run it, or read <a href="/how-it-works/">how ${c.name} works</a>.</p></div></noscript>
    </div>
  </div>
</section>

<section class="section-tight">
  <div class="container">
    <div class="cta">
      <div><h2>Want this on your own claims?</h2><p>Join the pilot for private hospitals and clinics in Lagos and Abuja.</p></div>
      <div class="btn-row"><a class="btn btn-tally" href="/contact/?plan=hospital">Join the pilot ${icon('arrow')}</a><a class="btn btn-ghost-dark" href="/contact/?plan=clinic">Clinics &amp; centres</a></div>
    </div>
  </div>
</section>
`
});
