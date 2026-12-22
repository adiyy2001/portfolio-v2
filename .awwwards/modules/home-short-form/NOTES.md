# Notes

## Module
| Slug | Host route | Branch | Mode | Goal | Level |
|---|---|---|---|---|---|
| home-short-form | / and /en/ | design/home-short-form | auto | lead | standard |

Ambition quiet: the existing Quick component is placed once between Proof and Nudge, no new form.

## Decisions
| Phase | Decision | Reason | By |
|---|---|---|---|
| build | Quick placed between Proof and Nudge on both home pages | CRO-12, trap field and Worker unchanged | spec |
| build | hero-quote and the dock quote button target the short form id | the visitor lands on the form that is on the page | spec |
| build | the dock hides while the short form is in view | no second quote button next to the form | owner of the module |
| build | low phone fix scoped to hero--front, not hero--cli | about and moved share hero--cli | module |
| build | hero-scan sits fully above the consent banner at 375x667 | the scan teaser is visible before the consent choice, going under the banner would need a push of 150 px or more | module |
| build | cta note hidden below 700 px of window height | the hand note costs 20 px the buttons need | module |

## New tokens or components (why nothing existing fits)
| Added | Why | Where |
|---|---|---|
| hero--front modifier | scopes the low window fix to the two home pages | src/styles/global.css |

## Jury scores
Not run at ambition quiet.

## Open questions
- Nudge directly after the short form points to the full form, redundant by the spec text, left to the owner.
- Windows lower than 667 px (360x640, 320x568) not measured.
