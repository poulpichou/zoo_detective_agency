# Gameplay — v0.4
Status: concept baseline, subject to playtesting. Audience: ages 7–10, especially Oscar and Basile. Mobile portrait, no real-time pressure.
## Core loop
1. At ZDA headquarters, choose one of six detectives (cosmetic differences only in V1).
2. Receive a case briefing and a randomized backpack of roughly ten items.
3. Investigate the crime scene, interview residents, inspect locations and follow clues across the world.
4. Identify and locate the offender, recover the stolen object, collect material evidence and secure a witness.
5. Attempt an arrest and receive a mission report.
## G1–G2: Time and travel (approved 2026-12-05)
The thief has a fixed secret itinerary of N city changes and a predetermined turn schedule, generated before play. Player actions never rewrite the route. The detective may catch up with or overtake the thief; clues persist after departure and testimony reflects the time of observation. Early arrest is possible in any city where the culprit is actually present, provided the applicable arrest conditions are met. No real-time clock.
| Action | Planned turns |
|---|---:|
| Interview, gift, tool use, search, arrest attempt | 1 |
| Travel between cities | 1–3 |
| Enter/leave a location in the same city, observe visible scenery | 0 |
| Read map, atlas, notebook, inventory, case file | 0 |
Any city can be selected, even without a clue. Travel costs vary from 1 to 3 turns; proposed distance bands are near, medium and far. The precise formula and transport routing are still open. Proposed automatic transport selection: automobile, train, boat or airship as appropriate. Show the cost before confirmation; avoid charging twice for one action.
The initial turn budget may be extended in every difficulty mode. Proposed implementation: at the original deadline, offer a choice to continue or finish with the current result; preserve the fixed route and keep the culprit reachable in the final hideout during overtime. Record overtime separately from on-time completion. Exact extension length, repeatability and scoring remain to be decided.
## G3: Exploration (approved 2026-12-05)
Each city has 3–6 locations. Select a location either on its interactive illustrated city map or from an equivalent list. Entering/leaving locations and observing scenery are free. Each location has 0–3 characters present simultaneously, interactive scenery objects and contextual action buttons; all essential interactions must also be accessible through buttons, without pixel hunting.
Permanent city geography, buildings and resident characters are separate from case-specific visitors, objects, clues, evidence and involvement in the crime. Residents retain their familiar identities; visitors vary between cases. The thief follows the fixed schedule; other dynamic visitors are a possible later extension.
Conditional access can be unlocked through suitable items or character interactions (e.g. a key or permission from a guard). Every required location or clue must remain reachable through a valid solution path.
Cities outside the thief's itinerary still support exploration, useful objects, exchanges and secondary events; absence of the thief does not imply an empty city. These activities must not invent false evidence of the thief's presence.
A first search of an object costs one turn. Its result is remembered and free to reread; reopening an unchanged object does not charge another turn or duplicate rewards. A new action enabled by a tool or changed state is distinct from rereading and may cost one turn. Log the original result in the notebook.
## G4: Characters and dialogue (approved 2026-12-05)
NPC identity, appearance, occupation, personality and individual preferences are permanent; involvement in the crime, knowledge, initial attitude, motives to lie and carried objects may vary by case. Species does not determine guilt or honesty. The same character may be a victim, witness, accomplice, culprit or uninvolved resident in different cases.
Trust is hidden and evolves through gifts, exchanges and services. Convey attitude through dialogue and expressions, never explicit trust scores. A proposed internal scale is -2 to +2; exact thresholds and adjustments remain tuning parameters. Trust and honesty are independent: a friendly NPC can lie and a hostile NPC can tell the truth.
Support binary choices, multiple-choice questions and open selection of any available inventory item or collected evidence; no free-text input required. Greetings, leaving and rereading dialogue are free. New questions, gifts, exchanges and presenting evidence normally cost one turn; service costs depend on their constituent actions.
Testimony consists of truthful statements (precise or partial) or deliberate lies only; no accidental misinformation. NPCs may decline to answer or have no knowledge. Every lie has a coherent motivation and accessible contradictory evidence. A player can confront a character with previously collected evidence to challenge a statement; confrontation may reveal a correction or new information but does not automatically prove guilt.
NPCs remember interactions throughout the case, including questions, answers, gifts, trades, services, promises, access permissions and rewards. Replaying unchanged dialogue cannot reroll answers or duplicate rewards; new information or state changes may unlock new responses. Keep the original testimony in the notebook even if later corrected.
Interactions may yield clues, material evidence, items, access, witness cooperation or amusing dialogue without useful information. Multi-step interaction chains are allowed, with complexity scaled to difficulty; suggested Junior mandatory chains of two or three interactions, subject to playtesting. The case validator must ensure all required dependencies are reachable.
Use predefined modular dialogue templates and deterministic state-dependent selection, fully offline; no live AI generation. Keep dialogue short, localized, age-appropriate and nonviolent.
## Inventory
Start with around ten random items (fruit, gifts, tools, oddities). Items can be collected, offered, exchanged or applied to a location or object. Example: eucalyptus for a koala, bananas for a monkey, honey for a bear. Species preferences are not absolute. Gifts may be consumed; tools generally persist. Proposed capacity 16; never make essential evidence impossible to collect because the bag is full. Every required object must be available through a reachable path, including after recoverable mistakes.
## Clues and deduction
Clues may point to a destination, suspect identity, hideout, object, evidence or witness. Combine independent clues (coastal + snowy = Frostport or another matching city). Use world metadata for valid deductions: climate, terrain, plants, local products, transport, appearance, accessories. Keep fact, testimony and inference distinct. Lies must have a reason and a way to be disproved; wrong clues must not lead to an unavoidable failure. A built-in illustrated atlas provides relevant facts without requiring outside knowledge. Optional assisted filtering highlights possible cities/suspects; contradictions prompt reconsideration, not automatic certainty.
## Case generation
Generate ground truth first: crime, victim, stolen item, culprit, route with timing, hideout, material proof, witness, optional accomplice. Then place clues, evidence, objects and NPC interactions, plus plausible distractions. Use a reproducible seed. Validate temporal consistency, reachability, enough independent information to deduce a unique solution, achievable arrest and mandatory evidence within turn budget. Reject invalid cases. Verify with automated solver and playtests; a solver that knows the hidden answer is not sufficient by itself.
## Victory and failure
Full success: correct culprit located and arrested, stolen object recovered, material evidence (e.g. photograph or pawprint) and willing witness obtained. Lower difficulties may waive some requirements. Exact arrest prerequisites, incorrect accusation penalties, extension mechanics and partial-success scoring are TBD. Arrest may occur in any city while the culprit is present; extensions are available in every mode. Keep feedback encouraging and explain missed clues after the case. No real-world policing simulation needed.
## Notebook
Automatically record turns, cities, places, people, exact dialogue, gifts, items, clues and evidence. Filter by category and city. Preserve source and time of each clue. Reading is free. Case file shows objective progress without spoiling hidden information.
## Difficulty (initial tuning targets)
| Mode | Route stages | Turn budget | Objectives | Duration |
|---|---:|---:|---:|---|
| Junior | 2–3 | 25 | 2 | 10–15 min |
| Detective | 3–5 | 35 | 3 | 15–25 min |
| Expert | 5–7 | 45 | 4 | 25–40 min |
Route stages include the initial crime city; exact conventions to finalize. Junior: direct clues, rare lies, assisted deductions. Detective: indirect clues, some lies, optional help. Expert: subtle clues, more contradictions, help optional. Test with children and adjust rather than treating these numbers as fixed.
## Open design questions
G1–G2: core decisions approved; exact travel cost formula, turn-boundary ordering and overtime/scoring details remain open. G3 exploration and G4 characters/dialogue: approved. Next: G5 inventory; G6 deduction; G7 evidence; G8 arrest; G9 generation and validation; G10 difficulty. Iterate in that order before locking the rules.
