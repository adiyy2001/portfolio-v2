# Verify

| Check | Result |
|---|---|
| eslint . | exit 0 |
| node --test src/*.test.mjs workers/*/index.test.mjs | 172 of 172 pass |
| first-screen.mjs on / and /en/ | covered 0 (baseline /en/ covered 2) |
| cro12-acceptance.mjs | 20 PASS, 0 FAIL |
| axe on / and /en/ | 0 violations, under24px 19 as in baseline |
| Lighthouse mobile / perf median of 3 | baseline 94 (89, 94, 95), change 95 (90, 95, 98) |
| gate.mjs with baseline | PASS on all 7 gates |
| check-seo-tags | 0 of 75 pages fail |
| new text with em dash, en dash or AI | none |

Host debt is listed in gates/GATES.md.
