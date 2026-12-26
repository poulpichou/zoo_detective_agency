# Zoo Detective Agency — continuation guide (P3.63, 2026-12-26)
Read this first in a new conversation. The family (Oscar, Basile, parents) owns the game's creative direction; implement and organize their choices, do not silently redefine them. Current documents override historical release notes. User works in French, repo code/docs/commits in English.
## Read in this order
1. This file, [project_status.md](project_status.md), [gameplay.md](../gameplay/gameplay.md), [roadmap.md](roadmap.md). These are the current state, gameplay rules and prioritized next steps.
2. [gameplay-trail.md](../gameplay/gameplay-trail.md) for authored trail history, [mission_types.md](../gameplay/mission_types.md) for reusable missions, [architecture.md](architecture.md), [frontend.md](../frontend/frontend.md), [items.md](../gameplay/items.md), [mobile-beta.md](../frontend/mobile-beta.md) for implementation constraints.
3. For art/world work only: [landscape-art.md](../design/landscape-art.md), [style.md](../design/style.md), [assets.md](../design/assets.md), [world.md](../design/world.md), [world-consolidation.md](../design/world-consolidation.md), [atlas-3d-world.md](../frontend/atlas-3d-world.md), city-specific approved documents. Check actual asset files before edits.
4. [ai_interactions.md](ai_interactions.md) for mandatory guarded ZIP delivery. Fetch/inspect current GitHub HEAD before making changes; verify the previous ZIP was committed. Ask for snapshot only if repo cannot be accessed.
## P3.61 — Contextual pacing and story audit
Separate mission progress (notebook) from collected facts (backpack). Supersede the broad early-collection target: context, natural questions and no excessive shortcut are mandatory review criteria. Golden Dinosaur Transformer is the first pacing-audited reference case, with independent contextual alibis and a final repair. Developer-only `case:inspect` includes shortest abstract routes, early availability warnings and `--graph` Mermaid export; actual reducer solver remains authoritative for playable routes. See [case_authoring.md](../gameplay/case_authoring.md). Next: family retest the revised Transformer, audit the remaining authored cases without automatically rewriting them, and review mission graphs for future cases. Existing saves and case IDs stay compatible.

## Latest checkpoint
Baseline main P3.62 verified; P3.63 is a guarded ZIP, not pushed. There are 11 authored investigations, a separate free-exploration save and an optional legacy seeded provider. Approved treasure artwork has transparent foregrounds. P3.56 improves the Windows restart and adds force-download recovery plus subpath-safe icons. P3.59 revises investigation availability, guidance and atlas visibility; no world artwork replaced. P3.60 reviews four older trails, adds hint supersession and six visual document forms. Real-device retest remains pending.
## Next gameplay work
Confirmed direction: the family and development-time LLM create complete, reviewed investigations in advance. Read [case authoring guide](../gameplay/case_authoring.md), [mission types](../gameplay/mission_types.md) and [gameplay](../gameplay/gameplay.md); inspect actual world/catalogue IDs and existing cases. Offer a small batch of distinct story proposals, then integrate the approved one(s) into existing case data, validate Inspector/Solver in Junior/Expert and family-test. Prioritize varied conversations, humor, real deduction, and accessible clues. Extend generic mission execution only where an authored story needs it; no in-game procedural composer or runtime LLM. ZDA1–ZDA6 remain compatible. Continue acoustic/UI retest and preserve no-loss guarantee, offline operation and no account.
## World corrections and creative scope
- Mangoville is Tropico; Outnet-ville was cancelled, replaced by Squirrel Park with simple stone pickle monument in Grand Central. Neither obsolete ID is a new city to produce.
- District uses runtime ID zootown; Desert's Bird uses lions-rock; Inkberg Bay uses iceberg-bay. Stable IDs do not change when display names or map coordinates change.
- Music Town uses music-town.md reference (7 scenes, 6 bird residents). High-top shoe shop is already in Main Street; provisional Sneaker City remains subject to family design. Honey Hollow paused; do not assume concept is final.
- Piou Circus is airborne only, two main dirigibles (dinosaur-inspired flagship) plus small aircraft, future playable views not yet built. Turtle Lab remains secret to pirates. Approved art and current 3D placement described by city docs and world-consolidation; provisional minis are not final panoramas. Keep the world track separate from gameplay work unless a case needs approved art/locations.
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

## P3.48 handoff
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
