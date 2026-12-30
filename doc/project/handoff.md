# Zoo Detective Agency — continuation guide (P3.65, 2026-12-30)
Read this first in a new conversation. The family (Oscar, Basile, parents) owns the game's creative direction; implement and organize their choices, do not silently redefine them. Current documents override historical release notes. User works in French, repo code/docs/commits in English.
## Read in this order — required on every fresh session
1. Fetch actual GitHub HEAD; read this file, [project_status.md](project_status.md), [gameplay.md](../gameplay/gameplay.md), [roadmap.md](roadmap.md) and [ai_interactions.md](ai_interactions.md). Do not rely on chat memory or an older ZIP.
2. For investigation work, read [case_authoring.md](../gameplay/case_authoring.md), [case_review.md](../gameplay/case_review.md), [case_review_log.md](../gameplay/case_review_log.md), [mission_types.md](../gameplay/mission_types.md) and [items.md](../gameplay/items.md). Inspect current case definitions, world records and assets. Read applicable [architecture](architecture.md), [frontend](../frontend/frontend.md) and [mobile beta](../frontend/mobile-beta.md) constraints.
3. For world/art work read applicable [world](../design/world.md), [world consolidation](../design/world-consolidation.md), [style](../design/style.md), [assets](../design/assets.md), [landscape art](../design/landscape-art.md), [3D atlas](../frontend/atlas-3d-world.md) and city-specific docs; inspect actual art. Do not treat provisional locations as playable.
## Latest checkpoint and next work
Main 2707769 confirmed on 2026-12-30 (Sand World art v02; runtime P3.64). P3.65 is the guarded integration ZIP, not yet applied/pushed. Eleven authored investigations, separate free exploration and optional legacy provider. Automated baseline passes; this does not mean the stories have been semantically validated. The family explicitly wants durable documentation that the assistant rereads and uses to test its own stories.
- Next: perform full semantic reviews of existing cases, continuing with Golden Egg, Impossible Solo and Golden Book, then the remaining five. P3.64 reviewed Golden Dinosaur Transformer, Golden Hat and Golden Fishy; phone retest pending. See review log for exact scope, fixes and open questions. Use the player's limited knowledge, check actual questions, motives, clue provenance, availability and next leads. Correct real issues and repeat; do not add a new test engine merely for the sake of testing.
- Continue making new authored investigations of varied length and humor after reviewing the recurring issues. Show story trees in chat on request. Reuse existing runtime mechanics; no runtime story generator expansion. The assistant runs developer checks itself; the family provides creative and phone feedback. Record results in the persistent log each time.
- Separate documentation changes from runtime releases. No app version bump or rebuild for docs-only changes.

## World corrections and creative scope
- Mangoville is Tropico; Outnet-ville was cancelled, replaced by Squirrel Park with simple stone pickle monument in Grand Central. Neither obsolete ID is a new city to produce.
- District uses runtime ID zootown; Desert's Bird uses lions-rock; Inkberg Bay uses iceberg-bay. Stable IDs do not change when display names or map coordinates change.
- Music Town uses music-town.md reference (7 scenes, 6 bird residents). High-top shoe shop is already in Main Street; provisional Sneaker City remains subject to family design. Honey Hollow paused; do not assume concept is final.
- Sand World P3.65: seven playable cities, 36 locations and 24 sprites. Belle Dune uses oasis-town, Museum uses dino-valley; Piou Circus, Grand Chapiteau and Little Wings are playable. Quiet Rock is coming soon, while Desert’s Bird remains a separate provisional destination. See [Sand World runtime](../design/sand-world-runtime.md). Turtle Lab remains secret to pirates. Approved art and current 3D placement described by city docs and world-consolidation; provisional minis are not final panoramas. Keep the world track separate from gameplay work unless a case needs approved art/locations.
## Canonical visual references — always inspect actual images
Use these approved runtime files as visual references for image generation, not merely verbal prompts. PNG masters may also be available in the project Library; avoid any rejected iterations. Do not regenerate or replace approved scenes just to make a new city.
| Purpose | Repository asset |
|---|---|
| Active 2D fallback / historical panorama | `public/assets/maps/world-v2.webp` (P3.22); `world.webp` archived earlier art |
| Snowflake city | `public/assets/cities/snowflake-official.webp` |
| Panda Village city | `public/assets/cities/panda-village.webp` |
| Tropico city | `public/assets/cities/tropico.webp` |
| Music Town city | `public/assets/cities/music-town.webp` |
| Detailed indoor scene | `public/assets/locations/panda-village/sushi.webp` |
| Detailed outdoor scene | `public/assets/locations/music-town/stadium.webp` |
| Distinct artisan interiors | `public/assets/locations/music-town/triangle-shop.webp`, `public/assets/locations/music-town/violin-shop.webp` |
| Tropical architecture | `public/assets/locations/tropico/workshop.webp` |
| Character material, proportions, transparent silhouettes | `public/assets/characters/residents/music-town/maggie_wings.webp`, `mr_cockadoodle.webp`, `sir_longlegs.webp`, `melody.webp`, `mr_ting.webp`, `maestro_peacock.webp` (same directory); `public/assets/characters/residents/tropico/monkey_bolt.webp` |
## Non-negotiable visual approach
- Warm, vivid, crisp painted 2D storybook adventure illustrations for children 7–10. High-detail natural materials, readable shapes, coherent perspective and physical construction. Medieval fantasy first, occasional whimsical brass/wood inventions only. No modern public transport or generic machine clutter.
- LANDSCAPE, not portrait. City/location art ratio ~2.1:1. 10% crop-safe margins on BOTH left/right and 5% top/bottom; important elements central. Preserve source definition; do not repeatedly resample, blur or regenerate accepted artwork. Prefer full-resolution generation, crisp finishing pass after necessary revisions, preserve approved geometry. WebP high quality for backgrounds and transparent lossless character sprites.
- Town overview first; get explicit user validation. Then individual scenes one at a time, matching architecture, doors, windows, signs, canopy colors, and object placement with city reference. Reconcile map after scenes only if needed, preserving accepted composition. No text labels or UI baked into illustrations.
- Each city has an exaggerated funny cultural premise that influences local species, traditions, inventions, architecture and dialogue. Vary city layout, terrain, density, scale and activities; don't repeat the same village market or shop composition. Avoid simplistic species stereotypes; individuals have unique personalities.
- Characters: same painted style as approved sprites, full body, transparent background, distinguish silhouettes and accessories, vary gaze and posture (some look at player, at work, etc.; not all upward), no overlap with object hotspots. One canonical sprite per resident in V1; 5 expression variants (neutral/cooperative/suspicious/annoyed/surprised) later.
## Workflow and checks
Use guarded, versioned ZIP with full changed files, manifest (baseline Git blob/incoming hash and SHA-256), apply_patch.ps1. User commits/pushes; never directly push. Documentation-only deliveries leave app release and code unchanged, and do not require rebuild. Runtime changes: npm test, npm run build, npm run beta:verify, relevant case inspector/solver and actual device checks when possible. Document untested limitations honestly. Previous detailed releases are kept in project_status.md and feature-specific docs; use git log for exact version history.

## Historical checkpoints (not current startup instructions)
### P3.48 handoff
Baseline a483e1a (P3.47 and new family refs). New default ZDA6 accepts five additional treasures and makes parallel missions occasional. Preserve ZDA1–5 shared codes and authored cases. The Golden Egg reference has since been corrected (9455989); P3.49 replaces the provisional artwork. Thor and Archer are original family designs, not new generic characters. Reserve the unbranded Golden Serum as a possible future Piou Circus story, not a fixed requirement. Next: compose genuinely varied multi-city story templates from mission_types.md, including helpful honest residents, object tasks, small deductions and occasional AND joins; then family dialogue/audio retest. See assets.md for ref archive advice.

## P3.49 handoff
Baseline 9455989 (P3.48 + corrected egg photos). Refine Book (all-gold relief), Egg (dots), Serum (unbranded gold), Thor (direct STL render); Archer approved unchanged. The mission is the generic composable building block, regardless of kind; dependency topology is independent, and parallel joins are optional. ZDA6 remains the narrow pilot. Reorganized docs into gameplay, design, frontend; source-art archive outside ref/, same policy for every city. Start next work from the canonical mission types and graph contract, not a fixed witness/search pairing.

## Latest family decisions (documentation follow-up)
Book, Egg, cylindrical Serum and Knight Bear approved. Fantasy spherical Serum remains optional unused source art, not canonical. Thor is the actual STL-rendered icon, now approved; do not replace approved artwork without feedback. New investigations are authored offline with the family/LLM; generic mission execution and validation, not autonomous case generation, are the technical goal. Project-level docs are grouped under doc/project/.

## P3.50 checkpoint
All five final family golden objects (Book, Egg, cylindrical Serum, Archer, Thor) are approved. Use npm run case:context before proposing stories. The optional Surprise provider stays available but can be hidden independently; authored cases are the priority. Propose a small set of distinct family-reviewed stories next, then integrate selected cases.

### P3.51 family playtest
- Notebook: explicit selectable briefing above the clue list; no deselection gesture.
- Victory: one landscape four-column report with facing sprites, clue checklist, recovered object/culprit, Baxter debrief and two actions; overflow only for exceptional long lists/reports.
- Baxter: prefer known masculine local US/UK voices (French equivalent), natural 1.03 rate; explicit audition preference keeps its exact prosody. Device voices and loudness remain OS-dependent.
- The Impossible Solo v2 adds four meaningful discoveries (two suspect accounts, key witness and key search). Version 1 remains resolvable for saved games, but new games select v2.

### P3.52 — compact menus
- Start menu: Junior/Expert/Free exploration, single Start button, scrollable authored catalogue (newest first), description/object preview. Surprise case and optional codes stay available when the provider flag is enabled. Free exploration disables case selection and resumes its separate save. Current case is only overwritten when an investigation is actually started and confirmed.
- Settings: Start new first, flags, voice toggle and status/version row; Download latest enabled only when a reachable server reports another release and the updater is ready. Admin holds the 2D fallback and launch update preference. Voice studio source retained but removed from UI.
- 3D is the default; automatic 2D recovery remains available, without a switch on the world map. Landscape gate and PWA orientation remain enforced; browser fullscreen is requested on first gesture where supported.

### P3.53 — transparent treasure proposal
Audit: 13 treasure illustrations, 11 formerly opaque and 2 already transparent; 88 currently referenced character/detective/victory sprites and all four navigation SVGs checked. Preserve item paths and catalogue order. Proposed updated treasure sprites use real alpha; separate optional parchment tile. The family approved all 13 treasure sprites after P3.53. All future reusable sprites must follow the foreground/background split in design/style.md.

### P3.54 — Five authored family investigations
Five fixed bilingual cases added alongside the six existing selectable investigations: Frozen Ears (Golden Hat), Talking Fish (Golden Fishy), Roar Contest (Thor), Tick-Tock Book (Golden Book), Flying Egg (Golden Egg). See [authored case batch](../gameplay/authored_cases_p354.md) for story dependencies and testing. Existing ZDA5/6 pools and save IDs remain frozen. Golden Hat has real alpha. No new world assets or gameplay engine redesign. Family playtest and Hat artwork review pending.

### P3.55 — Golden Hat artwork revised to follow the family snapback shape from ref/golden_hat/: flat visor and long pointed ears. Stable treasure path, case IDs and gameplay unchanged; visual approval pending.

### P3.56 — Windows background build, Admin force download, sharing
See [mobile beta](../frontend/mobile-beta.md#p356--detached-build-forced-offline-refresh-and-sharing). Detached CIM worker, explicit full scoped offline cache refresh (saves retained), subpath-safe icons. GitHub Pages workflow already exists, not yet activated; publish manually only after family approves public assets. Actual Windows/S23 validation pending.

### P3.57 — Delivery hotfix
See [mobile beta](../frontend/mobile-beta.md#p357--locked-windows-logs-and-public-ci-recovery). First Pages attempt failed with stale catalogue/atlas tests and a camera-test timeout; fixed and full source suite passes (205 tests). Legacy Windows log lock bypassed using per-run directory. Retest Windows and launch a fresh manual Pages workflow after pushing. No actual deployment yet verified.

### P3.58 — Public beta feedback
Family confirmed successful public Pages deployment and second Android install. For silent TTS use Settings → Audio, compare local/system test, capture counts and last error, install Android voice data or opt in to system voice. Default remains local-only. Windows restart now builds in terminal then detaches Vite; old QUEUED status ignored and old logs cleaned best effort. See [mobile beta](../frontend/mobile-beta.md#p358--android-voice-diagnosis-and-simple-windows-preview). Test actual devices.

## P3.59 — Family playtest friction
Implemented open collection for five family cases and expanded Magic Guitar; potential notes, explicit hidden gates, automatic deduction in Thor/Magic Guitar, item directions, District start, extra food, compact briefing, highlighted POIs, prioritized confrontation evidence, centered buttons, local overview return and measured journal pagination. Named regressions cover early alibis, direct Thor recovery, Fishy rope directions, Egg warehouse clue, Pickle cache. Secret Dock/Lab atlas pins hidden; reach via Turtle Bay. Older trails and procedural provider still need individual authoring review; no runtime generative AI. Continue case-by-case audit and Android visual QA.

## P3.62 — Notebook pages and short case revisions
The briefing owns global objectives; elimination and parallel summaries each have their own selectable notebook row, shown only on that page. The five short authored trails now have contextual prerequisites and audit thresholds: Golden Pickle trail 11, Wrong Notes 8 (plus two assembly tasks and a gift), Five Guardians 9, Golden Banana 10, Golden Book 12 minimum discoveries in both modes. Original Golden Pickle stays a short introduction. Fixed IDs and collected facts are preserved; existing in-progress games may require newly meaningful prerequisites. Retest on phone with fresh investigations.

## P3.63 — Developer quality audit
Run the developer-only `npm run case:quality -- --all` or a single case ID. Reports include actual reducer replay metrics, checkpoint hint readiness, graph-essential discoveries, interaction mix, branch independence and real alternate branch order tests in Junior/Expert, contextual review rows and actionable review findings. No new cases or gameplay behavior in this release. See [case authoring guide](../gameplay/case_authoring.md) and [P3.63 baseline](../gameplay/case_quality_baseline_p363.md). All 11 authored cases pass structural/solver validation; eight advertised branch endpoints verified first in both modes (16 trials). Review travel-heavy/repeated city routes and contextual flags before rewriting stories; tested routes are heuristic, not optimal. Next gameplay priority: natural varied character dialogues and humour, then fresh mission mechanics and larger investigations.
