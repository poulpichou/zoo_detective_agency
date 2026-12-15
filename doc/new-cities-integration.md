# P3.4 — Zootown and Iron Hollow exploration
Date: 2026-12-15. Runtime integration of the six approved city illustrations and their location/character assets. See district.md, main-street.md, squirrel-park.md and iron-hollow-art.md for canonical art and design.
| City | Runtime ID | Places | Residents |
|---|---|---:|---:|
| District | zootown (preserved for old saves) | 7 | 7 |
| Main Street | main-street | 7 | 7 |
| Squirrel Park | squirrel-park | 7 | 7 |
| Iron Gate | iron-gate | 4 | 0 |
| Iron Mine | iron-mine | 7 | 7 |
| Toyforge | toyforge | 4 | 4 |
World > City > Location: all six destinations appear on the atlas and in its list with an Explore action. Outnet-ville is removed; Main Avenue is now Main Street. District is the physical location of the ZDA headquarters; no universal HQ shortcut. All four Iron Gate views are inspectable, including the sleeping guardian and eagle baked into art. No new unlocking puzzle or forced route.
The atlas pin positions are provisional on the existing world panorama; no new map artwork. City and location coordinates reference the approved landscape images; sprite positions/size are individually tuned for the scene, including the clock owl in its hollow. New resident dialogues and object inspections are bilingual, with a few free ordinary collectibles. Industrial resident names remain provisional bilingual role labels. No new treasure or ordinary-item definitions.
Travel follows the existing direct destination-cost model: Grand Central 1 turn, Iron Hollow 2 turns; local visits and ordinary inspections are free. The previous ZDA1–ZDA4 case generation pools are unchanged, and the six cities can be visited during any active case. A versioned new procedural case pool, bespoke mini-games and gate/elevator puzzles remain future work. The solver ignores cities and places unrelated to the case when proving a recovery path; actual game travel remains unrestricted. Old local saves receive defaults for newly introduced residents without resetting old evidence, social state or inventory.
All art from the previous ZIPs is required, not duplicated here. The patch checks that all 74 new asset paths (6 cities, 36 locations, 32 sprites) exist before changing code. Workbox precache size limit is raised to 5 MiB for the lossless approved backgrounds; no scaling or recompression.

Validation: 34 Vitest tests passed, including travel/visit/inspect/collect/dialogue across every new location, save migration and deterministic legacy cases. TypeScript and Vite production build succeeded. All 74 new artwork paths are present in the production service-worker precache. Visual positions are provisional pending a phone playtest.
