import { icon, esc, badge, ctaBand } from '../lib.mjs';

// [service, purpose, from the concept plan?]
const SERVICES = [
  ['Amazon Textract', 'Extracts lines and tables from remittance advice, claim forms, tariff schedules and bank statements, including scans.', true],
  ['Amazon Bedrock', 'Suggests which claims a payment covers when references are missing, explains discrepancies in plain words, and drafts follow-up letters for a person to review.', true],
  ['AWS Lambda', 'Runs the intake, matching and tariff-check pipeline as small functions.', true],
  ['Amazon S3', 'Stores source documents and evidence packs, encrypted and private.', true],
  ['Amazon DynamoDB', 'Holds claims, payments, HMO contracts, tariffs and the status of each follow-up.', true],
  ['Amazon API Gateway', 'Accepts uploads from the web app and, later, connections from hospital management systems.', true],
  ['Amazon Cognito', 'Sign-in for hospital staff, with roles for billing officers, finance managers and medical directors.', false],
  ['AWS KMS', 'Manages the keys that encrypt documents and records.', false],
  ['Amazon CloudWatch + AWS CloudTrail', 'Monitoring, alerts, and a record of administrative actions.', false]
];

export default (c) => ({
  path: '/technology/',
  title: 'Technology: proposed architecture on AWS',
  crumb: 'Technology',
  description: `The architecture ${c.name} proposes to build on AWS: Amazon Textract to read documents, Amazon Bedrock to help match and explain, a Lambda pipeline, S3 and DynamoDB storage, and API Gateway for uploads. Nothing is deployed yet.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Technology</span>
    <h1>A proposed architecture, <em>with people in the loop.</em></h1>
    <p class="lede">${esc(c.name)} is in development. This is the architecture we plan to build on AWS. Every service below is proposed: none is deployed or tested yet, and we'll update this page as that changes.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Status</span><h2>Where each piece stands.</h2></div>
    <div class="grid g-3">
      <div class="card"><h3>Deployed and tested</h3><p class="muted mb-0">None yet.</p></div>
      <div class="card"><h3>Configured, not yet tested</h3><p class="muted mb-0">None yet.</p></div>
      <div class="card"><h3>Proposed</h3><p class="muted mb-0">All ${SERVICES.length} services listed on this page.</p></div>
    </div>
    <p class="table-note">This public website is a static site and does not run on the architecture below. The demo runs entirely in your browser and reads no documents.</p>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Architecture</span><h2>How a document would flow.</h2></div>
    <figure class="arch">
      <svg viewBox="0 0 980 420" role="img" aria-labelledby="arch-t arch-d" font-family="Public Sans, sans-serif">
        <title id="arch-t">Proposed ${esc(c.name)} architecture on AWS</title>
        <desc id="arch-d">Hospital finance and billing staff sign in through Amazon Cognito and upload documents through Amazon API Gateway; later, hospital management systems connect the same way. AWS Lambda functions run intake, matching and the tariff check. They call Amazon Textract to read documents and Amazon Bedrock to help match payments, explain gaps and draft letters, store documents and evidence packs in Amazon S3 encrypted with AWS KMS, and keep claims, payments, tariffs and follow-up status in Amazon DynamoDB. CloudWatch and CloudTrail provide monitoring and audit.</desc>
        <defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 10 5 0 10z" fill="#5a6b66"/></marker></defs>
        <g fill="#fff" stroke="#bfcabb" stroke-width="1.5">
          <rect x="20" y="70" width="150" height="70" rx="10"/><rect x="20" y="250" width="150" height="70" rx="10" stroke-dasharray="5 4"/>
          <rect x="220" y="160" width="170" height="70" rx="10"/>
          <rect x="430" y="160" width="160" height="70" rx="10"/>
          <rect x="640" y="30" width="320" height="62" rx="10"/><rect x="640" y="112" width="320" height="62" rx="10"/><rect x="640" y="194" width="320" height="62" rx="10"/><rect x="640" y="276" width="320" height="62" rx="10"/>
          <rect x="220" y="300" width="370" height="62" rx="10"/>
        </g>
        <g font-size="14" font-weight="700" fill="#0f1f1c">
          <text x="95" y="102" text-anchor="middle">Billing team</text><text x="95" y="282" text-anchor="middle">Hospital system</text>
          <text x="305" y="192" text-anchor="middle">API Gateway</text>
          <text x="510" y="192" text-anchor="middle">AWS Lambda</text>
          <text x="800" y="58" text-anchor="middle">Amazon Textract</text>
          <text x="800" y="140" text-anchor="middle">Amazon Bedrock</text>
          <text x="800" y="222" text-anchor="middle">Amazon S3 + AWS KMS</text>
          <text x="800" y="304" text-anchor="middle">Amazon DynamoDB</text>
          <text x="405" y="330" text-anchor="middle">Cognito · CloudWatch · CloudTrail</text>
        </g>
        <g font-size="12" fill="#5a6b66">
          <text x="95" y="122" text-anchor="middle">web app, uploads</text><text x="95" y="302" text-anchor="middle">roadmap: API link</text>
          <text x="305" y="212" text-anchor="middle">uploads, HTTPS API</text><text x="510" y="212" text-anchor="middle">intake · match · check</text>
          <text x="800" y="78" text-anchor="middle">reads scans, PDFs, Excel</text><text x="800" y="160" text-anchor="middle">match help, explanations, drafts</text>
          <text x="800" y="242" text-anchor="middle">documents, evidence packs, encrypted</text><text x="800" y="324" text-anchor="middle">claims, payments, tariffs, follow-ups</text>
          <text x="405" y="350" text-anchor="middle">sign-in and roles, monitoring, audit</text>
        </g>
        <g stroke="#5a6b66" stroke-width="1.6" fill="none" marker-end="url(#ah)">
          <path d="M170 105 C200 105 200 180 218 190"/><path d="M170 285 C200 285 200 210 218 200" stroke-dasharray="5 4"/>
          <path d="M390 195 H428"/>
          <path d="M590 185 C615 185 615 61 638 61"/><path d="M590 190 C620 190 620 143 638 143"/><path d="M590 200 C620 200 620 225 638 225"/><path d="M590 210 C615 210 615 307 638 307"/>
        </g>
        <g fill="#0e5a52" font-size="11" font-weight="700"><text x="20" y="400">All services: Proposed · Dashed: roadmap · Region to be confirmed</text></g>
      </svg>
    </figure>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Services</span><h2>What each service is for.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Proposed AWS services and their purpose</caption>
        <thead><tr><th scope="col">Service</th><th scope="col">Purpose in ${esc(c.name)}</th><th scope="col">Status</th></tr></thead>
        <tbody>${SERVICES.map(([s, p]) => `<tr><th scope="row">${esc(s)}</th><td>${esc(p)}</td><td>${badge('proposed')}</td></tr>`).join('')}</tbody>
      </table>
    </div>
  </div>
</section>

<section class="section on-dark">
  <div class="container">
    <div class="head"><span class="label">Design choices</span><h2>Why it's shaped this way.</h2></div>
    <div class="grid g-3">
      <div class="card reveal"><div class="ico">${icon('scan')}</div><h3>Read first, then reason</h3><p>Textract turns documents into rows. Matching and tariff checks run as plain rules on those rows wherever possible; Bedrock helps only where references are missing or an explanation is needed.</p></div>
      <div class="card reveal"><div class="ico">${icon('hand')}</div><h3>People close the loop</h3><p>Low-confidence readings and matches with more than one answer go to a person. Letters are drafts until someone approves and sends them.</p></div>
      <div class="card reveal"><div class="ico">${icon('lock')}</div><h3>Health data, handled as such</h3><p>Documents are planned to be encrypted with KMS-managed keys, access is by role, and administrative actions are recorded.</p></div>
    </div>
  </div>
</section>

${ctaBand('Build it with us', 'We are looking for pilot hospitals and clinics, and technical partners in Nigeria.')}
`
});
