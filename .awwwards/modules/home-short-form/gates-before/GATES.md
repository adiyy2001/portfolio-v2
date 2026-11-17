# Quality gates: FAIL

http://localhost:9001 | routes /,/en/ | goal lead | floor 95 | 2026-11-17T22:37:53.688Z

| Gate | Status | Detail |
|---|---|---|
| Playwright screenshots 1440 and 390, default and reduced | PASS | 8 captures, no horizontal scroll, no console errors; open .awwwards/modules/home-short-form/gates-before/shots and look at them |
| Lighthouse mobile and desktop, every category >= 95 | PASS | / mobile: 95/100/100/100 LCP 944 ms TBT 268 ms CLS 0.001 JS 395 KB / / desktop: 100/100/100/100 LCP 298 ms TBT 0 ms CLS 0 JS 395 KB / /en/ mobile: 95/100/100/100 LCP 945 ms TBT 253 ms CLS 0.003 JS 395 KB / /en/ desktop: 100/100/100/100 LCP 286 ms TBT 0 ms CLS 0 JS 395 KB |
| JSON-LD valid | FAIL | / jsonld-required: Offer price 18000 is not visible on the page; Offer price 3500 is not visible on the page; Offer price 4500 is not visible on the page; Offer price 6000 is not visible on the page; Offer price 5000 is not visible on the page; Offer price 1900 is not visible on the page / /en/ jsonld-required: Offer price 18000 is not visible on the page; Offer price 3500 is not visible on the page; Offer price 4500 is not visible on the page; Offer price 6000 is not visible on the page; Offer price 5000 is not visible on the page; Offer price 1900 is not visible on the page |
| SEO crawl | PASS | 40 checks, 3 warnings, 0 to check by hand |
| Legal checks PL/EU | FAIL | / gross-prices-b2c: net price with no gross price; B2C needs gross (Art. 3 ustawy o informowaniu o cenach), pass --b2b for a B2B only site / / no-intrusive-interstitial-on-load: largest overlay covers 100% of the phone screen on arrival / /en/ no-intrusive-interstitial-on-load: largest overlay covers 100% of the phone screen on arrival |
| WCAG 2.2 AA with axe, zero violations | FAIL | /:  under24px 19, h1 1 / /en/:  under24px 19, h1 1 |
| Reduced motion stays still at 1440 and 390, no movement, loops or autoplay | PASS | 4 captures, crossfades only |

## Warnings and manual checks
- WARN / jsonld-advice: Offer lacks recommended availability; Offer lacks recommended shippingDetails; Offer lacks recommended hasMerchantReturnPolicy
- MANUAL / jsonld-rich-results-test: run https://search.google.com/test/rich-results?url=http%3A%2F%2Flocalhost%3A9001%2F on the public URL; no public API exists
- WARN /en/ jsonld-advice: Offer lacks recommended availability; Offer lacks recommended shippingDetails; Offer lacks recommended hasMerchantReturnPolicy
- MANUAL /en/ jsonld-rich-results-test: run https://search.google.com/test/rich-results?url=http%3A%2F%2Flocalhost%3A9001%2Fen%2F on the public URL; no public API exists
- WARN site robots-training-decision: no explicit decision on AI training crawlers, see GEO in reference/cookbook/ai-search.md
- WARN / title: 73 chars
- WARN /en/ title: 68 chars
- WARN / legal-link-returns: link not found on the route
- WARN /en/ legal-link-returns: link not found on the route
- MANUAL site consent-records: Consent is logged with date, source and text version

## Host debt, present before this change
- stage signals under 4 of 6 at 1440, for the jury: / 3/6, /en/ 3/6
