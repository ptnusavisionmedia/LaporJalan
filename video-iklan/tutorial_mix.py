"""Mixing audio tutorial: musik (di-loop, ducking terhadap suara) + voice-over + efek suara pada cue.

Jalankan SETELAH tutorial_vo.py: python tutorial_mix.py  -> public/tutorial/master.mp3
"""
import json
import os
import subprocess

ROOT = os.path.dirname(os.path.abspath(__file__))
FFMPEG = r"C:\Users\User\AppData\Local\Microsoft\WinGet\Packages\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\ffmpeg-9.0.2-full_build\bin\ffmpeg.exe"
A = os.path.join(ROOT, "assets", "audio")
OUT = os.path.join(ROOT, "public", "tutorial")

timing = json.load(open(os.path.join(OUT, "timing.json"), encoding="utf-8"))
cues = json.load(open(os.path.join(OUT, "cues.json"), encoding="utf-8"))
total = timing["total"]


def cue_time(scene, name):
    idx, off = cues[scene][name]
    sents = [s for s in timing["sentences"] if s["scene"] == scene]
    return sents[idx]["start"] + off


sfx = []  # (file, detik, volume)
for i, sc in enumerate(timing["scenes"]):
    if i > 0:
        sfx.append(("whoosh.wav", sc["start"] - 0.05, 0.55))
pops = ["pop_1.wav", "pop_2.wav", "pop_3.wav", "pop_4.wav"]
n = 0
for scene, d in cues.items():
    for name in d:
        t = cue_time(scene, name)
        if name == "flash":
            sfx.append(("camera_click.wav", t, 0.85))
        elif name == "notif":
            sfx.append(("notification.wav", t, 0.9))
        elif name.startswith(("tap", "pin", "st", "like", "comment", "vote", "chip")):
            sfx.append((pops[n % 4], t, 0.55))
            n += 1

cmd = [FFMPEG, "-y", "-stream_loop", "-1", "-i", os.path.join(A, "music_track.wav"), "-i", os.path.join(OUT, "vo_tutorial.mp3")]
for f, _, _ in sfx:
    cmd += ["-i", os.path.join(A, f)]

parts = [
    f"[0:a]atrim=0:{total:.2f},afade=t=in:ss=0:d=1.5,afade=t=out:st={total - 2.5:.2f}:d=2.5,volume=0.5[mus]",
    f"[1:a]apad=whole_dur={total:.2f},volume=1.3,asplit=2[vo_sc][vo]",
    "[mus][vo_sc]sidechaincompress=threshold=0.06:ratio=4:attack=40:release=400[musd]",
]
labels = []
for i, (_, t, v) in enumerate(sfx):
    ms = int(t * 1000)
    parts.append(f"[{i + 2}:a]adelay={ms}|{ms},volume={v}[x{i}]")
    labels.append(f"[x{i}]")
parts.append("".join(labels) + f"amix=inputs={len(labels)}:normalize=0[sfx]")
parts.append("[musd][vo][sfx]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-1.0:LRA=7[out]")
cmd += ["-filter_complex", ";".join(parts), "-map", "[out]", "-t", f"{total:.2f}", "-b:a", "192k", os.path.join(OUT, "master.mp3")]
subprocess.run(cmd, check=True, capture_output=True)
print("master.mp3 selesai,", len(sfx), "efek suara,", total, "detik")
