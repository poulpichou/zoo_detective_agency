# Zoo Detective Agency — continuation guide (2026-12-15)
Read this first when restarting the conversation. Latest family decisions override older material. This is a continuation checkpoint, not a new design brief.
## Read in this order
1. This file; `doc/project_status.md` and `doc/roadmap.md` for implementation progress.
2. `doc/ai_interactions.md` for collaboration and delivery; `doc/gameplay.md`, `doc/architecture.md`, `doc/frontend.md` for behavior.
3. `doc/landscape-art.md` (authoritative orientation and crop rules), `doc/style.md`, `doc/assets.md`, `doc/world-identity.md` if present, `doc/world.md`, `doc/world-map.md` for world design. Specific city documents override older catalogue descriptions.
4. Inspect actual TypeScript and assets before modifying anything. Do not assume project files are visible to a new chat; ask for the repository snapshot ZIP if access is unavailable.
## Latest state
P3.4 exploration patch: District (stable runtime ID zootown), Main Street, Squirrel Park, Iron Gate, Iron Mine and Toyforge are now integrated as city-level destinations, with 36 approved location backgrounds, 32 resident sprites and bilingual generic dialogues/inspection hotspots. The art-only ZIPs must be installed first. See doc/new-cities-integration.md. New cities are explorable during any active case; existing ZDA1–ZDA4 generated cases are preserved and a new procedural case pool remains a separate milestone. The obsolete Outnet-ville and Main Avenue markers are removed/replaced.
P3.3 Music Town has been delivered as `zda_music_town_v01.zip`; confirm the user installed/committed it before relying on the code. In the previous P3.3 baseline: Snowflake (3 scenes), Panda Village (4), Tropico (5) and Music Town (7) are explorable; Zootown HQ is not yet a fully explorable city. Music Town has 6 bird residents and 24 hotspots; 30 tests and offline PWA build passed. No dedicated flying harmonica minigame yet; the procedural prototype currently generates single-city cases, not full pursuit itineraries. Codes ZDA1–ZDA4 preserve previous deterministic outcomes. Honey Hollow is paused after the initial map and sweet factory; rethink its identity before integrating. Dino Valley artwork remains pending; Toyforge uses the approved family Dino Transformer references.
## Latest catalogue corrections (supersede stale rows)
- Mangoville is **Tropico**. No alternate duplicate.
- **Outnet-ville is cancelled** despite still appearing in earlier catalogue/atlas and suggested-next-city notes. Do not produce it; remove stale destination in a future synchronized atlas update. Felix/Ounet's reference is Squirrel Park in Zootown, with squirrels and one simple stone pickle statue (not a giant pickle). No extra district navigation.
- Music Town: use `doc/music-town.md` exclusively for the final seven scenes and six bird residents. Rooster sells ear defenders, magpie measures noise and makes wings, crane referee, peacock opera director, nightingale violin maker, woodpecker triangle maker. No owl or hedgehog.
- Sneaker City is highly rated; emphasis on comfortable high-top shoes and style, not racing. Future city choice is the family's decision before art production. Current world catalogue is a working design, not an immutable count.
## Canonical visual references — always inspect actual images
Use these approved runtime files as visual references for image generation, not merely verbal prompts. PNG masters may also be available in the project Library; avoid any rejected iterations. Do not regenerate or replace approved scenes just to make a new city.
| Purpose | Repository asset |
|---|---|
| World geography | `public/assets/maps/world.webp` |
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
## Gameplay and UI reminders
World > City > Location; no districts. Full-bleed landscape art, light breadcrumbs and small icons; action/dialogue overlays must not shift scenes or characters. Unlabeled clickable hotspots, dark outlines, no permanent NPC/prop overlap. Dialogue bubbles can use full height, compact, translucent. One detective tab combines inventory and chronological log; settings gear. No real timer, no losing, medals only by final turn count. Bilingual FR/EN, installable offline. Use predefined reusable dialogue modules; future TTS/contextual chatbot extension possible. Include silly optional interactions, food and collectible items, not only case clues. Preserve stable IDs, old saves and deterministic case seeds.
## Workflow
Family approves visual references and each scene before implementation. Deliver only ZIP patches for Windows: extracted top-level folder + apply_patch.ps1, payload files, baseline checks, append documentation idempotently; provide compact PowerShell install/git add/commit/push commands. Refuse unexpected overwrites. Test npm test and npm run build before release where possible. No direct pushes; user applies patch locally. Use scripts/start_dev.ps1 and scripts/stop_dev.ps1 where available.
