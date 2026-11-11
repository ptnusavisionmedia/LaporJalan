"""Membuat voice-over video tutorial: suara per kalimat (edge-tts), lalu timing.json + vo_tutorial.mp3.

Jalankan: python tutorial_vo.py
Keluaran: public/tutorial/timing.json, public/tutorial/vo_tutorial.mp3
"""
import asyncio
import json
import os
import subprocess

import edge_tts

ROOT = os.path.dirname(os.path.abspath(__file__))
FFMPEG = r"C:\Users\User\AppData\Local\Microsoft\WinGet\Packages\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\ffmpeg-9.0.2-full_build\bin\ffmpeg.exe"
FFPROBE = FFMPEG.replace("ffmpeg.exe", "ffprobe.exe")
WORK = os.path.join(ROOT, "assets", "audio", "tutorial")
OUT = os.path.join(ROOT, "public", "tutorial")
os.makedirs(WORK, exist_ok=True)
os.makedirs(OUT, exist_ok=True)

VOICE = "id-ID-GadisNeural"
RATE = "+3%"
GAP = 0.32  # jeda antar kalimat (detik)
TAIL = 0.7  # jeda di akhir tiap adegan
LEAD = 0.35  # jeda sebelum suara pertama di tiap adegan

SCENES = [
    ("intro", ["Pernah lewat jalan berlubang, trotoar rusak, dan dibiarkan berbulan-bulan?", "Nah, kenalan dulu sama LaporJalan. Aplikasi untuk melaporkan jalan rusak, langsung dari ponselmu."]),
    ("akun", ["Pertama, buat akun dulu.", "Gampang kok. Cukup username dan password, tanpa email.", "Setelah itu, tinggal masuk."]),
    ("lapor", ["Kedua, ketuk tombol Lapor.", "Foto kerusakannya, lalu pilih jenis dan seberapa parah.", "Lokasinya terisi otomatis, jadi tinggal kirim."]),
    ("pantau", ["Ketiga, pantau lewat peta.", "Tiap laporan punya status: menunggu, diverifikasi, diproses, sampai selesai."]),
    ("ikut", ["Kamu juga bisa ikut membantu.", "Beri suka, tulis komentar, dan konfirmasi, apakah jalannya masih rusak, atau sudah diperbaiki."]),
    ("peringatan", ["Terakhir, nyalakan peringatan area berbahaya di menu Profil.", "Jadi begitu kamu berada dalam dua ratus meter dari kerusakan parah, aplikasi langsung memberi tahu."]),
    ("penutup", ["Dan kalau jalannya sudah diperbaiki, laporannya pindah ke daftar Laporan Selesai.", "LaporJalan. Laporkan, pantau, sampai diperbaiki."]),
]


def dur(path: str) -> float:
    r = subprocess.run([FFPROBE, "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path], capture_output=True, text=True, check=True)
    return float(r.stdout.strip())


async def synth():
    for sid, sentences in SCENES:
        for i, text in enumerate(sentences):
            path = os.path.join(WORK, f"{sid}_{i}.mp3")
            last = i == len(sentences) - 1
            rate = "-3%" if last else RATE
            pitch = "-2Hz" if last else "+0Hz"
            await edge_tts.Communicate(text, VOICE, rate=rate, pitch=pitch).save(path)


asyncio.run(synth())

timing = {"fps": 30, "scenes": [], "sentences": []}
cursor = 0.0
inputs = []  # (file, mulai_detik)
for sid, sentences in SCENES:
    start = cursor
    t = start + LEAD
    for i, text in enumerate(sentences):
        f = os.path.join(WORK, f"{sid}_{i}.mp3")
        d = dur(f)
        timing["sentences"].append({"scene": sid, "text": text, "start": round(t, 3), "end": round(t + d, 3)})
        inputs.append((f, t))
        t += d + GAP
    end = t - GAP + TAIL
    timing["scenes"].append({"id": sid, "start": round(start, 3), "end": round(end, 3)})
    cursor = end
timing["total"] = round(cursor, 3)

# gabungkan semua kalimat ke satu trek dengan posisi tepat
cmd = [FFMPEG, "-y"]
for f, _ in inputs:
    cmd += ["-i", f]
parts = []
for i, (_, t) in enumerate(inputs):
    ms = int(t * 1000)
    parts.append(f"[{i}:a]adelay={ms}|{ms}[a{i}]")
mix = "".join(f"[a{i}]" for i in range(len(inputs)))
flt = ";".join(parts) + f";{mix}amix=inputs={len(inputs)}:normalize=0,apad=whole_dur={cursor:.2f}[out]"
cmd += ["-filter_complex", flt, "-map", "[out]", "-t", f"{cursor:.2f}", "-b:a", "192k", os.path.join(OUT, "vo_tutorial.mp3")]
subprocess.run(cmd, check=True, capture_output=True)

with open(os.path.join(OUT, "timing.json"), "w", encoding="utf-8") as fh:
    json.dump(timing, fh, ensure_ascii=False, indent=2)
print("Total", timing["total"], "detik")
for s in timing["scenes"]:
    print(s["id"], s["start"], "->", s["end"])
