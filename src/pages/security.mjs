import { icon, esc, badge, ctaBand } from '../lib.mjs';

export default (c) => ({
  path: '/security/',
  title: 'Security and data: how claim data will be handled',
  crumb: 'Security',
  description: `How ${c.name} is designed to handle hospital claim data: only the fields reconciliation needs, encrypted storage, access by role, people approving every letter and escalation, and an honest list of what isn't settled yet.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Security &amp; data</span>
    <h1>Claims hold health data. <em>We plan for that from day one.</em></h1>
    <p class="lede">These are the rules ${esc(c.name)} is being designed around. The product is in development, so this page also says plainly what isn't built or settled yet.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Principles</span><h2>Six commitments.</h2><p class="lede">These are design commitments for the product being built, not claims about a running service.</p></div>
    <div class="grid g-2">
      <div class="card"><div class="ico">${icon('eye')}</div><h3>Only what reconciliation needs</h3><p>Matching and tariff checks need claim numbers, enrollee IDs, dates, service codes and amounts. ${esc(c.name)} is designed to work without clinical notes, and we'll ask hospitals not to upload them.</p></div>
      <div class="card"><div class="ico c">${icon('lock')}</div><h3>Encrypted and private</h3><p>Source documents and evidence packs are planned to be stored encrypted, with keys managed in AWS KMS, in storage that is never public.</p></div>
      <div class="card"><div class="ico">${icon('users')}</div><h3>Access by role</h3><p>Billing officers, finance managers and medical directors see what their role needs. Each hospital's data is kept separate from every other hospital's.</p></div>
      <div class="card"><div class="ico c">${icon('hand')}</div><h3>A person approves</h3><p>Nothing is sent to an HMO or the NHIA by ${esc(c.name)}. Letters are drafts, unclear matches are decided by your team, and escalation is the hospital's decision.</p></div>
      <div class="card"><div class="ico">${icon('ban')}</div><h3>Not used to train models</h3><p>Hospital documents and claim data are not used to train AI models. AI is used to read, match and draft for that hospital only.</p></div>
      <div class="card"><div class="ico c">${icon('folder')}</div><h3>A record of what happened</h3><p>Matches, accepted short payments, letters sent and evidence packs built are logged, so the hospital can show how each balance was worked out.</p></div>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container ai-grid">
    <div>
      <span class="label">The AI</span>
      <h2>What the AI is allowed to do.</h2>
      <p class="lede">We plan to use Amazon Textract to read documents and Amazon Bedrock to help with matching, explanations and drafts. Their jobs are narrow.</p>
    </div>
    <div class="dd">
      <div class="card"><h3>${icon('check')}Allowed</h3><ul><li>Read lines and tables from documents, flagging anything unclear.</li><li>Suggest the claims a payment covers, with its reasons, when references are missing.</li><li>Explain a gap between tariff and payment in plain words.</li><li>Draft a statement or letter for a person to edit.</li></ul></div>
      <div class="card"><h3>${icon('ban')}Not allowed</h3><ul><li>Send anything, to anyone.</li><li>Change an amount from what the documents say.</li><li>Settle an unclear match without a person.</li><li>Judge clinical care or decide whether a claim was justified.</li></ul></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Data handling</span><h2>How data will be handled.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Planned data handling</caption>
        <thead><tr><th scope="col">Data</th><th scope="col">Who can see it</th><th scope="col">Plan</th></tr></thead>
        <tbody>
          <tr><th scope="row">Claim forms and claim batches</th><td>That hospital's staff, by role</td><td>Encrypted at rest; only reconciliation fields extracted</td></tr>
          <tr><th scope="row">Remittance advice and bank statements</th><td>That hospital's finance team</td><td>Encrypted at rest; kept for the period the hospital chooses</td></tr>
          <tr><th scope="row">HMO contracts and tariffs</th><td>That hospital's finance team</td><td>Encrypted; each revision kept with its effective date</td></tr>
          <tr><th scope="row">Letters and evidence packs</th><td>That hospital's finance team</td><td>Encrypted; sent only by the hospital, from its own email</td></tr>
          <tr><th scope="row">Bank login details</th><td>Never requested</td><td>Statements are uploaded as files; ${esc(c.name)} does not connect to bank accounts</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Honest status</span><h2>What isn't built or settled yet.</h2></div>
    <ul class="list-check">
      <li>${icon('clock')}<span><b>The product itself.</b> All features are ${badge('dev')}; only this website and the in-browser demo exist today.</span></li>
      <li>${icon('clock')}<span><b>Our obligations for patient data.</b> Claims contain health data. What the Nigeria Data Protection Act 2023 and NHIA guidance require of a company processing it on a hospital's behalf hasn't been researched yet. We will settle it with legal advice before handling any real claim.</span></li>
      <li>${icon('clock')}<span><b>Hosting region.</b> Which AWS Region will hold hospital data is still to be decided, together with the data protection review.</span></li>
      <li>${icon('clock')}<span><b>Matching accuracy.</b> Remittance formats differ by HMO, and some payments carry no reference at all. How accurately ${esc(c.name)} matches has to be proven in pilots, which is why unclear matches go to a person.</span></li>
      <li>${icon('clock')}<span><b>Certifications.</b> ${esc(c.name)} holds no security certifications today.</span></li>
    </ul>
  </div>
</section>

${ctaBand('Questions about data?', `Email ${esc(c.email)}. We'd rather answer hard questions now than after launch.`)}
`
});
