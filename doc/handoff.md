# Zoo Detective Agency — continuation guide (P3.45, 2026-12-21)
Read this first in a new conversation. The family (Oscar, Basile, parents) owns the game's creative direction; implement and organize their choices, do not silently redefine them. Current documents override historical release notes. User works in French, repo code/docs/commits in English.
## Read in this order
1. This file, [project_status.md](project_status.md), [gameplay.md](gameplay.md), [roadmap.md](roadmap.md). These are the current state, gameplay rules and prioritized next steps.
2. [gameplay-trail.md](gameplay-trail.md) for authored trail history, [architecture.md](architecture.md), [frontend.md](frontend.md), [items.md](items.md), [mobile-beta.md](mobile-beta.md) for implementation constraints.
3. For art/world work only: [landscape-art.md](landscape-art.md), [style.md](style.md), [assets.md](assets.md), [world.md](world.md), [world-consolidation.md](world-consolidation.md), [atlas-3d-world.md](atlas-3d-world.md), city-specific approved documents. Check actual asset files before edits.
4. [ai_interactions.md](ai_interactions.md) for mandatory guarded ZIP delivery. Fetch/inspect current GitHub HEAD before making changes; verify the previous ZIP was committed. Ask for snapshot only if repo cannot be accessed.
## Latest checkpoint
P3.45 is committed on main (6c346bc), 164 tests/build/PWA checks passed. 35 atlas cities (19 playable), 101 scenes, 86 residents, 290 props. True 3D world map with textured modular terrain/city models plus 2D fallback, PWA landscape with offline cache and private Tailscale testing. Actual phone performance and latest UI/audio still require retest. Original Golden Pickle, four authored trails, legacy surprise generator, free exploration preserved. Gameplay now mixes investigation and treasure hunt using a graph of leads, honest/lying characters, visual evidence, tasks/crafting/renewable rewards and a clear finale. No hidden moving-thief schedule as core.
## Next gameplay work
After the P3.45 family retest, improve conversation variety and accessible next actions, confirm acoustic comfort and ending, build richer public traits and optional scoped deduction board, extract reusable narrative blocks, then versioned procedural trail generator. Do not replace the deterministic authored engine or legacy generator prematurely. Family wants a beautiful, humorous adventure rather than repetitive interrogation. Preserve no-loss guarantee, reusable tools, capped renewable resources, reversible mistakes, evidence protection, no account and offline operation. See roadmap for acceptance criteria. Treat mobile loudness as unresolved, not guaranteed by max TTS.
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
