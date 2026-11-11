import asyncio
import edge_tts
import json
import os

scenes = [
    {
        "id": "s1",
        "text": "Jalan berlubang di depan rumahmu... sudah berapa lama dibiarkan?",
        "rate": "+14%"
    },
    {
        "id": "s2",
        "text": "Sekarang ada LaporJalan.",
        "rate": "+8%"
    },
    {
        "id": "s3",
        "text": "Foto kerusakannya, lokasi terisi otomatis, kirim.",
        "rate": "+12%"
    },
    {
        "id": "s4",
        "text": "Lihat semua laporan di peta, dan pantau sampai petugas memperbaikinya.",
        "rate": "+14%"
    },
    {
        "id": "s5",
        "text": "Lewat dekat area berbahaya? Kamu langsung diberi tahu.",
        "rate": "+12%"
    },
    {
        "id": "s6",
        "text": "LaporJalan. Laporkan. Pantau. Sampai diperbaiki.",
        "rate": "+10%"
    }
]

async def main():
    out_dir = r"C:\MAGANG SMKN 10\Sirajibril Syah\LaporJalan\video-iklan\assets\audio"
    for s in scenes:
        communicate = edge_tts.Communicate(s["text"], "id-ID-GadisNeural", rate=s["rate"])
        mp3_path = os.path.join(out_dir, f"{s['id']}.mp3")
        vtt_path = os.path.join(out_dir, f"{s['id']}.vtt")
        await communicate.save(mp3_path)
        print(f"Generated {s['id']}")

asyncio.run(main())
