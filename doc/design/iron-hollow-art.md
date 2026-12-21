# Iron Hollow — final approved artwork (2026-12-14)
This document supersedes the two-destination proposal in doc/design/industrial-jungle-design.md for Iron Hollow only. The industrial region now has three nearby city-level destinations, in the same spirit as District/Main Street/Squirrel Park. World-map positions and navigation are not yet changed.
## Status and assets
- Iron Gate: approved city overview and four locations. The sleeping ibex and eagle are painted into the relevant backgrounds.
- Iron Mine: approved city overview, seven locations and seven resident designs. Transparent WebP sprites are supplied as separate files; original approved lineup is retained in art-source/residents/iron-mine/iron-mine-residents.png.
- Toyforge: final revised city overview, four approved workshop backgrounds and four approved resident designs. The approved close-up assembly view has no foreground jib crane or central hook; its finishing crane remains on the right.
- All backgrounds use full native panoramic resolution (~2.1:1), WebP; the new Toyforge backgrounds are encoded losslessly from the final approved images; 10% horizontal and 5% vertical crop-safe margins when possible. Maintain sharp textures and a believable floor area for resident sprites.
## Iron Gate
Map: public/assets/cities/iron-gate.webp. Locations: public/assets/locations/iron-gate/.
| Place | File | Interaction ideas (not implemented) |
|---|---|---|
| Sleeping Ibex | sleeping-ibex.webp | Huge brass key beneath sleeping guard; bell, single alarm clock, flowers, rocks |
| Mine Entrance | mine-entrance.webp | Partly open monumental door, oversized lock, machinery |
| Mountain Elevator | mountain-elevator.webp | Inspect lift, pulleys, counterweight, controls |
| Alpine Lookout | alpine-lookout.webp | Telescope, mountain views, sleeping eagle in nest hidden behind rock and invisible from city overview |
Entrance has rough dirt paths rather than paving; no redundant rails, carts, tool shop or registration hut. Ibex has two balanced horns and the stairs are accessible. Guardian and eagle are intentionally asleep; waking/interacting remains a gameplay design decision.
## Iron Mine
Map: public/assets/cities/iron-mine.webp. Locations: public/assets/locations/iron-mine/. Residents: public/assets/characters/residents/iron-mine/. Names/IDs below are provisional role-based file names, not final character names.
| Place | Background | Resident sprite | Role |
|---|---|---|---|
| Ore Extraction Gallery | ore-extraction-gallery.webp | mole_miner.webp | Mole miner |
| Crystal Grotto | crystal-grotto.webp | crystal_gecko.webp | Gecko crystal specialist |
| Ore Sorting Station | ore-sorting-station.webp | ore_sorting_snake.webp | Snake sorting supervisor |
| Bat Cave | bat-cave.webp | bat_guide.webp | Bat cavern guide |
| Miners' Canteen | miners-canteen.webp | marmot_innkeeper.webp | Marmot innkeeper |
| Mining Equipment Stall | mining-equipment-stall.webp | lizard_merchant.webp | Lizard equipment merchant |
| Great Mine Winch | great-mine-winch.webp | chamois_mechanic.webp | Chamois winch mechanic |
Entire settlement is underground, with cave rock, crystals, wooden beams, brass and golden lamps. No weather-proof roofs needed; cart tracks connect the galleries. Opening in the map railing at top of stairs must remain. Sorting station foreground rail removed where requested. Canteen back is closed by natural rock, without cart or tunnel. Great Mine Winch final view is a close-up from the actual narrow platform; foreground is only a narrow strip of paving, no visible retaining wall, no front railing, upper wheel outside frame. Do not revert to the earlier wide platform or cliff views. Place the chamois on this narrow top surface.
## Toyforge — complete
Map: public/assets/cities/toyforge.webp (final refined-texture overview). Locations: public/assets/locations/toyforge/. Residents: public/assets/characters/residents/toyforge/. Names and IDs below are provisional role-based filenames, not final character names.
| Place | Background | Resident sprite | Role |
|---|---|---|---|
| Foundry | foundry.webp | salamander_foundry_worker.webp | Salamander metal caster |
| Component Workshop | component-workshop.webp | lizard_component_machinist.webp | Lizard machinist |
| Design Office | design-office.webp | bat_design_engineer.webp | Bat design engineer |
| Assembly Workshop | assembly-workshop.webp | armadillo_assembler.webp | Armadillo assembly mechanic |
Approved original lineup: art-source/residents/toyforge/toyforge-residents.png. The four individual sprites retain transparent backgrounds.
### Spatial and visual continuity
- Underground production complex: only the family's original Dino Transformers (ref/dino_transformer/) are manufactured; recognizable gray/light-blue/blue metallic parts, muted saturation, warm lantern light, deep cave shadows and crisp material textures.
- Upper left: ore carts parked on a single rail beside the furnace, hopper, three molds on the right, connected stairs to the upper machining and component storage level. Stair flights meet at a landing. Railings protect exposed edges without obstructing circulation.
- Upper level: machining, tools, heads, jaws, axles, bearings and gears; separate stock shelves. Maintain access along the upper walkway.
- Lower level: stairs on the far left, component stock beneath the foundry, recessed open design office behind assembly; an inclined large dinosaur plan on its right side. Its back cabinet has exactly two display shelves: tightly aligned tails above, four helmet variants below, drawers underneath.
- Assembly workbench slightly forward and central/left, with a rotating pillar jib crane visible on the overview. In the approved close-up the entire left crane and the small hook above the main dinosaur are intentionally out of frame (removed to free the foreground for resident placement). Keep the right-side finishing crane and separated head, partly assembled and complete dinosaurs. All dinosaurs have the same real-world scale; differences in apparent size are perspective only.
- Finishing is represented in the overview and assembly close-up; no separate finishing location. Preserve the clear foreground for resident sprites.
### Interaction ideas (not implemented)
Inspect molds, compare metal samples, match gears or axles, examine the dinosaur blueprint, compare tails and four helmet variants, inspect assembly stages, ask the artisans about a missing component or a delivery.
## Integration
All three city backgrounds, fifteen place backgrounds and eleven separately extracted resident sprites are approved. This finalizes the visual production of Iron Hollow, not runtime integration. City IDs, atlas placement, hotspots, dialogues, character positions and procedural case data are still to be implemented. Preserve earlier approved world illustrations. Do not overwrite existing unrelated docs or assets.
