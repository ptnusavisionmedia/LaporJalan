import asyncio, edge_tts, os

scenes = [
    ("s1", "Jalan berlubang di sekitarmu, sudah berapa lama dibiarkan?", "+20%"),
    ("s2", "Sekarang ada LaporJalan!", "+12%"),
    ("s3", "Foto kerusakannya, lokasi otomatis terisi, langsung kirim.", "+15%"),
    ("s4", "Pantau semua laporan di peta sampai selesai diperbaiki.", "+15%"),
    ("s5", "Dekat area berbahaya? Kamu langsung dapat peringatan dini.", "+15%"),
    ("s6", "LaporJalan: Laporkan, pantau, dan selesaikan!", "+18%")
]

async def gen():
    audio_dir = r"C:\MAGANG SMKN 10\Sirajibril Syah\LaporJalan\video-iklan\assets\audio"
    for sid, text, rate in scenes:
        c = edge_tts.Communicate(text, "id-ID-GadisNeural", rate=rate)
        fpath = os.path.join(audio_dir, f"{sid}_fitted.mp3")
        await c.save(fpath)

asyncio.run(gen())
