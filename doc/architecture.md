# Architecture — v1.4
Proposed stack: TypeScript, React, Vite, Capacitor (Android/iOS), SVG map, JSON world data, IndexedDB local saves, Vitest. Approved target: installable mobile app, bilingual French/English and fully offline. Offline-first; no server, account, analytics, remote database or live LLM needed for V1. PWA installation is another option. Android builds on Windows; native iOS compilation needs macOS. Verify tooling versions when implementation begins.
## Separation
- src/engine/: pure deterministic state transitions and actions, case generator, validator, timeline, travel, interaction, inventory, investigation, arrest. No React or browser dependencies.
- src/world/: regions, cities, locations, characters, species, detectives, items, crimes and clue templates, with stable IDs and validated references.
- src/ui/: screens, components, theme and App. UI dispatches actions and renders public state, not hidden answers.
- src/services/: storage, audio and localization.
- public/assets/: map, regions, cities, locations, detectives, characters, items, audio, icons.
- tests/: unit, integration, seeded case-generation and solver tests.
- doc/: project specifications and interaction conventions.
## State
Immutable world definitions separate from seeded case truth and mutable player state. Save case seed, schema/content version, turn, location, detective, inventory, NPC interaction history, clues, evidence and event log. Preserve full generated case or pin content version for reproducibility. Autosave after completed actions; allow resume. No random outcomes on rerender. Store discovered public character profiles/preferences separately from case state; reset trust and case secrets each game. Keep world content and asset references data-driven so family-authored creatures, towns, transport inventions and treasures can be added without changing engine logic.
## Testing
Validate all data references, five pilot cities in prototype and 30 cities across 11 regions at full V1, valid routes, deterministic replay, turn costs, inventory conservation, consistent NPC testimony, solvability within reference targets and guaranteed recovery without time limits, save/load and localization coverage. Run multi-seed simulations, then test with children. Keep source code compact and modular.

## Content generation contract
Use stable IDs independent of display names, locale keys for both English and French, versioned JSON schemas, asset manifests and deterministic case fixtures. Compile/package all required runtime content, language files and art locally; no network dependency after installation. Separate generated/approved art from placeholders and authoring references. Test offline cold launch and resume, and avoid asserting full-world validation on a pilot dataset. Store content/asset generation scripts and prompt manifests in the repository; never bake hidden truth into public UI.

## Persistent UI shell
Keep gameplay state separate from ephemeral UI selection and presentation state. A shared exploration shell owns world/city/location context, selected target, contextual action panel and auxiliary overlays. Preserve map viewport/selection when closing drawers. UI-only navigation and selection must never dispatch turn-consuming engine actions. Test responsive layout and direct hotspot interaction before committing to final panel geometry.

Model regions as geographic world metadata only; use exactly world, city and location exploration contexts, with no intermediate navigation level. Persist per-NPC dialogue transcript and selected dialogue node separately from UI scroll state; render choices from engine-authorized actions, not invented live text. Keep the two-zone shell responsive and ensure transcript replay never mutates case state.

P1.1: React/TypeScript/Vite scaffold, pure reducer, bilingual fixtures, responsive overlay/split layout, PWA build and unit test. Layout changes do not dispatch gameplay actions. Prototype content is intentionally limited to Snowflake and does not yet implement full investigation rules.

## P2.1 data-driven foundation
- src/world/model.ts defines bilingual city, place, resident and permanent prop records with stable string IDs; src/world/content.ts contains the existing Snowflake catalogue and the Zootown placeholder. City/scene art, map anchors, resident placements and ordinary inspection/collection results belong to world data. A place can reference 0–3 resident IDs.
- src/cases/model.ts defines an authored case: briefing, treasure, starting city, culprit, per-resident dialogue rules, per-prop evidence overrides, difficulty goal and arrest requirements, medal budgets, hints and admission. src/cases/goldenPickle.ts is the original pilot case; cases/index.ts selects the active case. Permanent props can reveal different information in different cases.
- src/engine/game.ts exports createEngine(world, caseDefinition), a pure reducer factory. City travel, place and resident membership checks, per-resident conversation history, case evidence effects, optional collections, arrest and victory all use catalogue IDs. No Snowflake-specific IDs in reducer. src/ui reads the active catalogue and case instead of hardcoded scene mappings. Existing fullscreen styles are unchanged.
- Current limitations: only one authored case is selectable in the app, only Snowflake has playable illustrations, travel uses destination cost not a route graph, three evidence categories fixed, simplified pickle/hotdog inventory/activity, no persistence, trust or generator yet. P2.2 generalizes inventory and adds versioned saves; P2.3/P2.4 generalize dialogues and evidence; P2.5/P2.6 generation and solver. Multi-city/multi-resident reducer tests use synthetic fixtures, not new production content.
