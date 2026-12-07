# Roadmap — v1.3
Design G1–G10 and W1–W10 complete (2026-12-06). See project_status.md for restart context. No engine, frontend or production artwork yet implemented.
1. Establish versioned world/content schemas, stable IDs, EN/FR localization keys and asset manifest; prepare the five-city pilot catalogue (Panda Village, Mangoville, Snowflake, Honey Hollow, Zootown).
2. Generate a small art reference batch: one family-selected detective, one city, one location, one treasure, a few ordinary objects and a period vehicle. Review with the family before scaling. No large batch without representative reference approval.
3. Generate approved references for all nine detectives, ZDA logo/badge, world map layout, pilot city maps and scenes, pilot residents, items/treasures, vehicles and UI. Preserve source prompts, versions, reference IDs and approval state. Keep placeholders distinct.
4. Build pure deterministic engine, Case Inspector and Case Solver; unit and seeded integration tests, no-loss recovery, replay and save/load. Can proceed independently of final art.
5. First compare two-zone UI layouts with scrolling illustrated conversations and hierarchical navigation on real phone sizes with the family; verify direct map/scene taps and minimal full-screen switches. Integrate playable portrait mobile prototype: five cities, multiple seeded cases, both difficulties, French/English, offline installable app. Test with Oscar and Basile.
6. Expand progressively to 30 cities, 11 regions, roughly 135 locations, 300 residents and 30 travelers; all cities accessible in full V1. Validate every batch and case.
7. Polish navigation, accessibility, localization, offline packaging and real-device testing. Verify Android/Windows and iOS toolchain constraints when implementation begins.

P1.1 scaffold: initial Snowflake navigation and conversation demo with modular overlay-first UI. Next P1.2 art reference approval; P1.3 replace placeholders and validate on phones, then complete scripted case before procedural generation.
