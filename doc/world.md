# World — v0.7
## Family creative charter (approved 2026-12-06; overrides earlier conflicting decisions)
Zoo Detective Agency belongs to Oscar, Basile and their father. Family ideas are primary, not merely suggestions to fit an AI-generated catalogue. The setting is whimsical anthropomorphic medieval fantasy crossed with playful steampunk: animal towns, castles, taverns, workshops, wooden ships, brass gears and absurd inventions. No goblins, orcs, modern buses, trains or aircraft. Mammoths and dinosaurs coexist naturally with other animals. Magic and impossible inventions are welcome, but mysteries remain child-friendly and logically solvable.
Required playable species: panda, monkey, bear, mammoth, dinosaur, Scottish Highland cow, red panda, donkey and hippopotamus. Include all nine; names, dinosaur type, costumes and personalities are family decisions, not finalized by the assistant. Inspector Bao is a previous panda name option only. The earlier six-agent roster is superseded. Include ice hockey, hot dogs, pasta pesto and pickles as recognizable activities, foods, gifts, locations or case material. Preserve the family's treasure names: The Golden Pickle, The Golden Corn, The Golden Flying Harmonica, The Golden Banana and The Magic Guitar. Golden Hockey Stick is an optional assistant suggestion, not approved. Additional ideas proposed for review: mammoth ice hockey tournament, hot-dog tavern, pesto kitchen, pickle workshop; wind-up carriage, mechanical walking machine, fish-shaped submarine, flying bicycle, propeller airship and paddle-wheel ship.
Creative ownership: preserve prior G1–G10 mechanics. Treat existing city, location and NPC catalogues as adaptable starting material rather than fixed production commitments; family can rename, replace or invent entries. Never silently lock assistant suggestions. Build pilot content before expanding. See W6–W10 for remaining design decisions.
## W1: World geography (approved 2026-12-05)
A wholly fictional animal world inspired by Earth's geography, with exactly 11 regions and 30 cities across several continents and archipelagos. Geography, climate, landscapes and city properties remain fixed between cases. No seasonal landscape changes in V1. All cities are accessible from the first case. Species have typical regional habitats, but individuals may live or travel anywhere; species alone never determines location or guilt.
One large central city houses ZDA headquarters. Region and city names are short, evocative and playful English names. The illustrated adventure map shows recognizable landscapes and city miniatures; navigation has only two map levels: world and city. Regions are visible on the world map, not separate mandatory map screens. The city list is an accessible alternative.
Travel uses fantastical period-compatible land, sea and air inventions, selected automatically; no modern buses, trains or planes. Exact vehicle catalogue awaits W7. Display travel cost before confirmation (1–3 turns per G2). Exact network, coordinates and cost calculation remain open. Map and metadata must agree.
Permanent structured city properties drive clue generation: climate, terrain, water/coast/island, flora, local products, typical species, landmarks, transport, architecture, symbols and traditions. Keep factual world data separate from case-specific events and testimony.
## W2: City catalogue (approved 2026-12-05)
The following 11 regions and 30 city names are approved. Zootown is the capital and ZDA headquarters.
| Region | Cities |
|---|---|
| Oakwood | Acorn Town, Foxbridge, Mossville |
| Mango Jungle | Mangoville, Banana Falls, Canopy City |
| Golden Savannah | Baobab Town, Lion's Rock, Sun Plains |
| Silver Peaks | Snowpeak, Pine Valley, Marmot Hill |
| Bamboo Valley | Panda Village, Bamboo Bay, Redleaf |
| Sandy Dunes | Oasis Town, Date Palm, Sandstone |
| Frostlands | Penguin Port, Snowflake, Iceberg Bay |
| Coconut Islands | Coconut Bay, Turtle Island, Coral Cove |
| Eucalyptus Coast | Koala Creek, Kangaroo Springs |
| Berry Meadows | Berryville, Carrot Town, Honey Hollow |
| Grand Central | Zootown |
Every city has a full illustrated atlas entry accessible from the start. Record climate, terrain, vegetation, water, typical species, local products, architecture, transport, landmark, traditions, size, symbol and flag, plus map coordinates and stable IDs. Assign 2–4 typical species (nonexclusive), 1–3 specialties (possibly shared), at least one unique iconic landmark, a city symbol and small flag, and at least one local tradition or festival. Village, town and metropolis sizes vary. Each city has its own architecture and palette within a shared art style. Shared properties enable clues to narrow candidates incrementally; unique landmarks may provide precise clues. Festival timing and other case-specific events must be consistent with the fixed world and case chronology.
### City identity baseline
The following concepts preserve the W2 proposals; exact values for remaining fields (including flags, festivals, transport, coordinates and water) are to be developed with the map and W3–W7. Do not treat unspecified metadata as negative evidence.
| City | Typical species | Specialties | Landmark |
|---|---|---|---|
| Acorn Town | Squirrel, badger | Hazelnuts, acorns | Giant mill |
| Foxbridge | Fox, otter | Apples, blackberries | Great red bridge |
| Mossville | Hedgehog, mouse | Mushrooms | Root houses |
| Mangoville | Monkey, toucan | Mangoes | Grand fruit market |
| Banana Falls | Gorilla, frog | Bananas | Giant waterfall |
| Canopy City | Sloth, parrot | Papayas | Treetop city |
| Baobab Town | Elephant, giraffe | Baobab fruit | Ancient baobab |
| Lion's Rock | Lion, zebra | Melons | Rock fortress |
| Sun Plains | Ostrich, gazelle | Watermelons | Plains mechanical carriage depot |
| Snowpeak | Ibex, eagle | Crystals | Astronomical observatory |
| Pine Valley | Marmot, hare | Blueberries | Mountain lake |
| Marmot Hill | Marmot, chamois | Cheese | Tunnel network |
| Panda Village | Panda, red panda | Bamboo, tea | Panda temple |
| Bamboo Bay | Crane, panda | Tea, bamboo | Lantern harbor |
| Redleaf | Red panda, macaque | Lychees | Red-leaf garden |
| Oasis Town | Fennec, camel | Pomegranates | Great oasis |
| Date Palm | Meerkat, lizard | Dates | Palm grove |
| Sandstone | Scorpion, jerboa | Figs | Ancient ruins |
| Penguin Port | Penguin, seal | Fish | Icebreaker harbor |
| Snowflake | Arctic fox, polar bear | Ice crafts | Ice palace |
| Iceberg Bay | Walrus, puffin | Shells | Giant icebergs |
| Coconut Bay | Parrot, crab | Coconuts, pineapples | Shell lighthouse |
| Turtle Island | Turtle, iguana | Pineapples | Turtle sanctuary |
| Coral Cove | Seahorse, otter | Pearls | Underwater aquarium |
| Koala Creek | Koala, wombat | Eucalyptus | Tree library |
| Kangaroo Springs | Kangaroo, emu | Macadamias | Hot springs |
| Berryville | Rabbit, hedgehog | Strawberries, raspberries | Jam factory |
| Carrot Town | Rabbit, sheep | Carrots | Cooperative farm |
| Honey Hollow | Bear, bee | Honey | Colorful apiary |
| Zootown | Mixed; provisional raccoon, pigeon, dog, turtle | Trade, inventions | ZDA headquarters |

## World schema
Regions contain cities. Cities have stable IDs, localized names, map coordinates, climate, terrain, coastal/island flags, local flora/products, typical species, monuments, transport and location IDs. Actual map geometry and metadata must agree. Locations have stable IDs, type, city, residents, objects, inspection points and artwork. Character records include personality, occupation, likes/dislikes and appearance; case-specific secrets are separate.
## W3: Locations and buildings (approved 2026-12-06)
Nine categories: commerce, transport, food and lodging, culture, crafts and industry, nature, homes, secret places, institutions. Include unusual places. Each city has 3–6 locations according to size, approximately 135 overall. One interactive scene per location, indoor or outdoor; no room-by-room navigation in V1. All locations are selectable from the city map and equivalent list without intermediate movement cost. Conditional entrance may still require keys, tools, trust or services; guarantee recovery paths and alternatives where required (G3–G9).
Each location has original artwork in the shared visual style: permanent background and furnishings, dynamic character sprites and variable item/evidence overlays. Use 0–3 visible characters integrated into the scene and accessible through a list. Provide approximately 3–6 interactive objects per location, including permanent inspection points and case-specific items. Support direct taps and accessible list/buttons; no mandatory pixel hunting. Small state-dependent visual changes are supported (e.g. an opened door), without regenerating whole scenes. Permanent architecture, names, functions and resident identities are separate from case-specific presence, trust, clues, evidence, access and objects. All locations, including those outside the case route, remain explorable and can offer secondary interactions/discoveries. No required objective may become permanently unreachable.
Produce backgrounds progressively, starting with pilot cities; do not require the entire art catalogue before engine development. Each scene record needs stable location and city IDs, category, background asset, normalized sprite/object anchors and hit regions, accessible labels, state variants, permanent objects and resident references. Exact coordinates and assets are later production work.
### Approved initial catalogue
Exact tally: 135 candidate locations across 30 cities. Names are the former approved starting catalogue, adapted provisionally to the new setting; repeated labels in different cities have distinct stable IDs.
| City | Locations |
|---|---|
| Acorn Town | Grand Mill, Nut Market, Acorn Inn, Forest Trail |
| Foxbridge | Red Bridge, Riverside Market, Ferry Dock, Fox Café |
| Mossville | Root Houses, Mushroom Shop, Mossy Cave |
| Mangoville | Grand Fruit Market, Mango Café, Jungle Carriage Depot, Fruit Warehouse, Monkey Workshop, Chocolate Factory |
| Banana Falls | Giant Waterfall, Banana Plantation, Rope Bridge, Waterfall Cave |
| Canopy City | Treetop Market, Canopy Library, Jungle Skyport, Treehouse Inn, Observation Tower |
| Baobab Town | Ancient Baobab, Savannah Market, Watering Hole, Safari Carriage Depot, Savannah Inn |
| Lion's Rock | Rock Fortress, Melon Market, Royal Museum, Lion's Café |
| Sun Plains | Plains Carriage Depot, Watermelon Farm, Windmill, Safari Camp |
| Snowpeak | Observatory, Crystal Cave, Mountain Hotel, Clockwork Lift, Eagle Lookout, Ice Mammoth Cave |
| Pine Valley | Mountain Lake, Pine Forest, Clockwork Carriage Depot, Berry Bakery |
| Marmot Hill | Marmot Tunnels, Cheese Shop, Mountain Farm |
| Panda Village | Panda Temple, Bamboo Forest, Tea House, Lantern Workshop, Peanut Butter Factory |
| Bamboo Bay | Lantern Harbor, Bamboo Market, Tea Warehouse, Floating Restaurant, Lantern Square |
| Redleaf | Redleaf Garden, Lychee Market, Mountain Shrine, Red Panda Inn |
| Oasis Town | Great Oasis, Desert Market, Camel Station, Oasis Inn, Juice Shop |
| Date Palm | Palm Grove, Date Market, Desert Workshop, Caravan Camp |
| Sandstone | Ancient Ruins, Archaeology Museum, Crystal Shop, Hidden Chamber |
| Penguin Port | Icebreaker Harbor, Fish Market, Polar Café, Shipping Warehouse, Polar Inventors' Workshop |
| Snowflake | Ice Palace, Ice Sculpture Workshop, Snow Hotel, Frozen Lake |
| Iceberg Bay | Iceberg Lookout, Shell Museum, Seal Harbor, Coastal Cave |
| Coconut Bay | Shell Lighthouse, Coconut Market, Ferry Dock, Beach Café, Fisherman's Hut |
| Turtle Island | Turtle Sanctuary, Pineapple Farm, Sandy Beach, Island Village |
| Coral Cove | Underwater Aquarium, Pearl Shop, Diving Center, Coral Harbor, Seahorse Palace |
| Koala Creek | Tree Library, Eucalyptus Forest, Koala Café, Creek Bridge |
| Kangaroo Springs | Hot Springs, Macadamia Farm, Outback Carriage Depot, Kangaroo Workshop, Red Rock Trail |
| Berryville | Jam Factory, Strawberry Farm, Berry Market, Bakery, Village Square, Giant Strawberry Maze |
| Carrot Town | Cooperative Farm, Carrot Market, Rabbit Burrows, Farm Shop |
| Honey Hollow | Colorful Apiary, Honey Shop, Bear's Inn, Flower Meadow |
| Zootown | ZDA HQ, Grand Travel Hall, Grand Museum, City Market, Inventors' District, Grand Hotel |
## W4: Playable detectives (approved 2026-12-06)
All nine agents are available from the start; select one at the beginning of each case. Differences are exclusively cosmetic and narrative. Identical action options, costs, investigative capabilities, permanent ZDA kit and randomized initial inventory rules for every agent. No species-specific shortcuts or gameplay bonuses. Personalized dialogue and humorous reactions must not change clues, choices, trust mechanics or outcomes.
Each agent has a distinct personality, motto, humorous quirks, clothing and accessories, with a common ZDA badge. Alternative outfits and cosmetic badges may be earned as rewards; no functional effects. During play, show the agent portrait in dialogue and a small map icon.
Create a canonical character reference sheet in a common original art style before generating variant assets. Include full-body views (front, three-quarter and back), portrait, consistent proportions, colors, clothing and accessories. Required expressions: neutral, happy, thoughtful, surprised and puzzled. Derive all variants from the reference; exact wardrobe and palette are provisional until artwork approval.
### Family-approved species
| Species | Name |
|---|---|
| Panda | Inspector Bao (previous option; confirm with family) |
| Monkey | To invent |
| Bear | To invent |
| Mammoth | To invent |
| Dinosaur | To invent; species/type open |
| Scottish Highland cow | To invent |
| Red panda | To invent |
| Donkey | To invent |
| Hippopotamus | To invent |
All prior detective customization and identical-capability rules remain. Other animal species may appear as residents. Names, traits, mottos and reference sheets are open until family approval.
## W5: Residents and travelers (approved 2026-12-06)
Long-term indicative target approximately 300 individually authored permanent residents, distributed according to city size, and approximately 30 itinerant characters with permanent identities. Suggested resident counts: village 6–8, town 8–12, large city 12–16, Zootown 18–20; calibrate the totals when assigning the full roster. Produce characters progressively by city. Each has a unique name, appearance and identity. Residents have a permanent home and usual location, with occasional narratively justified movement. Travelers can visit different cities in each case, with coherent itineraries and knowledge; retain identity and appearance. Respect the 0–3 visible characters per scene rule.
Jobs affect plausible knowledge, services and available objects. Examples: merchant, captain, guard, librarian, inventor, farmer, cook, pilot, archaeologist, photographer, travel-hall keeper, artist. Eight primary personality archetypes: friendly, grumpy, shy, scholarly, foodie, prankster, absent-minded, suspicious; combine with individual traits. Preferences combine species-typical tastes with individual passions. Permanent social relationships include friendship, family, colleagues, rivals and neighbors. Use relationships to motivate plausible assistance or deliberate lies, never to imply guilt automatically.
Case-specific roles, initial trust, knowledge, motives and presence vary according to narrative compatibility; species, profession and personality never determine guilt or honesty. Trust remains hidden and resets for every new case. Memory of interactions persists during a case. Public character profiles unlock at the first encounter and are enriched with discoveries; discovered stable profiles and preferences persist between cases. This is specific to character profiles and does not restrict the city, species or item atlas approved in G6. Suspect cards must still provide the public descriptors necessary to solve the current case, even before first encounter. Do not carry case-specific evidence, trust or guilt into a new case.
Character records include stable ID, name, species, home city, usual location, occupation, archetype, individual traits, likes/dislikes, passions, social links, body color, clothing, accessories, footprint type and art references. Physical attributes (species, color, clothing and accessories) can serve as identity clues; art and metadata must agree. Provide neutral, cooperative, suspicious, annoyed and surprised expressions. Keep private case truth separate from permanent data and public profiles.
### Example residents (working concepts)
| Name | Species | City / location | Job / personality | Preferences |
|---|---|---|---|---|
| Professor Gum | Koala | Koala Creek / Tree Library | Librarian; scholarly, sleepy | Eucalyptus, old maps; dislikes noise |
| Mr. Peanut | Panda | Panda Village / Peanut Butter Factory | Food maker; foodie, experimental | Peanuts, chocolate |
| Captain Wally | Walrus | Iceberg Bay / Seal Harbor | Captain; storyteller | Shells, fish |
| Camille Chameleon | Chameleon | Zootown / Inventors' District (provisional) | Artist; imaginative | Paint, flowers |
| Sir Bubble | Seahorse | Coral Cove / Pearl Shop | Pearl merchant; curious | Pearls, rare seaweed |
These are proposed seed characters, not the complete roster. Develop resident assignments, relationships and assets progressively.
## Example cases
The Golden Pickle, The Golden Corn, The Golden Flying Harmonica, The Golden Banana, The Magic Guitar. Other previous example cases are optional. Nonviolent mysteries and humorous motives.
