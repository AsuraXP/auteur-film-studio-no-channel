#!/usr/bin/env python3
"""Build story/shots.json + timeline/*.json from the real TTS durations (audio-first)."""
import json
from pathlib import Path

P = Path('films/the-quiet-tenant')
rep = json.load(open(P / 'production/tts_report.json'))
lines = {l['id']: l for l in rep['lines']}

# (id, kind, cue|None, at, dur_hint, location, summary, speaker, hold, sfx, amb)
SHOTS = [
    ("s01", "w", None,   0, 6.0, "street",     "Wide rainy façade at night — a grid of lit windows, exactly one dark (3B)", None, False, [], "rain"),
    ("s02", "w", None,   0, 5.2, "street",     "Medium pan of window lives — TV flicker, a dinner lamp, a plant silhouette", None, False, [], "rain"),
    ("s03", "c", "c01", 1.2, 0, "street",     "Slow push toward the dark window as the title lands", "Hal", False, [], "rain"),
    ("s04", "w", None,   0, 4.6, "street",     "Insert — Hal's lantern and key ring at his hip on night rounds", None, False, [("footstep", 0.6), ("footstep", 1.6)], "city"),
    ("s05", "w", None,   0, 5.0, "lobby",      "Medium — Hal pauses in the lobby doorway and looks up the shaft", None, False, [("footstep", 2.0)], "roomtone"),
    ("s06", "c", "c02", 1.1, 0, "street",     "Low angle — Hal studies the one dark window above", "Hal", False, [], "rain"),
    ("s07", "w", None,   0, 4.0, "stairwell",  "Insert — thumb hovering over the 3B button on the intercom", None, False, [("blip", 1.2), ("blip", 2.0)], "roomtone"),
    ("s08", "w", None,   0, 6.0, "halHome",    "Wide — Hal's own lit window across the street: the watcher, watched", None, False, [("ding", 1.5, -20)], "city"),
    ("s09", "w", None,   0, 4.8, "halHome",    "Close — tally marks scratched by a calendar: seven nights", None, False, [("tick", 0.8), ("tick", 1.6), ("tick", 2.4)], "roomtone"),
    ("s10", "c", "c03", 1.2, 0, "lobby",      "Medium — Hal folds a note at the bank of mailboxes", "Hal", False, [], "roomtone"),
    ("s11", "w", None,   0, 3.8, "stairwell",  "Insert — the folded note slides under 3B's door", None, False, [("swish", 0.4)], "roomtone"),
    ("s12", "w", None,   0, 5.0, "stairwell",  "ECU — finger on the doorbell, stripe light raking his hand", None, False, [("blip", 1.0)], "roomtone"),
    ("s13", "c", "c04", 1.0, 0, "stairwell",  "Profile — Hal waits in the venetian dark; nothing answers", "Hal", False, [("ding", 1.5, -18)], "roomtone"),
    ("s14", "w", None,   0, 4.8, "stairwell",  "Insert — the umbrella stand by 3B: one empty hook", None, False, [], "roomtone"),
    ("s15", "w", None,   0, 5.0, "street",     "Wide — rain thickens around the lamp halo; empty stoop", None, False, [("riser", 0.2)], "rain"),
    ("s16", "c", "c05", 1.3, 0, "street",     "Through the fog a figure crosses the lamp cone under a RED umbrella", "Hal", False, [("footstep", 3.2)], "rain"),
    ("s17", "w", None,   0, 5.4, "halHome",    "POV — the red umbrella passes beneath his window frame", None, False, [("ding", 2.2, -20)], "city"),
    ("s18", "w", None,   0, 5.0, "halHome",    "Reverse — Hal's face half-lit by the streetlamp, brow working", None, False, [("heartbeat", 1.0), ("heartbeat", 2.4)], "city"),
    ("s19", "w", None,   0, 4.4, "halHome",    "Insert — wall clock at 2:14; his hand lifts the master keys", None, False, [("clock", 0.0)], "roomtone"),
    ("s20", "c", "c06", 1.1, 0, "stairwell",  "3B's door stands ajar — a seam of darkness; the red umbrella drips by the jamb", "Hal", False, [("swish", 0.8)], "roomtone"),
    ("s21", "w", None,   0, 5.8, "threeBDoor", "Over-shoulder — the door swings open and the dark room reveals itself", None, False, [("whoosh", 1.2)], "roomtone"),
    ("s22", "w", None,   0, 5.6, "threeB",     "POV slow drift across shapes in the dark — shelf, chair, black window", None, False, [], "roomtone"),
    ("s23", "w", None,   0, 4.6, "threeB",     "Insert — the shelf: Braille books, a radio, an unlit candle", None, False, [], "roomtone"),
    ("s24", "c", "c07", 1.2, 0, "threeB",     "Slow pan over the room's quiet objects — hammock, folded blanket", "Hal", False, [], "roomtone"),
    ("s25", "w", None,   0, 4.8, "threeB",     "ECU — the unlit candle, faintest rim; his fear finds nothing", None, False, [("heartbeat", 0.6), ("heartbeat", 2.2)], "roomtone"),
    ("s26", "w", None,   0, 5.8, "threeBDoor", "A silhouette fills the doorway — Wren, cane raised, not a ghost", None, False, [("footstep", 2.6)], "roomtone"),
    ("s27", "c", "c08", 1.1, 0, "threeB",     "Wren sets a kettle down: a home, not a scene (held tableau)", "Hal", True, [], "roomtone"),
    ("s28", "w", None,   0, 4.8, "threeB",     "Two-shot — Hal lowers the lantern; the fog-glow window between them", None, False, [], "roomtone"),
    ("s29", "c", "c09", 1.2, 0, "threeB",     "Close profile — Wren by the dark window, face in partial light, speaking", "Wren", False, [], "roomtone"),
    ("s30", "w", None,   0, 4.6, "threeB",     "Insert — her hand reading the rain's vibration on the window frame", None, False, [("ding", 1.8, -20)], "roomtone"),
    ("s31", "c", "c10", 1.0, 0, "threeB",     "Wide — two silhouettes sit across the dark room keeping watch", "Hal", False, [], "roomtone"),
    ("s32", "w", None,   0, 4.6, "threeBDoor", "Insert — the red umbrella drying by the door: the clue, resolved", None, False, [], "roomtone"),
    ("s33", "w", None,   0, 4.9, "stairwell",  "Medium — Hal pauses at the hall light switch on his way out", None, False, [("tick", 1.0), ("pop", 2.2)], "roomtone"),
    ("s34", "c", "c11", 1.3, 0, "street",     "Return to the façade: 3B still dark, but HIS hall light now glows; held tableau", "Hal", True, [("ding", 3.8, -22)], "rain"),
]

def clip_dur(cid): return float(lines[cid]['duration'])
def speech_end(cid): return float(lines[cid]['speech_end'])

shots, sentences, words = [], [], []
cur = 0.0
for (sid, kind, cid, at, dhint, loc, summary, spk, hold, sfx, amb) in SHOTS:
    if kind == "c":
        d = clip_dur(cid)
        payoff = max(0.4, 2.4 - (d - speech_end(cid)))
        dur = round(at + d + payoff, 2)
    else:
        dur = float(dhint)
    st = round(cur, 2)
    amb_kw = {"street": "rain", "halHome": "city", "lobby": "roomtone", "stairwell": "roomtone", "threeB": "roomtone", "threeBDoor": "roomtone"}
    amb_kind = amb or amb_kw[loc]
    sfx_list = [{"at": a, "kind": k, **({"gain": g} if len(tpl) > 2 else {"gain": -12 if k not in ("ding",) else -20})}
                for tpl in sfx for (k, a, *rest) in [tpl] for g in [rest[0] if rest else (-12 if k not in ("ding",) else -20)]]
    sh = {
        "id": sid, "start": st, "dur": dur,
        "in": "fadeBlack" if sid == "s01" else "cut",
        "out": "fadeBlack" if sid == "s34" else "cut",
        "location": loc, "summary": summary,
        "ambience": {"kind": amb_kind, "gain": -25 if amb_kind == "rain" else -26},
        "sfx": sfx_list,
    }
    if hold: sh["hold"] = True
    if spk: sh["speaker"] = spk
    if cid:
        sh["dialogue"] = [{"src": f"audio/lines/{cid}.wav", "at": at, "gain": 0}]
        ln = lines[cid]
        s0 = round(st + at + float(ln['speech_start']), 2)
        s1 = round(st + at + float(ln['speech_end']), 2)
        sentences.append({"start": s0, "end": s1, "speaker": spk or "Hal",
                          "text": next(c for c in json.load(open(P / 'audio/cues.json')) if c['id'] == cid)['text']})
        for w in ln.get('words', []):
            words.append({"word": w['word'], "start": round(st + at + w['start'], 2), "end": round(st + at + w['end'], 2)})
    shots.append(sh)
    cur = round(cur + dur, 2)

total = round(sum(s['dur'] for s in shots), 2)
resid = round(180.0 - total, 2)
# distribute residual onto the longest wordless shot, then re-chain
big = max((s for s in shots if 'dialogue' not in s), key=lambda s: s['dur'])
big['dur'] = round(big['dur'] + resid, 2)
cur = 0.0
for s in shots:
    s['start'] = round(cur, 2)
    cur = round(cur + s['dur'], 2)

json.dump({"shots": shots}, open(P / 'story/shots.json', 'w'), indent=1)
json.dump({"sentences": sentences}, open(P / 'timeline/sentences.json', 'w'), indent=1)
json.dump({"words": words}, open(P / 'timeline/words.json', 'w'), indent=1)

total = sum(s['dur'] for s in shots)
n = len(shots)
wl = sum(1 for s in shots if not s.get('speaker') and not s.get('caption'))
print(f"shots={n} total={total:.2f}s wordless={wl}/{n}={wl/n:.2f} residual applied={resid}s to {big['id']}")
for s in shots:
    print(f"  {s['id']} {s['start']:6.2f} +{s['dur']:4.2f} {s['location']:<11} {s.get('speaker') or '-':<5} {s['summary'][:56]}")
