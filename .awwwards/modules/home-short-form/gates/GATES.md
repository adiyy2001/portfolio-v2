# Quality gates: PASS

http://localhost:9000 | routes /,/en/ | goal lead | floor 95 | 2026-11-17T22:45:13.203Z

| Gate | Status | Detail |
|---|---|---|
| Playwright screenshots 1440 and 390, default and reduced | PASS | 8 captures, no horizontal scroll, no console errors; open .awwwards/modules/home-short-form/gates/shots and look at them |
| Lighthouse mobile and desktop, every category >= 95 or within 2 points of the baseline | PASS | / mobile: 93/100/100/100 LCP 967 ms TBT 320 ms CLS 0.001 JS 395 KB / / desktop: 100/100/100/100 LCP 310 ms TBT 0 ms CLS 0 JS 395 KB / /en/ mobile: 95/100/100/100 LCP 945 ms TBT 251 ms CLS 0.003 JS 395 KB / /en/ desktop: 100/100/100/100 LCP 286 ms TBT 0 ms CLS 0 JS 395 KB |
| JSON-LD valid | PASS |  |
| SEO crawl | PASS | 40 checks, 3 warnings, 0 to check by hand |
| Legal checks PL/EU | PASS |  |
| WCAG 2.2 AA with axe, nothing worse than the baseline | PASS | 2 route(s) clean; axe finds only part of WCAG, the a11y verifier covers the rest |
| Reduced motion stays still at 1440 and 390, nothing new against the baseline | PASS | 4 captures, crossfades only |

## Warnings and manual checks
- WARN / jsonld-advice: Offer lacks recommended availability; Offer lacks recommended shippingDetails; Offer lacks recommended hasMerchantReturnPolicy
- MANUAL / jsonld-rich-results-test: run https://search.google.com/test/rich-results?url=http%3A%2F%2Flocalhost%3A9000%2F on the public URL; no public API exists
- WARN /en/ jsonld-advice: Offer lacks recommended availability; Offer lacks recommended shippingDetails; Offer lacks recommended hasMerchantReturnPolicy
- MANUAL /en/ jsonld-rich-results-test: run https://search.google.com/test/rich-results?url=http%3A%2F%2Flocalhost%3A9000%2Fen%2F on the public URL; no public API exists
- WARN site robots-training-decision: no explicit decision on AI training crawlers, see GEO in reference/cookbook/ai-search.md
- WARN / title: 73 chars
- WARN /en/ title: 68 chars
- WARN / legal-link-returns: link not found on the route
- WARN /en/ consent-no-tracking-before-choice: tracker requests before consent, allowed only in a denied consent state: www.googletagmanager.com
- WARN /en/ legal-link-returns: link not found on the route
- MANUAL site consent-records: Consent is logged with date, source and text version

## Host debt, present before this change
- / mobile: 93/100/100/100 under 95, no worse than the baseline
- / jsonld-required: Offer price 18000 is not visible on the page; Offer price 3500 is not visible on the page; Offer price 4500 is not visible on the page; Offer price 6000 is not visible on the page; Offer price 5000 is not visible on the page; Offer price 1900 is not visible on the page
- /en/ jsonld-required: Offer price 18000 is not visible on the page; Offer price 3500 is not visible on the page; Offer price 4500 is not visible on the page; Offer price 6000 is not visible on the page; Offer price 5000 is not visible on the page; Offer price 1900 is not visible on the page
- / gross-prices-b2c: net price with no gross price; B2C needs gross (Art. 3 ustawy o informowaniu o cenach), pass --b2b for a B2B only site
- / no-intrusive-interstitial-on-load: largest overlay covers 100% of the phone screen on arrival
- /en/ no-intrusive-interstitial-on-load: largest overlay covers 100% of the phone screen on arrival
- /:  under24px 19, h1 1
- /en/:  under24px 19, h1 1
- stage signals under 4 of 6 at 1440, for the jury: / 3/6, /en/ 3/6
