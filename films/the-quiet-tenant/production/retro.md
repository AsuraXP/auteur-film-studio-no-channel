# Retro — The Quiet Tenant (2026-11-29) — ONE growth item only

Run after Gate 6 APPROVED (Workflow Optimizer role). The DNA grows deliberately; it never drifts silently.

## 1. Gate timing (where did the time actually go?)
| Gate | Est. minutes | Slow? Why? |
|---|---|---|
| G1–G6 | ~180 real | G1 fast (~20m). G2–G3 fast once shots existed (~30m). The sheet/clarity loop ate ~90m: three render→inspect→fix rounds because blind string-replace edits kept MISSING stale code — always diff-check replace output. CI runs ~10min each (mix+render+QA on Actions); three mastering round-trips cost ~30m wall. |

## 2. Validator report
- False positives (RED that was actually fine): `inspect_sheet.py` exits 1 on structural flags ("5 consecutive threeB", "s29 7s no hold") that are design decisions — CI step now defers flags to sheet-notes and hard-fails only on pixel_pass.
- Misses (GREEN that should have caught something): G5's LUFS check reads `mix_stats.json["integrated_lufs"]` which mix.py never writes — it stayed silent while the master was −17.5 LUFS. `tools/master_fix.py` now writes the field so G5 gates the shipped master.

## 3. QA defects by category (recurrence → root cause)
| Category | Defect | Root cause | Prevents-next-time |
|---|---|---|---|
| Clarity | 16 near-empty interior frames (ink <1% vs façade 16-18%) | noir grade (contrast 1.18/vignette 0.68) crushes raw luma <67 to black; interiors had no motivated pools | light architecture first, subjects second: ≥1 large practical rad-grad (α 0.24–0.3, r≈520–700) per interior frame |
| Variation | s05~s20 stairwell twins; s26–31 "room + glow blob" cluster | shared sets with same camera scale; centered washes all correlate at 24×13 | vary scale (z) AND wash position per shot; asymmetric compositions |
| Audio | master −17.5 LUFS vs −14 target | kit loudnorm dynamic fallback on sparse ambience-dominated mix | master_fix.py verify+trim step (kept in pipeline) |
| Process | blind python string-replace batches silently SKIPped stale targets | asserting on assumed file state | `if old in s` guards + print every MISS + re-grep before next batch |

## 3b. Repetition check (the sameness hunter — Creative Contract guarantee 3)
- Did any beat/shot/ending mirror a previous episode? (which, and how close): first film of the slate — n/a. Within-film: the façade intentionally returns (s01–s03 → s34) as the payoff loop; everything else iterates.
- Did this film use its **novel element** meaningfully, or was it decorative: meaningful — the red umbrella IS the plot (it crosses the Turn at s20 and dies at s34); the one-lit-window end state is the story.
- What's the cliché most likely to creep into the NEXT film (name it so the slate can dodge it): "glowing doorways as reveal engines" — used twice here (s20, s26). Next film should find a different reveal texture (sound-led or reflection-led).

## 4. DNA growth — pick EXACTLY ONE (then edit style-dna.md)
- [x] palette/grade tweak (parameter + why)
- Clarity Law measured: under the noir grade, raw frame luma ≳67 is required for pixels to clear the p95 20/255 floor — noir interiors must be BUILT from practical light pools (large rad-grad washes from the location's single practical), not black-lifted in post. Added to `references/style-dna.md` noir law as clause (5).

Applied to `style-dna.md`: yes — 2026-11-29

## 5. Process improvement (one line, for next film's Gate 1)
> Render the smoke sheet AND run inspect_sheet.py before the first CI push — and never trust a string-replace batch without its MISS report.
