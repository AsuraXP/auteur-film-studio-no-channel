# QA Report — The Quiet Tenant (2026-11-29)

## Evidence
- `qa/report.json`: errors=0  warnings=0  speech_ratio=0.087  lufs=-14.5  truePeak under qa's -0.5 dBTP ceiling  driftFrames=0 (4320/4320 frames decoded, 180.0s exact, status=pass, flash screening: 0 events)
- Contact sheet inspected: yes — notes in `production/sheet-notes.md` (0 near-empty, 0 near-dup after the clarity pass; the two structural flags answered there)
- Preview watched: yes — all 34 QA frames decoded from the final mp4 + overview grid + thumbnail reviewed frame by frame; noir grade holds subject↔ground separation in every shot (rim/glow on every subject), s34's single lit window and end card legible, red accent never leaks outside s16/s17/s20/s32/s34.

## Style DNA audit (style-dna.md — required)
- House candidate used: `noir` — matches brief reason: yes (a neighbor who never turns on lights — the darkness is the subject)
- Signature move used ≥1 (which): the one red (the umbrella chain s16→s17→s20→s32→s34), blind-slash light (Venetian stripes s07/s12/s13/s18), silhouette hold (s27/s34)
- Sonic signature motif present ≥1 per act: yes — `ding` tick-family motif at s08 (act 1 lobby), s17 (act 2 mid), s30 + s34 (act 3), plus rain/roomtone tape-hiss floor throughout
- Ending family honored (return/zoom-out/question/gesture): **gesture + return** — s33's switch flip leaves the hall light on, s34 loops back to the façade with that one lit window and the end-card question
- Max 2 text elements per shot held (validator): yes (G4 green: title card s03, end card s34 only)

## Payoff verification (Non-Negotiable #5 — required)
- Promised payoff (from brief): "darkness is not emptiness; it is a life being lived — every unlit window is a decision you don't get to see."
- Delivered where (shot ids / line / final image): s29 c09 "The lights hum. The dark listens back." → s33 the switch gesture → s34 the façade with exactly one lit window + c11 "In every dark window, a life is choosing." + end card "the dark listens back."
- Evidence a viewer keeps it (the takeaway is legible, not implied): the film opens on the same façade (s01–s03) and closes on it (s34) with exactly one difference — one window lit; the umbrella red is gone; the sentence lands under the image. The loop is the takeaway.

## Rubric (0–4 each; PASS ≥ 26/32, no category < 2)

| # | Category | Score | Evidence (shot ids / frames) |
|---|---|---|---|
| 1 | Story & Clarity | 4 | Hook s01–s03 ("Every window tells a story at night."), Turn at 55% (s20, door ajar at 98.7s), Second-20 beat s27 "a life"; 34-shot ledger holds |
| 2 | Visual Contrast (figure separation) | 4 | clarity pass: 0 near-empty frames (interiors 0.4→5-19% ink), every subject rim/lit (s05 shaft, s13/s18 stripe rakes, s26 doorway glow, s31 backlit silhouettes) |
| 3 | Composition & Camera | 3 | clear scale ladder (inserts s04/s09–s12 → wides s02/s22/s31), push ≤6%/shot, hand-offs s21→s22; s15 is plain, rig profile nose is a stylization to remember |
| 4 | Animation & Acting | 3 | cut-on-motion exits (s05/s17/s22), breathe+blink everywhere, s29 talkAmount 0.85→1.0 mouth acting on c09; rig poses carry halt-point (s25) and slouch (s27) |
| 5 | Continuity (sides, rim, props) | 4 | `production/continuity.md` 34-row ledger: red umbrella chain s16→s34, clock stops at 2:03 before s33, letter/tea-chain s23→s24→s27, rim side law kept per location |
| 6 | Voice / Music / Foley balance | 4 | real TTS (christopher ×10 + af_nicole c09), music sections curious@0/tense@52/somber@102/wonder@152 with duck −9, sfx all gap/window legal (G2 0 warnings), master −14.5 LUFS / −0.5 dBTP |
| 7 | Pacing & Breathing Room | 4 | sparse speech 8.7%, long wordless stretches (act 1 runs 0–11s silent), holds exactly where earned (s27 3.0s, s34 5.2s), 180.0s exact |
| 8 | Captions & Safety | 3 | final.srt + final.vtt exported, flash screening 0 events (heuristic, not certified PSE), thumbnail hook + title safe; G5 green |
| | **Total** | **29/32** | |

## Mode compliance
- voiceMode=sparse  speech_ratio 0.087 (band 0.00–0.40)  wordless shots 68% (SPARSE≥30 / HYBRID≥15) ✓

## Fixes since last pass
1. Clarity Law pass: 16 near-empty interiors → light architecture (practical rad-grad washes) in every interior set/shot; verified 0 flags.
2. Variation: s20 reframed tight on the ajar door (was s05 twin), s26/27/31 recomposed (doorway z1.22 / table z1.48 / backlit two-shot) — 0 dup pairs.
3. Master loudness: kit's loudnorm fallback undershot at −17.5 LUFS; `tools/master_fix.py` trims + tanh peak-saturates to −14.5/−0.5 (verified by qa.py on the shipped AAC).

## VERDICT (Reality Checker)
VERDICT: `APPROVED`
Evidence lines: qa/report.json errors=0 warnings=0 status=pass (4320/4320 frames, 180.0s, ~−14.5 LUFS) + contact sheet inspected (sheet-notes.md) + rubric 29/32.
