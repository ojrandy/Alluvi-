# SEO-D05-2 · Product copy batch A: Retatrutide 40mg, Retatrutide 20mg, Tirzepatide 40mg

> Status: **CHANGES**: re-approval needed. Approved 2026-11-28, then **corrected the same day** after Claude read the certificate images: the purity and content figures were the best single sample and a calculated mg value, now shown as the full Janoshik range across all samples. Ships in SEO-D08-1.
> Titles, metas and H1s come from the approved [SEO-D04-1 matrix](SEO-D04-1-metadata-matrix.md) and are repeated here unchanged.
> Also closes D01 audit item **#17**: the pen is described as the sealed **storage and supply format**, never as something to use.
> Checks (script): see "Self-check" at the end.
>
> ⚠️ **Blocked by C-IMG (2026-11-28):** the product photos (box, pen, opened box) show "Solution for injection", "For subcutaneous injection only", "4 doses of 10 mg", a dosage-guide booklet and needles. This copy must not ship next to those images. See TRACKER §9.

## Where this renders (implementation notes for D08-1)

- **Short description** → `shortDescription` in `content/products.json`. It renders above the price and cart (`product-view.tsx`, `p.description` today) and feeds the Product JSON-LD `description`.
- **Long description** → `description`. **Move it below the fold**: a new "About this product" section after Lab analysis / Package contents, so 400+ words don't push Add to cart down on mobile. Above the cart, show the short description instead.
- **FAQ** → new `faq: {q, a}[]` field, rendered as an accordion at the end of the long description. Plus `FAQPage` JSON-LD. Google rarely shows FAQ rich results for shops now, but the markup is harmless and helps AI answers.
- **Alt text** → `images[].alt`.
- **Specs table** → already rendered from `specs` by `LabAnalysis`. No change: the values below are restated from products.json for review only.
- `name` stays unchanged (cart, orders, emails). H1 comes from a new `h1` field (D04-1).
- Links to `/research/<compound>` stay hidden until that guide is live (D12-1). Until then, render the sentence without a link.

---

## 1. Retatrutide 40mg

```yaml
---
task: SEO-D05-2
status: CHANGES
url: /product/retatrutide-40mg
primary_keyword: retatrutide 40mg
secondary_keywords: [retatrutide research peptide 40mg, retatrutide 40mg pen, retatrutide research pen]
search_intent: transactional
title: "Retatrutide 40mg Research Peptide Pen | Alluvi"
meta_description: "Retatrutide 40mg in a pre-filled research pen with a Janoshik certificate of analysis for the batch. Tracked UK cold-chain delivery. For lab research only."
h1: "Retatrutide 40mg pre-filled research pen"
word_count: see self-check
internal_links_out: [/product/retatrutide-20mg, /research/retatrutide, /research/how-to-read-a-janoshik-coa, /policies/shipping-policy, /spot-a-fake, /contact]
sources: [content/products.json#retatrutide-40mg, src/lib/certificates.ts#retatrutide-40mg, content/pages/shipping-policy.md, content/pages/refund-policy.md, content/pages/press-release.md §8, "[1] Coskun T, et al. Cell Metab. 2022;34(9):1234-1247. doi:10.1016/j.cmet.2022.07.013"]
notes_for_owner: "CORRECTED 2026-11-28 after reading the certificate image: Janoshik tested 3 samples (purity 99.833 / 99.766 / 99.023 %; 16.62 / 16.46 / 16.62 mg/ml). The copy now shows the full range. The mg content is our calculation (concentration × 2.6 ml), labelled as such."
---
```

### Short description (above the fold)

Retatrutide 40mg supplied in a sealed, pre-filled research pen for laboratory R&D. Janoshik Analytical tested three samples from batch RT9264BUG at 99.02–99.83% purity, and the certificate is linked on this page. Cold-chain packed and sent tracked within the UK. For laboratory research use only. Not for human consumption.

### Long description

## Retatrutide 40mg overview

This listing is Retatrutide 40mg in Alluvi's pre-filled research pen format. The pen is a sealed container: the compound is already in solution inside it, so the batch reaches your lab in the same closed format it was tested in. It is the higher of our two Retatrutide strengths. If your work needs half the quantity per unit, see [Retatrutide 20mg](/product/retatrutide-20mg).

Each unit ships with a research information sheet and is supplied strictly for in vitro and laboratory work.

## Specifications

| Field | Value |
|---|---|
| Compound | Retatrutide |
| Labelled amount | 40mg |
| Concentration (Janoshik, 3 samples) | 16.46–16.62 mg/ml |
| Fill volume | 2.6 ml |
| Calculated content (concentration × fill) | ≈ 43 mg |
| Purity (Janoshik, 3 samples) | 99.02–99.83% |
| Batch | RT9264BUG |
| Date analysed | 05 Oct 2026 |
| Format | Pre-filled, sealed research pen |

## Quality and testing

The batch was sent to Janoshik Analytical, an independent testing laboratory. Report #239742 covers three samples from this batch, with purity between 99.02% and 99.83% and a Retatrutide concentration of 16.46–16.62 mg/ml. Janoshik also ran heavy metal screening, LCMS screening and a sterility test on this kit; each report is listed under Lab analysis on this page.

To check a report yourself, compare the batch number on your pen with the one on the certificate. Our guide [how to read a Janoshik certificate](/research/how-to-read-a-janoshik-coa) explains each field. To check that a product is genuine, see [Spot a fake](/spot-a-fake).

## Storage and handling (laboratory)

Keep the sealed pen refrigerated at 2–8 °C. It is packed and shipped in that range. A product that has not been kept refrigerated is not eligible for return under our [refund policy](/policies/refund-policy). Keep it in its original packaging until your work begins.

## What's in the package

- 1 × pre-filled research pen containing 40mg Retatrutide
- 1 × research information sheet

## Research-use terms

Retatrutide 40mg is sold only for in vitro experiments and laboratory analysis. It must not be used in clinical trials involving humans, given to humans as part of any experiment or investigation, or supplied to another party for human investigational use. These terms appear on every Alluvi product and in the information sheet in the box. Alluvi supplies research compounds for institutional and analytical use, and sells only through its own website and official Telegram and WhatsApp channels.

## Research context

Retatrutide (LY3437943) is a single peptide that acts on three receptors: GIP, GLP-1 and glucagon. Its discovery and receptor pharmacology were described by Coskun and colleagues in 2022 [1]. Our [Retatrutide research overview](/research/retatrutide) summarises the published studies.

[1] Coskun T, et al. *Cell Metabolism*. 2022;34(9):1234–1247. doi:10.1016/j.cmet.2022.07.013

### FAQ

**How quickly will my order arrive?**
Orders placed and paid for before 3pm UK time on a working day are usually dispatched the same day. UK orders are typically delivered the next working day after dispatch, by a tracked and signed-for courier. Full details are in our [shipping policy](/policies/shipping-policy).

**How should Retatrutide 40mg be stored in the lab?**
Store the sealed pen refrigerated at 2–8 °C, in its original packaging. That is the range it is packed and shipped in. Products that have not been kept refrigerated cannot be returned.

**How can I verify this batch?**
Match the batch number on your pen (RT9264BUG) to the Janoshik certificate linked on this page, report #239742. Each pack also carries a UV authenticity mark. If you bought from anyone other than Alluvi, send us photos through [Spot a fake](/spot-a-fake).

**What purity documentation is available?**
Janoshik's purity test recorded 99.02–99.83% across three samples from this batch (analysed 05 Oct 2026). Heavy metal, LCMS and sterility screening reports are also listed under Lab analysis. If you need a copy for your records, [contact us](/contact).

### Image alt text

| Image | Alt text |
|---|---|
| reta40front.jpg (main) | Retatrutide 40mg research peptide pen box, front view with Alluvi label and batch details |
| reta40pen.jpg | Alluvi Retatrutide 40mg pre-filled research pen removed from its box |
| reta40open.jpg | Opened Retatrutide 40mg pack showing the sealed pen and research information sheet |
| reta40uv.jpg | Retatrutide 40mg packaging under UV light showing the Alluvi authenticity mark |

### Product JSON-LD additions

```json
{
  "sku": "retatrutide-40mg",
  "brand": { "@type": "Brand", "name": "Alluvi" },
  "additionalProperty": [
    { "@type": "PropertyValue", "name": "Strength", "value": "40", "unitCode": "MGM" },
    { "@type": "PropertyValue", "name": "Purity, Janoshik #239742 (3 samples)", "value": "99.02–99.83%" },
    { "@type": "PropertyValue", "name": "Batch", "value": "RT9264BUG" }
  ],
  "offers": {
    "shippingDetails": {
      "@type": "OfferShippingDetails",
      "shippingDestination": { "@type": "DefinedRegion", "addressCountry": "GB" },
      "deliveryTime": {
        "@type": "ShippingDeliveryTime",
        "cutoffTime": "15:00:00+00:00",
        "handlingTime": { "@type": "QuantitativeValue", "minValue": 0, "maxValue": 1, "unitCode": "DAY" },
        "transitTime": { "@type": "QuantitativeValue", "minValue": 1, "maxValue": 1, "unitCode": "DAY" }
      }
    },
    "hasMerchantReturnPolicy": "(existing MERCHANT_RETURN_POLICY: 7 days, by mail, customer pays)"
  }
}
```
No `mpn`/`gtin`: none exists, so none is invented. `shippingRate` is left out until the shipping price is confirmed from checkout config (D08-1 reads it from code).

---

## 2. Retatrutide 20mg

```yaml
---
task: SEO-D05-2
status: CHANGES
url: /product/retatrutide-20mg
primary_keyword: retatrutide 20mg
secondary_keywords: [retatrutide research peptide 20mg, retatrutide 20mg pen]
search_intent: transactional
title: "Retatrutide 20mg Research Peptide Pen | Alluvi"
meta_description: "Retatrutide 20mg supplied in a pre-filled research pen, Janoshik-tested with the batch certificate available. Tracked UK delivery. Laboratory use only."
h1: "Retatrutide 20mg pre-filled research pen"
word_count: see self-check
internal_links_out: [/product/retatrutide-40mg, /research/retatrutide, /research/how-to-read-a-janoshik-coa, /policies/shipping-policy, /spot-a-fake, /contact]
sources: [content/products.json#retatrutide-20mg, src/lib/certificates.ts#retatrutide-20mg, content/pages/shipping-policy.md, content/pages/refund-policy.md, content/pages/press-release.md §8, "[1] Coskun T, et al. Cell Metab. 2022;34(9):1234-1247. doi:10.1016/j.cmet.2022.07.013"]
notes_for_owner: "This kit has three Janoshik reports (purity, heavy metals, sterility). There is no LCMS report for the 20mg, so the copy does not mention one."
---
```

### Short description (above the fold)

Retatrutide 20mg is our lower-strength Retatrutide, in a sealed pre-filled research pen for lab R&D. Janoshik Analytical tested two samples of batch AR1721TRT at 99.66–99.84% purity, and its certificate is linked below. Shipped tracked across the UK in cold-chain packaging. For laboratory research use only. Not for human consumption.

### Long description

## About Retatrutide 20mg

Retatrutide 20mg holds half the labelled quantity of our 40mg version in the same sealed pen format. Janoshik measured 8.32–8.48 mg/ml across its 2.6 ml fill. It suits smaller study sets, pilot runs or method checks, where a larger unit would leave material unused. For bigger runs, the [40mg Retatrutide pen](/product/retatrutide-40mg) carries double the quantity in the same fill volume.

The pen arrives pre-filled and closed, so the material you receive is in the format Janoshik tested.

## Specifications

| Field | Value |
|---|---|
| Compound | Retatrutide |
| Labelled amount | 20mg |
| Concentration (Janoshik, 2 samples) | 8.32–8.48 mg/ml |
| Fill volume | 2.6 ml |
| Calculated content (concentration × fill) | ≈ 22 mg |
| Purity (Janoshik, 2 samples) | 99.66–99.84% |
| Batch | AR1721TRT |
| Date analysed | 05 Oct 2026 |
| Format | Pre-filled, sealed research pen |

## Independent testing for this batch

Janoshik Analytical issued report #239743 for batch AR1721TRT. It covers two samples: purity 99.84% and 99.66%, concentration 8.48 and 8.32 mg/ml. Two further Janoshik reports cover this kit: heavy metal screening and a sterility test. You will find all three under Lab analysis.

Not sure what each line on a certificate means? Read [how to read a Janoshik certificate](/research/how-to-read-a-janoshik-coa). Bought from a third party? Check it on our [Spot a fake](/spot-a-fake) page.

## Keeping it in the lab

The 20mg pen should stay in a fridge at 2–8 °C, which is also how we pack and ship it. Leave it sealed in its box until it is needed. Our [refund policy](/policies/refund-policy) excludes products that have not been kept refrigerated.

## Box contents

- One sealed pre-filled research pen, 20mg Retatrutide
- One research information sheet

## Supplied for research only

The 20mg pen is restricted to in vitro and analytical laboratory work. Our mandatory disclaimer rules out three things: use in human clinical trials, giving it to people as part of an experiment or investigation, and passing it on to anyone else for human investigational use. Buying through Alluvi's official channels (this website, or our listed Telegram and WhatsApp accounts) also means you receive the documented batch shown on this page, not a resold or repackaged unit.

## Background reading

Retatrutide, also known by its development code LY3437943, was first characterised as an agonist at the GIP, GLP-1 and glucagon receptors [1]. The [Retatrutide research guide](/research/retatrutide) covers what has been published since.

[1] Coskun T, et al. *Cell Metabolism*. 2022;34(9):1234–1247. doi:10.1016/j.cmet.2022.07.013

### FAQ

**When will a 20mg order be dispatched?**
If you order and pay before 3pm UK time on a working day, we usually dispatch the same day. Later orders, and orders on weekends or public holidays, go out the next working day. UK delivery is tracked and typically arrives the next working day. See our [shipping policy](/policies/shipping-policy).

**What storage does the 20mg pen need?**
A fridge at 2–8 °C, sealed and in its box. That matches the cold-chain range we ship in. Please note that a pen that has not been refrigerated cannot be returned.

**How do I confirm my pen matches the certificate?**
Check that the batch number on your pen reads AR1721TRT, the same batch as Janoshik report #239743. Then look for the UV authenticity mark on the packaging. If anything does not match, contact us through [Spot a fake](/spot-a-fake).

**Which test reports come with this batch?**
Three Janoshik reports: purity (99.66–99.84% across two samples, analysed 05 Oct 2026), heavy metal screening and sterility. They are listed under Lab analysis. [Contact us](/contact) if you need copies for your lab records.

### Image alt text

| Image | Alt text |
|---|---|
| reta20front.jpg (main) | Retatrutide 20mg research peptide pen pack, front of box with Alluvi branding |
| reta20pen.jpg | Close-up of the Alluvi Retatrutide 20mg pre-filled research pen |
| reta20open.jpg | Retatrutide 20mg box opened to show the sealed pen and information sheet |
| reta20uv.jpg | Alluvi UV security mark glowing on the Retatrutide 20mg box |

### Product JSON-LD additions

Same structure as Retatrutide 40mg, with `"sku": "retatrutide-20mg"`, Strength `20`, Purity `"99.66–99.84%"` (Janoshik #239743, 2 samples), Batch `"AR1721TRT"`.

---

## 3. Tirzepatide 40mg

```yaml
---
task: SEO-D05-2
status: CHANGES
url: /product/tirzepatide-40mg
primary_keyword: tirzepatide 40mg research peptide
secondary_keywords: [tirzepatide 40mg, tirzepatide 40mg pen, tirzepatide research grade]
search_intent: transactional
title: "Tirzepatide 40mg Research Peptide Pen | Alluvi"
meta_description: "Tirzepatide 40mg research peptide in a pre-filled pen, with a Janoshik certificate for the batch. Cold-chain, tracked UK delivery. For laboratory use only."
h1: "Tirzepatide 40mg pre-filled research pen"
word_count: see self-check
internal_links_out: [/product/retatrutide-40mg, /research/tirzepatide, /research/how-to-read-a-janoshik-coa, /policies/shipping-policy, /spot-a-fake, /contact]
sources: [content/products.json#tirzepatide-40mg, src/lib/certificates.ts#tirzepatide-40mg, content/pages/shipping-policy.md, content/pages/refund-policy.md, content/pages/press-release.md §8, "[1] Coskun T, et al. Mol Metab. 2018;18:3-14. doi:10.1016/j.molmet.2018.09.009"]
notes_for_owner: "No reference to any licensed tirzepatide medicine (prompt constraint). The research-context citation is the original discovery paper."
---
```

### Short description (above the fold)

Tirzepatide 40mg research peptide, supplied pre-filled in a sealed research pen for laboratory R&D. Janoshik Analytical tested two samples of batch BT3426LAM at 99.79–99.82% purity; the certificate is linked on this page. Cold-chain packed, tracked UK delivery. For laboratory research use only. Not for human consumption.

### Long description

## Tirzepatide 40mg overview

Tirzepatide 40mg comes in Alluvi's sealed, pre-filled research pen: 3 ml of solution, measured by Janoshik at 13.22–13.35 mg/ml, closed at filling and tested in that format. It is supplied for in vitro and laboratory R&D only, with a research information sheet in every box. Its 3 ml fill is larger than the 2.6 ml used in our Retatrutide pens, which is why the concentration is lower for the same 40mg label.

For comparison work, see [Retatrutide 40mg](/product/retatrutide-40mg), which also acts on the glucagon receptor.

## Specifications

| Field | Value |
|---|---|
| Compound | Tirzepatide |
| Labelled amount | 40mg |
| Concentration (Janoshik, 2 samples) | 13.22–13.35 mg/ml |
| Fill volume | 3 ml |
| Calculated content (concentration × fill) | ≈ 40 mg |
| Purity (Janoshik, 2 samples) | 99.79–99.82% |
| Batch | BT3426LAM |
| Date analysed | 05 Oct 2026 |
| Format | Pre-filled, sealed research pen |

## Quality and testing

Batch BT3426LAM was tested by Janoshik Analytical under report #239744: two samples, with purity of 99.82% and 99.79% and concentrations of 13.35 and 13.22 mg/ml. Janoshik notes that purity covers peptide peaks only. The kit has four Janoshik reports in total: purity, heavy metal screening, LCMS screening and sterility. All four are listed under Lab analysis.

The batch number is printed on the pen and on the certificate, so the two can be matched. Our [Janoshik certificate guide](/research/how-to-read-a-janoshik-coa) walks through each section of a report, and [Spot a fake](/spot-a-fake) explains how to check you have a genuine Alluvi product.

## Storage and handling (laboratory)

Refrigerate at 2–8 °C, the same range used for packing and shipping. Keep the pen sealed in its outer box until your study begins. Under our [refund policy](/policies/refund-policy), items that were not kept refrigerated cannot be returned.

## What's in the package

- 1 × pre-filled research pen, 40mg Tirzepatide
- 1 × research information sheet

## Research-use terms

This product is for in vitro experiments and laboratory analysis only. It cannot be used in clinical trials involving humans, given to humans in any experiment or investigation, or supplied to a third party for human investigational use. The same terms are printed in the research information sheet. Alluvi sells only through alluvihealthcare.co and its official Telegram and WhatsApp channels, so every unit can be traced back to its tested batch.

## Research context

Tirzepatide (LY3298176) is a dual agonist of the GIP and GLP-1 receptors. Its design and receptor pharmacology were first reported by Coskun and colleagues in 2018 [1]. Our [Tirzepatide research overview](/research/tirzepatide) summarises the published work.

[1] Coskun T, et al. *Molecular Metabolism*. 2018;18:3–14. doi:10.1016/j.molmet.2018.09.009

### FAQ

**How long does UK delivery take?**
Orders paid before 3pm UK time on a working day are normally dispatched that day. UK delivery is typically the next working day after dispatch, using a tracked, signed-for courier such as Royal Mail, DPD or UPS. Read the [shipping policy](/policies/shipping-policy) for details.

**How do I store Tirzepatide 40mg?**
In a lab fridge at 2–8 °C, sealed in its box. We pack and ship it in the same range. Pens that were not kept refrigerated are not eligible for return.

**How can I verify the batch?**
The pen should show batch BT3426LAM, which matches Janoshik report #239744 on this page. The box also carries a UV authenticity mark. If you are unsure about a product bought elsewhere, use [Spot a fake](/spot-a-fake).

**What documentation comes with it?**
Four Janoshik reports: purity (99.79–99.82% across two samples, analysed 05 Oct 2026), heavy metal screening, LCMS screening and sterility testing. They are listed under Lab analysis, and you can [contact us](/contact) for copies.

### Image alt text

| Image | Alt text |
|---|---|
| trizyfront.jpg (main) | Tirzepatide 40mg research peptide pen box, front view with Alluvi label |
| trizypen.jpg | Alluvi Tirzepatide 40mg pre-filled research pen out of its packaging |
| trizyopen.jpg | Open Tirzepatide 40mg box with the sealed pen and research information sheet |
| trizyuv.jpg | Tirzepatide 40mg box under UV light revealing the Alluvi authenticity mark |

### Product JSON-LD additions

Same structure as Retatrutide 40mg, with `"sku": "tirzepatide-40mg"`, Strength `40`, Purity `"99.79–99.82%"` (Janoshik #239744, 2 samples), Batch `"BT3426LAM"`.

---

## Self-check (RULES-SEO)

- **Retatrutide 40mg**: short 49 words (40–60) · long 385 words excl. tables (350–550) · primary in first 100 words: yes · in an H2: yes · main-image alt has keyword: yes · alt lengths [89, 68, 82, 78] (≤125) · banned-term hits: 0
- **Retatrutide 20mg**: short 50 words (40–60) · long 353 words excl. tables (350–550) · primary in first 100 words: yes · in an H2: yes · main-image alt has keyword: yes · alt lengths [77, 63, 72, 59] (≤125) · banned-term hits: 0
- **Tirzepatide 40mg**: short 47 words (40–60) · long 378 words excl. tables (350–550) · primary in first 100 words: yes · in an H2: yes · main-image alt has keyword: yes · alt lengths [71, 68, 76, 74] (≤125) · banned-term hits: 0
- **Retatrutide 40mg vs 20mg**: shared 5-word sequences 5% → unique text ≈ 95% (target ≥ 70%)

- **Retatrutide 20mg**: short 47 words (40–60) · long 354 words excl. tables (350–550) · primary in first 100 words: yes · in an H2: yes · main-image alt has keyword: yes · alt lengths [77, 63, 72, 59] (≤125) · banned-term hits: 0

- **Tirzepatide 40mg**: short 51 words (40–60) · long 361 words excl. tables (350–550) · primary in first 100 words: yes · in an H2: yes · main-image alt has keyword: yes · alt lengths [71, 68, 76, 74] (≤125) · banned-term hits: 0

- **Retatrutide 40mg vs 20mg**: shared 5-word sequences 5% → unique text ≈ 95% (target ≥ 70%)

Changes made for compliance and truth while drafting:
- The pen is described only as the sealed storage and supply format. There are no usage or handling steps for the pen itself (D01 #17).
- Removed "away from direct light" storage advice: it is not in our policies or certificates, so it is unsourced.
- Removed "labs often choose…" and "researchers often…": unverifiable.
- "administered" (in the research-use terms) reworded to "given to humans", so the copy never uses administration language.
- No reference to licensed tirzepatide or retatrutide medicines, outcomes or comparisons with them.
- No `mpn`/`gtin` and no `shippingRate`: no real values exist yet.

Readability: short sentences, about grade 9 (estimated, not measured with a tool). DOIs verified 2026-11-28 via doi.org and Crossref: both resolve to the cited papers. Paper titles are left out on purpose because they contain clinical-outcome wording; journal, volume and pages are enough for the citation.
