# Continuity Ledger — The Quiet Tenant

Track across every cut so props, outfits, screen direction, and lighting never break accidentally:

| Shot | Location & Time | Characters (x, facing, coat) | Held Props (handPos) | Light Direction (rim.dir) | Exit State -> Next Shot |
|------|-----------------|------------------------------|----------------------|---------------------------|-------------------------|
| `s01` | `street` (night, rain) | Hal crosses L→R, facing 1, charcoal | lantern (far hand) | `[0.8, -0.5]` streetlamp | walks on; window grid stays |
| `s02` | `street` | — | — | `[0.8, -0.5]` | pan ends on the dark cell |
| `s03` | `street` | — | — | `[0.8, -0.5]` | push into 3B cell, title held |
| `s04` | `street` (stoop) | Hal, facing -1, cropped torso | lantern + key ring (hF/hB) | `[0.8, -0.5]` | keys jingle, cut to lobby |
| `s05` | `lobby` (night) | Hal center-left, facing 1 | lantern | `[1, -0.25]` stair window | looks up the shaft |
| `s06` | `street` (low angle) | Hal lower-left, facing 1 | lantern | `[0.8, -0.5]` | gaze to the dark window |
| `s07` | `stairwell` (intercom) | Hal cropped right, facing -1 | — | `[1, -0.25]` | thumb retracts |
| `s08` | `halHome` + street exterior | Hal tiny at his glass, facing 1 | — | `[0.8, -0.5]` | the watcher settles |
| `s09` | `halHome` (wall) | — | pencil (implied) | `[0.8, -0.5]` | tally beat ends |
| `s10` | `lobby` (mailboxes) | Hal center-left, facing 1 | the note (hF) | `[1, -0.3]` | note folded |
| `s11` | `stairwell` (3B door base) | — | the note (slides) | `[1, -0.25]` | note under door |
| `s12` | `stairwell` (ECU) | finger only | — | `[1, -0.25]` stripes | press lands |
| `s13` | `stairwell` (profile) | Hal left, facing 1 | — | `[1, -0.28]` stripes | nothing answers |
| `s14` | `stairwell` (stand) | — | — | `[1, -0.25]` | empty hook holds |
| `s15` | `street` | — | — | `[0.8, -0.5]` | rain builds, riser |
| `s16` | `street` | Wren silhouette, facing -1 (L→R traverse) | **RED umbrella (open)** | `[-0.8, -0.45]` | umbrella exits left |
| `s17` | `halHome` (POV window) | — | RED umbrella (below frame) | `[0.8, -0.5]` | passes out of view |
| `s18` | `halHome` | Hal face right-of-center, facing 1 | — | `[0.8, -0.5]` | brow settles |
| `s19` | `halHome` (clock wall) | — | master keys (lift) | `[0.8, -0.5]` | keys taken |
| `s20` | `stairwell` (3B door) | — | **RED umbrella (closed, by jamb)** | `[1, -0.25]` | door ajar = TURN |
| `s21` | `threeB` doorway | Hal shoulder fg (silhouette), facing 1 | lantern (off-frame) | `[-1, -0.3]` room window | door opens fully |
| `s22` | `threeB` | — | — | `[-1, -0.3]` | drift ends at shelf |
| `s23` | `threeB` (shelf ECU) | — | — | `[-1, -0.3]` | cut to pan |
| `s24` | `threeB` | — | — | `[-1, -0.3]` | pan ends at candle |
| `s25` | `threeB` (candle ECU) | — | — | `[-1, -0.3]` | stillness breaks |
| `s26` | `threeB` doorway | Wren silhouette, facing 1 | cane (far hand) | `[-1, -0.3]` doorway glow | she steps in |
| `s27` | `threeB` | Wren center-left, facing 1 | kettle (table) | `[-1, -0.32]` | kettle settles (hold) |
| `s28` | `threeB` | Hal left facing 1, Wren right facing -1 | lantern (lowered, hB) | `[±, -0.3/-0.5]` per figure | the room breathes |
| `s29` | `threeB` (window) | Wren close, facing -1 | — | `[-1, -0.32]` | her line lands |
| `s30` | `threeB` (glass ECU) | her hand | — | `[-1, -0.32]` | hand lifts |
| `s31` | `threeB` (wide) | Hal sit L facing 1, Wren sit R facing -1 | — | `[-1, -0.32]` | the watch holds |
| `s32` | `threeB` (door) | — | **RED umbrella (drying)** | `[-1, -0.3]` | clue resolved |
| `s33` | `stairwell` (switch) | Hal left, facing 1 | — | `[1, -0.25]` stripes | switch flips ON |
| `s34` | `street` (return) | — | RED umbrella at stoop | `[0.8, -0.5]` | hall light glows (hold) |

**V(landscape, vertical) reflow:** all key y-anchors use `V()` (ground `V(858,1460)`, titles `V(215,340)`), figures scale `V(1.1–1.45, 1.2–1.5)`.

**One-red rule:** the umbrella is the ONLY saturated object (`S().ui.accent`); visible in `s16, s17, s20, s32, s34`.
