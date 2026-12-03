# Optimind Systems Website: Project Context for Claude

Handoff notes so a new Claude session can pick up this project without prior chat history. Last updated 2026-10-09.

> **Heads up:** this repo is published to GitHub Pages and `.nojekyll` is set, so any file pushed here (including this one) is publicly reachable at optimindsystems.com/CLAUDE.md. Keep confidential client, deal, or pricing details out of this file. If that becomes a concern, add `CLAUDE.md` to `.gitignore` and keep it local only.

## Who and what

- **Owner:** Andy Bruce, CEO of Optimind Systems (Andy@optimindsystems.com). Seattle-based.
- **Company:** Optimind Systems provides AI-as-a-service for lenders: an AI risk-prediction engine that improves underwriting, loan sizing, pricing, and retention timing. Deployed via API alongside a lender's existing flow. The team comes from Amazon Lending and SunPower Financial.
- **Leadership on the site:** Andy Bruce (CEO), Jason MacRae (Chairman), Ying Wang (Chief Scientist), Eric Volpone (Head of Engineering).
- **Site:** https://optimindsystems.com (static site; repo `Optimind-Systems/Website` on GitHub, deployed with GitHub Pages from `main`, root folder).

## Target audiences (the lens for every change)

1. **Fintech lenders seeking a partner.** Typically a CEO plus a skeptical credit-risk lead. They want to know what exactly they get, what data is needed, how to verify lift against their current model before committing, how explainability and adverse action are handled, and how it's priced.
2. **Credit fund investment officers** looking for a solution to help the originators they fund. They care about capital protection across their lenders, whether a model quietly expands the credit box, and what monitoring and reporting they get.

## Working with Andy

- Prefers structured, directly usable outputs (tables, templates, ready-to-paste copy) and iterative refinement: propose options, then make specific edits.
- Professional copy should be concise and direct. Avoid em-dashes in client-facing writing.
- Does not want automated scheduling links (e.g., Calendly) in outreach; he keeps control of scheduling.
- Never invent metrics, client names, certifications, or capabilities. Anything factual (proof numbers, compliance features, markets served) must be confirmed by Andy before it goes on the site.

## Positioning insight from sales conversations

Credit-risk leads at prospect lenders have pushed back on (a) volume-based fees and (b) reading "wider approvals" as "take more risk." The approach that resonated: **prove incremental lift over the lender's own current model (agreed baseline) on their historical data, and only get paid on that lift.** The lender chooses the operating point (more approvals at the same loss rate, or lower losses at the same approval rate). The site does not yet say this and should.

## Site structure and conventions

- Plain HTML/CSS, no build step. Pages: `index.html` (Home), `services.html` (What We Do), `about.html` (About), `contact.html` (Contact). Shared `styles.css`, `nav.js` (mobile hamburger menu).
- **Read `STYLEGUIDE.md` before editing.** Use the CSS tokens (`--fs-*`, `--space-*`, colors) rather than hard-coded values. One `<h1>` per page. Brand palette is navy/indigo/purple (`--navy #0b2064`, `--accent #5a5af0`).
- Header/nav and footer are duplicated in every page; update all four when changing them.
- Assets in `assets/`: `hero-risk.svg` (editable home hero chart), logos, team photos.
- Contact is `mailto:` only today.
- To preview locally: `python3 -m http.server` in this folder.

## Status: site review completed 2026-09-28

### Known live issue (highest priority)
- **https://www.optimindsystems.com shows a certificate error**; the apex domain works. `CNAME` file contains `optimindsystems.com`. Fix: add a DNS CNAME record `www` -> `optimind-systems.github.io` at the registrar, then in GitHub repo Settings -> Pages confirm the custom domain and check "Enforce HTTPS" once the cert covers both names.

### Near-term changes (can be made directly in this repo; none started yet)
| # | Change | Notes |
|---|---|---|
| 1 | Fix www certificate | See above; DNS step is Andy's |
| 2 | Add "For lenders / For credit funds" audience split below the home hero | |
| 3 | New `for-credit-funds.html` page using existing claims | Highlight Jason's Morgan Stanley / Capital Group background |
| 4 | Tighten proof: define what +850 bps is measured against (baseline, segment, period); define or soften "15x profit-per-dollar"; clarify "25+ years" (combined team?) | **Needs Andy's facts** |
| 5 | Replace "Compounding gains" section (word labels styled as stats, no numbers) | |
| 6 | Rewrite 6-8 week timeline: data handoff -> backtest vs current model -> shadow mode -> live champion/challenger | Current "Model live weeks 2-4" precedes any validation |
| 7 | Add "How we engage" block: prove lift on your history first; you pick the operating point | Publishing the success-fee pricing itself is **Andy's call** |
| 8 | Explainability and compliance card (reason codes, adverse action, fair-lending testing, model docs) | Only what is true today; **confirm with Andy** |
| 9 | FAQ on services page: lender types and markets, data needed, integration, model ownership, what if no lift | |
| 10 | Contact: short form via Formspree (lender vs fund, volume, market) plus LinkedIn links; no calendar link | Requires a privacy page |
| 11 | Team: replace Jason's low-res photo (119px), add LinkedIn links, reword "built AI lending at Amazon" to role-based phrasing | |
| 12 | Hygiene: Open Graph/Twitter meta tags and share image, robots.txt, sitemap.xml, 404.html, privacy page, light analytics, fix "AI-as-a-SERVICE" eyebrow casing, move inline CTA styles into tokens | |

### Medium-term (new content or larger efforts)
1. White paper: "Measuring real lift over your existing credit model" (baseline, backtesting, champion/challenger, choosing the operating point).
2. Credit-fund brief: what funds should ask about ML underwriting at their originators (drift, credit-box change, monitoring).
3. Full case study with client permission, with method and charts (approval-vs-loss curve, vintage curves).
4. "Free loan-tape diagnostic" entry offer with a sample report.
5. Interactive ROI / lift calculator.
6. Security and governance page (SOC 2 status, model documentation, fair-lending testing, DPA, EU/GDPR stance; current copy says U.S.-only hosting, which may matter for international prospects).
7. Credit-fund program page (portfolio-level engagement and fund reporting).
8. Redacted sample deliverable and API overview.
9. Insights section with a regular publishing cadence.
10. Visual refresh once the new logo is done (logo work is early; direction explored is deep purple/indigo).

### Open questions for Andy
- Baseline, sample, and period behind +850 bps and 15x; can the case study client be named?
- Which lender types and geographies to name (U.S. only, or international too)?
- Which compliance and explainability capabilities exist today vs. roadmap?
- Publish the success-fee / pay-on-lift model on the site, or keep it for calls?
- Suggested starting point: items 1, 4, 6 (fix + credibility) or items 2-3 (credit-fund page).

## Git notes
- Commit with clear messages; push to `main` publishes immediately. Ask Andy before pushing.
