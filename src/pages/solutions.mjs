import { icon, esc, badge, ctaBand, owedCard, choiceVisual, shortVisual, letterVisual } from '../lib.mjs';

const seg = (c, id, ic, name, who, problem, how, benefit, visual, cta, extra = '') => `
<article class="seg" id="${id}">
  <div>
    <div class="ico">${icon(ic)}</div>
    <h2 style="font-size:clamp(1.8rem,3vw,2.4rem)">${name} ${extra}</h2>
    <dl>
      <div><dt>Who they are</dt><dd>${who}</dd></div>
      <div><dt>The problem</dt><dd>${problem}</dd></div>
      <div><dt>How they'd use ${esc(c.name)}</dt><dd>${how}</dd></div>
      <div><dt>The benefit</dt><dd>${benefit}</dd></div>
    </dl>
    <p class="mt-2 mb-0">${cta}</p>
  </div>
  <div class="reveal">${visual}</div>
</article>`;

export default (c) => ({
  path: '/solutions/',
  title: 'Who it\'s for: hospitals, clinics, diagnostic centres and finance teams',
  crumb: 'Who it\'s for',
  description: `${c.name} is for private hospitals and specialist clinics, diagnostic centres and pharmacies on HMO panels, and the finance managers, billing officers and medical directors who need to know what each HMO owes.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Who it's for</span>
    <h1>For every provider <em>waiting on an HMO.</em></h1>
    <p class="lede">Two kinds of facility, the people inside them who do the chasing, and, later, the firms that do it for smaller clinics. Jump to: <a class="text-link" href="#hospitals">hospitals and clinics</a>, <a class="text-link" href="#diagnostics-pharmacies">diagnostic centres and pharmacies</a>, <a class="text-link" href="#finance-teams">finance and billing teams</a>, <a class="text-link" href="#billing-firms">billing firms</a>.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    ${seg(c, 'hospitals', 'hospital', 'Private hospitals &amp; specialist clinics',
      'Private hospitals and specialist clinics in Lagos, Abuja and Port Harcourt that serve several HMOs, each with its own contract, tariff and way of paying.',
      'Payments arrive in lump sums, late and often without claim references. With several HMOs and frequent tariff changes, the billing office can\'t check every payment, so short payments slip through and old balances age.',
      'Upload each month\'s claims, remittances and bank statements, review the matches and flags, and send the drafted statement to each HMO.',
      'A clear, defensible number for what each HMO owes, and a routine for collecting it.',
      owedCard(), `<a class="arrow-link" href="/contact/?plan=hospital">Join the hospital pilot</a>`)}
    ${seg(c, 'diagnostics-pharmacies', 'flask', 'Diagnostic centres &amp; pharmacies',
      'Labs, imaging centres and pharmacies on HMO panels, with many small, high-volume claims.',
      'Each claim is small, so nobody has time to check it, but hundreds of small gaps add up. Transfers often come with no remittance advice at all.',
      `Let ${esc(c.name)} match transfers to batches of small claims by amount, confirm the unclear ones, and see the total short-paid per HMO.`,
      'Small leaks become visible, without adding staff.',
      choiceVisual(), `<a class="arrow-link" href="/contact/?plan=clinic">Get in touch</a>`)}
    ${seg(c, 'finance-teams', 'users', 'Finance managers, billing officers &amp; medical directors',
      `The people who buy and use ${esc(c.name)}: finance managers who own cash flow, billing officers who do the reconciling, and medical directors who need the headline.`,
      'Reconciliation lives in spreadsheets and in one person\'s head. When that person is away, nobody can say what each HMO owes or why.',
      'Billing officers work through matches and flags. Finance managers review the ageing and approve letters. Medical directors see one number per HMO.',
      'Shared, explainable numbers, and less time spent re-keying documents.',
      shortVisual(), `<a class="arrow-link" href="/demo/">Explore the live demo</a>`)}
    ${seg(c, 'billing-firms', 'building', 'Outsourced billing firms',
      'Firms that handle HMO billing for several smaller clinics.',
      'Each client has its own HMOs, tariffs and bank accounts, which multiplies the matching work.',
      'Later: a workspace per client clinic, with the same matching, checks and follow-up drafting.',
      'More clinics served per billing officer.',
      letterVisual('H2'), `<a class="arrow-link" href="/contact/?plan=billing-firm">Tell us about your firm</a>`, badge('roadmap'))}
  </div>
</section>

${ctaBand()}
`
});
