# World — v0.3
## W1: World geography (approved 2026-12-05)
A wholly fictional animal world inspired by Earth's geography, with exactly 11 regions and 30 cities across several continents and archipelagos. Geography, climate, landscapes and city properties remain fixed between cases. No seasonal landscape changes in V1. All cities are accessible from the first case. Species have typical regional habitats, but individuals may live or travel anywhere; species alone never determines location or guilt.
One large central city houses ZDA headquarters. Region and city names are short, evocative and playful English names. The illustrated adventure map shows recognizable landscapes and city miniatures; navigation has only two map levels: world and city. Regions are visible on the world map, not separate mandatory map screens. The city list is an accessible alternative.
Travel uses train, bus, boat or plane, selected automatically. Display travel cost before confirmation (1–3 turns per G2). Exact network, coordinates and cost calculation remain open. Map and metadata must agree.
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
| Sun Plains | Ostrich, gazelle | Watermelons | Plains railway station |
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
## Location types
Market, railway station, inn, warehouse, harbor, library, museum, cave, workshop, ZDA headquarters. Target 3–6 places per city, approximately 120–150 overall. Each city should have a distinct identity.
## Detectives
Turtle (observant), Badger (stubborn), Dragon (adventurous), Duck (sociable), Mole (explorer), Raccoon (resourceful). Six selectable agents with identical gameplay abilities in V1; names and final designs remain open.
## Example cases
The Golden Banana, the missing Lion King's Diamond, the Great Chocolate Factory burglary. Nonviolent mysteries and humorous motives.
