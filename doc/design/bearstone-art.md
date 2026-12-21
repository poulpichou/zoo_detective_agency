# Bearstone — final artwork and exploration (2026-12-16)
22 approved backgrounds: four maps and eighteen location illustrations. Native pixel dimensions retained; lossless WebP, no resizing. The four cities and eighteen locations are registered in the game. The final Acropolis overview now shows the shadowed interior of the Temple of the Sun, not sky through the structure.
## Approved locations
- bearstone-gate: sacred-stairway, archaeologists-study, sealed-passage, pilgrims-passage.
- acropolis: ancient-library, solar-observatory, temple-of-the-sun, temple-of-the-wise, temple-of-the-protector, sacred-terrace.
- stoneworks: unfinished-guardian, great-crane, sculptors-workshop, architects-pavilion.
- pilgrim-village: circle-of-five, hall-of-five-teachings, sacred-kitchen, amulet-stall.
## Continuity
- Gate of the Five: colossal guardians carved directly into the cliff; underground passage leads to the Acropolis through its library.
- Acropolis: approved lighter ivory overview; Sacred Terrace final version has a solid interior temple back wall, no exterior sky visible through the doorway.
- Stoneworks: quarry, unfinished Curious statue, crane, sculptor and architect.
- Pilgrim Village: warm ivory stone, single-slope thatched roofs; Circle of Five uses approved oblique viewpoint with Patient in the foreground.
- Five guardians: Patient (halberd, slit helmet, rectangular shield); Wise (bow and quiver); Curious (Viking helmet, axe, round shield); Brave (heavy armour, flail and shield); Protector (heavy armour, sword, escutcheon).

## Approved residents
12 individual transparent WebP sprites, extracted without resizing from the three approved full-resolution character sheets in ref/bearstone/. The original concept is retained for reference only; final sheets supersede it. White and emerald tuniques, gold embroidered emblems, religious sashes and trade-specific accessories. The Grand Oracle, an eccentric giant anteater with upright hair, anchors the group. The fictional cult's beliefs are exaggerated and absurd, not an endorsement.
- Bearstone Gate: Patient Keeper, Pilgrim Guard.
- Acropolis: Library Keeper, Solar Observer, Relic Keeper.
- Stoneworks: Stone Carver, Crane Mechanic, Architect.
- Pilgrim Village: Grand Oracle, Young Acolyte, Sacred Cook, Amulet Seller.
## Runtime integration
Requires P3.4 (zda_new_cities_v01). Bearstone adds four atlas destinations, 18 scenes, 12 residents and 54 inspection hotspots. Bilingual generic dialogue, ordinary travel and existing save migration. No new procedural case pool or forced passage puzzle; ZDA1–ZDA4 remain unchanged. The world panorama is unchanged; pins are provisional in the jungle. The underground staircase/library narrative is recorded; city access is via the existing atlas, not a new passage mechanic. Resident roles, coordinates and placement are provisional pending a phone playtest. No approved background other than the final Acropolis replacement was changed.

Validation: 38 Vitest tests passed (including old-save migration and deterministic ZDA1–ZDA4 cases); TypeScript/Vite production build passed. All 34 Bearstone WebP assets were present in the service worker precache. No physical phone or PowerShell execution test in this environment.
