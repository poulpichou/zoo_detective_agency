# Zoo Detective Agency — project status (P3.66, 2027-01-01)
## Start here
Git main 5eb0bb6 confirmed on 2027-01-01 (three approved treasure images and definitions, runtime P3.65). P3.66 is a guarded investigation ZIP, not yet applied/pushed. The game is already a playable bilingual landscape PWA; the family has tested cases on Android. Read [handoff.md](handoff.md), [gameplay.md](../gameplay/gameplay.md), then [roadmap.md](roadmap.md). Current rules override historical descriptions below. Repository: https://github.com/poulpichou/zoo_detective_agency. Windows / PowerShell ZIP workflow, no direct assistant push.
## Contextual pacing and story review
Separate mission progress (notebook) from collected facts (backpack). Supersede the broad early-collection target: context, natural questions and no excessive shortcut are mandatory review criteria. Golden Dinosaur Transformer is the first pacing-audited reference case, with independent contextual alibis and a final repair. Developer-only `case:inspect` includes shortest abstract routes, early availability warnings and `--graph` Mermaid export; actual reducer solver remains authoritative for playable routes. See [case_authoring.md](../gameplay/case_authoring.md). Next: assistant-led semantic review of the revised Transformer and remaining cases, then family phone retests. Review mission graphs for future cases. Existing saves and case IDs stay compatible.

## Current creative direction
Family approves Golden Book, Golden Egg, cylindrical Golden Serum and Golden Knight Bear; final direct-STL Thor is approved. New cases will be written by the family with a development-time LLM, reviewed and packaged as fixed validated bilingual data. Prior procedural-generator expansion proposals are superseded. Existing ZDA1–ZDA6 remain supported; new general case generation inside the game is not planned; existing Surprise mode is retained as an optional legacy provider. See [case authoring guide](../gameplay/case_authoring.md).
## Current implementation
| Area | Status through P3.66 |
|---|---|
| World | Atlas has 41 destinations / 10 regions; 26 playable cities, 137 locations, 110 residents, 362 props. Quiet Rock is coming soon. |
| Map | Modular textured full 3D atlas with 2D fallback, orbit/zoom, route animation, optional labels; approved illustrated city/scene backgrounds. |
| Cases | Fifteen selectable authored cases (see gameplay.md), ZDA6 optional parallel mission pilot and legacy ZDA1–ZDA5 surprise cases, separate free exploration. |
| Gameplay | Protected clues, honest witnesses/liars, tasks/gifts/crafting, visual artifacts, confession/recovery/accusation, no failure timer, Junior/Expert. |
| UI | Chief Baxter briefing, compact HUD, backpack, backpack Items/Collected information tabs, briefing and chronological mission notebook with separate selected pages, encyclopedia, diary, illustrated victory with Baxter debrief, fictional handwritten diary, scoped alibi card, voiced dialogues/inspection and audition studio. |
| Mobile | Installable offline-first PWA, private HTTPS preview via Tailscale, landscape gate, local autosave with separate case/exploration sessions. |
| Validation | P3.64: 232 automated tests, all 11 cases pass technical checks; first three narrative source walkthroughs and explicit reducer routes verified in both modes. Remaining eight semantic reviews and family phone retests pending. Real audio, installed UI and 3D performance are not proven by tests. |
## P3.65 — Sand World runtime
Seven approved cities now connected for exploration, 36 scene views, 24 individual residents and 72 inspectable props. Existing artwork is unchanged. No authored cases added or altered; procedural pools frozen. See [runtime integration](../design/sand-world-runtime.md). The 3D miniatures and placements are provisional, real phone review pending.
## Latest family feedback / outstanding
Oscar and Basile like ZDA. After family testing, prioritize varied and contextual conversations; next-action highlights for Junior; make Wrong Notes club question explicit; smooth confession-to-search-to-accuse-to-victory; notebook in chronological order with many visible rows; independent two-page diary; audible events and better voices. P3.45 implements these changes and automated regressions; waiting for real family retest. Sound set to max device utterance volume but actual loudness unresolved. Baxter slower and preferably British/US; prefer Young/Lively voices, additional UK/US profiles, rare strong accents. Confirm phone map 3D available, responsiveness, labels/gestures and cold offline load.
## Current constraints and next action
Family original fantasy animal world, nine proposed playable detective species (selection/art not complete), original approved art, bilingual, no account/online dependency, no permanent failure. Travel and safe inventory follow current gameplay.md, not initial proposed timed itinerary or unlimited bag. New authored trail arrests after final confession and required evidence/recovery. Legacy behavior and codes preserved. Next: assistant-led narrative audit and revisions using [case_review.md](../gameplay/case_review.md) and [case_review_log.md](../gameplay/case_review_log.md), then new authored stories and only necessary runtime refinements. No procedural generation expansion. No scheduled pursuit as core. World art in separate thread, approved batches only.
## Source of truth
- [gameplay.md](../gameplay/gameplay.md): current rules and design commitments; [gameplay-trail.md](../gameplay/gameplay-trail.md): milestone history and detailed authored pilots.
- [mission_types.md](../gameplay/mission_types.md): reusable mission/interaction vocabulary; [roadmap.md](roadmap.md): proposed next sequence, dependencies and acceptance criteria.
- [architecture.md](architecture.md): runtime architecture and technical constraints; [frontend.md](../frontend/frontend.md): interface; [mobile-beta.md](../frontend/mobile-beta.md): installation/verification.
- [world.md](../design/world.md), [world-consolidation.md](../design/world-consolidation.md), [atlas-3d-world.md](../frontend/atlas-3d-world.md) and approved city docs: world and art; [items.md](../gameplay/items.md): catalogue and current inventory policy.
- [style.md](../design/style.md), [assets.md](../design/assets.md), [landscape-art.md](../design/landscape-art.md): production references; [ai_interactions.md](ai_interactions.md): delivery workflow.
## Historical release notes (chronological; not current rules)
### Early family additions (historical)
Snowpeak: one imposing mountaintop academy, the only building on the mountain, with a common polo uniform. Snowflake: separate hot dog stand/vendor and players’ locker room. UI: prioritize direct taps on world/city/scene illustrations and a persistent contextual panel, initially around half of the display; test side vs bottom layouts on phones before fixing proportions, and avoid frequent full-screen view changes. See world.md and frontend.md.

Latest UI refinement: simultaneous illustrated scene and dynamic conversation with detective/NPC portraits, scrolling speech bubbles and contextual response choices. Exactly world/city/location hierarchy, clear parent and world shortcuts. Regions establish geographic and cultural coherence but are not screens. Characters appear visibly and conversations unfold on screen; family approved this immersive direction. Test adaptive split on mobile before mass artwork.

P1.1 introduces a clickable Snowflake demo with three locations, dialogue history, gift inventory and notebook, FR/EN toggle and overlay/split layout toggle. No complete case, arrest, generator, persistence or approved art yet. Run npm ci, npm run dev; npm test and npm run build for checks. Next P1.2: approve original graphic references.

P1.2: family approved concept board, five standalone assets integrated into pilot UI; world, arena and locker room still placeholders. Production cache includes WebP. Next: visual phone validation and remaining pilot scenes, then scripted case completion.

Family approved all five P1.2 assets. Landscape is now preferred for the next trial; retain portrait compatibility. Asset category paths and target image dimensions documented in style.md.

P1.3: six new illustrations integrated for landscape-first mobile trial: Snowflake city, hockey arena, hot dog stand, locker room, Boris polar bear and Pip penguin. Shared scene-asset registry, aligned city map hotspots and resizable dialogue overlays. Previous portrait assets retained. New batch pending family review and phone test. Next: scripted Golden Pickle case with search, evidence, arrest and victory; world map remains provisional.

P1.4: family selected the former hockey-arena panorama as the official Snowflake city map and rejected the first landscape city image because of river geometry. The hilltop landmark is the school. Existing kiosk and locker room remain. New rink background uses an immersive eye-level perspective. Keep old images as archived variants, not active city art.

P1.5: Timus is the polar bear hockey player (formerly Boris). First authored Golden Pickle case playable in Junior and Expert; six search hotspots with repeat reads free, protected photo/treasure/witness, lie and confrontation, accusation and unlimited recovery, free HQ hints, chronological log, win medal based only on turns. Prototype uses fixed culprit and two ordinary pickles, not yet full procedural inventory or save system. Next: phone UI trial, then persistent state and case model/generator. No additional artwork.

P1.6: family UI revision: full-bleed scenes, discreet dot markers, single compact HUD with elapsed turns and settings gear, parent-only navigation tabs, fixed NPC sprites without detective, transparent dialogue/search overlays, one personal belongings screen (detective/backpack/notebook), free reasoning hints there, contextual accusations, HQ only as world marker (Zootown placeholder). Future art requires 10–15% safe margins. No engine changes; phone visual test still pending. Refer to frontend.md and style.md.

P1.7: family approved fullscreen interface. Minor polish: stronger POI outlines, vintage SVG backpack and world map icons, actual city name in breadcrumb. Snowflake NPCs now positioned per location within the same art frame as hotspots, away from existing object anchors. No gameplay or artwork changes.

P1.8: dialogue overlay spans full useful height; temporary occlusion of POIs allowed, no dedicated dialogue-safe zone in generated art. Permanent NPC overlap rule unchanged. Cumulative patch also includes P1.7 polish for installations still on P1.6.

P1.9: compact dialogue and stronger POI borders; Snowflake optional leisure interactions (two hot dog sauces, eat from bag, collect three ordinary pickles once), zero turns and no investigation evidence. No new artwork. Future locations must include amusing nonessential exploration.

P2.1: world and authored Golden Pickle case separated into typed catalogues; pure createEngine(world, caseDefinition) reducer, stable city/place/NPC/prop IDs, city-aware travel, selected NPC and independent histories, data-driven clue overrides, arrest, objectives, hints and budgets. UI consumes catalogue metadata; P1.9 CSS/assets unchanged. Seven tests cover original case behavior, alternative authored case and multiple cities/residents. Next P2.2: generic inventory and versioned local save. No new playable city or generated cases yet.

P2.2: 100 ordinary items + two hot dog variants, seeded ten-unit initial bag (pilot reserves two pickles), permanent ZDA kit, quantities, consumption, drop/recover at location, versioned automatic local snapshot incl. UI and language. Tests for round trip, corruption, item counts and recovery. Existing visual layout preserved; icons temporary. Next P2.3 trust/dialogue/choice and exchange engine.

P2.3: generic bilingual dialogue library, eight personalities, permanent profiles and local topics, hidden per-NPC trust, arbitrary gifts, one-time trades/services, optional trust-gated advice, social submenus. SpeechOutput and ConversationProvider contracts ready for future adapters, not actual audio/chatbot. Version 2 saves migrate v1. Next P2.4: structured clue/evidence/witness model and verification. No art changes.

P2.4: structured case file, source and discovery turn, manual clue classification, contradiction detection, protected testimony, configurable evidence analysis (text-based photo observation in pilot), verified Expert arrest/objectives, migration from saves v1/v2, separate chronological log tab. No new art. Geography encyclopedia, additional visual mini-games and broader proof catalog pending expanded world. Next P2.5 procedural cases.

P2.5: original scripted case plus seeded surprise cases, five treasure names, variable culprit/witness/other, two distinct search anchors, motive, consistent clues and denial, photo analysis, exact hints, visible shareable ZDA1 code and save reconstruction. 100 seeds solved in both modes in tests. Pilot geography remains Snowflake; no multi-city pursuit or new art yet. Next P2.6 general case inspector/solver and automatic preflight checks before gameplay, then world expansion and moving culprit.

P2.6: automatic structural inspector and bounded resource-independent BFS solver on actual reducer, validate Junior and Expert before new play, developer CLI with explicit secret solution and action paths, tests for 101 cases in both levels plus missing/invalid evidence, cycles, trust/gift blockers and state limit. 22 tests and production build pass. Next P2.7: extend the pilot world, generate approved art and structured characters/places, and introduce multi-city culprit itineraries with a time-aware solver. No new visuals or mobile-device test in P2.6.


## World map revision — 2026-12-10
Family approved the panoramic world map and revised geography on 2026-12-10. Added initial map WebP and documented regional consolidation, Halloween Deadlands, city themes and responsive safe framing. No engine changes or new playable city. Next: reconcile city coordinates and routes, wire map into existing modular Scene, then expand pilot city content and multi-city pursuit.


## P2.7 — World map integration
See [world-map-integration.md](../frontend/world-map-integration.md): approved panoramic art now active, 30 provisional atlas pins, contained responsive frame and city list, playable destinations unchanged, proposed regional routing separated from engine. Next: validate marker positions on phone and build the remaining pilot city content before multi-city pursuit.


## Family catalogue revision 2 — 2026-12-10
Family revised the world catalogue to 28 destinations in 9 regions. The approved map artwork stays unchanged. P2.7 runtime atlas still uses the previous catalogue; update its data, coordinates and routes in a separate patch before further city production. Dino Valley entrance features a Dino Transformer, Music Town holds a Flying Harmonica contest, and Sneaker City specializes in high-top sneakers without racing.


## P2.8 — Family atlas synchronization
The interactive atlas now matches the 28-destination, 9-region catalogue in world-map.md. Zootown Harbor keeps its existing zootown ID; Main Avenue is a second independent destination. Squirrel Park contains a simple stone pickle statue for Felix. Planning routes updated; existing case travel unchanged. Artwork and coordinates remain provisional for new landmarks. Next: Panda Village city artwork and playable content.


## Landscape artwork — approved 2026-12-11
The family confirms landscape (not portrait). [landscape-art.md](../design/landscape-art.md) is authoritative and supersedes portrait-art.md and earlier conflicting margin/orientation guidance. Master ratio 2.1:1, 3024 x 1440 px target; 10% left/right and 5% top/bottom crop-safe margins, central 80% x 90% rectangle. Keep existing approved art and use adaptive framing. Apply to Panda Village onward.


## P3.1 — Panda Village playable
See [panda-village.md](../design/panda-village.md) for approved art, residents, interactions, save compatibility and current scope.


## P3.2 — Tropico playable

Formerly Tropico; tropical timber and thatch, natural beige market canvas, no interior shutters, independent warehouse crane. Five places: fruit market, mango juice works, canopy tree houses, monkey inventors workshop, banana warehouse. Six residents: Mango Mike, Professor Juicy, Coco, Monkey Bolt, Banana Bob, Tiki. Landscape art 2.1:1; 10% horizontal and 5% vertical margins. ZDA3 adds Tropico to generated cases; ZDA1/ZDA2 preserve prior solutions.


## P3.3 — Music Town playable
See [Music Town](../design/music-town.md) for the approved city, seven locations, six exclusively avian residents, and the flying harmonica tradition. V1 uses one approved sprite per resident with varied postures and gaze; five expression variants remain a later art milestone. All scenes are landscape; preserve crop-safe margins and visual consistency across city and places. New ZDA4 case codes include Music Town; earlier codes remain reproducible.

## P3.4 — Zootown and Iron Hollow exploration (2026-12-15)
Six city-level destinations, 36 scenes and 32 residents are now included in the runtime catalogue. The prior art patches are prerequisites; no approved images regenerated or replaced. Existing ZDA1–ZDA4 seeds stay unchanged; new cities support exploration, generic conversation and ordinary inspections/collections but are not yet procedural case destinations. See doc/frontend/new-cities-integration.md.

P3.5 Bearstone: 4 cities, 18 locations and 12 residents; see bearstone-art.md and handoff.md. All 38 tests and PWA build passed; all 34 new runtime WebP assets are precached. Atlas pin positions are provisional. Legacy case generation unchanged.

P3.6 Pirate region: five explorable cities, 28 locations, 21 residents, 56 hotspots; see pirate-region-art.md. 42 tests and PWA build passed; all 54 new runtime WebP assets precached. Secret access gameplay and new case pool pending.

P3.7 free exploration beta: new independent exploration session, no case rules or turn costs, all implemented cities accessible, generic interactions intact, separate local saves and remembered mode, legacy investigations preserved. 45 tests and production build passed. Phone browser testing instructions in README; actual device/HTTPS installation not yet verified. UI polish precedes new deduction/pursuit gameplay.

P3.8: replaced contained world atlas with a full-screen interactive camera. Original atlas artwork/coordinates unchanged, responsive labels, pan/pinch/wheel/zoom buttons, overview and recenter. Removed the permanent list button. 51 tests and production build pass; simulated mobile browser smoke test passed. Travel route display, inline confirmation and neighboring-city links remain pending.

P3.9: dashed visual route and anchored travel confirmation replace the two-step map/auxiliary-panel travel workflow. Preserves current costs, free exploration, prior saves and atlas coordinates. Approximate terrain waypoints are visual only. 55 tests, production build and simulated mobile touch workflow passed. Physical-device verification pending.

P3.10: free direct neighboring-city travel (nine public reciprocal links, two exploration-only submarine links), labeled triangle city shortcuts, shared engine/preview cost, local route drawing. Existing artwork and save schema unchanged; no new secret-access gameplay. 59 tests and production build pass; simulated mobile browser verifies local travel, normal costs and public arrow geometry at 844×390 and 640×360. Physical phone testing pending.

P3.11: split personal belongings into global Backpack and Notebook icon tabs; compact inventory and log pagination, ground objects pocket, existing dossier/analysis and victory objectives, clue text highlighted in log. No gameplay or case-generation changes. Previous saves remain readable. Responsive material-style backgrounds are provisional. 62 tests and production build pass. Simulated mobile browser verified tabs, current save loading, clue marking/log highlight, inventory drop/recover and layout at 844×390, 640×360 and 390×844. Physical device not yet tested.

P3.12: automatic inward-facing resident images based on native facing and original scene position, five frontal/near-frontal exceptions, optional metadata for future sprites. No artwork, dialogue or engine changes. 65 tests and production build passed; simulated mobile browser verified mirrored, unchanged and frontal poses, portrait stability, unchanged dialogue avatar and character hit target. Physical phone verification pending.

P3.13: local-only native device TTS for greeting and new dialogue lines, deterministic per-character voice profiles, bilingual voice selection, bubble replay, stop and global persistent on/off preference. No network speech fallback or gameplay changes. 69 automated tests, production build and simulated mobile browser checks with mocked voices passed; no physical phone audio test yet.

P3.14: standalone installable mobile PWA beta, installation PNG icons and launch splash, transparent offline-ready status, explicit updates, relative asset URLs and optional manual GitHub Pages deployment workflow. ~245.6 MB precache, 70 tests, production build and verifier passed. Simulated mobile browser subdirectory offline test verified cached images, scene interaction, bag and save recovery with network disabled; explicit update activation verified. No public deployment or physical-device installation yet; see mobile-beta.md.

P3.15: mobile UI polish and detective inspection narration. Unlabeled black-outlined city exit triangles, 34 px navigation ribbon, atlas icon only, no breadcrumb chevrons, direct compact POI result with replay/close. Search, collection and analysis feedback are narrated; local speech profiles faster and more varied. 73 tests, build, offline verifier and simulated mobile smoke passed. P3.14 access and TTS confirmed by user on Samsung S23 via Tailscale; P3.15 physical test and airplane-mode confirmation pending.

P3.16: opposite-side dialogue based on resident placement; world atlas optical perspective using local device orientation, calibrated and smoothed to 5° maximum, with manual toggle and reduced-motion fallback. No gameplay/save changes; existing atlas artwork unchanged. 77 tests, build, precache verifier and synthetic mobile browser tests pass. Physical sensor feel and future HD atlas artwork remain pending.

P3.17: first 2.5D atlas relief prototype via continuous signed depth map, cloud drift and water shimmer; no new art, geography or save changes. Original image fallback; movement remains cosmetic. 81 unit tests, production build, offline verifier and mobile WebGL smoke passed. Added one-command Windows build/restart script (physical Windows execution pending). Future: validate on S23, then HD atlas and true separate illustrated terrain layers.

P3.18: fullscreen/landscape-only PWA, portrait guard, optional manual fullscreen, default-on beta auto-update on installed cold launch with bounded check/activation and offline fallback. Resume prefetch only; manual update and opt-out retained. 84 tests, build verifier and real SW simulated mobile update cycle pass including retained save and offline restart. Physical Android immersive mode/orientation and release transition pending.

P3.19: always-available optional relief independent of sensor permission, stronger bounded 5° optical tilt, ambient fallback, real orientation plus gravity-vector accelerometer fallback, 3D diagnostic panel and explicit recalibration/permission. Original raccoon detective launcher and splash icon. 85 tests, build and simulated mobile motion cases passed. Physical S23 sensor and OS launcher icon refresh pending.

P3.20: user confirmed live orientation sensor on S23; adjustable decorative depth intensity, Strong default, Soft prior style. Preserves 5° cap, camera and gameplay. 86 tests, build/cache verify and simulated mobile selection/travel/profile persistence passed.

P3.21: unified decorative atlas plane, disabled local terrain warp, animated confirmed routes before city entry. Family world consolidation and four schematic layouts documented; geography and assets unchanged. 87 unit tests, production build and offline cache verification passed. Browser smoke could not run because the local Chromium binary is unavailable. New work awaits family selection and physical phone validation.

P3.22: functional atlas v2 with genuine painted ocean margins, no synthetic edge fill, 35 recalibrated city anchors, visual route graph, lightweight independent cloud parallax, smooth camera controls/route framing and scene crossfades. New geometry is artwork-only; stable IDs, engine and city art unchanged. See atlas-rendering.md for replacement contract and known limits. 95 tests, production build and PWA cache verification passed; native browser/physical S23 visual testing remains pending (no local Chromium executable).

P3.23: beta launch/cache recovery and background staged build/restart, version status, strict asset routing, HTTP validation. 98 unit tests, staged build and cache verification, local HTTP smoke passed. Windows execution and normal Chrome recovery require user validation. No game, save-schema or artwork changes.

P3.24: two experimental stronger relief profiles, 9°/14° maximum rendered tilt with per-profile genuine overscan and aligned pointer/route projection. Family V3 art corrections and optional bounded 3D renderer plan documented. Existing V2 art/anchor/route config and all gameplay remain unchanged pending art validation.

Validation: 100 unit tests, production build and offline PWA verification passed (231 verified precache assets); physical phone not tested.

P3.25: optional small true 3D regional experiment, exploration-only, isolated under src/ui/atlas3d; existing 2D/2.5D atlas remains default and fallback. Four real city IDs, lightweight procedural geometry, bounded camera and existing travel callback. 107 tests, build, precache verifier and native software-rendered geometry smoke passed; physical S23/browser interaction still to validate. No final world geography or art changes. See atlas-3d-experiment.md.

P3.26: modular all-world 3D exploration atlas (35 destinations, 11 groups, 33,340 triangles, one draw call, shared 1024² materials), true orbit and quality control. Original 2D atlas remains the case map and fallback. 108 unit tests, production build/PWA verifier, native textured geometry renders in three views passed. Browser interaction and physical phone frame rate remain to test; the scene models are low-poly drafts, not final artwork. See atlas-3d-world.md.

P3.27: family confirmed full 3D P3.26 works on the phone. Layered 3D ground material with four painted swatches, soft region-following biome weights, separate micro-grain, colored beaches and textured foothills; slightly lower camera (48°). Geometry budget unchanged. 112 tests, production build, offline verifier and four native GLES2 render views passed; physical visual/performance testing pending. Further localized illustration overlays and building details deferred to later releases.

P3.28: modular geography pass and mobile texture compatibility: common northern plateau, snow and coastal Penguin Port, estuary/three river branches with bridges and tropical cascade, raised Lion's Rock and Bearstone cliffs, pirate archipelago and submerged laboratory/dock, decorative reusable trees/fields/mesas, procedural sea and beach foam. CPU-composed terrain, PNG/WebP source fallback, raw GPU upload, 512px/vertex-color fallback and texture status. Around 47k triangles / 5.1 MB vertices, one draw. No changes to case or city content. Physical S23 test pending; missing mobile textures not reproduced locally. See atlas-3d-world.md.

P3.29: geography correction pass (native smooth heightfield, coast-specific Bearstone cliffs, snowy west peaks, deep jungle river mouth waterfall, hostile Pumpkin Hollow marsh, new archipelago shore) and selected miniature updates (dominant Bearstone knight, Iron Gate entrance/elevator, opera, Panda east of Banana Falls, pirate harbor, concealed lab). Browser zoom safeguards and camera-preserving rounded travel. Stable gameplay IDs and existing 2D assets retained. Next: detailed, reference-driven modular city landmarks then city material textures, while retaining mobile budget; see atlas-3d-world.md.

P3.30: first art fidelity batch (Iron Gate, Music Town, Panda Village, Bearstone Gate), 18 rigid local components, terrain-sampled foundations, shared building primitives and six first-pass procedural architectural materials. 54,107 triangles, 5.84 MB vertices, one draw, two existing texture samplers. 118 tests, production build, precache verification and nine GLES2 render views passed. Existing gameplay and 2D artwork unchanged. Next: assess physical phone and family feedback, refine true painted architectural textures, then expand city by city; do not add 35 high-detail meshes indiscriminately.
P3.31: original shared painted architecture atlas applied to the four pilot cities with semantic materials, stable local UVs, 1024² PNG and 512²/procedural fallbacks. Three samplers, one draw, unchanged 54,107 triangles and 5.84 MB vertices. Next: user checks result on S23; then expand city by city using existing 2D references. No gameplay changes.
P3.32: six northern landmark miniatures, 17 independent parts, reference-based hockey rink/chalets and provisional academy, coastal landing, ice basin, castle and burrow. Reuse P3.31 painted atlas, tapered banks and explicit maritime floors. 56,712 triangles / 6.12 MB vertices, one draw. No gameplay or content unlock changes. Next Grand Central artwork-based miniatures. Physical S23 performance pending.
P3.33: all three Grand Central miniatures now reflect approved panoramas; 21 independently movable parts, same shared materials, 61,069 triangles and one draw. Next Pirate/Turtle group. Phone performance pending.
P3.34: world refinement batch per family feedback, expanded north coast, contiguous neutral Grand Central, open Bearstone rock portal and five temples, refined terrain integration/roads/vegetation, provisional desert landmarks. 66,548 triangles, 7.19 MB vertices, one draw, 125 tests (20s timeout), production build/offline verifier, eight GLES2 views. Next Pirate/Turtle landmark batch with measured geometry budget; physical mobile performance pending.
P3.35: Pirate/Turtle group completed in modular miniature form, with first automatic zoom-based scenery LOD and adaptive inland terrain. 61,291 full / 55,866 overview triangles, 7.32 MB total vertex buffer. 129 tests, build, offline verification, eight GLES2 previews. No changes to 35 IDs, case engine, approved scene assets or 2D atlas. Next remaining Jungle/Bearstone/Valley cities; mobile FPS validation pending.
P3.36: five new modular landmarks (Tropico, Stoneworks, Pilgrim Village, provisional Banana Falls and Canopy City), plus reference-driven Acropolis refinements. Full 66,171 / overview 60,746 triangles, 7.85 MB resident geometry, no new image assets or gameplay changes. Nine native GLES2 previews; physical S23 validation pending. Next remaining Valley/central/east landmarks and geometry-budget review.
P3.37: family refinement pass (Inkberg coastal inlet, Pine Valley/Marmot Hill placements, Bearstone low-relief knights and continuous terrace, local foundation tint, Iron Gate, biome road colors, vegetation, stable zoom-gated labels). 66,184 full / 60,936 overview triangles, 7.97 MB resident vertex buffer. 133 tests, build, offline verification and five GLES2 previews. Existing case engine/2D artwork unchanged; mobile and interactive label validation pending. Next remaining Valley destination models.
P3.38: remaining Valley provisional models (Woodwork, freiroom, Sneaker City, Honey Hollow, Kangaroo Springs) and Pumpkin Hollow modularized. 33 modeled destinations out of 35; Iron Mine/Toyforge deliberately underground. Decorative circus not yet playable. Full 68,366 / overview 63,118 triangles, 8.20 MB geometry resident. 135 tests, production build, offline verification and eight GLES2 software previews. No new scenes or gameplay changes. Next: actual mobile performance check and return to gameplay/notebook development.

P3.39: capital composition, vegetation, terrain and camera polish; legacy raccoon launcher icon aliases; 3D controls grouped behind settings, selectable labels and debug statistics. No changes to gameplay, destinations, or approved 2D assets.

P3.40: southern tropical/Bearstone arrangement and coastline, inland waterfall, urban stone/bridge and Music Town rotations, stronger zoom perspective. No changes to playable content or case logic.

P3.41 — Investigation trail pilot: see [gameplay-trail.md](../gameplay/gameplay-trail.md) for the latest family direction, clue catalogue and next milestones. New default authored multi-city case, explicit clue presentation and dependency-based notebook ticks, ZDA resident register, two-page handwritten notebook and 18-slot paged backpack. Original authored case, deterministic legacy generated cases and free exploration remain available. The surveillance photo is textual; moving culprit, multi-criteria deduction and procedural trail generation are deferred.

P3.42 — Family first-play polish: 3D atlas also available during investigations (same travel costs); full-screen briefing and immediate victory, compact HUD/personal pages, independent static resident register with 12 cards/page and public family/species/city/region filters, 24 inventory slots/page, anchored scrollable dialogue, outside-tap dismiss, Junior confrontation highlighting, sourced testimony and motivations, global sound toggle, local voice audition studio (six profiles per installed compatible voice, separate narrator and resident pool). See gameplay-trail.md. Actual phone layout/audio/3D performance pending.

P3.43 — ZDA encyclopedia (35 bilingual city anecdotes grouped by region, static register sidebar and scrolling details); safe renewable inventory, 3-stack cap, retained tools, lucidity hint, explicit repair/craft tasks; new Brotherhood of Wrong Notes authored trail with honest witnesses, gift, crafted access and one confrontation. Retire the moving-thief core mechanic in favor of story-led optional relocation. Legacy cases remain available. See gameplay-trail.md.

P3.44 — Two new bilingual authored trails (Cinq Gardiens / Golden Banana) with visual documents, silhouette reconstruction, public long-beak registry filter, honest witnesses and a food task. Collected visual clues appear in POI inspection and Notebook; existing Golden Pickle trail also gains four artifacts. Prior cases and saves remain supported. New treasure art and real phone visual testing pending. See gameplay-trail.md.

P3.45 — Second family playtest polish: Junior next-action guidance, natural Wrong Notes question, voiced goodbye, explicit confession and decisive treasure search before final accusation, varied bilingual generic replies; chronological compact notebook and separate two-page travel diary; slower UK/US Baxter, additional auditions, weighted resident accents, max device utterance volume and equal sound/settings controls. Existing saves supported. Actual Android audio and layout need family retest. See gameplay-trail.md.

## P3.46 — mission blocks and family feedback v2
Scoped alibi deduction validated in Junior and Expert, new authored Magic Guitar case at Music Town, victory artwork and four missing treasure images, concise Baxter debrief and clues tab, dated top-down diary and compact settings. No general Cluedo grid. Real Android layout/audio still pending.

## P3.47 — mission topology and treasures
New canonical mission_types.md; ZDA5 seeded pilot with two orders for corroboration, photo/document template variants, 7 treasure choices including Golden Lama / Fishy / Spaceship, personality-specific bilingual replies. Magic Guitar remains playable in Impossible Solo and legacy case codes. Baseline main 6bea397; user reference groups under ref/golden_*. Real family/device validation pending.

## P3.48 — family treasure expansion and optional branches
Five family-referenced golden treasures (Book, Serum, Egg, Thor, Archer); egg illustration provisional due to duplicated source photos. ZDA6 uses 12 treasures, dedicated motives and a 35% chance of parallel proof/testimony leads versus a sequential chain in either direction. Version 5 remains unchanged. Reference sheet audit: runtime sprites present, original sheets/flag retained. No phone test yet.

## P3.49 — treasure corrections and documentation organization
All-gold Book relief, corrected dotted dragon Egg, unbranded golden Serum, Thor direct STL render; Archer unchanged. Ref now reserved for family/real-world sources; game art masters archived outside ref and runtime assets unchanged other than four new treasure icons. General mission graph contract clarified; no change to topology of ZDA6 or old cases.

## P3.50 — Authoring context
All final family treasures approved. Added developer-only context export (npm run case:context) and a separate optional procedural resolver. New Surprise cases enabled by default and legacy codes preserved; no generator expansion. Next work: family/LLM authored cases.

### P3.51 — Family playtest refinement
Explicit notebook briefing, single-page victory dossier, more energetic local Baxter voice, and extended Magic Guitar authored case. Existing Magic Guitar v1 saves use the legacy case definition.

### P3.52 — Menu cleanup
Two-column landscape case menu, compact General/Admin settings, version-aware update action, default 3D atlas and admin-only 2D override. Authored catalogue now selects the current Magic Guitar edition. Separate exploration and investigation saves retained. RELEASE bumped to P3.52.

### P3.53 — foreground artwork separation
Proposed 11 transparent treasure WebPs based on approved originals, retaining Golden Pickle and Magic Guitar unchanged; independent parchment backing available for optional UI composition. No gameplay/catalogue change. Verified alpha of all 88 currently referenced character/detective/victory sprites and checked four navigation icons. The family approved all 13 treasure sprites after P3.53.

### P3.54 — Five longer investigations
Added five bilingual authored cases, 11–13 discoveries apiece excluding briefing/arrest; explicit mixed mission graphs, two independent branch joins, one alibi-elimination case, scene search, gifts, repairs, recipes, photo analysis, document trails and contextual confessions. Golden Hat joins the authored treasure catalogue; seeded providers unchanged. 11 selectable authored cases and 14 treasure sprites including Magic Guitar. See [batch design and validation](../gameplay/authored_cases_p354.md). Family device testing pending.

### P3.55 — Golden Hat artwork and catalogue wording refined from family reference photos; flat snapback visor, long outward-pointing ears, transparent WebP. No change to the five new investigations, saved games or legacy generator.

### P3.56 — Mobile delivery
Windows restart launcher uses detached CIM process; Admin Force download re-fetches the app even at the same release, without clearing saves; repository-subpath icon paths fixed. Partial checkout: 41 tests and build passed, Chromium subpath same-release reinstall checked: deliberately stale WebP replaced, unrelated cache and localStorage preserved, offline reload successful. Full world verifier and physical Windows/mobile test pending. GitHub Pages publication remains manual and not enabled at patch time.

### P3.57 — Delivery hotfix
Windows build/preview logs now isolated per run; first Pages workflow failures resolved without skipping tests. All 205 tests across 44 files pass from full source; build passes with partial local binary assets. New manual workflow run and Windows detached execution pending.

### P3.58 — Public beta and audio diagnosis
P3.57 GitHub Pages deployment and installation on second Android phone confirmed by family. Map works; narration silent on second device. Added Audio diagnostic and opt-in system voice (potentially online); local voices remain default. Windows launcher simplified: visible build then detached preview, truthful live status and cleanup of old generated logs. 208 tests and source build pass; phone audio and Windows retest pending.

## P3.59 — Investigation flow
Family playtest update: availability decoupled from narrative dependencies; early collectible notes, potential status, optional harmless details, gated POIs, item directions, and automatic closed-set deduction where configured. Five recent family cases and expanded guitar updated, Pickle cache guarded by photograph. Mobile ergonomics, District origin, briefing, supply sources, hidden secret map pins and adaptive log pagination. Remaining: review older authored trails one by one for contextual coherence, test real phones, expand reusable visual artifact catalogue and food sources.

## P3.60 — Independent older trails and evidence forms
Reviewed four existing fixed investigations (Pickle trail, Five Guardians, Golden Banana, Wrong Notes), retaining their IDs and old clues while making unnecessary route discoveries optional. Original short Pickle receives a reconstructed photo. Context-sensitive missing-item guidance and dialogue, safe hint supersession, six reusable document treatments. Alternate routes tested in both difficulties. No changes to legacy procedural providers. Retest on real phones and review further narrative polish before adding new cases.

## P3.62 — Notebook pages and short case revisions
The briefing owns global objectives; elimination and parallel summaries each have their own selectable notebook row, shown only on that page. The five short authored trails now have contextual prerequisites and audit thresholds: Golden Pickle trail 11, Wrong Notes 8 (plus two assembly tasks and a gift), Five Guardians 9, Golden Banana 10, Golden Book 12 minimum discoveries in both modes. Original Golden Pickle stays a short introduction. Fixed IDs and collected facts are preserved; existing in-progress games may require newly meaningful prerequisites. Retest on phone with fresh investigations.

## P3.63 — Developer quality audit
Run the developer-only `npm run case:quality -- --all` or a single case ID. Reports include actual reducer replay metrics, checkpoint hint readiness, graph-essential discoveries, interaction mix, branch independence and real alternate branch order tests in Junior/Expert, contextual review rows and actionable review findings. No new cases or gameplay behavior in this release. See [case authoring guide](../gameplay/case_authoring.md) and [P3.63 baseline](../gameplay/case_quality_baseline_p363.md). All 11 authored cases pass structural/solver validation; eight advertised branch endpoints verified first in both modes (16 trials). Review travel-heavy/repeated city routes and contextual flags before rewriting stories; tested routes are heuristic, not optimal. Next gameplay priority: natural varied character dialogues and humour, then fresh mission mechanics and larger investigations.

## P3.64 — First narrative review batch
Golden Dinosaur Transformer is the exact public treasure and case title; stable internal case, clue IDs and asset paths unchanged. Reviewed and refined the Transformer’s anonymized optional clues, exact locations and alibi questions; Golden Hat’s required source context and pocket-lining logic; Golden Fishy’s lot trail, contextual questions and advance repair supplies. Abstract minimum discoveries: 10, 11, 13 respectively (previously 10, 8, 9). Tested optimized narrative paths in both difficulties; no new engine or world change. See [case review log](../gameplay/case_review_log.md) for source review and actual coverage. Fresh phone tests still pending. Local typecheck/Vite build and 232 tests pass; full beta asset verifier cannot complete in the partial development checkout because public/icons assets are absent locally (confirmed present in GitHub main). No artwork changed.

## P3.66 — Four new authored investigations
Four fixed bilingual cases use the existing Pirate, Spy Turtle Lab, Bearstone, Museum, Crystal Works and Piou Circus worlds. Illustrated evidence sheets and Expert witness analysis, no artwork replacements or procedural changes. Review and family phone testing pending; see [case review log](../gameplay/case_review_log.md).
