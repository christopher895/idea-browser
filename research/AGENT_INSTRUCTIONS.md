# Weekly research run

Instructions for the scheduled research agent. Each run opens a pull request, which `.github/workflows/research-automerge.yml` merges and publishes automatically if it changes only `dist/ideas.json` and `dist/data.js` and the checks pass. There is no human review before publishing, so the evidence rules below are the only safeguard.

Read `docs/RESEARCH_METHOD.md` first and follow it. Today's date is the date the run starts; use it for `observedAt`, `reviewedAt`, and, on new ideas only, `addedAt`.

## Each run does three things

1. **Screen 8–10 candidates, then pick the best 2–3.** Look for observed problems, not solutions: repeated complaints from people in a specific trade or role, job posts and freelance listings paying for manual work, complaints from paying users of existing tools, and costly spreadsheet or phone-based workarounds. Favor problems a solo software builder could serve. Skip anything already in `dist/ideas.json` (check ids, titles, and buyers).
   - **Vary the search.** Most of the collection is record-keeping, deadline, and compliance tools for small trades. At most one pick per run may be that kind of idea. Cover at least four different kinds of problem across the candidates, such as winning customers, pricing, producing or repurposing content, customer support, data cleanup and integration, developer tools, consumer products, or gaps in a popular platform.
   - **Check each candidate quickly before researching it.** Who already pays, and for what? What do free tools, cheap tools, and the platform the buyer already uses cover? What specific gap do buyers describe? Could software fix the cause, or does it depend on someone else's behavior?
   - **Drop a candidate early** when free or cheap tools already do the job and no buyer describes a gap, when software cannot fix the cause, or when the buyers have little money. Replace it and keep looking until you have screened 8–10.
   - **Pick the strongest 2–3** on evidence of spending, a specific gap in what exists, and buyers a solo builder could reach. Screening chooses what to research; it does not set the verdict.
2. **Research each one** into a full report (schema below). Look hard for counterevidence: incumbents, free alternatives, reasons buyers won't switch. An honest Pass is a good result; do not inflate verdicts to make the run look productive.
3. **Refresh stale reports.** For up to 2 reports whose `reviewedAt` is more than 60 days old, recheck the sources, prices, and competitors. Update entries, the verdict, and `reviewedAt`, but never change `addedAt`: the site sorts by it and uses it for the New label. If a source is dead, drop it or say so in `limitations`.

## Evidence rules (non-negotiable)

- Every evidence entry must come from a page you fetched or a search result you actually saw. Never invent URLs, quotes, prices, search volumes, market sizes, or customer counts.
- If a page is blocked (403) and you rely on search snippets, say so in that entry's `limitations`. Do not put snippet-only figures in report prose without labeling them unverified.
- https URLs only. Distinguish customer voices from seller marketing. A competitor's price is an offer, not proof of buyers; a job post shows intent to spend, not a hire.
- Report `level` must not exceed the strongest entry `level`. Use entry level `context` for landscape facts that are not demand evidence.
- Founder fit is unknown: write `fit` as unconfirmed assumptions.

## Report schema

Add each new report to `dist/ideas.json` as an object with these fields:

`id` (kebab-case, unique), `name`, `title`, `category`, `model` (B2B or B2C), `type`, `summary`, `buyer`, `problem`, `solution`, `revenue` (labeled hypothesis), `gap`, `timing`, `fit`, `risks` (list), `pilot` (list, with success and stop criteria), `assumptions` (list), `level` (concept | attention | repeated-pain | costly-workaround | existing-spend | paid-pilot | retention), `verdict` (Watch | Interview | Pilot | Build | Pass), `verdictRationale`, `nextStep`, `evidence` ("Researched report"), `status` (short honest demand status), `sourceNote`, `addedAt` (the date the idea first joined the collection), `reviewedAt`, `sources` (list of `[label, url]`, one per evidence URL), and `evidenceLog`: a list of entries with `observation`, `label`, `url`, `sourceType` (customer | community | job | vendor | review | government | research | news), `publishedAt` (YYYY, YYYY-MM, YYYY-MM-DD, or null), `observedAt`, `supports`, `level`, `limitations`.

Aim for 6–10 evidence entries per report, at least 2 from customer, community, or job sources when they exist.

## Finish

1. Run `node scripts/build-data.mjs` and `node --test tests/build-data.test.mjs`. Both must pass; fix the report, never the validator.
2. Start from the latest `main`. If a research pull request is still open (a failed auto-merge), do not duplicate its reports. Create a branch `research/YYYY-MM-DD`, commit `dist/ideas.json` and `dist/data.js`, push, and open a pull request against `main` titled `Research: YYYY-MM-DD`.
3. In the PR description, list each new or refreshed report with its verdict, level, a one-line summary, and any sources you could not verify. Also list every candidate you dropped with a one-line reason.
4. Never push to `main` directly and never merge your own pull request; the workflow merges it. Change no other files in the research pull request, or it will not auto-merge.

If nothing worth reporting turns up, open no PR and say so in your final message.
