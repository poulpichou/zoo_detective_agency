# Investigation trail — P3.41
Latest family direction: a mixture of logical deduction and treasure hunt, for children who may not read fluently yet. The aim is to discover a network of clues, places and people, not simply to eliminate a predetermined suspect list. This document supersedes incompatible earlier gameplay assumptions; keep the prior engine and old cases playable.
## Loop
1. ZDA chief gives the stolen object, crime date, initial clue/lead and suggested destination.
2. Inspect a scene, interview an animal or obtain a clue in exchange for help. Record discovered facts in the notebook automatically.
3. Interpret the clue: narrow down an animal, group, location, object or motive. The ZDA register contains public resident identities and usual locations; it is not a list of guilty animals.
4. Visit candidates, ask about the crime date or stolen object. A person may lie, be mistaken, be innocent or be involved without knowing it. Present a relevant discovered clue to challenge an actual statement. A successful confrontation unlocks a new fact, testimony, location or admission; an incorrect selection does not block the investigation.
5. Follow the next lead. Some evidence can be collected in advance or in parallel; return to witnesses later. A lead may point to a place with no accomplice.
6. Establish the culprit, motive, evidence, testimony and (when required) recovery of the stolen object. Resolve at the culprit's location. Never lose permanently: extra turns affect medal only. Chief hints remain available.
## Clue vocabulary for future case authoring
| Family | Examples | Inference / caution |
|---|---|---|
| Biological traces | feather, fur colour, scale, footprint, long beak, unusual tail | species or shared physical features; transfer is possible |
| Materials | sawdust, carved stone, sand, thread, dye, metal filings, clay | region, workshop or job; goods can travel |
| Food/products | banana, pickle, honey, local spice, wrapped pastry | market, warehouse, producer, transport |
| Photos/images | blurred silhouette, long-beaked bird, distinctive scarf, identifiable object, delivery sketch | distinguish class of animal from exact identity; identifiable original photo can rebut a claim |
| Documents | signed receipt, inventory, timetable, ledger, event ticket, torn map, handwritten letter, anonymous tip | date, route, participants; distinguish anonymous allegations/forgeries from authenticated documents |
| Geography | coat, snow, sea salt, jungle seed, mountain stone | plausible origin, never identity proof alone |
| Witness reports | sighting, overheard conversation, delivery, alibi | record speaker, place and time; corroborate |
| Timing | date, before/after an event, fresh tracks, clock or departure | reconstruct sequence, exclude impossible timeline when verified |
| Location objects | key tag, workshop piece, paint sample, numbered crate | inspect a specific location; next clue need not implicate someone |
| Motive | contest, debt, invention, collection, prank, mistaken belief | explains conduct but does not prove guilt |
| Direct evidence | signed transaction, authenticated image, matching unique object, recovered treasure, recorded admission | use only for justified contradiction/accusation |
## Semantics
- Lead: useful next question or destination. A material observation is real, but what caused it remains uncertain. Do not claim that a feather proves an animal committed the crime.
- Statement: attributed claim; can contradict another statement or a verified physical observation. A letter is evidence that the letter exists, not necessarily that its contents are true.
- Proof: a specific fact that rebuts a particular claim. Keep the selected clue and rule dependencies with the unlocked dossier entry. A check mark means it contributed to a successful discovery, not that it is true or that tapping a filter counts as use. Unknown traits do not constitute exclusion.
- Filters are scoped to the relevant person/group role (carrier, witness, suspect, etc.); never intersect two clues about unrelated people. Future multi-filter boards should retain unknowns and distinguish supported, incompatible and unresolved candidates, with explicit explanations. Manual accepted/uncertain/discarded marks do not change the underlying truth.
- Optional reward requests are disclosed by the resident. If required later, guarantee a recoverable/replenishable item source or an alternate free path. No real currency.
## Notebook
Left: one handwritten line per discovered clue, tick on use, warning for known contradictions. Right: treasure and case summary, objective stamps, discovered portraits and selected clue details. Read aloud. Separate register search by name, translated species, city, place/job; selected scoped clue can be toggled. Registry browsing is not guilt scoring. Physical-photo illustrations and richer visual connections are future work. Compact backpack shows 18 slots/page without redundant kit icons.
## P3.41 implementation: authored pilot
The Golden Pickle trail: Snowflake, Music Town, Tropico; first briefing and trace lead to a carrier, then a signed delivery, witness, inventor and recovered trophy. Three confrontations and a separate optional banana hint. Full solution is validated in both difficulties even with empty inventory and low trust. Junior accepts acquired photo; Expert analyses it. The photo is a textual evidence card, not a generated surveillance asset. Residents remain in their usual locations; current pilot uses explicit ordered dependencies, while evidence and first interviews can be obtained early. Old authored/generated cases remain available. Existing save version retained.
## Proposed next stages (not yet implemented)
- Catalogue public resident traits and location signatures in world data, with broad tags and verified matches (colour, feather/fur, beak, occupation, region materials/products, habits). Build reusable clue cards and an illustrated evidence library, including real sprite-based silhouette/photo compositions.
- Add reusable templates: trace-to-person, object-to-place, receipt-to-delivery, witness-to-alibi, silhouette-to-group, two-source cross-check, optional reward. Vary clue families and avoid repeating the same interaction several times in one case.
- Generate backwards from a solution: choose treasure, culprit, motive, event graph, 0–3 intermediaries and relevant public traits. Create a directed acyclic dependency graph with parallel branches and alternate verification routes; include believable innocent alternatives. Validate reachability, date/location consistency, truthful observations, contradiction edges, inventory availability, useful clues and a bounded solution under each difficulty. Seeded cases replay/share offline without live AI. Use authored pilots before replacing the legacy generator.
- Pursuit: fixed hidden itinerary, independently timed travel; fresh/stale evidence such as a recent receipt, warm meal, footprints or witness sighting. Reveal only last known location/time and possible next destinations, not the hidden exact location. Clue age should stay clear; no real-time countdown, and the culprit eventually waits at the last reachable destination. All proof collection remains possible after delay.
- Junior: clear icons/acoustic reading, two or three lead stages, stronger optional chief hints, little ambiguity. Expert: extra corroboration, intersecting scoped traits and moderate branching; never require arbitrary guessing or a permanently missable resource.
