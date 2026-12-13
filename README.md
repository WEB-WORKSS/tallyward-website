# Tallyward website

A static multi-page site, plus an in-browser demo that runs on a fictional hospital, fictional HMOs and sample claims. There is no framework and there are no dependencies. The build needs Node 18 or later.

```
npm run build     # writes dist/ and runs QA checks (links, anchors, one h1 per page, no placeholder text)
npm run preview   # serves dist/ at http://localhost:4327 with clean URLs and the 404 page
```

## Where things live

| Path | What |
|---|---|
| `src/config.json` | **All company facts**: name, domain, email, founders, legal name, address and form endpoint. Blank fields are left off the site; nothing is filled in for them. A founder added here appears on the home page, the About page, the footer and the structured data. |
| `src/pages/*.mjs` | One file per route. The published figures and their sources are in `src/pages/shared.mjs`. |
| `src/lib.mjs` | The layout (head, SEO, JSON-LD, header, footer), icons, logo and product visuals. |
| `src/assets/js/model.js` | The fictional hospital, HMOs, tariffs, claims, bank credits and documents, plus the rules for matching, tariff checks, ageing, the letter template and the evidence pack. The demo uses no AI. |
| `src/assets/js/demo.js` | The `/demo` app, with these views:<ul><li>overview (`#/owed`)</li><li>documents (`#/documents`)</li><li>payment matching (`#/matching`)</li><li>tariff check (`#/tariff`, `#/claim/CLM-0102`)</li><li>follow-up (`#/follow-up`, `#/hmo/H2`)</li></ul>State is kept in `localStorage`. |
| `src/assets/css/` | `site.css` (the design system) and `demo.css`. |
| `infra/contact-form/` | An optional AWS Lambda + Amazon SES handler for the contact form. |
| `tools/og.html` | The source for `og-image.png` (1200×630). |

## Routes

| Route | Anchors or parameters |
|---|---|
| `/` | |
| `/product/` | `#document-intake`, `#payment-matching`, `#tariff-check`, `#receivables-ageing`, `#follow-up` |
| `/how-it-works/` | |
| `/solutions/` | `#hospitals`, `#diagnostics-pharmacies`, `#finance-teams`, `#billing-firms` |
| `/technology/` | |
| `/security/` | |
| `/pricing/` | |
| `/about/` | `#team` |
| `/demo/` | |
| `/contact/` | `?plan=hospital`, `clinic`, `billing-firm`, `partner` or `other` |
| `/privacy/` | |
| `/terms/` | |
| `404.html` | |

## Deploying

### Vercel

1. Import the repo. `vercel.json` already sets the build command (`node build.mjs`) and the output directory (`dist`), so there is nothing else to configure.
2. Under Project → Settings → Domains, add **both** `www.<domain>` and `<domain>`.
3. Wait until both show a valid certificate.

If your DNS is on Cloudflare, keep these records set to **DNS only** (grey cloud).

### AWS Amplify Hosting

- Build command: `node build.mjs`
- Output directory: `dist`
- Add a 404 rewrite: source `/<*>`, target `/404.html`, type 404.
