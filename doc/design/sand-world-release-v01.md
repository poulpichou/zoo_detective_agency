# Sand World — art release, 2026-12-30
Art release v02 was applied on Git main at 2707769. P3.65 integrates the validated art without modifying its bytes. See [runtime integration](sand-world-runtime.md) for the final catalogue, map IDs and outstanding device checks. The original working art IDs below are preserved.
## Approved destinations
- piou-circus: 5 scenes; approved art.
- grand-chapiteau: 5 scenes; approved art.
- little-wings: 4 scenes; approved art.
- belle-dune: 6 scenes; approved art.
- crystal-works: 5 scenes; approved art.
- compass-works: 5 scenes; approved art.
- museum: 6 scenes; approved art.
- quiet-rock: 0 scenes; COMING SOON, unavailable for travel/exploration/cases.
## Art and narrative
- Belle Dune: desert Belle Époque; dinosaur pastries, artist studies, fine glass in the covered gallery; docks and newspapers.
- Crystal Works: glassblowing, lenses for Spy Turtle cameras, watch glass, polishing, molds, dinosaur figurines, stock and shipping.
- Compass Works: overly complicated watches, multiple-needle compasses (north and home), telescope calibration, giant impossible clock. Preserve layout of the final hall.
- Museum: comparative anatomy, T. rex tiny-arm hypotheses, mammoth tusk theories, fossils and ammonite pastry joke, triceratops, mezzanine and fossil restoration. The final workshop is cropped right with a solid wall and no mammoth.
- Quiet Rock: keep approved overview as future art; mark Coming soon/Bientôt disponible and disable entry and scenario destinations until its scenes are made. No monks generated yet.
- All 24 character designs are approved. The ringmistress is a female rabbit; the fox is an acrobat. Individual transparent lossless WebP sprites are provided, along with three concept sheets. Proposed scene assignments are in the release manifest; verify against existing runtime IDs.
## Original runtime integration checklist (implemented in P3.65)
- Map: map existing world IDs to manifest IDs; associate adjacent destinations without duplicating any existing Oasis Town/Dino Valley identities. Quiet Rock remains displayed but not visitable.
- Wire city overviews, location hotspots, character positions and bilingual names. Exclude Quiet Rock from cases and travel destinations until completed.
- Do not modify unrelated world content. Validate travel, exploration and mobile landscape framing.
## Previously approved checkpoint notes (preserved)
# Sand World — approved art checkpoint, 2026-12-28
This is an art-only checkpoint, not a gameplay release. Six approved city overviews and fourteen approved locations across the three airborne cities are preserved as pixel-identical lossless WebP files. Asset names are working identifiers, not final runtime city IDs; existing Oasis Town and Dino Valley identities remain untouched.
## Setting
- Belle Dune: prestigious Paris-inspired desert city, cafes, elegant architecture and desert details.
- Museum: paleontology and comparative anatomy, with a dinosaur and mammoth, inspired by the Paris Jardin des Plantes galleries.
- Quiet Rock: secluded rock settlement of monks who live simply, seek silence and reject progress.
- Piou Circus: Mom's world, three traditional steampunk airships, flagship with a subtle dinosaur figurehead. The circus lands to welcome audiences; no passenger shuttle.
- Grand Chapiteau: flagship interior overview, with ring, seating, stage, dressing areas, instruments, props and desk.
- Little Wings: happiness scouts search for bad moods, scientifically analyze their causes and select suitable acts. Includes invitation mail, band aircraft and a propeller bicycle attached to the laboratory balloon as propulsion.
## Identity and humor
A traditional travelling circus with the mission of bringing happiness. Wood, brass, burgundy and cream canvas; small spinning leaf within an elegant circular outline. The happiness scientists have absurd confidence in their diagnostics. The silence-loving monks are a difficult audience.
The Mood Checkpoint measures six mood types using a dial, optical device, pictograms and printed tickets: grumpy (clowns), sad (poetic magic), frustrated (clumsy juggling), jealous (participatory act), bored (acrobatics), worried (puppets). Unclassified mood: mysterious case. A possible running gag is that the machine occasionally prescribes the wrong act.
## Approved versions
Engine Deck; Cargo Ship (compact close-up, not external profile); Captain's Bridge (centered dinosaur figurehead seen from behind); Acrobat Ship (enriched circus equipment); Mood Checkpoint. Do not revive the inconsistent bow, passenger shuttle, old cargo variants or previous Little Wings versions.
## Grand Chapiteau — approved close-ups (2026-12-28)
- Circus Ring; Dressing Room; Magician’s Workshop; Orchestra; Ringmaster’s Office.
- Ringmaster’s Office: notes and experimental results on mood-to-laughter deduction; sketches of new acts, a handbook on the desk and framed diagnostic flow diagrams. A globe marks happy areas in yellow and unhappy areas in red: the mission is to fight bad moods throughout the world. The final approved office has space for sprites and no broken objects on the left shelf.
## Little Wings — approved close-ups and overview (2026-12-28)
- Happiness Lab: systematically analyze the causes of bad moods and select suitable acts. Keep the approved laboratory unchanged.
- Telescope Scout: observers detect bad moods in villages; the balloon nose faces the telescope, rear fins face the stern propeller.
- Invitation Airship: distributes invitations; four load-bearing ropes connect the balloon bands to the gondola.
- Fanfare Plane: final close-up is the immersive cockpit view looking forward towards the desert, three horns and bellows in the foreground, the tail outside the frame. Do not use any of the rejected external tailplane iterations.
- The updated overview with corrected scout orientation, courier suspension and airplane tail is approved as-is. The final interior cockpit view supersedes all other airplane close-ups.
## Next work
Close-ups of Belle Dune, Museum and Quiet Rock; then residents. The three airborne cities are visually approved. Each city should have meaningful distinct views, varied camera angles, consistent architecture and geometry, maximal material detail, and clear foreground for sprites. Runtime destination IDs, travel, hotspots and character placement remain to be integrated.
## Files
| Repository path | Dimensions |
|---|---|
| public/assets/cities/belle-dune.webp | 1815 x 866 |
| public/assets/cities/grand-chapiteau.webp | 1815 x 867 |
| public/assets/cities/little-wings.webp | 1815 x 866 |
| public/assets/cities/museum.webp | 1815 x 867 |
| public/assets/cities/piou-circus.webp | 1815 x 866 |
| public/assets/cities/quiet-rock.webp | 1815 x 866 |
| public/assets/locations/grand-chapiteau/circus-ring.webp | 1814 x 867 |
| public/assets/locations/grand-chapiteau/dressing-room.webp | 1817 x 866 |
| public/assets/locations/grand-chapiteau/magicians-workshop.webp | 1815 x 867 |
| public/assets/locations/grand-chapiteau/orchestra.webp | 1816 x 866 |
| public/assets/locations/grand-chapiteau/ringmasters-office.webp | 1815 x 866 |
| public/assets/locations/little-wings/fanfare-plane.webp | 1817 x 866 |
| public/assets/locations/little-wings/happiness-lab.webp | 1815 x 866 |
| public/assets/locations/little-wings/invitation-airship.webp | 1816 x 866 |
| public/assets/locations/little-wings/telescope-scout.webp | 1815 x 866 |
| public/assets/locations/piou-circus/acrobat-ship.webp | 1815 x 866 |
| public/assets/locations/piou-circus/captains-bridge.webp | 1815 x 866 |
| public/assets/locations/piou-circus/cargo-ship.webp | 1815 x 866 |
| public/assets/locations/piou-circus/engine-deck.webp | 1815 x 867 |
| public/assets/locations/piou-circus/mood-checkpoint.webp | 1815 x 867 |
