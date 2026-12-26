# Investigation mission types — P3.49
Canonical design reference for authored investigations; legacy procedural cases remain supported. This supersedes the earlier mission-catalogue.md.
## Canonical rule: missions are the atomic building blocks
A mission is a reusable narrative/functional unit, of **any** mission type below; it can contain several interactions. Topology is independent of mission type. The graph defines dependencies between mission outputs/inputs (facts, items, access, recovered treasure, etc.), not a list of fixed action pairings. Any compatible independent missions may run in parallel and jointly unlock a further mission of any type. Parallelism is optional, can involve more than two missions, can recur or be nested, and can include arbitrary-length chains. A single continuous trail is equally valid. There is no mandatory search/witness pair, no mandatory parallel phase, and no fixed 35% rule in the general design.
The three topologies in ZDA6 are only the narrow proof-of-concept implementation, not the permitted mission grammar. The family/LLM authoring process chooses the narrative graph and composes semantically compatible outputs and inputs. The runtime executes actual playable interactions, and the existing reducer and Inspector/Solver validate them. Do not build a general runtime generator for this purpose. A witness, repair, assembly, elimination, infiltration or any other mission can be an independent branch or an AND-join successor. Do not artificially restrict links by mission kind.
Example (illustrative, not an authored case):
- Briefing → parallel registry research (identifies a club) and repair (earns a key).
- Both results → infiltration (club identity + access key) → receipt investigation.
- Receipt → parallel photo analysis, alibi elimination, and a gift to a helpful witness.
- All three results → confrontation or new location search → recovery.
Every join must be justified by a coherent narrative need; avoid unnecessary chores. Optional/OR gates need explicit semantics and validation before being offered. The mission graph should remain a DAG; revisiting locations/interactions is not a new graph cycle.
## Principles
A case is a coherent chain/graph of small missions, not a permanent suspect grid or a moving-thief simulation. Each mission starts from a known lead, has a meaningful action or deduction, and produces a new lead, proof, access or recovered treasure. Several branches may be resolved in either order; a mission can be revisited when its inputs become available. Keep all currently available relevant leads clear in Junior, no automatic revelation of unknown facts. The same NPC may be honest, mistaken, helpful, reluctant, or dishonest for a credible (usually funny) reason. Not every lead points to a culprit; some point to a place, thing, witness or next puzzle. Use world lore, occupational skills and humorous traditions. No punitive timer or irreversible dead end.
## Mission types
Status: **Live** = demonstrated in deterministic authored cases; **Partial** = existing basic mechanics, richer implementation proposed; **Proposed** = not implemented as a distinct mechanic. Examples are design ideas, not approved new cases or art.
| Type | Input → action → output | Status / example |
|---|---|---|
| Briefing & initial lead | crime/date/circumstances → Baxter explains → first clue | Live; anonymous tip, witness, object or location |
| Search / hidden object | named place/lead → inspect relevant POI → material, document, testimony location or treasure | Live; checklist only for useful discoveries |
| Material trace | sample (feather, fur, stone, sand, thread, wood, dye, ore) → inspect or consult specialist/registry → compatible group or workshop | Live (feather/stone); source ≠ guilt |
| Public registry research | clue with public trait/job/product/geography → filter encyclopedia → suitable person/place | Live; no case spoilers, don't exclude unknown traits |
| Photography / silhouette | image with partial trait, object or landmark → compare public profiles → witness/possible group | Live; visual reconstruction is labelled, never invent automatic face recognition |
| Anonymous message | note with ambiguous phrase, map or code → interpret or consult local → next actionable lead | Live; distinguish allegations from verified facts |
| Document / cargo trail | receipt, badge list, ticket, transport ledger → match number/date/sender → destination or restricted access group | Live; clues may be checked in parallel |
| Honest witness | question relevant to known facts → testimony → next person/place or verified alibi | Live; help freely, avoid needless lies |
| Gift / trade | helper asks for specific renewable object → collect and give → information or exchanged item | Live; never consume last indispensable unique tool |
| Repair | described broken object → choose matching tools/materials → repaired object or helpful owner | Live (shoe); reusable tools retained |
| Recipe / assistance | missing food/ingredients → select safe eligible items → completed favor → lead | Live (soup); reproducible supplies, cap 3 |
| Assembly / modification | recipe or craftsman request → combine tools/components → named access object | Live (Flying Harmonica); validate exact combination before consuming |
| Infiltration / membership | known odd club and entry condition → show invitation, crafted object or perform a benign custom → meet insider | Live (Brotherhood); playful fictional society, no real trespass instructions |
| Confrontation | suspect statement + relevant contradictory discovery → show evidence → confession/justification and next lead | Live; named witness quotes, irrelevant clue gets varied reply |
| Alibi elimination (scoped) | verified closed group of 3–4 possible actors + precise interval → obtain independent alibis in any order → cross out confirmed innocents → explicitly select remaining person → logical conclusion clue → present it | Live (Impossible Solo); absence of witness alone does not eliminate or establish guilt; closed group must be justified and remaining actor still confesses/proof/recovery required |
| Corroboration / synthesis | compatible facts from one or several missions → compare and verify → new actionable fact or access | Live in ZDA5/6 proof + testimony pilot; a witness alone is not proof of guilt. An AND join is topology, not a special mission kind. |
| Motive discovery | known suspect/relationship → question or look at notes → explanation of odd behavior | Live through confession; proposed motive-led hypotheses that need proof |
| Evidence analysis | photo/template/details → select correct observation → verified evidence | Live, Expert verification; unlimited retries; avoid arbitrary riddles |
| Access & key | closed door or invitation → identify keeper/obtain reusable access → reveal next interaction | Partial; item gating exists, general location access state proposed |
| Story-led relocation / tail | NPC has left expected place → witness, tracks, destination note → follow coherent route to next scene | Proposed; discrete authored states, no countdown, no permanently missed target; optionally notice recent departure, not a continuous schedule |
| Reconstruction / order | collected dates/pictures/fragments → arrange 3–5 events or match related pairs → verified sequence | Proposed; visual/audio alternative and recoverable errors |
| Treasure recovery | credible lead or confession → inspect cache → treasure evidence | Live |
| Resolution / debrief | required evidence, recovery + accusation at correct person → victory → Baxter explains and thanks | Live; summary / clues tab and medal; future richer route reconstruction |
## Interaction grammar
| Interaction | Input / state gate | Output / safety |
|---|---|---|
| Travel / enter / exit | known playable location; world route or neighbor | fictional diary travel time, normal turn cost; local navigation free |
| Inspect / search / collect | current POI, optional prerequisite clues | protected clue or renewable supply; repeat safe; inspection voiced |
| Talk / greet / ask about crime or date / goodbye | local character, visible eligible dialogue | varied reply, optional new clue, voluntary exit |
| Read / listen / filter registry / mark | collected clue or public encyclopedia | knowledge or player annotation; never grants hidden evidence |
| Verify / compare / deduce | completed prerequisite evidence, selected observation or remaining candidate | validated clue/verification; wrong answer has no irreversible cost |
| Gift / trade / help / repair / assemble | eligible objects and character task | safe inventory transaction, new item/lead; wrong recipe keeps items |
| Show object / show proof / confront | collected evidence, matching rule, local NPC | explanation, confession, access or helpful reply |
| Gain access / infiltrate | explicit entry requirement | new event or dialogue; broader scene transitions proposed |
| Follow / revisit | lead to likely destination, optional departure event | next fixed stage; no chase clock, missed lead recoverable |
| Accuse / recover / debrief | required valid evidence and authored confession/recovery rules | immediate winner report; free exploration or start new |
## Authoring & execution contract
- Write backward from the recovered treasure and a believable confession: identify why, how, who helped, and 3–6 mission outputs that connect to the solution. Use 2–4 different mission types per short case; longer mixed chains are optional. Avoid repeated confrontations and identical errands. At least one genuinely helpful character as content grows.
- Each node has a stable ID, localized title/prompt/result, relevant actors/places/props, prerequisites, output clue/item/evidence IDs, optional alternatives, next helpful hint and Junior affordance. The serial path is not a universal requirement. Model actual knowledge as collected IDs; never expose hidden answer in filters or hints before the necessary clues.
- For an alibi mission specifically: define an evidenced closed candidate set and time interval; every exclusion needs a reliable independent account or corroborated document covering that interval. Unknown remains possible. One remaining candidate yields a new explicit logical conclusion, not automatic guilt or automatic arrest. The conclusion is stored like any clue and must unlock a meaningful confrontation or follow-up. Do not equate absence of an alibi with guilt. A future variant may identify a courier or accomplice, not necessarily the thief.
- Current runtime represents most missions using CaseDefinition dialogue/search rules, clue dependencies and item tasks. P3.46 adds optional EliminationMission, derived progress and explicit deduce action; no separate mutable mission state or save format. P3.47 introduces a small versioned ZDA5 procedural graph template: two independent leads join at the culprit interview, then confrontation and recovery. Photo or document variants. A generalized automatic composition engine is no longer a planned requirement; prioritize authoring tools and a reusable executor. Inspector validates references/shape, Solver executes actual reducer actions in both modes with empty bag/low trust before release. Narrative truth (e.g. a witness genuinely observed the complete interval) is still an authoring responsibility, not automatically proved by the structural validator.
- Test both independent branch and alibi collection orders, no early conclusion, no invalid accusation, no lost tools, reload mid-mission, full ending. Future authored trails: select compatible roles and locations, prove a resource-independent path, preserve legacy codes; never substitute random unrelated missions for a story. See [case authoring guide](case_authoring.md).

## Narrative topology: missions as a dependency graph
A mission is not necessarily a city visit or one action. It may group search + talk + repair into one meaningful goal. Treat an investigation as a directed acyclic graph of information/access milestones (DAG), with repeatable interactions outside the graph. Progress is derived from protected discoveries, not a fixed global story step, and travel is not a logical dependency except actual presence.
| Topology | Meaning / example | Runtime |
|---|---|---|
| Sequence A → B | A letter reveals the workshop, where a receipt reveals the buyer | Live |
| Fork A → B and C | Opening reveals a ticket booth and a witness; both are immediately actionable | Live |
| AND join B + C → D | Independent witness and signed document corroborate the same event; both unlock the suspect interview | Live, multiple requiresClues |
| Parallel clusters | Each branch may contain several steps, e.g. witness → repair → information while document → registry → photograph proceeds independently | Supported by existing prerequisites; authored content can use it |
| OR join B or C → D | Different reliable means of establishing the same fact, not interchangeable unrelated clues | Proposed generic OR and alternative path validation; existing confrontation accepts any configured proof after prerequisites |
| Optional branch | Help a resident or discover lore for optional hint, not required to finish | Existing social interactions; formal optional mission scoring proposed |
| Conditional fork | Choose one of two routes depending on known information, e.g. interview vs document | Proposed generator template selection; no irreversible choices |
| Rejoin / final synthesis | Combine earlier facts, establish motive, recover treasure and confront/arrest | Live |
Example P3.47 generated structure:
```mermaid
flowchart TD
  A[Baxter briefing] --> B[Inspect photo or signed slip]
  A --> C[Interview independent witness]
  B --> D[Both leads collected]
  C --> D
  D --> E[Question suspect]
  E --> F[Show relevant evidence / confession]
  F --> G[Recover treasure]
  G --> H[Final accusation / debrief]
```
The novice UI explicitly lists both activities with checkmarks. The generator and solver are independent of the order. No countdown, no exact requirement to travel from one lead to the other first. A user can leave, explore and return.
### Data contract for future reusable mission templates
- Stable template/version and instance ID; mission kind and localized objective.
- Role slots (witness, reluctant helper, specialist, accomplice, culprit), locations/objects/traits required, world-compatibility constraints, and fact model (event, time, actor, subject, relation, reliability).
- Input expression: allOf discovery IDs (existing requiresClues), optional anyOf alternatives (future explicit mechanism), item/resource and local-presence conditions. Unlock only when inputs actually hold. Output: actionable lead, corroborated fact, access, item, proof, or confession. Facts immutable; NPC attitudes may evolve.
- UI: only show known objectives and discovered facts. Junior highlights available actions and can read them aloud; Expert may require independent verification or logical work. Do not reveal hidden NPCs, unused branch outputs or exact solution.
- Author the ending first, select coherent treasure and motive, choose complementary mission types, allocate actual playable world roles, establish a branching graph, then realize dialogue/search rules. Avoid overusing one mission type per story; alternate observation, reasoning, social interaction, object use and discovery. Prefer meaningful narrative connections over random chores.
- For every required node ensure reachable dependencies, no cycles, no contradictory prerequisites, no consumed unique resources, no permanently missed witness. Validate both modes using actual reducer. Test each branch ordering, reload between branch completions, irrelevant evidence, wrong choices, and the final merge. For alternative paths validate each intended route, not merely one success. Distinguish a structural solver from narrative review: a solved graph may still tell a weak story.
- Generator versions are frozen once shared. Existing ZDA1–5 code outcomes must stay unchanged; the optional legacy random provider uses ZDA6. P3.47 does not yet implement a general template composer, dynamic pursuit, timeline reconstruction or universal OR prerequisites.
## Dialogue variation and factual consistency
- Separate semantic facts from surface wording. A witness's observation, a suspect's claim, and a confession must remain consistent across translations, rereads, save/restore and alternate orders. A generic answer never counts as an alibi or evidence. Unknown information remains unknown. No runtime AI dependency.
- Use distinct bilingual whole-sentence variants rather than swapping synonyms mechanically. Choose by character personality, case context and stable deterministic seed; use actual local job, interests and supplied objects where relevant. Friendly, curious, shy, grumpy, playful, proud, careful and dreamy speech styles should sound different. Vary length, punctuation and humor naturally; avoid stock formulas. Do not fabricate facts or add emotional labels to prove guilt.
- P3.47 adds personality-specific greetings, uncertain recollections, rumours, farewells and mood replies, varied gift reactions with unchanged trust semantics, and equivalent generated case witness/denial variants. Existing authored factual responses remain curated. TTS speaks exactly the selected visible response. Do not generate alternative factual testimony that changes the logic.
- Future: curated optional follow-up and acknowledgment variants for mission-specific participants, differentiating helpful witnesses from mistaken or reluctant helpers. Keep important facts short and readable for children.
## P3.47 family test codes
- ZDA5-00000002 — Golden Lama, Music Town, photo + witness.
- ZDA5-00000011 — Golden Fishy, Music Town, photo + witness.
- ZDA5-00000015 — Golden Spaceship, Tropico, signed slip + witness.
Select Surprise case, enter the code, then choose Junior or Expert. The code is deliberately fixed for repeatable family feedback; new random starts use ZDA6.

## P3.48 — optional parallelism
Implementation note, not a general design restriction: parallel branches are an occasional pacing device, never a requirement for every case. Most stories may use a straightforward chain, with a real narrative reason for each unlock. ZDA6 uses a seeded 35% chance of the existing independent search + testimony topology; otherwise either a search reveals the witness lead and unlocks the interview, or a witness reveals where to search. Both routes merge at the contradiction, confession and recovery. ZDA5 retains its original always-parallel behavior for old codes. This is still a local two-lead pilot, not the complete graph composer. Future templates may include multi-city trails, gates, alibis and tasks in varying combinations. A branch should earn its place in the story; do not add errands merely to increase complexity.
### P3.48 family test codes
| Code | Treasure | Lead topology |
|---|---|---|
| ZDA6-00000002 | Golden Book | Parallel |
| ZDA6-00000009 | Golden Serum | Proof first |
| ZDA6-00000011 | Golden Egg | Proof first |
| ZDA6-00000015 | Golden Dinosaur Transformer (Thor) | Witness first |
| ZDA6-00000032 | Golden Knight Bear (Archer) | Parallel |
Seed sweep 0–99: 35 parallel, 31 witness-first, 34 proof-first. All 12 treasures represented; both difficulties solved by actual reducer actions.

## Current authoring decision (supersedes older generator proposals)
The creative composer is the family working with a capable development-time LLM, following [case_authoring.md](case_authoring.md). The graph is an authoring model and, where useful, a data/runtime contract; generation of novel cases inside the application is not a goal. ZDA6 is a frozen pilot, not a content strategy or limit on authored missions.

## Acquisition versus mission resolution
Every mission has independent acquisition availability and resolution prerequisites. Pre-existing paperwork, physical traces, witness statements and alibis can be acquired early (potential backpack information record, if it passes all early-collection checks); the logic combines them when context arrives. A closed-set elimination can resolve automatically when every exclusion and roster are known. Locked compartments/hidden treasure, trust requests, meaningful confrontations and actual repair actions remain gated. Avoid invisible state changes on previously searchable POIs; reveal a new marker and communicate the destination. Optional notes can be collected without affecting the solution.

## Current — Missions versus information records (P3.61+)
A mission is a goal with dependencies and an outcome. Information is a persistent record (document, testimony, observation, trace, etc.) that may be collected before a mission when it passes the context and pacing checklist in [case_authoring.md](case_authoring.md). A precise witness question requires established context; an early clue must not shortcut too much of the investigation. Keep optional/potential records in the backpack; mission progress is presented in the notebook. Validate meaningful shortest routes and alternate branch orders; no mandatory number of parallel branches. The assistant follows [case_review.md](case_review.md) and records findings in [case_review_log.md](case_review_log.md). The historical procedural patterns above are examples only, not generation rules.
