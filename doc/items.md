# Items and treasures — v1.0
W6 approved: 100 ordinary objects, extensible; the specific list below is a proposed generation baseline, not individually family-approved. Permanent ZDA kit and protected case evidence are separate. Gifts are consumed; tools reusable; drops recoverable. Each item needs stable ID, EN/FR labels, icon, category, stackability, consumption policy, compatible targets, preferences and optional combinations. Food is fictional and animal-safe in the setting.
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
| Magic Guitar | Guitare magique | Enchanted musical instrument |
Treasures have no fixed quota per city. Powers and ownership are authored consistently per case. No mandatory magical mechanic or permanent loss. Other treasures may be proposed to the family.

## P2.2 runtime catalogue
src/world/items.ts implements all 100 proposed ordinary items with stable IDs, bilingual labels, categories and temporary emoji icons, plus two hot-dog sauce variants and three permanent ZDA kit entries. Quantities stack in an unlimited bag. Ten initial units are sampled reproducibly from a seed; the authored pilot reserves two pickle units and samples eight other distinct items. Evidence/treasure remain protected outside the bag. Food can be eaten, gifts consume the named item, and ordinary objects can be dropped and recovered at the same location free of turns. Tool/target compatibility, contextual combinations and illustrated item sprites are future work.
