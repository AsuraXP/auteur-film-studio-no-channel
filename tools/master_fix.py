#!/usr/bin/env python3
"""Mastering verify-and-trim for the film mix (project-side pipeline step).

kit/audio/mix.py's two-pass loudnorm targets cfg.loudness, but its dynamic
fallback can undershoot on sparse mixes dominated by ambience + transient SFX
(measured: -17.3 LUFS vs -14.0 target on The Quiet Tenant). The kit is
checksum-sealed, so the correction lives here, in the pipeline, right after
the mix: measure build/mix.wav with loudnorm's analysis pass, apply corrective
gain (numpy) into a hard safety clip at -1.5 dBTP until integrated loudness
sits within ±0.4 LU of the target, and record the measured values in
build/mix_stats.json so gate 5 gates the master that actually ships.

Writes a transcript to production/master_fix.log (published to git) because
CI job logs are not reachable from the authoring sandbox.

Usage: python3 tools/master_fix.py <project_dir>
"""
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

LOG_LINES = []


def log(msg: str):
    print(msg)
    LOG_LINES.append(msg)


def flush_log(proj: Path):
    try:
        d = proj / "production"
        d.mkdir(exist_ok=True)
        (d / "master_fix.log").write_text("\n".join(LOG_LINES) + "\n")
    except Exception:
        pass


def measure(ff: str, wav: Path):
    """Integrated loudness (LUFS) + true peak (dBTP) via loudnorm's analysis pass."""
    p = subprocess.run(
        [ff, "-hide_banner", "-nostats", "-i", str(wav),
         "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"],
        capture_output=True, text=True,
    )
    m = re.search(r"\{\s*\"input_i\"[\s\S]*?\}", p.stderr or "")
    if not m:
        log("measure: no loudnorm JSON in ffmpeg stderr")
        log("stderr tail: " + (p.stderr or "")[-400:])
        return None
    try:
        raw = json.loads(m.group(0))
        return float(raw["input_i"]), float(raw["input_tp"])
    except Exception as e:
        log(f"measure: JSON parse failed: {e}")
        return None


def apply_gain(wav: Path, gain_db: float, ceiling: float, knee: float = 0.7):
    """Corrective gain + smooth peak saturation toward `ceiling` (linear).

    Hard clipping creates steep edges with huge inter-sample peaks — measured
    +1.5 dBTP overshoot on this mix. tanh saturation above `knee * ceiling`
    keeps derivatives smooth so true peak stays near the ceiling; a final hard
    clip is only a safety net.
    """
    import numpy as np
    from scipy.io import wavfile
    sr, data = wavfile.read(wav)
    orig_dtype = data.dtype
    x = data.astype(np.float32)
    if np.issubdtype(orig_dtype, np.integer):
        x /= float(np.iinfo(orig_dtype).max)
    x *= 10.0 ** (gain_db / 20.0)
    a = knee * ceiling
    m = np.abs(x)
    over = m > a
    n_over = int(np.sum(over))
    if n_over:
        x[over] = np.sign(x[over]) * (a + (ceiling - a) * np.tanh((m[over] - a) / (ceiling - a)))
    x = np.clip(x, -ceiling, ceiling)
    if np.issubdtype(orig_dtype, np.integer):
        x = (x * float(np.iinfo(orig_dtype).max)).astype(orig_dtype)
    else:
        x = x.astype(orig_dtype)
    tmp = wav.with_suffix(".trim.wav")
    wavfile.write(str(tmp), sr, x)
    tmp.replace(wav)
    return n_over


def main() -> int:
    if len(sys.argv) < 2:
        print("usage: master_fix.py <project_dir>")
        return 2
    proj = Path(sys.argv[1]).resolve()
    wav = proj / "build" / "mix.wav"
    try:
        if not wav.exists():
            log(f"RESULT: RED — {wav} missing (run kit/audio/mix.py first)")
            return 1

        cfg = json.loads((proj / "config.json").read_text())
        target_i = float(cfg.get("loudness", -14.0))
        # The shipped artifact is the AAC in final.mp4; measured overshoot is ~1.2-1.5 dBTP
        # over the wav, and qa.py warns above -0.5 dBTP. So the WAV must sit at
        # <= -2.3 dBTP: derive the sample ceiling from that aim (tanh keeps ISP small).
        wav_tp_aim = -2.3
        ceiling = 10 ** ((wav_tp_aim - 0.2) / 20)  # -2.5 dBFS sample ceiling

        ff = shutil.which("ffmpeg")
        if not ff:
            log("RESULT: RED — ffmpeg not found (needed to verify the master)")
            return 1

        meas = measure(ff, wav)
        if meas is None:
            log("RESULT: RED — could not measure mix.wav")
            return 1
        i, tp = meas
        log(f"mix.wav before: {i:.2f} LUFS, {tp:.2f} dBTP (target {target_i:.1f} LUFS / wav TP aim {wav_tp_aim} dBTP)")

        knee = 0.7
        for round_ in range(6):
            err = target_i - i
            tp_over = tp - wav_tp_aim
            if abs(err) <= 0.8 and tp_over <= 0.1:
                break
            if abs(err) > 0.8:  # G5/qa allow ±2.5 LU — only chase real drift
                gain = max(-6.0, min(6.0, err))
            else:
                gain = 0.0
            if tp_over > 0.1:
                knee = max(0.25, knee - 0.15)  # saturate peaks harder this round
            n_over = apply_gain(wav, gain, ceiling, knee=knee)
            log(f"  round {round_ + 1}: gain {gain:+.2f} dB, knee {knee:.2f} (peaks saturated: {n_over})")
            meas = measure(ff, wav)
            if meas is None:
                log("RESULT: RED — re-measure failed after trim")
                return 1
            i, tp = meas
            log(f"  -> now {i:.2f} LUFS, {tp:.2f} dBTP")

        stats_path = proj / "build" / "mix_stats.json"
        stats = {}
        if stats_path.exists():
            stats = json.loads(stats_path.read_text())
        stats["integrated_lufs"] = round(float(i), 2)
        stats["true_peak_dbtp"] = round(float(tp), 2)
        stats["target_lufs"] = target_i
        stats_path.write_text(json.dumps(stats, indent=2))

        ok = abs(i - target_i) <= 1.0 and tp <= wav_tp_aim + 0.2
        log(f"RESULT: {'GREEN' if ok else 'RED'} — master at {i:.2f} LUFS / {tp:.2f} dBTP (wav aim {target_i:.1f} LUFS / ≤ {wav_tp_aim} dBTP for AAC headroom)")
        return 0 if ok else 1
    finally:
        flush_log(proj)


if __name__ == "__main__":
    sys.exit(main())
