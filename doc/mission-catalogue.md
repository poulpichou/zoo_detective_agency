# Investigation mission catalogue — P3.46
## Principles
A case is a coherent chain/graph of small missions, not a permanent suspect grid or a moving-thief simulation. Each mission starts from a known lead, has a meaningful action or deduction, and produces a new lead, proof, access or recovered treasure. Several branches may be resolved in either order; a mission can be revisited when its inputs become available. Keep one clear next step visible in Junior, no automatic revelation of unknown facts. The same NPC may be honest, mistaken, helpful, reluctant, or dishonest for a credible (usually funny) reason. Not every lead points to a culprit; some point to a place, thing, witness or next puzzle. Use world lore, occupational skills and humorous traditions. No punitive timer or irreversible dead end.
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
| Corroboration | conflicting reports or incomplete document → verify independent source(s) → clarified event | Partial; claim conflicts and evidence analysis exist; more multi-source examples needed |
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
## Authoring & generator contract
- Write backward from the recovered treasure and a believable confession: identify why, how, who helped, and 3–6 mission outputs that connect to the solution. Use 2–4 different mission types per short case; longer mixed chains are optional. Avoid repeated confrontations and identical errands. At least one genuinely helpful character as content grows.
- Each node has a stable ID, localized title/prompt/result, relevant actors/places/props, prerequisites, output clue/item/evidence IDs, optional alternatives, next helpful hint and Junior affordance. The serial path is not a universal requirement. Model actual knowledge as collected IDs; never expose hidden answer in filters or hints before the necessary clues.
- For an alibi mission specifically: define an evidenced closed candidate set and time interval; every exclusion needs a reliable independent account or corroborated document covering that interval. Unknown remains possible. One remaining candidate yields a new explicit logical conclusion, not automatic guilt or automatic arrest. The conclusion is stored like any clue and must unlock a meaningful confrontation or follow-up. Do not equate absence of an alibi with guilt. A future variant may identify a courier or accomplice, not necessarily the thief.
- Current runtime represents most missions using CaseDefinition dialogue/search rules, clue dependencies and item tasks. P3.46 adds optional EliminationMission, derived progress and explicit deduce action; no separate mutable mission state or save format. No generic graph generator yet. Inspector validates references/shape, Solver executes actual reducer actions in both modes with empty bag/low trust before release. Narrative truth (e.g. a witness genuinely observed the complete interval) is still an authoring responsibility, not automatically proved by the structural validator.
- Test both alibi collection orders, no early conclusion, no invalid accusation, no lost tools, reload mid-mission, full ending. Future procedural trails: select approved templates with compatible roles and locations, prove a resource-independent path, reject inconsistent seeds, preserve legacy codes; never substitute random unrelated missions for a story.
