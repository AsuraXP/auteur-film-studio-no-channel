#!/usr/bin/env python3
"""Mastering verify-and-trim for the film mix (project-side pipeline step).

kit/audio/mix.py's two-pass loudnorm targets cfg.loudness, but its dynamic
fallback can undershoot on sparse mixes dominated by ambience + transient SFX
(measured: -17.3 LUFS vs -14.0 target on The Quiet Tenant). The kit is
checksum-sealed, so the correction lives here, in the pipeline, right after
the mix: measure build/mix.wav, apply corrective gain into a brickwall
limiter until integrated loudness sits within ±0.4 LU of the target, and
record the measured values in build/mix_stats.json so gate 5 gates the
master that actually ships.

Usage: python3 tools/master_fix.py <project_dir>
"""
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path


def find_ffmpeg() -> str:
    ff = shutil.which("ffmpeg")
    if not ff:
        print("RESULT: RED — ffmpeg not found (needed to verify the master)")
        sys.exit(1)
    return ff


def measure(ff: str, wav: Path):
    """Integrated loudness (LUFS) + true peak (dBTP) via loudnorm's analysis pass."""
    p = subprocess.run(
        [ff, "-hide_banner", "-nostats", "-i", str(wav),
         "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"],
        capture_output=True, text=True,
    )
    m = re.search(r"\{\s*\"input_i\"[\s\S]*?\}", p.stderr or "")
    if not m:
        return None
    try:
        raw = json.loads(m.group(0))
        return float(raw["input_i"]), float(raw["input_tp"])
    except Exception:
        return None


def main() -> int:
    if len(sys.argv) < 2:
        print("usage: master_fix.py <project_dir>")
        return 2
    proj = Path(sys.argv[1]).resolve()
    wav = proj / "build" / "mix.wav"
    if not wav.exists():
        print(f"RESULT: RED — {wav} missing (run kit/audio/mix.py first)")
        return 1

    cfg = json.loads((proj / "config.json").read_text())
    target_i = float(cfg.get("loudness", -14.0))
    target_tp = -1.5
    limit = 10 ** (target_tp / 20)  # 0.841 linear

    ff = find_ffmpeg()
    meas = measure(ff, wav)
    if meas is None:
        print("RESULT: RED — could not measure mix.wav")
        return 1
    i, tp = meas
    print(f"mix.wav before: {i:.2f} LUFS, {tp:.2f} dBTP (target {target_i:.1f} LUFS / {target_tp} dBTP)")

    for _ in range(3):
        err = target_i - i
        if abs(err) <= 0.4:
            break
        gain = max(-6.0, min(6.0, err))
        tmp = wav.with_suffix(".trim.wav")
        subprocess.check_call(
            [ff, "-y", "-v", "error", "-i", str(wav),
             "-af", f"volume={gain}dB,alimiter=level=disabled:limit={limit:.4f}:attack=0.5:release=50",
             "-ar", "44100", str(tmp)],
        )
        tmp.replace(wav)
        meas = measure(ff, wav)
        if meas is None:
            print("RESULT: RED — re-measure failed after trim")
            return 1
        i, tp = meas
        print(f"  trimmed {gain:+.2f} dB -> now {i:.2f} LUFS, {tp:.2f} dBTP")

    stats_path = proj / "build" / "mix_stats.json"
    stats = {}
    if stats_path.exists():
        stats = json.loads(stats_path.read_text())
    stats["integrated_lufs"] = round(i, 2)
    stats["true_peak_dbtp"] = round(tp, 2)
    stats["target_lufs"] = target_i
    stats_path.write_text(json.dumps(stats, indent=2))

    ok = abs(i - target_i) <= 1.0 and tp <= target_tp + 0.2
    print(f"RESULT: {'GREEN' if ok else 'RED'} — master at {i:.2f} LUFS / {tp:.2f} dBTP (target {target_i:.1f})")
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
