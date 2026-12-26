# Investigation review log — persistent assistant memory (2026-12-26)
Developer only: contains spoilers. This is a working ledger, not a certification of narrative quality. Read [case_review.md](case_review.md) before reviewing. Current code base main P3.63. P3.62 revised older short cases and P3.61 revised the Transformer; P3.63 added developer quality reports but did not change stories. Technical baseline: [P3.63 report](case_quality_baseline_p363.md) (11 cases pass, 16 branch-order trials). The user reported that the prior Transformer was too short and too-precise questions could be asked before the relevant context; old playtest data is not evidence that new versions pass.
## Catalogue and review queue
The minimum below is the optimistic graph discovery lower bound (both difficulties except tutorial), not actual time or a required target. All technical results are historical P3.63 PASS; all full semantic walkthroughs and latest family-device retests are NOT RUN under the new protocol. Update rows when actual reviews are performed.
| Stable case ID | Min discoveries | Assistant review priority / particular checks |
|---|---:|---|
| golden-thor-01 | 10 | First: recheck exact alibi context, automatic deduction, original report of too-fast solution, meaningful recovery task and no gratuitous design-office returns. See preliminary review below. |
| golden-hat-01 | 8 | High: early-context/pacing flags; six replay travel legs, four returns. Review source and actual navigation. |
| golden-fishy-01 | 9 | High: early-context/pacing flags; earlier family could not find rope. Verify concrete item directions and whether returns are meaningful. |
| golden-egg-01 | 9 | High: early-context flags and earlier misleading Tropico workshop/warehouse directions. Check clue geography and exact next lead. |
| magic-guitar-02 | 8 | High: prior family found it too short; four flags. Review meaningful steps and edition compatibility. |
| golden-book-01 | 12 | Review contextual flags and frequent city returns; confirm P3.62 gates are natural. |
| golden-pickle-01 | 2/3 | Intentionally short tutorial; preserve unless family wants overhaul. Review for premature recovery and onboarding. |
| trail-pickle-01 | 11 | Recheck P3.62 length and protected treasure; original family found pickle too early. |
| harmonica-club-01 | 8 | Recheck contextual club question, item directions, repair/craft/gift and final flow. |
| stone-corn-01 | 9 | Review truth of ledger/anonymous letter and parallel collection. |
| golden-banana-01 | 10 | Review registry/silhouette match, travel/hints and corroboration. |
## Preliminary source review: Golden Dinosaur Transformer
Source inspected: src/cases/goldenThor.ts, P3.63 definition. Public name Golden Dinosaur Transformer; stable historical ID golden-thor-01. This is a partial static review of authored text/dependencies, not an actual UI or full alternate-order walkthrough. No scenario changes made in this documentation revision.
Truth: treasure was present at 10:00, missing at 10:10, only three badges admitted. The assembler hid it out of embarrassment that his prototype squeaked instead of roaring. The foundry worker and machinist have continuous independent alibis covering the entire interval. Final compartment mechanism is jammed.
| Player starting knowledge | Action and new fact | Next lead / preliminary assessment |
|---|---|---|
| Briefing says prototype inspection and restricted access | Inspect design-office blueprint: closed roster, three badge holders, exact interval | Interview badge holders; specific questions now grounded. |
| Roster known | Ask foundry worker where he was; he says he weighed ore with sorting snake | Interview snake; verifies 9:55–10:15 continuously. |
| Roster known | Ask machinist where he was; he says crystal grotto with gecko | Interview gecko; verifies 9:50–10:20. These branch prerequisites are independent. |
| Both exclusions + roster | Deduction records sole remaining badge automatically (configured) | Ask assembler for account, then confront with deduction. If account was collected already, avoid repeating. |
| Assembler account + necessary deduction | Confession gives motive, compartment number/helmet and need for gear + rope | Component workshop and mining equipment stall are named in repair hint; actual availability/UI still to verify. |
| Confession and resources | Repair latch; inspect finished models; treasure recovered | Legal accusation and victory still need real flow walkthrough. |
Early optional records: failed prototype label (public, motive hint only), compartment plan (numbered storage without treasure location), generic spring repair label (harmless note). Re-evaluate whether producer label/optional motive focus makes culprit too obvious, and whether plan explicitly singles out compartment 4 before confession without a plausible reason. These are review questions, not established bugs. Exact early hint visibility, branch interleaving, item source visibility, and finale are NOT RUN under new protocol. No extra design-office visit should be mandatory merely to read a plan already superseded by confession. Automated baseline had two review flags and five repeated arrivals (mostly free neighboring transitions); does not show forced backtracking. Next: complete semantic walkthrough including optional paths and real guidance, then revise only justified issues.
## Cross-case family feedback to retain
- Prior overly sequential gating blocked children; then over-opening information made cases too short. Correct solution is contextual early collection, not universal availability or universal gating. Information persists in backpack; missions track progress in notebook.
- Children want varied natural dialogue, explicit Junior cues, coherent thanks/leave/accuse/victory, clear item directions. An exact question must not presume later knowledge. Avoid unexplained return visits and arbitrary trigger points.
- Family tests actual enjoyment, comprehension, speech and phone UI; assistant owns story review and developer tests. Do not ask family to run catalogue audit routinely.
