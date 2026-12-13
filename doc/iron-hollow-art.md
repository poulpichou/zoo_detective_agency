# Iron Hollow — approved artwork checkpoint (2026-12-13)
This document supersedes the two-destination proposal in doc/industrial-jungle-design.md for Iron Hollow only. The industrial region now has three nearby city-level destinations, in the same spirit as District/Main Street/Squirrel Park. World-map positions and navigation are not yet changed.
## Status and assets
- Iron Gate: approved city overview and four locations. The sleeping ibex and eagle are painted into the relevant backgrounds.
- Iron Mine: approved city overview, seven locations and seven resident designs. Transparent WebP sprites are supplied as separate files; original approved lineup is retained in ref/iron_hollow/iron-mine-residents.png.
- Toyforge: approved city overview only. Detailed production workshops and residents are next.
- All backgrounds use full native panoramic resolution (~2.1:1), WebP; 10% horizontal and 5% vertical crop-safe margins when possible. Maintain sharp textures and a believable floor area for resident sprites.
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
## Toyforge — resume here
Map: public/assets/cities/toyforge.webp. Approved design: compact underground forge and assembly chain, warm metallic atmosphere. Only original family-designed Dino Transformers manufactured, recognizable from repo ref/dino_transformer/ (inspect before detailed scene generation); finished and incomplete gray/light-blue/blue models with desaturated metallic colors (roughly -66% saturation). Distinct stages: ore arrives, melting, casting molds, component finishing, axles/gears, head/body/limb assembly, overhead cranes, inspection and finished figures. Avoid actively unloading carts, modern illuminated green/red pushbuttons, or any other commercial toys. Include incomplete bodies and detached heads to demonstrate assembly. Next: propose and generate individual workshop views matching approved map, then residents.
## Integration
This is an art and design checkpoint, not runtime integration. City IDs, atlas placement, hotspots, dialogues, character positions and procedural case data are still to be implemented. Preserve earlier approved world illustrations. Do not overwrite existing unrelated docs or assets.
