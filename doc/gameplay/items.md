# Items and treasures — current catalog and policy (P3.63)
Current runtime defines 109 item records including ordinary items, variants, crafted additions and protected permanent kit. The original 100 ordinary-item catalogue below remains a creative baseline, not proof all have custom illustrations or collectible sources. See [gameplay.md](gameplay.md) for authoritative inventory rules.
## Safe inventory (authored trails and free exploration)
Ten starting units, including guaranteed food (three apples, two bananas in current initial defaults), case-required items and seed-sampled remaining items, plus permanent ZDA kit; essential tasks may never rely on lucky initial supplies. Collected information has a separate backpack tab, is persistent and not a consumable item. Recovered treasure is protected. Edible items and renewable nature/craft materials counted up to 3; unique durable tools/non-counted items up to 1. Only renewable counted eligible items are given/traded/consumed by contextual missions; repeatable prop sources including case-specific itemSources. Eating consumes edible items and every three grants a lucidity hint (fictional meter); no mandatory finite food. Dropping disabled in safe mode; previous dropped items recoverable. Existing original/legacy generated rules retain uncapped bag and drop/recover for compatibility; do not silently normalize or delete saved inventory.
ItemTask specifies a localized request, required exact distinct IDs and optional product. Junior outlines eligible owned inputs. Wrong combinations/cancel preserve everything. Counted renewable inputs consumed on success; tools remain; output can unlock dialogue. Example recipes: thread + needle + scissors (shoe repair), harmonica + feather (flying harmonica), bread + mushroom (soup). Pineapple gift enables club help. Future authoring should specify repeatable obtainable sources, purpose, success output, flavor text and hint; test from empty bag and after early food/gift use. No general freeform crafting, currency, tool wear or expiry.
## Original catalogue proposal (preserved for creative reference)
| Category | Ten ordinary items (100 total) |
|---|---|
| Fruit | Banana, mango, apple, pear, pineapple, coconut, strawberry, blueberry, orange, grapes |
| Vegetables and plants | Pickle, corn cob, carrot, cucumber, bamboo shoot, eucalyptus sprig, basil, lettuce, mushroom, pumpkin |
| Meals | Hot dog, pasta pesto, momo dumplings, sushi, crunchy sushi, ramen, pizza slice, fries, crêpe, ice cream |
| Snacks and drinks | Peanut butter jar, honey jar, chocolate, cheese, bread roll, jam jar, acorn, hazelnuts, tea sachet, fruit juice |
| Tools | Rope, small key, screwdriver, wooden hammer, wrench, scissors, oil can, hand lantern, measuring tape, brush |
| Craft materials | Wooden plank, cloth, thread, brass gear, spring, wax, paper, ink, clay, ribbon |
| Sports and comfort | Hockey puck, hockey stick, ice skates, high-top sneakers, scarf, mittens, cap, cushion, water bottle, towel |
| Music and art | Harmonica, guitar, drum, flute, comic book, sketchbook, colored pencils, paint pot, paintbrush, sheet music |
| Travel and nature | Shell, feather, pinecone, smooth pebble, flower, leaf, compass, sailcloth, travel postcard, empty glass jar |
| Curiosities | Toy robot, wind-up bird, wooden puzzle, miniature ship, carved dinosaur, toy mammoth, little bell, magnifying crystal, funny mask, decorative button |
## Required treasures
| English | French working label | Concept (proposed, not fixed lore) |
|---|---|---|
| Golden Pickle | Cornichon d'or | Small golden pickle; distinct from Outnet-ville's Giant Pickle monument |
| Golden Corn | Maïs d'or | Golden cob |
| Golden Flying Harmonica | Harmonica volant d'or | Musical artifact with whimsical wings |
| Golden Banana | Banane d'or | Golden banana |
| Magic Guitar | Guitare magique | Retained for authored Impossible Solo and legacy codes; not selected in new ZDA5/ZDA6 cases |
| Golden Lama | Lama doré | Sculpted llama with a hinged back forming a small storage box |
| Golden Fishy | Poisson doré | Mechanical fish: turning the crank tail drives the mouth and fins on a central axle |
| Golden Spaceship | Fusée dorée | Decorative golden rocket, opens into two halves as a container |
| Golden Book | Livre doré | Family comic Genius Raccoon, cover in raised golden relief |
| Golden Serum | Sérum doré | Elegant all-gold flask with engraved calligraphic ornament; no commercial logo or name; possible future Piou Circus story |
| Golden Egg | Œuf doré | Dragon egg, a favorite of Félix; smooth gold with circular dots of varying sizes based on the actual family reference |
| Golden Dinosaur Transformer | Dinosaure Transformer doré | Based on Basile’s favorite family STL. Public name and case title: Golden Dinosaur Transformer only; existing internal IDs and filenames are retained for save compatibility. |
| Golden Knight Bear | Ours chevalier doré | Archer, Oscar's favorite, based on family STL |
| Golden Hat | Casquette dorée | All-gold snapback with a flat visor and two long outward-pointing ears |
Treasures have no fixed quota per city. Powers and ownership are authored consistently per case. No mandatory magical mechanic or permanent loss. Other treasures may be proposed to the family.

## P2.2 runtime catalogue (historical legacy behavior)
src/world/items.ts implements all 100 proposed ordinary items with stable IDs, bilingual labels, categories and temporary emoji icons, plus two hot-dog sauce variants and three permanent ZDA kit entries. Quantities stack in an unlimited bag. Ten initial units are sampled reproducibly from a seed; the authored pilot reserves two pickle units and samples eight other distinct items. Evidence/treasure remain protected outside the bag. Food can be eaten, gifts consume the named item, and ordinary objects can be dropped and recovered at the same location free of turns. Tool/target compatibility, contextual combinations and illustrated item sprites are future work.
