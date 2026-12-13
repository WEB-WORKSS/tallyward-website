# Tallyward website: handoff

This site was built from *Tallyward: Business concept* (13 Dec 2026). The items below each need a real fact, a decision or a check before the site goes live or before you apply to AWS Activate.

## 1. Must confirm before publishing

Change these in `src/config.json`, then run `node build.mjs`.

| Item | Current value | Why it matters |
|---|---|---|
| **Domain** | `tallyward.site` | The concept says this domain *appeared available* at US$1.98 on 13 Dec 2026. It has **not been bought**. Buy it, or give me the domain you will use. It should match the email on your AWS application. |
| **Business email** | `hello@tallyward.site` | A working value only. It must be a real mailbox on that domain. |
| **Founders** | none | The concept names an author (Abdulrazaq) but no founder, so the site names no one. Send names and titles and they will appear on the home page, About (`#team`), the footer and the structured data. LinkedIn URLs and photos are optional. |
| **Company LinkedIn** | none | The concept could not verify `linkedin.com/company/tallyward`; the suggested alternative is `tallyward-health`. Add the URL once the page exists. |
| **Legal entity and country** | none | These are shown once provided. Until a country is set, the Terms have no governing-law clause. |

## 2. Decisions and checks

- **Patient data (most important).** Claims contain health data. The concept marks the obligations under Nigeria's data protection law and NHIA guidance as *not yet researched*. The Security page says this plainly and promises that no real claim data will be handled until it is settled. Get legal advice before the first pilot.
- **Pricing.** The concept gives a model but no naira prices. It also marks the model as an untested assumption:
  - a monthly subscription by facility size or claim volume
  - an optional percentage of underpayments recovered

  The site says *prices are not set yet* and shows two plans, Clinics & centres and Hospitals, that differ only in who they are for.
- **AWS status.** The concept's six services are all marked *Proposed*, because the product is in development:
  - Textract
  - Bedrock
  - Lambda
  - S3
  - DynamoDB
  - API Gateway

  I added three more, also marked *Proposed*:
  - Cognito (sign-in and roles)
  - KMS (encryption keys)
  - CloudWatch + CloudTrail (monitoring and audit)

  Make your Activate application match this list, or tell me what to change.
- **Commitments that are not in the concept.** These are labelled on the site as design commitments. Confirm you are happy to stand behind them:
  - nothing is ever sent to an HMO or the NHIA without a person approving it
  - unclear matches go to a person
  - no clinical notes are needed
  - hospital data is not used to train AI models
  - there is no connection to bank accounts (statements are uploaded as files)
  - actions are logged
- **Trademark.** The concept advises a trademark check because "Tally" is a well-known accounting brand. Do this before launch.
- **Legal review.** Have a lawyer review the Privacy Policy and the Terms.
- **Vercel domains.** Add both `www.` and the bare domain, and confirm that both certificates are issued.

## 3. Content choices made for accuracy

**Figures used.** Each was checked against the linked page on 13 Dec 2026:

- **23.06 million** people covered by health insurance as of October 2026, up from 16.20 million in late 2023 and still under 10% of the population (ICIR, 29 Oct 2026).
- **47 HMOs** sanctioned by the NHIA for 2024 infractions, which included delays in settling agreed, reconciled payments, and **1,232 complaints** against HMOs (ICIR and Premium Times, 30 Jun 2025).
- **First increase in 12 years** in capitation and fee-for-service payments to providers, according to the NHIA's Director General as quoted by Premium Times (30 Jun 2025). The concept cited Leadership for this, but Leadership blocks automated checks, so the site links to Premium Times, which carries the same statement.
- **The Sun (1 Aug 2026):** some hospitals allege that HMOs owe them millions in unpaid claims. The point about separate queues for HMO patients came from **enrollees**, not hospitals, and the site words it that way.
- **Leadership via AllAfrica (29 Dec 2025):** a private doctors' representative said insurance reimbursements are lower than the cost of drugs. The concept's wording about capitation is not on that page, so it is not used.

**Not used:** competitor names and Curacel's "about 400 hospitals" figure. The comparison table compares ways of working (spreadsheets, hospital management system billing, and claims platforms built for HMOs), not named companies.

**Feature stages:** all five features are *in development*. Connections to hospital management systems and a workspace for billing firms are on the *roadmap*. Only the website and the demo exist today.

**The demo** says on screen that its data is fictional:

- a fictional hospital (Harbourview Specialist Hospital) and four fictional HMOs: Kestrel, Bluepalm, Northgate and Amberline
- sample tariffs, claims and bank credits
- pre-written document extractions; no file is read
- simple rules and a letter template; no AI is used

Nothing in the demo is ever sent anywhere.

## 4. Consistency across pages

Every page and all the metadata read from `config.json`. These facts are the same everywhere:

- Tallyward · www.tallyward.site · hello@tallyward.site
- founded 2026 · product in development · first market Nigeria
- AWS services proposed only · prices not set
- not an HMO, insurer or debt collector · sends nothing on its own

The build fails if it finds a broken internal link, a missing anchor, more than one `<h1>` on a page, or placeholder text.
