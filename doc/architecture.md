# Architecture — v0.2
Proposed stack: TypeScript, React, Vite, Capacitor (Android/iOS), SVG map, JSON world data, IndexedDB local saves, Vitest. Offline-first; no server, account, analytics, remote database or live LLM needed for V1. PWA installation is another option. Android builds on Windows; native iOS compilation needs macOS. Verify tooling versions when implementation begins.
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
Validate all data references, 30 cities across 11 regions, valid routes, deterministic replay, turn costs, inventory conservation, consistent NPC testimony, solvability within reference targets and guaranteed recovery without time limits, save/load and localization coverage. Run multi-seed simulations, then test with children. Keep source code compact and modular.
