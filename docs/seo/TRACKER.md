# SEO Tracker — alluvihealthcare.co

> The live status of the [30-day plan](PLAN.md). **Update at the end of every task**: status, date, a
> one-line note, plus any section below the task affects.
> Status: `TODO` · `IN PROGRESS` · `AWAITING APPROVAL` · `DONE` · `BLOCKED` · `SKIPPED`

**Window:** Day 1 = Mon 30 Nov 2026 → Day 30 = Tue 29 Dec 2026 · **Current day:** 0 (pre-plan) · **Last updated:** 2026-11-28

---

## 1. Task status

### Week 1 — Audit and foundations
| Day | Date | ID | Task | Owner | Status | Done on | Notes |
|---|---|---|---|---|---|---|---|
| 1 | 30 Nov | SEO-D01-1 | GSC (Domain), Bing WMT, GA4 consent check, Keyword Planner access | You | TODO | | |
| 1 | 30 Nov | SEO-D01-2 | Technical SEO audit (read-only) | C | DONE | 2026-11-27 | Run early. [audits/D01-technical-audit.md](audits/D01-technical-audit.md): 2 Critical (soft 404s; RUO copy incl. /our-location "prescriptions"), 4 High, 7 Medium |
| 2 | 1 Dec | SEO-D02-1 | Technical foundation (sitemap, robots, canonicals, 404, schema) | C | DONE | 2026-11-27 | Shipped in `366b13f` (mislabelled "Bing…"; see ADR-024) and verified live: real 404s, www→apex, Org/WebSite/Breadcrumb JSON-LD, return policy, per-page OG + share card, sitemap lastmod, pt-BR nosnippet, related ×4, CI origin guard (ADR-024). Owner: run Rich Results Test on a product URL |
| 2 | 1 Dec | SEO-D02-2 | Submit sitemaps; inspect `/` and `/shop` | You | DONE | 2026-11-28 | Sitemap submitted by owner 2026-11-28. Pre-flight 2026-11-28 (Claude): 21/21 sitemap URLs → 200; unknown product/policy → 404; `/?lang=pt` canonical → `/`; `/login` noindex,follow; robots.txt live. Ready to submit |
| 3 | 2 Dec | SEO-D03-1 | Keyword Planner export (UK) | You | TODO | | Seed runs 1–5 listed in D03 audit |
| 3 | 2 Dec | SEO-D03-2 | Keyword research round 1 | C | IN PROGRESS | | Part 1 (SERP observation) done 2026-11-28 in [audits/D03-keyword-research.md](audits/D03-keyword-research.md): F1 Alluvi take.app stores cannibalise + compliance, F2 drop "retatrutide…uk", F3 brand collides with Alluvium Healthcare, F4 stonevillenc spam. Part 2 blocked on D03-1 CSVs |
| 4 | 3 Dec | SEO-D04-1 | Keyword→URL map v1 + metadata matrix | C→You | DONE | 2026-11-28 | APPROVED by owner. [drafts/SEO-D04-1-metadata-matrix.md](drafts/SEO-D04-1-metadata-matrix.md): 32 URLs, all titles ≤60, metas 140–155, 0 dupes. Primaries provisional until D03 part 2. 4 changes vs PLAN §4 (NAD+ "vial"→pens, tirz guide primary, tirz "uk", wholesale) |
| 5 | 4 Dec | SEO-D05-1 | Compliance copy pass + ADR-024 | C→You | DONE | 2026-11-27 | Owner "fix all": Appendix D #1–16 + /our-location 308 → /about + /about unverifiable stats/claims removed (live). Product pen copy (#17) moves to D05-2/D06-1 |
| 5 | 4 Dec | SEO-D05-2 | Product copy batch A (Reta 40/20, Tirz 40) | C→You | BLOCKED | 2026-11-28 | Approved, then CORRECTED (purity/content now full Janoshik ranges, not best sample or calculated mg): needs re-approval. Blocked by C-IMG. [drafts/SEO-D05-2-products-a.md](drafts/SEO-D05-2-products-a.md): short + long copy, FAQ ×4, alt ×4, JSON-LD fields; Reta 40 vs 20 ≈95% unique; closes D01 #17 for these 3 |
| 6 | 5 Dec | SEO-D06-1 | Product copy batch B (6 products) | C→You | BLOCKED | | Paused by C-IMG. Research citations verified via Crossref; certificate facts read from the images (Glow/BPC: ID + amount only, purity not tested) |
| 6 | 5 Dec | SEO-D06-2 | Competitor & link-gap analysis | C | TODO | | |
| 7 | 6 Dec | SEO-D07-1 | Week-1 analysis + link prospects + templates | C | TODO | | |
| 7 | 6 Dec | SEO-D07-2 | Approve drafts; upload exports | You | TODO | | |

### Week 2 — Ship, Research section, links
| Day | Date | ID | Task | Owner | Status | Done on | Notes |
|---|---|---|---|---|---|---|---|
| 8 | 7 Dec | SEO-D08-1 | Ship approved on-page changes | C | TODO | | |
| 8 | 7 Dec | SEO-D08-2 | Request indexing (11 URLs) | You | TODO | | |
| 8 | 7 Dec | SEO-D08-3 | Links batch 1 — brand profiles | You | TODO | | |
| 9 | 8 Dec | SEO-D09-1 | Build `/research` section + footer column | C | TODO | | |
| 10 | 9 Dec | SEO-D10-1 | Guide 1 — Janoshik COA | C→You | TODO | | |
| 11 | 10 Dec | SEO-D11-1 | Guides 2–3 — Retatrutide, Tirzepatide | C→You | TODO | | |
| 12 | 11 Dec | SEO-D12-1 | Publish guides 1–3 | C | TODO | | |
| 12 | 11 Dec | SEO-D12-2 | Links batch 1 — press release, mentions | You | TODO | | |
| 13 | 12 Dec | SEO-D13-1 | Performance & image SEO | C | TODO | | Already done early: hero image preload (M6), marquee clone headings (L1). Remaining: CWV measurement, COA PNG sizes, unused three/r3f deps |
| 14 | 13 Dec | SEO-D14-1 | Week-2 review | C | TODO | | |
| 14 | 13 Dec | SEO-D14-2 | Approvals; upload exports | You | TODO | | |

### Week 3 — Content depth, E-E-A-T, authority
| Day | Date | ID | Task | Owner | Status | Done on | Notes |
|---|---|---|---|---|---|---|---|
| 15 | 14 Dec | SEO-D15-1 | Guides 4–5 — BPC/TB, Glow | C→You | TODO | | |
| 16 | 15 Dec | SEO-D16-1 | Guides 6–7 — MOTS-C, CJC-1295 | C→You | TODO | | |
| 17 | 16 Dec | SEO-D17-1 | Guides 8–9 — Tesamorelin, NAD+ | C→You | TODO | | |
| 18 | 17 Dec | SEO-D18-1 | Trust pages — About, Spot a fake | C→You | TODO | | |
| 18 | 17 Dec | SEO-D18-2 | Links batch 2 — outreach | You | TODO | | |
| 19 | 18 Dec | SEO-D19-1 | Publish guides 4–9 + trust pages; internal-link audit | C | TODO | | |
| 20 | 19 Dec | SEO-D20-1 | Entity & AI visibility | C | TODO | | |
| 21 | 20 Dec | SEO-D21-1 | Mid-plan review | C | TODO | | |

### Week 4 — Optimise from data
| Day | Date | ID | Task | Owner | Status | Done on | Notes |
|---|---|---|---|---|---|---|---|
| 22 | 21 Dec | SEO-D22-1 | CTR optimisation | C→You | TODO | | |
| 23 | 22 Dec | SEO-D23-1 | Striking-distance push | C→You | TODO | | |
| 24 | 23 Dec | SEO-D24-1 | Guide 10 — storage & handling + `/shop` intro | C→You | TODO | | |
| 25 | 24 Dec | SEO-D25-1 | Publish D22–D24 | C | TODO | | |
| 26 | 25 Dec | — | Buffer (Christmas) | — | — | | |
| 27 | 26 Dec | SEO-D27-1 | Technical re-audit | C | TODO | | |
| 28 | 27 Dec | SEO-D28-1 | Backlink audit | C | TODO | | |
| 28 | 27 Dec | SEO-D28-2 | Exports; links batch 3 | You | TODO | | |
| 29 | 28 Dec | SEO-D29-1 | Content refresh (guides 1–3) | C→You | TODO | | |
| 30 | 29 Dec | SEO-D30-1 | Day-30 report + 60-day roadmap | C | TODO | | |

### Weekly keyword reports (automatic, Mondays 08:00 Lagos)
| # | Day | Date | Inputs uploaded? | Doc link | Top 3 actions pulled into plan? |
|---|---|---|---|---|---|
| 1 | 1 | 30 Nov | baseline (none) | | |
| 2 | 8 | 7 Dec | | | |
| 3 | 15 | 14 Dec | | | |
| 4 | 22 | 21 Dec | | | |
| 5 | 29 | 28 Dec | | | |

---

## 2. KPI dashboard (fill from GSC every Sunday)

| KPI | Target D30 | W0 (30 Nov) | W1 (6 Dec) | W2 (13 Dec) | W3 (20 Dec) | W4 (27 Dec) | D30 |
|---|---|---|---|---|---|---|---|
| URLs in sitemap | ≈30 | 22 live → 21 after ship (27 Nov) | | | | | |
| URLs indexed | 100% | | | | | | |
| Clicks (7d) | ↑ | | | | | | |
| Impressions (7d) | ↑ | | | | | | |
| Avg CTR (7d) | ≥ 3% | | | | | | |
| Avg position (7d) | ↓ | | | | | | |
| Brand "alluvi" position | 1 | | | | | | |
| Product pages with impressions | 9/9 | | | | | | |
| Primary product keywords top 10 | ≥ 4/9 | | | | | | |
| Long-tail keywords top 10 | ≥ 15 | | | | | | |
| Research guides live | 10 | 0 | | | | | |
| Referring domains (earned) | 8–15 | 0 | | | | | |
| CWV mobile (LCP / INP / CLS) | Good | | | | | | |
| Manual actions | 0 | | | | | | |

---

## 3. Content & approval queue

| Draft file | Task | URL | Primary keyword | Words | Status | Approved on | Shipped on |
|---|---|---|---|---|---|---|---|
| [SEO-D04-1-metadata-matrix.md](drafts/SEO-D04-1-metadata-matrix.md) | SEO-D04-1 | all 21 live + 11 planned /research | per URL | n/a | APPROVED | 2026-11-28 | (D08-1) |
| [SEO-D05-2-products-a.md](drafts/SEO-D05-2-products-a.md) | SEO-D05-2 | /product/retatrutide-40mg, -20mg, /product/tirzepatide-40mg | per D04-1 | 385 / 353 / 378 (+ short, FAQ) | CHANGES | | blocked by C-IMG |

---

## 4. Product page status (one row per product)

| Product | URL | Primary keyword | Copy rewritten | Title/meta | Certificate (ADR-020) | Indexed | Best position | Guide linked |
|---|---|---|---|---|---|---|---|---|
| Retatrutide 40mg | /product/retatrutide-40mg | retatrutide 40mg | | | ✅ | | | |
| Retatrutide 20mg | /product/retatrutide-20mg | retatrutide 20mg | | | ✅ | | | |
| Tirzepatide 40mg | /product/tirzepatide-40mg | tirzepatide 40mg research peptide | | | ✅ | | | |
| BPC-157 & TB-500 40mg | /product/bpc-157-tb-500-40mg | bpc-157 tb-500 blend 40mg | | | ✅ | | | |
| Glow 70mg | /product/glow-70mg | glow peptide 70mg | | | ✅ | | | |
| MOTS-C 40mg | /product/mots-c-40mg | mots-c 40mg | | | ❌ none | | | |
| CJC-1295 (No DAC) 10mg | /product/cjc-1295-10mg | cjc-1295 no dac 10mg | | | ❌ none | | | |
| Tesamorelin 20mg | /product/tesamorelin-20mg | tesamorelin 20mg | | | ❌ none | | | |
| NAD+ 1,000mg | /product/nad-plus-1000mg | nad+ 1000mg vial | | | ❌ none | | | |

---

## 5. Rank tracker (primary keywords; source: GSC avg position, 7d)

| Keyword | URL | W0 | W1 | W2 | W3 | W4 | D30 | Best |
|---|---|---|---|---|---|---|---|---|
| alluvi | / | | | | | | | |
| research peptides uk | /shop | | | | | | | |
| retatrutide 40mg | /product/retatrutide-40mg | | | | | | | |
| retatrutide 20mg | /product/retatrutide-20mg | | | | | | | |
| tirzepatide 40mg research peptide | /product/tirzepatide-40mg | | | | | | | |
| bpc-157 tb-500 blend 40mg | /product/bpc-157-tb-500-40mg | | | | | | | |
| glow peptide 70mg | /product/glow-70mg | | | | | | | |
| mots-c 40mg | /product/mots-c-40mg | | | | | | | |
| cjc-1295 no dac 10mg | /product/cjc-1295-10mg | | | | | | | |
| tesamorelin 20mg | /product/tesamorelin-20mg | | | | | | | |
| nad+ 1000mg vial | /product/nad-plus-1000mg | | | | | | | |
| how to read a janoshik certificate | /research/how-to-read-a-janoshik-coa | | | | | | | |
| fake alluvi peptides | /spot-a-fake | | | | | | | |

The full keyword list lives in `seo/tracked-keywords.md` on the `seo-reports` branch and is maintained by the weekly routine.

---

## 6. Indexing log

| Date | URL | Action (sitemap / inspect / request) | GSC result | Notes |
|---|---|---|---|---|
| 2026-11-28 | /sitemap.xml | sitemap | submitted (21 URLs) | Owner. Result pending first fetch |

---

## 7. Backlink log (earned links only)

| Date | Referring domain | Linking URL | Target URL | Anchor | Type (PR / directory / editorial / community / profile) | rel (follow/nofollow) | Status (pitched / live / lost) | Notes |
|---|---|---|---|---|---|---|---|---|
| | | | | | | | | |

**Anchor mix check (update weekly):** Branded __% · URL __% · Generic __% · Partial __% · Exact __% (target: exact ≤ 5%)

---

## 8. Excluded keywords (compliance — never target)

| Keyword | Why excluded | Seen in (Planner / GSC / SERP) | Date |
|---|---|---|---|
| | | | |

---

## 9. Decisions & change log

| Date | Change | By |
|---|---|---|
| 2026-11-27 | Plan created. Canonical domain = alluvihealthcare.co; old domains abandoned (no migration). Footer "Research" section approved. RUO-contradicting copy may be removed. Claude drafts, owner approves. Keyword data = Google Keyword Planner. Weekly report routine created (Mon 08:00 Lagos) | Owner + Claude |
| 2026-11-27 | SEO-D01-2 technical audit done (ahead of Day 1). `bbbc7bf` shipped sitemap.xml + robots.txt outside the plan, so D02-1 scope reduced. Owner decisions raised: /our-location (rewrite vs 301 → /about), press-release legal claims, pt-BR hidden-text approach (ADR) | Claude |
| 2026-11-27 | Owner: "fix all". Audit fixes shipped (ADR-024, commit 366b13f, verified live): C1, C2, H1 (interim), H2, H4, M1, M3–M7, L1, L2. Deferred by design: M2 titles/H1s + H3 product copy (need D03 keyword data, D04-1/D05-2/D06-1 drafts). /our-location → 308 /about | Claude |
| 2026-11-28 | Owner decisions on D03 part 1: F1 take.app stores are owner's (only `wwwalluvistor` still live; other 3 → 404); F2 retatrutide drops "uk" variants (PLAN §4 updated); F3 home title → "Alluvi Research Peptides UK \| Alluvi Healthcare", new description, Organization alternateName [Alluvi Healthcare, Alluvi Health Care, Alluvi Peptides] + knowsAbout; F4 stonevillenc spam noted for D28 | Owner + Claude |
| 2026-11-28 | SEO-D04-1 approved: NAD+ keeps name "NAD+ 1,000mg" (keyword nad+ 1000mg, no "vial"); tirz guide → "tirzepatide research", tirz "uk" dropped; wholesale primary added; home H1 → "Research peptides for UK laboratory R&D"; CJC may use "Mod GRF 1-29". PLAN §4 → v1 | Owner + Claude |
| 2026-11-28 | **CRITICAL C-IMG (compliance):** live product photos show human-use packaging: "Solution for injection in pre-filled pen", "For subcutaneous injection only", "4 doses of 10 mg" (Reta 40 box), an instruction booklet with a dosage schedule (Reta: "Starter dose 4 weeks 2.5mg … weeks 14+ 10mg once weekly"; BPC/TB: "Recommended dosing 2.5mg or 5mg 2 or 3 times a week") and pen needles. Checked: reta40front/pen/open, bpcthree. The physical packaging contradicts the RUO position, so no copy can fix it. Owner decision + legal advice needed. D05-2/D06-1 paused |  Claude |
| 2026-11-28 | **HIGH (accuracy, live):** products.json `specs.purity` shows the best single Janoshik sample (e.g. Reta 40 "99.83%"; the certificate has 3 samples, 99.02–99.83%), and `verifiedContent` (e.g. "43.21 mg") is concentration × fill calculated by us, but is shown as verified. Glow/BPC certificates test ID + amount only ("peptide purity not included"). Fix in D08-1: show ranges and label calculated values | Claude |
| 2026-11-28 | Owner: C-IMG → keep current photos (option C, risk accepted by owner); no RUO-only packaging planned. Accuracy fix shipped: lab panel shows Janoshik ranges across all samples from `certificates.ts`, "Verified content" → "Calculated content", "Tested for" line (Glow/BPC: purity not tested), /about "99.8%+" → "99%+". NAD+ certificate #239746 not received (only an old alluvi.org report); owner to resend | Owner + Claude |
