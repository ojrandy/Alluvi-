# D03 — Keyword research round 1

> Task: SEO-D03-2 · Status: **PART 1 of 2 (SERP observation)**. Part 2, the Planner volumes, clustering and final primaries, is blocked on SEO-D03-1.
> Date: 2026-11-28 · Author: Claude

## Method and limits

- SERP observation was done with a web search tool that returns **US-region results**, not google.co.uk.
  Treat these results as a guide to which kinds of sites rank, not as UK positions. Owner: spot-check the
  flagged queries in an incognito window on google.co.uk.
- No search volumes are given yet. Every volume is `n/a` until the Keyword Planner CSVs arrive (rule: never invent volumes).

## SERP observations (v0 primary keywords)

| Keyword (v0) | Who ranks (page type) | SERP character | Difficulty | Reasoning |
|---|---|---|---|---|
| research peptides uk | Trustpilot vendor reviews, about.me/issuu vendor profiles, spam blogs, one LJMU academic paper | No strong owner, lots of low-quality pages | **Med** | Weak results, but a broad head term on a new domain. Needs links and a strong `/shop` intro |
| retatrutide 40mg uk | UK pharmacies/telehealth (Asda, Lloyds, Superdrug, Numan, Voy, Oviva, chemist-4-u) with "you can't buy it in the UK" explainers | Informational/YMYL, pharmacy-dominated | **High** | Strong health domains that state UK sale is unlawful. Ranking against them is unlikely, and the "uk" modifier pulls medical intent |
| retatrutide 20mg (research) | take.app vendor listings, Cayman Chemical, intercom help-centre "protocol" pages | Thin vendor pages | **Low–Med** | Product-strength intent with weak competitors |
| tirzepatide 40mg research peptide | **Alluvi's own take.app listings (alluvi_health, wwwalluvistor)**, bioscience.co.uk, other take.app stores | Thin vendor pages | **Low** | Weak competition, but our own old listings compete with the new site (see F1) |
| bpc-157 tb-500 blend 40mg | **Alluvi take.app (alluvishop, alluvi_health, wwwalluvistor)**, healthcareuk take.app, spam news blogs, US compounders | Thin vendor pages | **Low** | Same cannibalisation issue (F1) |
| glow peptide 70mg | Skool groups, pages.dev / lovable.app vendor sites, dosage-calculator blogs | Thin vendor pages, many new sites | **Low–Med** | Weak results, but many new competitors |
| mots-c 40mg | Vendor pages (pages.dev, take.app), USADA explainer, bioscience.co.uk | Mixed vendor and anti-doping | **Low–Med** | USADA is strong but informational. Transactional slots are weak |
| cjc-1295 no dac 10mg | bioscience.co.uk, take.app, vendor sites, a Bolt Pharmacy UK legal guide | Vendor pages plus a pharmacy legal page | **Low–Med** | Weak vendor competition |
| tesamorelin 20mg | Vendor pages (reta-lab, peptify), radiologykey, a Haute Living article | Vendor pages | **Low–Med** | Weak |
| nad+ 1000mg vial | take.app and vendor pages, NPR, Tru Niagen (oral supplement) | Mixed: research vials and consumer supplements | **Med** | Consumer supplement brands compete for "nad+ 1000mg". Keep "vial" in the primary |
| how to read a janoshik certificate | No relevant result. Variant "janoshik test results explained" returns spam blogs, Trustpilot, Skool | **Content gap** | **Low** | No authoritative explainer exists. This is the best opportunity for a guide |
| how to store research peptides | Sigma-Aldrich/Merck, GenScript, JPT, LifeTein, vendor help centres | Authoritative manufacturer pages | **Med–High** | Strong reagent brands. Target a long-tail angle (e.g. pre-filled pen / vial at 2–8 °C) |
| alluvi peptides / alluvi healthcare | **alluvihealthcare.co does not appear.** stonevillenc.org spam posts, freeindex profile, nabble post; "alluvi healthcare" is swamped by **Alluvium Healthcare** (US) | Brand not yet indexed | **Low** (once indexed) | See F3 |

## Findings that need owner decisions

**F1 — Alluvi take.app storefronts compete with the new site (cannibalisation and compliance).**
At least `take.app/alluvi_health`, `take.app/alluvishop` and `take.app/wwwalluvistor` (possibly
`take.app/healthcareuk`) rank for our product keywords. If these are yours:
(a) put a prominent link to the matching `alluvihealthcare.co` product page on each listing, or close them,
because they split ranking signals and can outrank the new site; and (b) **audit their copy**. A search
summary attributed dosing-style text ("2.5mg or 5mg every other day") to a BPC-157/TB-500 pen listing.
Copy like that undermines the research-use-only position across the whole brand.
→ Owner: confirm which take.app stores are yours and pick link-to-site or close.

**F2 — Avoid "retatrutide … uk" as a product primary.** That SERP belongs to UK pharmacies explaining that
retatrutide is unlicensed. Recommendation: Reta product pages target **"retatrutide 40mg"** /
**"retatrutide 20mg"** with "research peptide" phrasing, and drop the "uk" secondary. Confirm with Planner volume.

**F3 — Brand primary for `/`.** "alluvi healthcare" collides with *Alluvium Healthcare* (US).
Recommendation: keep `/` primary = **"alluvi research peptides uk"** with **"alluvi peptides"** as
the main brand secondary, and use "Alluvi Healthcare" + "research peptides" together in the title and Organization schema.

**F4 — Spam pages about Alluvi.** `stonevillenc.org` hosts several auto-generated posts naming Alluvi
(also seen for Janoshik and generic peptide terms). This is common parasite SEO, not something you did.
Log it for the D28 backlink audit. No action now, and do not disavow yet.

## Seed list for SEO-D03-1 (Keyword Planner, UK, English, last 12 months; max 10 per run)

Run 1 (head/commercial): research peptides uk · buy research peptides · peptide supplier uk · lab peptides uk ·
research peptides · peptides uk · janoshik tested peptides · pre filled peptide pen · research peptide pen · alluvi

Run 2 (products A): retatrutide 40mg · retatrutide 20mg · retatrutide research peptide · tirzepatide 40mg ·
tirzepatide research peptide · retatrutide · tirzepatide vial · reta peptide · tirz peptide · glp-3 peptide

Run 3 (products B): bpc-157 tb-500 · bpc 157 tb 500 blend · glow peptide · glow peptide blend · ghk-cu ·
mots-c · mots-c 40mg · cjc-1295 no dac · mod grf 1-29 · tesamorelin

Run 4 (products C + info): nad+ 1000mg · nad+ vial · janoshik · janoshik test results · peptide coa ·
how to store peptides · lyophilised peptide storage · fake peptides uk · peptide certificate of analysis · research use only peptides

Run 5 ("Start with a website"): one competitor URL each from bioscience.co.uk and a top take.app vendor.

> Expect Planner to suggest dosing, weight-loss or "for sale near me" terms. Download them anyway: Claude
> moves them to the Excluded list (TRACKER §8). Do not delete them before uploading.

## Part 2 (after CSVs arrive)

Parse → clean → intent → clusters → URL mapping and cannibalisation → final primary + 3–6 secondaries per URL
→ PAA per cluster → update PLAN §4 (if changed) and TRACKER §8/§9.

## Sources (SERP checks, 2026-11-28)

- research peptides uk: https://uk.trustpilot.com/review/ck-peptides.com · https://researchonline.ljmu.ac.uk/id/eprint/24600/1/Novel%20wellbeing%20and%20repair%20peptide%20use%20in%20the%20UK%20Netnographic%20findings.pdf
- retatrutide 40mg uk: https://onlinedoctor.asda.com/uk/retatrutide.html · https://onlinedoctor.superdrug.com/retatrutide.html · https://www.numan.com/weight-loss/retatrutide
- tirzepatide 40mg: https://take.app/alluvi_health/p/cmi3vbwvv000yjy04p5c59bg0 · https://take.app/wwwalluvistor/p/cmndkk7x2000o04k1xduempyh · https://www.bioscience.co.uk/product~1355038
- bpc-157 tb-500 40mg: https://take.app/alluvishop/p/cmemonkqb0005l204qtgg5uqb · https://take.app/healthcareuk/p/cmdo8z53b0042i904gzxoya10 · https://take.app/alluvi_health/p/cmi3w3qq700t2l804lycjb03i
- glow 70mg: https://take.app/glpjourn/p/cmd9lekp40006ju041rde7dio · https://lotilabs.com/product/glow-blend-70mg-ghk-cu-50mg-bpc-157-10mg-tb-500-10mg/
- mots-c: https://www.usada.org/spirit-of-sport/what-is-mots-c-peptide/ · https://reta-lab.pages.dev/products/mots-c-40mg
- cjc-1295: https://www.boltpharmacy.co.uk/guide/cjc-1295-ipamorelin-retatrutide · https://www.bioscience.co.uk/product~1039694
- tesamorelin: https://reta-lab.pages.dev/products/tesamorelin-20mg · https://radiologykey.com/tesamorelin-uk/
- nad+: https://take.app/researchpeptides/p/cmdj3v3t9000cl204tyfqw6d1 · https://www.npr.org/2026/05/11/nx-s1-5813664/nad-infusions-supplements-longevity-science
- janoshik: https://stonevillenc.org/janoshik-peptides-pro/ · https://www.skool.com/monument-method-2583/testing-janoshik-price-increases-are-material
- storage: https://www.genscript.com/peptide_storage_and_handling.html · https://www.jpt.com/blog/store-peptides/
- brand: https://www.freeindex.co.uk/profile(alluvi-healthcare)_854260.htm · https://stonevillenc.org/alluvi-peptide-pen-post/ · https://www.businesswire.com/news/home/20260224340607/en/
