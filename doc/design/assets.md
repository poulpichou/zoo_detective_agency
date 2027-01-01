# Asset catalogue — P1.2
Approved reference: public/assets/references/snowflake-style.webp (family approved 2026-12-08). Generated originals retained in chat; runtime assets encoded WebP without changing proportions.
| Path relative to public/assets | Role | Reference / prompt summary |
|---|---|---|
| characters/detectives/red-panda.webp | Transparent sprite | Exact red panda design, teal coat, scarf, badge, magnifier |
| characters/residents/morris.webp | Transparent sprite | Exact mammoth vendor, chef cap, apron, red scarf |
| cities/snowflake.webp | City map | Snowflake, frozen rink, kiosk left, locker room right, palace |
| locations/snowflake/hot-dog-stand.webp | Background | Empty kiosk foreground, frozen lake, ice palace |
| items/treasures/golden-pickle.webp | Transparent treasure | Isolated golden bumpy pickle, no cushion |
| references/snowflake-style.webp | Canonical style board | Five panels, warm painted 2D storybook |
All five individual assets approved. Original city and location images 1024x1536; landscape variants to be generated after orientation trial. No world map, arena or locker room art yet.

## P1.3 landscape batch — pending family review
Reference: approved Snowflake style board and P1.2 city, stand and mammoth. Original PNGs retained unchanged. Runtime images:

| Path | Dimensions | Role |
|---|---|---|
| characters/residents/boris.webp | 1120 × 1400 | Transparent resident sprite |
| characters/residents/pip.webp | 1120 × 1400 | Transparent resident sprite |
| cities/snowflake-landscape.webp | 1672 × 941 | Landscape illustration |
| locations/snowflake/hockey-arena.webp | 1672 × 941 | Landscape illustration |
| locations/snowflake/hot-dog-stand-landscape.webp | 1672 × 941 | Landscape illustration |
| locations/snowflake/locker-room.webp | 1672 × 941 | Landscape illustration |

City map hotspots: rink (50%,59%), hot dog stand (18%,66%), locker room (84%,66%). Old approved portrait backgrounds retained as reference. New images are installed for trial, not yet family-approved. World still placeholder.

## P1.4 — canonical Snowflake map
- cities/snowflake-official.webp: approved city panorama, copied byte-for-byte from locations/snowflake/hockey-arena.webp; 1672 × 941. Hilltop school, rink, village, kiosk and locker room.
- cities/snowflake-landscape.webp: rejected city proposal (river geometry), retained but not referenced by UI.
- locations/snowflake/hockey-arena.webp: former arena panorama, superseded by the official map copy.
- locations/snowflake/hockey-arena-close.webp: new eye-level rink scene, pending family review.
- Kiosk and locker room unchanged. City hotspots: rink (50%,63%), kiosk (12%,67%), locker room (88%,67%).

P1.5: Boris renamed Timus (polar bear hockey player). Existing sprite filename boris.webp is retained as a stable legacy asset path; displayed name is Timus in both languages.


## World map revision — 2026-12-10
Approved panoramic world map: public/assets/maps/world.webp (1872 × 1053). Original 1672 × 941 composition preserved, with roughly 6% additional edge extension on each side for modest framing tolerance. The overhead alternative is not active. Asset staged for future world-map UI integration; no placeholder marker positions changed.


## Landscape artwork — approved 2026-12-11
The family confirms landscape (not portrait). [landscape-art.md](landscape-art.md) is authoritative and supersedes portrait-art.md and earlier conflicting margin/orientation guidance. Master ratio 2.1:1, 3024 x 1440 px target; 10% left/right and 5% top/bottom crop-safe margins, central 80% x 90% rectangle. Keep existing approved art and use adaptive framing. Apply to Panda Village onward.


## P3.1 — Panda Village playable
See [panda-village.md](panda-village.md) for approved art, residents, interactions, save compatibility and current scope.


## P3.2 — Tropico playable

Formerly Tropico; tropical timber and thatch, natural beige market canvas, no interior shutters, independent warehouse crane. Five places: fruit market, mango juice works, canopy tree houses, monkey inventors workshop, banana warehouse. Six residents: Mango Mike, Professor Juicy, Coco, Monkey Bolt, Banana Bob, Tiki. Landscape art 2.1:1; 10% horizontal and 5% vertical margins. ZDA3 adds Tropico to generated cases; ZDA1/ZDA2 preserve prior solutions.


## P3.3 — Music Town playable
See [Music Town](music-town.md) for the approved city, seven locations, six exclusively avian residents, and the flying harmonica tradition. V1 uses one approved sprite per resident with varied postures and gaze; five expression variants remain a later art milestone. All scenes are landscape; preserve crop-safe margins and visual consistency across city and places. New ZDA4 case codes include Music Town; earlier codes remain reproducible.

P3.46: original warm parchment victory raccoon (public/assets/ui/victory-raccoon.webp, 640px) and four generated treasure illustrations (public/assets/items/treasures/{golden-corn,golden-banana,golden-flying-harmonica,magic-guitar}.webp, 512px). New compact vintage notebook/register vector icons. Existing Golden Pickle and all approved world artwork unchanged.

P3.47: golden-lama.webp, golden-fishy.webp, golden-spaceship.webp in public/assets/items/treasures (512 px WebP), original gold reinterpretations of family reference objects in ref/golden_lama, ref/golden_fishy and ref/golden_spaceship. Lama hinged box lid, Fishy articulated jaw/fins and crank tail, Spaceship split seam / container; illustrations only, no animation or in-game opening interaction yet. Existing Magic Guitar art retained for compatibility.

P3.48: five additional treasure WebP icons in public/assets/items/treasures/. Golden Book based on ref/golden_book (family Genius Raccoon cover); Golden Serum on ref/golden_serum (Pioupiou bottle); Golden Egg provisional because ref/golden_egg contains duplicate serum photographs. Thor and Archer source meshes: ref/dino_transformer/dinothor.stl and ref/knight_bear/ours_archer.stl. The two 3D models were decimated for offline preview renders, then illustrated in the inventory art style from those renders; not exact mesh renders in the final icons. Only lightweight 2D illustrations are shipped; STL originals stay outside public. Future scene geometry can use decimated versions of the originals.
### Source-art organization (P3.49)
One rule for every region: ref/ is only for real-world/family creative reference inputs (photos, drawings and STL models), public/assets/ holds canonical game-ready artwork, and art-source/ holds optional non-runtime production masters, grouped by world/city and asset category. Keep original generated sheets only when useful for further production; no special treatment for Pirate or Iron Hollow, no obligation to recreate absent source sheets for other regions. Prefer approved individual runtime sprites as reference. Existing unique sheets and flag are moved byte-for-byte to art-source/ (not deleted); these happen to be the only generated art directories previously under ref/. Source PNGs are not distributed to the PWA. The nine files are moved with exact Git blob verification.
P3.49: Golden Book relief is fully gold; Golden Egg uses corrected ref/golden_egg photos (smooth gold with varied circular dots); Golden Serum is unbranded and fully golden; Thor uses direct render of the original STL, without generatively redesigning or mixing views; Golden Knight Bear icon remains approved unchanged. All exported 512 px WebP runtime files; original models and photos preserved. The optional fantasy serum flask is in art-source/treasures/golden-serum-fantasy.webp (not precached).

Family approval after P3.49: book, dotted egg, cylindrical unbranded serum, knight bear approved. The spherical fantasy serum is not selected. Direct STL Thor final image is approved by the family.

### P3.53 — reusable treasure sprites
All 13 runtime treasure illustrations (the 12 mission catalogue entries plus Magic Guitar) must be independent foreground art with genuine WebP alpha, no parchment, frames or baked floor shadows. Retain the already transparent Golden Pickle and Magic Guitar byte-for-byte. The 11 formerly opaque icons are background-removal edits guided by their approved original artwork. The family approved all 13 sprites after P3.53. Keep the original references and mesh files unchanged. A standalone optional parchment backing is available at `public/assets/ui/treasure-parchment.webp`; compose it behind the object only when a screen intentionally needs it. Do not bake it into items. The current runtime resident catalogue (86), detective and victory sprite (2), and four navigation SVG icons were audited; all have transparent backgrounds. This audit covers currently referenced sprites, not unused archival files.

P3.54: Golden Hat originally had round animal ears. P3.55 revises the artwork from the family reference photos in ref/golden_hat/: golden snapback, flat visor, long outward-pointing ears, original unbranded crown without character face. Export 768 × 768 WebP with genuine alpha. Fourteen reusable treasure sprites including Magic Guitar; revised hat visual review pending.

## Approved treasure additions — 2027-01-01
Three new 768 × 768 transparent WebP inventory icons, approved by the family: `items/treasures/emerald-wind-up-turtle.webp` (emerald enamel and gold, rear-side winding knob; ref/windup_turtle), `items/treasures/ivory-dinosaur.webp` (ivory-like figurine with ivory eyes and back studs, gold foot trim; ref/simple_dino), and `items/treasures/precious-reindeer-herd.webp` (three gold, three silver, one copper, smooth muzzles; ref/reindeers). The authored treasure catalogue now contains 16 entries; the frozen ZDA5/ZDA6 pools stay at 7/12. No investigations, placement, or gameplay changes yet. The 17 runtime treasure sprites include Magic Guitar, which remains separate from the authored catalogue.
