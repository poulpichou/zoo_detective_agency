# Gameplay — v0.1
Status: concept baseline, subject to playtesting. Audience: ages 7–10, especially Oscar and Basile. Mobile portrait, no real-time pressure.
## Core loop
1. At ZDA headquarters, choose one of six detectives (cosmetic differences only in V1).
2. Receive a case briefing and a randomized backpack of roughly ten items.
3. Investigate the crime scene, interview residents, inspect locations and follow clues across the world.
4. Identify and locate the offender, recover the stolen object, collect material evidence and secure a witness.
5. Attempt an arrest and receive a mission report.
## Time and travel
The thief has a secret itinerary of N city changes, generated before play. Proposed model: the thief advances on a predetermined turn schedule and stays in the final hideout until the deadline. No real-time clock. Any city can be selected, even without a clue. Transport links and variable journey costs remain open decisions.
| Action | Proposed turns |
|---|---:|
| Interview, gift, tool use, inspection, arrest attempt | 1 |
| Travel between cities | 2 |
| Read map, notebook, inventory, case file | 0 |
Selecting menus is free; show an action's cost before confirmation. Whether moving inside a city costs turns is TBD. Avoid charging twice for one action.
## Exploration and characters
Each city has 3–6 locations, with characters and inspectable objects. Offer binary choices, multiple choices and open destination or inventory selections rather than requiring typed answers. Each NPC has independent attitude (cooperative/neutral/hostile), honesty, knowledge, relationship to the thief, preferences, possessions and memory. These traits are hidden. A friendly NPC can lie; an unfriendly NPC can tell the truth. Some give objects instead of clues, others respond to a suitable gift or trade. Repeated interactions must remain consistent. No violence or frightening punishments.
## Inventory
Start with around ten random items (fruit, gifts, tools, oddities). Items can be collected, offered, exchanged or applied to a location or object. Example: eucalyptus for a koala, bananas for a monkey, honey for a bear. Species preferences are not absolute. Gifts may be consumed; tools generally persist. Proposed capacity 16; never make essential evidence impossible to collect because the bag is full. Every required object must be available through a reachable path, including after recoverable mistakes.
## Clues and deduction
Clues may point to a destination, suspect identity, hideout, object, evidence or witness. Combine independent clues (coastal + snowy = Frostport or another matching city). Use world metadata for valid deductions: climate, terrain, plants, local products, transport, appearance, accessories. Keep fact, testimony and inference distinct. Lies must have a reason and a way to be disproved; wrong clues must not lead to an unavoidable failure. A built-in illustrated atlas provides relevant facts without requiring outside knowledge. Optional assisted filtering highlights possible cities/suspects; contradictions prompt reconsideration, not automatic certainty.
## Case generation
Generate ground truth first: crime, victim, stolen item, culprit, route with timing, hideout, material proof, witness, optional accomplice. Then place clues, evidence, objects and NPC interactions, plus plausible distractions. Use a reproducible seed. Validate temporal consistency, reachability, enough independent information to deduce a unique solution, achievable arrest and mandatory evidence within turn budget. Reject invalid cases. Verify with automated solver and playtests; a solver that knows the hidden answer is not sufficient by itself.
## Victory and failure
Full success: correct culprit located and arrested, stolen object recovered, material evidence (e.g. photograph or pawprint) and willing witness obtained. Lower difficulties may waive some requirements. Exact arrest prerequisites, incorrect accusation penalties, timeout handling and partial success are TBD. Keep feedback encouraging and explain missed clues after the case. No real-world policing simulation needed.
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
G1 time/calendar; G2 transport network; G3 location exploration; G4 dialogue/attitude; G5 inventory; G6 deduction; G7 evidence; G8 arrest; G9 generation and validation; G10 difficulty. Iterate in that order before locking the rules.
