# Welding Theory — rules for any coding agent (Ue, ChatGPT, anyone)

Owner's words (2026-12-15): "We need this website to be super efficient I don't want to use a bunch of data stupidly."
That means **GitHub repo storage first**, page weight second. This repo is 331 KB total — keep it that way.
(The gibbs-capital repo ballooned to 444 MB with MP3s/clips. Never repeat that here.)

## Repo storage discipline (the main rule)
- **Keep the whole repo under a few MB.** Currently ~331 KB. If a commit would push it past ~5 MB, stop and ask the owner.
- **Never commit big binaries**: no audio, no video, no zip files, no raw photos. Media lives elsewhere or not at all.
- **Never embed base64 media in HTML.** No data-URI images/audio. Ever.
- **Product photos stay external hotlinks** (seller/CDN URLs in the data). Never download product photos into this repo.
- **Compress any image before commit**: resize to display size, WebP, quality ~80. Logo header is `logo-small.webp` (192px, ~7 KB). The original `logo.webp` stays for the install icon only — don't add more copies or sizes.
- **One small HTML file per page** (`index.html`, `preview.html`). No frameworks, no build step, no node_modules, no vendored libraries.
- **Delete replaced files; don't stack versions.** No `preview-v2.html`, `old.html`, `backup.html` in the repo. Git history is the backup.
- **Every publish adds git-history blobs forever** (delete + re-upload included). Small files = small history. Don't publish 20 times a day for trivia; batch changes.

## Page weight (visitor data)
- Budget: HTML < 50 KB, total first load < 300 KB.
- Thumbnail images only: rewrite CDN URLs to ~120px (`&width=120` Shopify, `s-l140` eBay, `stencil/160w` BigCommerce, `odnWidth=120` Walmart, `width=120&height=120` Harbor Freight). Never load a full-size photo into a 48px thumb. Verify a rewritten URL returns 200 before committing it; if unsure, keep the original.
- Every product `<img>`: `loading="lazy" decoding="async" width="48" height="48"`.
- No webfonts (system fonts only), no trackers, no analytics scripts, no external JS/CSS files.

## Content rules
- **Preview gate:** new work goes to `preview.html` only. Never overwrite live `index.html` until the owner says go.
- **Brand-name-only:** the owner's personal name never appears in page text (byline, footer, Truth Log). "Welding Theory" only.
- **No hand wire brushes.** Owner ruling 2026-12-15: "I don't care about hand wire brushes they're useless." Never re-add that bucket. Wire wheels/stringer wheels are fine.
- Every board row needs a working Buy link + seller product photo; no link = not listed.
- Test at phone width (~390px) before publishing; buckets must not squeeze or overlap.
- Logo animation: one-shot spark circling the emblem rim on open, then settle. No loop, no shine/filter sweep.

## GRITGRADE product research — every new search and price refresh

Compare what the buyer pays for the requested quantity. Before selecting any price winner, run `node compare.mjs quotes.json` on all qualifying offers. Keep quotes local. The calculator uses the same orderCost function as preview.html. Preserve it during future edits. Do not publish a new or refreshed offer without its cost review. Existing unverified listings need a fresh check before reuse.

1. Match specs, condition, quantity, usable units, delivery method, destination and date. Default to Millington, MI 48746 for shop comparisons unless a different destination is supplied. Use only a ZIP, never a street address in public data. Separate pickup, delivery, bulk and membership offers. Show minimum spend and total outlay. Never add unrelated goods to qualify for free shipping.
2. Check the exact seller cart or a documented quote without ordering. Record merchandise subtotal for all packs, guaranteed immediate discounts, shipping or freight, all required fees (including handling, hazardous materials, liftgate, deposits and duties), and actual tax. Use each charge once. Show future rebates separately. Record zero only when confirmed. If required charges are unknown, leave them missing and exclude the quote from price claims.
3. Order total = items − discounts + shipping + required fees + tax. Match the checkout total to the cent. Divide by usable units across all packs. Compare unrounded costs and round only for display. Keep purchase popularity and quality picks separate from price rankings.
4. Prefer checkout tax. If unavailable in Michigan, estimate 6% only on a documented taxable base after applicable discounts. Check shipping treatment and exemptions. Do not assume all shipping is taxable or excluded. Zero tax collected does not establish exemption. Flag potential use tax for review. Never label estimates checked. See https://www.michigan.gov/taxes/business-taxes/sales-use-tax/delivery-and-installation-charges and https://www.michigan.gov/taxes/business-taxes/sales-use-tax .
5. Save a JSON array with one object per seller. All amounts are integer cents. Fictional test example for four pairs:
```json
[{"seller":"Example","source":"https://example.org/offer","spec":"50XL new","unit":"pair","units":4,"order":"bulk","minimum":7501,"minUnits":1,"condition":"Free shipping over $75. Four pairs cost $95.96 before tax.","zip":"48746","state":"MI","mode":"delivery","date":"2026-12-21","item":9596,"discount":0,"shipping":0,"fees":0,"tax":576,"checkout":10172,"evidence":"Example only. Four pairs cover the free shipping minimum."}]
```
For estimates omit tax and checkout and supply taxable in cents. For pickup use mode "pickup". Document pack math, shipping threshold, quote basis and eligibility in evidence. Never include private checkout links or customer data. Attach the reviewed object as each row's quote in preview.html, with a matching unit and product link. Never reuse an old quote after changing seller, pack, destination or price. No confirmed cost ranking on incomplete, estimated or mismatched comparisons. Never restore Truth Logs.

### Single order first
Always research one smallest purchasable pack by itself first, including its own shipping. Show its actual cost before the bulk alternative. Run single, bulk and mixed-cart comparisons separately. Use order "single" for one pack, "bulk" for multiple packs, or "combined" for unrelated items in a cart. Combined offers never get a standalone total. Set minimum to the applicable merchandise threshold in cents (0 if confirmed none, add one cent for strictly greater than), and minUnits to the minimum qualifying unit count. Use the discounted merchandise subtotal. Do not count tax or shipping toward the threshold.
Under the item, put the actual seller threshold and quantity in condition, in plain words. Include any login, membership or code and whether one pack clears it. Mention the smallest qualifying pack count, spend and savings only if supported. If the solo charge is unknown, say so. Keep the solo quote primary and put the optional deal in the note. Avoid calling a bulk or add-on deal the cheapest single purchase. Check current terms before updating historical notes.

### Coupon checks
Check public seller promotions and product pages on every refresh. Match the exact SKU, region, pack and seller. Never publish a private, single-use or personalized code. A coupon aggregator alone is insufficient. Record restrictions, stacking, exclusions, shipping threshold and expiry. Keep ordinary and qualifying orders separate. Do not buy extra goods just to reach a minimum.
Use row.offer for a seller-listed code only, with code, terms, source, checked (ISO timestamp with offset), and expires when known. This never changes the listed cost. Remove rejected offers immediately. Listings age out after seven days.
Only use quote.coupon for codes actually applied to an identical cart, with the same fields plus status "tested" and before (checkout cents without the code). Capture both final totals with tax and fees, note any lost promotions, and use the after-code shipping and discount fields once. Record cart evidence in quote.evidence. Use the better final total and keep an undiscounted regular price as fallback. No purchase. Recheck within 24 hours for any price claim. Do not substitute a test on a different cart or an estimated tax calculation.
