# Sand World — runtime integration (P3.65)
Base: Git main 270776992de8e6a7997431a24a5d58688d0a6755, which already includes the approved Sand World art release v02. All 68 approved WebP city, location and individual character files were compared byte-for-byte against the release. No images regenerated or replaced. The runtime patch does not duplicate artwork.
| Display city | Runtime ID | Locations |
|---|---|---:|
| Belle Dune | oasis-town | 6 |
| Crystal Works | crystal-works | 5 |
| Compass Works | compass-works | 5 |
| Museum | dino-valley | 6 |
| Piou Circus | piou-circus | 5 |
| Grand Chapiteau | grand-chapiteau | 5 |
| Little Wings | little-wings | 4 |
| Quiet Rock | quiet-rock | 0 (coming soon) |
The existing atlas-only IDs oasis-town and dino-valley are activated rather than duplicated. The artwork retains its approved filenames and directories. Desert's Bird (lions-rock) stays a separate provisional destination; Quiet Rock has an atlas pin only, with no travel target, residents or scenes. Both atlases share the same catalogue. The legacy 2D artwork itself remains unchanged; new pins are placed near the painted desert/circus. The 3D miniatures for the workshops and Quiet Rock are provisional; the existing airborne fleet has three navigation anchors, including two for the same flagship (exterior and interior).
## World connections
- Belle Dune connects to the Museum, the two opposite workshops at the covered gallery, and Piou Circus through its landing area. The workshops also connect directly to one another.
- Piou Circus connects to the Grand Chapiteau and Little Wings. Air links do not create permanent ground roads on the 3D atlas; existing route preview uses projected terrain paths.
- The existing reciprocal city-overview arrows are used, with zero turns for local connections; the free exploration rules remain unchanged.
## Scenes and residents
All 36 approved close-ups appear as distinct locations with two bilingual inspectable objects each (72 total). The 24 approved individual sprites are used exactly once with native scale/position/facing metadata and bilingual profiles. The rabbit ringmistress leads the circus; the fox is an acrobat. The mood examiner is at the mood checkpoint and the balloon technician at the cargo ship to distribute characters across the fleet instead of crowding the happiness lab. The other manifest assignments are preserved. Props, positions, dialogue descriptions and miniature anchors are implementation choices for family playtest; no new case plot is implied. The glass and optical instruments connect narratively to the watch workshop and Spy Turtle lenses without revealing the secret laboratory to outsiders.
## Compatibility and checks
The previous 19 playable cities, 101 locations, 86 residents and 290 objects remain. Totals: 26 playable cities, 137 locations, 110 residents, 362 inspectable/collectible props, 41 atlas destinations across 10 regions. Existing authored cases and fixed procedural pools remain unchanged; save migration initializes only missing Sand World resident records. Tests exercise visits, dialogue, inspections, blocked Quiet Rock travel, reciprocal local links and seeded legacy versions 1–6. Phone/device review of point placements, scale, 3D pin spacing and visual navigation remains pending.
