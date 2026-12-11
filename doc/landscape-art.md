# Landscape-first artwork and crop safety — approved 2026-12-11
The family explicitly confirms LANDSCAPE, not portrait. This supersedes portrait-art.md and all conflicting earlier orientation/margin rules. Target master aspect ratio 2.1:1 (3024 x 1440 px or equivalent); optimized runtime WebP. Target full-screen landscape phone viewport ratios 16:9 through 21:9. Use centered uniform cover, never stretch.
## Safe rectangle
Reserve 10% on EACH horizontal edge and 5% on EACH vertical edge. Essential artwork, full NPC silhouettes, interactive objects, landmarks and their touch targets must remain inside x=10–90%, y=5–95% (80% width x 90% height = 72% area). Margins are natural expendable scenery, not empty borders. Temporary dialogue overlays may occlude elements because they can be closed; permanent NPC/prop overlap remains prohibited.
## Representative device checks
| Device / viewport | Landscape resolution or ratio | Horizontal crop per side | Vertical crop per side |
|---|---|---:|---:|
| iPhone SE 3 | 1334 x 750 (~16:9) | 7.65% | 0% |
| 18:9 | 2:1 | 2.38% | 0% |
| iPhone 16 | 2556 x 1179 | 0% | 1.57% |
| Galaxy S25 | 2340 x 1080 | 0% | 1.54% |
| Pixel 9a | 2424 x 1080 | 0% | 3.22% |
| 21:9 | 2.333:1 | 0% | 5% |
For image aspect A=2.1 and viewport aspect R, crop per side horizontally = max(0,(1-R/A)/2), vertically = max(0,(1-A/R)/2). This assumes centered full-screen cover. Calculate using actual available viewport, not just nominal hardware resolution. Device reference sources: Apple https://support.apple.com/en-us/111866 and https://support.apple.com/en-gb/121029; Samsung https://www.samsung.com/us/smartphones/galaxy-s/galaxy-s25-navy-256gb-sm-s931udbexaa/; Google https://store.google.com/product/pixel_9a_specs?hl=en-US (accessed 2026-12-11).
## Implementation and production
Use the same image coordinate frame and crop transform for all markers, sprites and props. Keep HUD and hit targets within actual safe-area insets, including notches and system overlays. If actual viewport cropping or UI occlusion would hide essential content, use contain or pan/zoom and map list fallback. Test actual usable aspect ratios 16:9, 18:9, 19.5:9, Pixel 9a native ratio and 21:9. Preserve existing approved landscape illustrations unchanged, including the world panorama; frame legacy assets safely rather than distorting or blindly cropping them. Future city and location assets use this rule starting with Panda Village. Character sprites remain transparent and separately composed. First approve reference composition, then generate variants. No runtime changes in this documentation patch.
