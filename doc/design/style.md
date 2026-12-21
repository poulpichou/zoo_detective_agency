# Art direction — v1.0
The user supplied six visual references on 2026-12-05: two character references, a city reference, two interior references (inn and warehouse), and a world map reference. Original game art only. Retain the mood, not copied artwork. See world.md family creative charter, which supersedes the earlier Victorian/modern transport concept.
## Visual identity
Whimsical animal medieval fantasy first; occasional playful steampunk accents, strongest in engineering locations, never ubiquitous. Warm, painted 2D adventure art, expressive anthropomorphic animal silhouettes, textured materials, imaginative costumes, timber, stone, brass, gears, sails, fabric, ropes and absurd machinery. Mammoths and dinosaurs live alongside other animals. No goblins, orcs, modern buses, trains, aircraft or contemporary urban infrastructure. Magic can exist in objects and inventions, but keep clues readable and causally consistent. Avoid scary or violent imagery.
## Architecture and scenes
Use regional biomes from world.md, expressed through castles, taverns, markets, workshops, treehouses, rope bridges, mills, caves, harbors, ice halls and whimsical machines. Integrate hockey, hot dogs, pasta pesto and pickles as family-approved motifs. Treat existing location names as editable. Keep interiors welcoming or gently mysterious, with consistent perspective and scale.
## Map and assets
Original illustrated world and city maps, no separate regional navigation screen. Separate terrain, markers, routes, interaction overlays and UI. Permanent backgrounds with transparent character and item layers; readable on portrait phones. Keep original masters and optimized runtime WebP, SVG for overlay/icon geometry.
## Production pipeline
First approve the art style with a small family-reviewed pilot: one detective reference sheet, one town, one interactive location, a whimsical vehicle, a treasure and an item set. Reference sheets precede character variants. Nine family-selected detectives, full catalogue progressively; no requirement to produce hundreds of assets before the engine. Each batch needs stable asset IDs, source prompts/reference sheets, visible attributes consistent with world data, and approval status. Final artwork not yet generated. W8–W10 approved. See project_status.md and roadmap.md.

## W8/W9 approved visual direction
Use hand-painted 2D storybook adventure art with warm lighting, rich but readable colors, expressive animals and humorous details. Ordinary villages should look medieval/cozy rather than mechanical. Fantasy bubbles, floating cities and magical artifacts may have their own visual logic. Urban and prestigious cities evoke New York and Paris through density and elegance, not contemporary infrastructure. Keep hockey gear and high-top sneakers as intentional playful exceptions. Prioritize consistent character proportions, material rendering and scene perspective. Maintain both portrait-safe cropping and readable interactive anchors.
Before each large batch, show a representative reference and obtain family approval. Store approved reference assets, prompt text, version, source asset IDs, dimensions, alpha requirements, review status and runtime paths in GitHub. The six original inspiration images were supplied in chat; their descriptions are retained here, but the image files themselves are not yet in the repository. Reattach them if needed for visual review. Do not copy existing artwork. No final assets have been approved yet.

## Approved reference (2026-12-08)
Family approved the Snowflake concept board: public/assets/references/snowflake-style.webp. Preserve warm textured painted 2D art, expressive animal proportions, teal and burgundy clothing, golden light and natural materials. P1.2 generated separate transparent detective and mammoth sprites, portrait Snowflake map and hot dog stand background, and isolated golden pickle. Files under public/assets; individual assets approved by family. Use the board as image reference for subsequent batches. Other locations and world map remain placeholders.

Landscape is the preferred direction for the next layout trial (not locked until device tests). Target master dimensions: world 4096x2304, city and location 2560x1440 (16:9), character 1024x1536 transparent, portrait and item 512x512, icon 256x256. Existing approved portrait images remain intact, displayed with containment; generate landscape variants later. Runtime WebP can be smaller. Use category folders and stable IDs.

## Geographic continuity and camera hierarchy (approved 2026-12-08)
World: aerial illustrated cartography. City: elevated panoramic overview, recognizable clickable buildings. Outdoor location: immersive eye-level perspective. Indoor location: immersive room view. Keep permanent architecture, landmarks, emblem, relative positions and terrain consistent across views. Rivers, bridges and frozen lakes must have plausible geometry. The former Snowflake hockey-arena panorama is the official city map; the first landscape city proposal is rejected because of the confusing river geometry. The imposing mountaintop building is the school. Retain the existing hot dog stand and locker room scenes. New rink scene must be a separate eye-level view.

## Full-bleed safe art (P1.6)
Compose future maps and locations with 10–15% expendable margins on all four sides; no essential buildings, interactive props or identifying details in these margins. Keep focal points and all interaction anchors within central 70–80% of both axes. Design for varied landscape phone ratios, including very wide displays, and verify cover crops with markers aligned to the rendered image. Existing approved Snowflake art is retained for trial; it predates this requirement. UI is original ZDA parchment/wood/teal styling, inspired only by general immersive game navigation principles, not a copied interface.

P1.7: reserve non-overlapping foreground zones for NPC silhouettes and interactive props when composing location art. Account for the whole sprite footprint and full touch targets, not just marker centers. Keep prop visuals under their own markers and don't move characters when dialogue opens. Vintage leather and parchment navigation icons, rather than modern emoji, are preferred.

P1.8 clarification: do not reserve a permanent empty zone for dialogue. A temporary dialogue overlay may cover any background object because closing it restores access. Only permanent NPC/prop overlap remains prohibited.


## World map revision — 2026-12-10
Family selected the panoramic world map with visible sky, not the later overhead experiment. Maintain warm painted 2D art, organic unequal terrain, natural climate transitions and restrained steampunk. Future illustrations keep important landmarks inside the central 70–80% where practical. The initial world asset retains the entire original composition and adds a small peripheral extension; do not rely on cover cropping alone for wide screens. See world-map.md.


## Landscape artwork — approved 2026-12-11
The family confirms landscape (not portrait). [landscape-art.md](landscape-art.md) is authoritative and supersedes portrait-art.md and earlier conflicting margin/orientation guidance. Master ratio 2.1:1, 3024 x 1440 px target; 10% left/right and 5% top/bottom crop-safe margins, central 80% x 90% rectangle. Keep existing approved art and use adaptive framing. Apply to Panda Village onward.


## P3.3 — Music Town playable
See [Music Town](music-town.md) for the approved city, seven locations, six exclusively avian residents, and the flying harmonica tradition. V1 uses one approved sprite per resident with varied postures and gaze; five expression variants remain a later art milestone. All scenes are landscape; preserve crop-safe margins and visual consistency across city and places. New ZDA4 case codes include Music Town; earlier codes remain reproducible.

### Foreground/background separation
Every reusable treasure, item, character and UI icon is an isolated full object with true transparent alpha, no baked rectangular background, vignette, parchment or ground/contact shadow. Preserve approved artwork and silhouettes; when editing an existing image, review the result against the original before acceptance. Background textures are distinct reusable assets and belong to the composition/UI, not the sprite. Check foregrounds on both light and dark surfaces. Panoramas, environment illustrations and intentional background textures remain opaque.
