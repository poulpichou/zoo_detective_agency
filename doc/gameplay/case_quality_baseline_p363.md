# ZDA case quality — developer report
**Historical reference, not current requirements.** For current rules see [gameplay.md](gameplay.md), [case_authoring.md](case_authoring.md), [case_review.md](case_review.md) and [case_review_log.md](case_review_log.md). Automated PASS is not semantic review or a family playtest.

Tested routes, not shortest travel or wall-clock time. Review findings are advisory.

| Case | Graph min J/E | Tested turns J/E | Travel legs J/E | Return visits J/E | Review flags | Validation |
|---|---:|---:|---:|---:|---:|---|
| golden-pickle-01 | 2/3 | 5/6 | 1/1 | 0/0 | 3 | PASS |
| trail-pickle-01 | 11/11 | 22/22 | 5/5 | 2/2 | 0 | PASS |
| harmonica-club-01 | 8/8 | 13/13 | 4/4 | 0/0 | 0 | PASS |
| stone-corn-01 | 9/9 | 15/15 | 3/3 | 0/0 | 0 | PASS |
| golden-banana-01 | 10/10 | 15/15 | 2/2 | 0/0 | 0 | PASS |
| magic-guitar-02 | 8/8 | 13/13 | 1/1 | 0/0 | 4 | PASS |
| golden-hat-01 | 8/8 | 20/20 | 6/6 | 4/4 | 9 | PASS |
| golden-fishy-01 | 9/9 | 26/26 | 6/6 | 4/4 | 10 | PASS |
| golden-thor-01 | 10/10 | 17/17 | 7/7 | 5/5 | 2 | PASS |
| golden-book-01 | 12/12 | 21/21 | 6/6 | 3/3 | 2 | PASS |
| golden-egg-01 | 9/9 | 22/22 | 4/4 | 2/2 | 7 | PASS |

## Review conclusions at P3.63
- All 11 cases pass. The original Golden Pickle is intentionally a short introductory case.
- The Impossible Solo, Golden Hat, Golden Fishy and Golden Egg still have early-context/pacing review flags from the prior collection model. Review individually; no automatic changes.
- Golden Hat, Golden Fishy, Golden Dinosaur Transformer and Golden Book have three or more repeated city arrivals on the tested heuristic path. For example, the Transformer replay has seven city transitions, but six are free neighboring transitions between Toyforge and Iron Mine. This does not prove these returns are mandatory; review navigation and authored guidance before making changes.
- All eight endpoints of the two explicit parallel and two alibi groups were successfully replayed first in both difficulties (16 trials). This is not exhaustive coverage of arbitrary player states.
- No blocked authored hint target or missing next target reported on these baseline replay checkpoints. Other visit orders and UI behavior still require testing.
- Regenerate full current output using `npm run case:quality -- --all`; numbers in this file are a historical snapshot.
